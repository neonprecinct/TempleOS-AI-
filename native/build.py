"""Prepare an isolated build tree. Never write into the upstream checkout."""
import os, shutil, sys, subprocess, hashlib
from pathlib import Path
here=Path(__file__).resolve().parent
app=here.parent
upstream=Path(os.environ.get('TEMPLE_SOURCE',app)).resolve()
work=app/'.build'
work.mkdir(exist_ok=True)
dest=app/'chat/os'
dest.mkdir(exist_ok=True,parents=True)
shutil.copytree(upstream/'source',work,dirs_exist_ok=True)
shutil.copy2(upstream/'TempleOS.ISO',work)
for name in ['TempleChat.HC','Small.HC','vector.h','Projection.WGSL']: shutil.copy2(here/name,work/name)
for name,size in [('TempleChat.HC',32768),('Small.HC',16384),('Projection.WGSL',4096)]:
    p=work/name
    assert p.stat().st_size<=size
    p.write_bytes(p.read_bytes().ljust(size,b' '))
def change(file,old,new):
    p=work/file
    src=p.read_text()
    assert src.count(old)==1,old
    p.write_text(src.replace(old,new))
change('pack.py','"GPUChat.HC")','"GPUChat.HC","TempleChat.HC","Small.HC","Projection.WGSL")')
change('build.py', 'exec(Path("pack.py").read_text())','exec(Path("pack.py").read_text())\nPath("T/TempleChat.HC").rename("TempleChat.packed")\nPath("T/Small.HC").rename("Small.packed")')
change('GPUTest.HC','\nMatrixTest;','')

change('GPUTest.HC','r=GPUInit();','r=GPUInit();\n  TCPut(1000040,GPUAdapter());')
change('GPU.HC','Sleep(8);','Sleep(1);')
change('port.c','#define HOST(name)','''static U8 *tcArena;
static U32 tcSize;
// One allocation at boot, before compiling the HolyC program. Keep the
// original kernel memory map intact. The extra page guards the last dot.
API U32 chatAllocate(U32 mib){
  if(tcArena || (mib!=256 && mib!=512 && mib!=1024 && mib!=2048)) return 0;
  U32 old=__builtin_wasm_memory_grow(0,16*mib+1);
  if(old==0xffffffffU) return 0;
  tcSize=mib<<20;
  tcArena=(U8 *)(old<<16);
  return (U32)tcArena;
}
API U8 *chatModel(void){return tcArena+8388608;}
API U8 *chatMailbox(void){return tcArena+1000000;}
#define HOST(name)''')
change('program.h','#include "classvalues.h"','#include "vector.h"\n#include "classvalues.h"')
change('program.h','if (equal(id, "AIRequest") || equal(id, "GPURequest")) {','if (tcInstruction(id)) return;\n  if (equal(id, "GPURequest")) {')
change('program.h','integer(equal(id, "GPURequest") ? 0x475001 : 0x414901);','integer(0x475001);')
change('services.h','#include "ai.h"','')
change('services.h','if (id == 0x414901 && !memoryFault) return aiRequest(a,b,c,d,e,f);','')
change('program.h','else bytes(hdr, sizeof hdr);','''else bytes(hdr, sizeof hdr);
  if(!J.objectModule && !aotActive) {
    code[pos-10]+=7;code[pos-9]=2;
    U8 memImport[]={1,'h',1,'m',2,0,1};
    bytes(memImport,7);
  }''')
change('program.h','''code[pos++] = 1;
  code[pos++] = 120 + J.trackCarry;
  code[pos++] = 126;''','''int vec=0;
#ifdef __wasm_simd128__
  vec=!aotActive && !J.objectModule;
#endif
  code[pos++] = 1+vec;
  code[pos++] = vec ? 121 : 120 + J.trackCarry;
  code[pos++] = 126;
  if(vec){code[pos++]=1;code[pos++]=0x7b;}''')
# DMA operations stay within the bounded work area; the host sees only copies.
change('gpu.h','if (op==2) {','''if (op==12 || op==13) {
    if ((U64)ptr >= tcSize || size<=0 || size>GPU_MAX_COPY ||
        ptr+size>tcSize || (ptr|size|x)&3) return -2;
    if(op==13) {
      if(gpuBox.state!=1 || gpuBox.op!=7 || size!=gpuBox.n) return -2;
      memcpy(tcArena+ptr,gpuBox.data,size);
      return size;
    }
    if(gpuBox.state!=1 || id<1 || id>15 || x<0 || x>67108864-size)return -2;
    memcpy(gpuBox.data,tcArena+ptr,size);
    gpuBox.op=5;gpuBox.id=id;gpuBox.n=size;gpuBox.x=x;gpuBox.y=0;gpuBox.state=2;
    return 1;
  }
  if (op==2) {''')
change('build.py','"port.c",','"port.c", *os.environ.get("CHAT_FLAGS","").split(),')
if '--model' in sys.argv:
    subprocess.run([sys.executable,here/'pack.py'],check=True)
for kind,flags in [('simd','-msimd128'),('scalar','')]:
    if len(sys.argv)>1 and '--'+kind not in sys.argv and '--all' not in sys.argv:continue
    subprocess.run(['sh','build'],cwd=work,check=True,env={**os.environ,'CHAT_FLAGS':flags,'PYTHONDONTWRITEBYTECODE':'1'})
    for source,target in [('temple.wasm',f'temple-{kind}.wasm'),('volume.dat','volume.dat')]:
        shutil.copyfile(work/source,dest/(target+".tmp"))
        os.replace(dest/(target+".tmp"),dest/target)
        print(target,hashlib.sha256((dest/target).read_bytes()).hexdigest())
