#!/usr/bin/env python3
"""Recover word boundaries from Kokoro token durations, verifying the existing MP3s."""
import argparse
import hashlib
import json
import re
import runpy
import subprocess
import tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
import torch
from kokoro import KPipeline

ROOT = Path(__file__).resolve().parents[2]
segments = runpy.run_path(str(ROOT / 'scripts/clemente/generate-narration.py'))['segments']
catalog = json.loads((ROOT / 'clemente/audio/catalog.json').read_text())
manifest_text = (ROOT / 'clemente/audio-manifest.js').read_text()
manifest = json.loads(manifest_text.split('const narrationAudio = ', 1)[1].strip().rstrip(';'))
torch.set_num_threads(4)
pipeline = KPipeline(lang_code='e', repo_id='hexgrad/Kokoro-82M', device='cpu')
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--scope', choices=['chapters', 'anatomy', 'help'], default='chapters')
args = parser.parse_args()
anatomy = args.scope == 'anatomy'
help_scope = args.scope == 'help'
timings = {}
for key, text in catalog['texts'].items():
    selected = key.startswith('help-') if help_scope else (key.startswith('feature-') or key == 'inside') if anatomy else key.startswith('chapter-')
    if not selected:
        continue
    torch.manual_seed(42)
    chunks, words, offset = [], [], 0.0
    for result in pipeline(segments(text), voice=catalog['voice'], speed=catalog['speed']):
        audio = result.audio.cpu().numpy()
        if chunks:
            silence = np.zeros(4320, dtype=np.float32)
            chunks.append(silence)
            offset += 0.18
        durations = result.pred_dur.numpy()
        ps = result.phonemes
        phoneme_words = list(re.finditer(r'\S+', ps))
        source_words = result.graphemes.split()
        assert len(phoneme_words) == len(source_words), (key, source_words, ps)
        kept = [int(char in pipeline.model.vocab) for char in ps]
        assert sum(kept) + 2 == len(durations), key
        assert abs(len(audio) - durations.sum() * 600) < 2, (key, len(audio), durations.sum())
        cumulative = np.concatenate(([0], np.cumsum(durations))) * .025
        for word, match in zip(source_words, phoneme_words):
            start = 1 + sum(kept[:match.start()])
            end = 1 + sum(kept[:match.end()])
            words.append([round(offset + float(cumulative[start]), 4), round(offset + float(cumulative[end]), 4), word])
        chunks.append(audio)
        offset += len(audio) / 24000
    combined = np.concatenate(chunks)
    original = ROOT / 'clemente' / manifest['entries'][key]['src']
    with tempfile.TemporaryDirectory(prefix='clemente-timings-') as folder:
        wav, mp3 = Path(folder)/'verify.wav', Path(folder)/'verify.mp3'
        sf.write(wav, combined, 24000)
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),'-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-ac','1','-codec:a','libmp3lame','-b:a','96k','-metadata','artist=Kokoro / Dora','-metadata','title='+key,str(mp3)], check=True)
        assert hashlib.sha256(mp3.read_bytes()).digest() == hashlib.sha256(original.read_bytes()).digest(), 'Audio changed: '+key
    assert [w[2] for w in words] == text.split(), key
    assert all(words[i][1] <= words[i+1][0] + .0001 for i in range(len(words)-1)), key
    timings[key] = {'src': manifest['entries'][key]['src'], 'words': words}
    print(f'{key}: {len(words)} words, MP3 matches byte-for-byte', flush=True)
output = 'help-timings.js' if help_scope else 'anatomy-timings.js' if anatomy else 'chapter-timings.js'
variable = 'helpTimings' if help_scope else 'anatomyTimings' if anatomy else 'chapterTimings'
(ROOT / 'clemente' / output).write_text("'use strict';\nconst " + variable + ' = ' + json.dumps(timings, ensure_ascii=False, separators=(',', ':')) + ';\n')
