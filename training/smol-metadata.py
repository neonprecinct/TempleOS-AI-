"""Extract tokenizer and architecture for the matching unquantized checkpoint."""
import io, struct
from pathlib import Path
root = Path('ai/models')
data = (root/'smol.gguf').read_bytes()
f = io.BytesIO(data)
def num(t):
    return struct.unpack('<'+t,f.read(struct.calcsize('<'+t)))[0]
def string():
    return f.read(num('Q'))
def skip(t):
    if t == 8:
        string()
    elif t == 9:
        item = num('I')
        for _ in range(num('Q')):
            skip(item)
    else:
        num('BbHhIif?xxQqd'[t])
assert f.read(4)==b'GGUF' and num('I')==3 and num('Q')==272
entries = []
for _ in range(num('Q')):
    start = f.tell()
    key = string().decode()
    skip(num('I'))
    if key not in ('general.file_type','general.quantization_version') and not key.startswith('quantize.'):
        entries.append(data[start:f.tell()])
(root/'smol.meta').write_bytes(data[:16]+struct.pack('<Q',len(entries))+b''.join(entries))
