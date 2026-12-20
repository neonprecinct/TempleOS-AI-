"""Refresh the reserved RedSea source extents while iterating locally."""
from pathlib import Path
import csv
root=Path(__file__).resolve().parent.parent
records={name[1:]:(int(offset)*512,int(length)) for name,offset,length,h in list(csv.reader(open(root/'.build/volume.csv')))[1:]}
with open(root/'chat/os/volume.dat','r+b') as disk:
    for name in ['TempleChat.HC','Small.HC','Projection.WGSL']:
        data=(root/'native'/name).read_bytes()
        pos,n=records[name]
        assert len(data)<=n
        disk.seek(pos)
        disk.write(data.ljust(n,b' '))
