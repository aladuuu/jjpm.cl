#!/usr/bin/env python3
"""Generate static Spanish narration with Kokoro ef_dora; no cloud service needed."""
import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import time
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
from kokoro import KPipeline

ROOT = Path(__file__).resolve().parents[2]
AUDIO_DIR = ROOT / 'clemente/audio'
CATALOG = AUDIO_DIR / 'catalog.json'
SAMPLE_RATE = 24000


def segments(text):
    """Keep Spanish phonemization safely below Kokoro's 510-phoneme limit."""
    result, current = [], ''
    for sentence in re.split(r'(?<=[.!?])\s+|\n+', text.strip()):
        for word in sentence.split():
            if len(current) + len(word) + 1 > 260:
                result.append(current.strip())
                current = ''
            current += word + ' '
    if current.strip():
        result.append(current.strip())
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--only', nargs='*', help='Generate selected catalog keys for a preview.')
    parser.add_argument('--device', default='cpu', choices=['cpu', 'mps'])
    args = parser.parse_args()
    catalog = json.loads(CATALOG.read_text())
    texts = catalog['texts']
    selected = args.only or list(texts)
    torch.set_num_threads(4)
    print(f'Loading Kokoro, voice={catalog["voice"]}, device={args.device}', flush=True)
    pipeline = KPipeline(lang_code='e', repo_id='hexgrad/Kokoro-82M', device=args.device)
    entries = {}
    started = time.monotonic()
    for number, (key, text) in enumerate(texts.items(), 1):
        fingerprint = hashlib.sha256(json.dumps({'text':text,'voice':catalog['voice'],'speed':catalog['speed'],'engine':'kokoro-0.9.4','segmentation':1},sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:12]
        filename = f'{key}-{fingerprint}.mp3'
        target = AUDIO_DIR / filename
        if key in selected and not target.exists():
            chunks = []
            torch.manual_seed(42)
            for result in pipeline(segments(text), voice=catalog['voice'], speed=catalog['speed']):
                if len(result.phonemes) >= 510:
                    raise RuntimeError(f'Potential truncation: {key}')
                chunk = result.audio.cpu().numpy()
                if not chunk.size or not np.isfinite(chunk).all():
                    raise RuntimeError(f'Invalid audio: {key}')
                if chunks:
                    chunks.append(np.zeros(int(SAMPLE_RATE * 0.18), dtype=np.float32))
                chunks.append(chunk)
            audio = np.concatenate(chunks)
            if len(audio) < SAMPLE_RATE * 0.3:
                raise RuntimeError(f'Audio too short: {key}')
            with tempfile.TemporaryDirectory(prefix='clemente-dora-') as tmp:
                wav = Path(tmp) / 'speech.wav'
                sf.write(wav, audio, SAMPLE_RATE)
                subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(wav),'-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-ac','1','-codec:a','libmp3lame','-b:a','96k','-metadata','artist=Kokoro / Dora','-metadata','title='+key,str(target)],check=True)
            print(f'{number}/{len(texts)} {key}: {len(audio)/SAMPLE_RATE:.1f}s; elapsed {time.monotonic()-started:.0f}s',flush=True)
        if target.exists():
            probe = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','json',str(target)]))
            entries[key] = {'src':'audio/'+filename,'duration':round(float(probe['format']['duration']),3)}
    if len(entries) == len(texts):
        manifest = {'voice':'ef_dora','engine':'Kokoro-82M','entries':entries}
        (ROOT / 'clemente/audio-manifest.js').write_text("'use strict';\nconst narrationAudio = "+json.dumps(manifest,ensure_ascii=False,indent=2)+';\n')
        print(f'Complete: {len(entries)} narrations. Manifest written.',flush=True)
    else:
        print(f'Preview complete: {len(entries)}/{len(texts)} files ready.',flush=True)


if __name__ == '__main__':
    main()
