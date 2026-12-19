"""Fetch only the pinned ASR transcripts. No videos or user data are sent."""
from pathlib import Path
import hashlib, json, sys, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor

out = Path(sys.argv[1])
out.mkdir(exist_ok=True, parents=True)
manifest = json.loads(Path(__file__).with_name('streams.json').read_text())
root = 'https://raw.githubusercontent.com/ParkerrDev/TerryADavis-archive-transcriber/' + manifest['revision'] + '/'

def fetch(entry):
    dest = out / (entry['sha'] + '.json')
    data = dest.read_bytes() if dest.exists() else urllib.request.urlopen(
        root + urllib.parse.quote(entry['path']), timeout=90).read()
    if hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest() != entry['sha']:
        raise ValueError(entry['path'])
    dest.write_bytes(data)
    print(entry['path'], flush=True)

with ThreadPoolExecutor(3) as pool:
    list(pool.map(fetch, manifest['files']))
