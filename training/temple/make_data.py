"""Build a local-only dataset from the V5.03 ISO and selected ASR segments."""
from pathlib import Path
import json, re, shutil, subprocess, sys, tempfile
from collections import Counter

HERE = Path(__file__).resolve().parent
root = HERE.parents[1]
work = Path(sys.argv[1])
manifest = json.loads((HERE/'streams.json').read_text())
streams = {x['sha'][:4]:json.loads((work/'streams'/(x['sha']+'.json')).read_text()) for x in manifest['files']}
rows = []
def add(kind, source, question, answer, **meta):
    assert answer.strip() and '<|' not in answer
    rows.append(dict(kind=kind, source=source, question=question, answer=answer.strip(), **meta))

# Each slice was selected individually. Stop markers exclude adjacent dialogue,
# background media, names, and unrelated sentences in long Whisper segments.
def clip(key, start, question, before='', after='', end=None):
    stream=streams[key]
    segments=stream['segments'][start:(end or start)+1]
    text=' '.join(s['text'].strip() for s in segments)
    if after:
        assert after in text
        text=text.split(after,1)[1]
    if before:
        assert before in text
        text=text.split(before,1)[0]
    text=text.strip().replace('Temple OS','TempleOS')
    if text[-1] not in '.?!': text+='.'
    add('stream',key,question,text[0].upper()+text[1:],
        start=segments[0]['start'],end=segments[-1]['end'],segment=start)

clip('000b',375,'What should we do now?',end=379)
clip('000b',379,'How do you come up with a tune?',end=382)
clip('000b',1264,'What would you do for a comic?')
clip('000b',309,'Can we just copy the whole thing?')
clip('9860',0,'Are the comics easy to do?', 'Failure')
clip('9860',46,'Does that joke fit the time period?', 'The question')
clip('9860',66,'What was making games like in school?', "that's probably")
clip('9860',67,'How much does artwork matter in games?', 'so our goal')
clip('9860',68,'What could a family do with TempleOS?', 'So these')
clip('9860',73,'How would you draw a line?')
clip('9860',77,'How do you go down the side of a triangle?', 'We want to start')
clip('9860',80,'How do you judge a graphics API?', 'okay as a matter', 'this is the best ')
clip('9860',87,'Can I do fixed point arithmetic?', 'And this')
clip('9860',99,'Is filling a triangle hard?', 'I would think')
clip('aac6',0,'Anybody watching?', 'Okay, so as I')
clip('aac6',63,'Where do the page tables go?', 'So these')
clip('aac6',79,'What is a fun memory demonstration?', 'Anyway, do')
clip('aac6',90,'Would you add another report?', 'Is that cool')
clip('aac6',91,'What if every programmer had a fixed amount of code?', "Let's see")
clip('aac6',100,'Should we add more code?', 'So give')
clip('aac6',114,'What should people learn about the system?', 'Okay, now', '24,000 lines. ')
clip('afa4',13,'How do I move it over four?', 'The next one')
clip('afa4',16,'How do we check the change?', 'How long')
clip('afa4',35,'Is the queue ready?', 'Position,', '104.3. I didn\'t finish what I was doing. 104.3. ')
clip('afa4',40,'What direction do the particles move?', 'So the velocity')
clip('afa4',41,'What velocity should we try?', 'XYZ.')
clip('afa4',110,'What do you think of my idea?')
clip('b7aa',7,'What does key mean in music?', 'Okay, enough')
clip('b7aa',59,'Does TempleOS really boot?', 'Do you honestly', 'right? ')
clip('b7aa',60,'What mode is the CPU in when it starts?', ', and I do')
clip('b7b4',355,'What did you try for a timing delay?',end=359)
clip('d66c',30,'What happens to the light in the demo?', "It's like")
clip('d66c',43,'Why was the CAD project difficult?', ', but like')
clip('d66c',114,'How are the words numbered?', 'What was the next', '721 is yard. ')
clip('e494',25,'What would you call a song?', 'Now, by', 'Policy Chief. ')
clip('e494',49,'Give me a fun little math problem.', after="He's still there. ")
clip('e494',82,'How do you start a release?', 'So I start')
clip('e494',145,'What can you do with disk blocks?')
clip('e494',158,'Which drive is the CD-ROM in this example?', 'and the way')
clip('9860',74,'Why would you try to avoid a branch here?', 'And then')
clip('9860',78,'How do you find the change in x for a scanline?', 'And the rig')
clip('9860',86,'Did the second half work?', 'Did that blow')
clip('9860',91,'Why use integer math for an old game?', "It's still")
clip('9860',103,'Show me the view controls.', 'This is the ultimate in tedio', 'ultimate in tedious. ')
clip('9860',104,'How do you describe the surface?', 'So every point')
clip('9860',105,'What is tedious about the geometry?', 'So if you go')
clip('9860',106,'Is the old graphics demo perfect?', 'So this is')
clip('aac6',31,'What have you been working on?', "It's kind of")
clip('aac6',64,'What comes next in the memory map?', ' This is the start', "for a while. ")
clip('aac6',105,'What would be useful for hardware documentation?', 'So what i')
clip('aac6',117,'Was the source always split up like that?', 'So I wonder')
clip('afa4',28,'Time to try it?', 'How are we doing? How are we doing? Will')
clip('afa4',34,'What did you call that vector?', 'You want to do dx')
clip('afa4',36,'Why is the object sitting still?', 'What was this', 'Done. Done. ')
clip('afa4',37,'Are we finished with this one?', 'So, n', 'address P. ')
clip('afa4',39,'Did you find the ODE?', 'Big O?')
clip('afa4',48,'Ask me about my PC.', 'I switched')
clip('d66c',29,'Give me a question about optics.', 'you can you can')
clip('d66c',35,'What happens when you adjust the feedback?', "Let's ask")
clip('d66c',40,'What materials went into the machine?', 'And I had big')
clip('d66c',41,'Why put springs in there?', 'Once I worked')
clip('d66c',42,'What drove the motors?', 'It had a computer')
clip('e494',147,'How do you lay out a file?', 'And then when')
clip('e494',149,'What did the first read show?', 'Hey, you')
clip('e494',152,'What would you test with?', 'Save file')
clip('e494',163,'How do we save the menu?', "Let's get rid")
clip('e494',177,'Is the work safe in RAM?', 'Okay, so le')
clip('e494',192,'How should I lay out the icons?', 'Okay, so we just', 'One, two, three, four. ')
clip('e494',196,'How can I tell which copy I booted in the demo?', 'Uh-oh')

for line in (HERE/'excerpts.tsv').read_text().splitlines():
    k,i,j,n,q=line.split('\t')
    src=streams[k]
    seg=src['segments'][int(i)]
    sentences=re.split(r'(?<=[.?!])\s+',seg['text'].strip())
    answer=' '.join(sentences[int(j):])[:int(n)]
    add('conversation',k,q,answer.replace('Temple OS','TempleOS'),start=seg['start'],end=seg['end'],segment=int(i))

def clean(text):
    text=re.sub(r'\$(?:LK|TX|BT|MA)[^,$]*,"([^"$]*)"[^$]*\$',r'\1',text)
    text=re.sub(r'\$[^$\n]*\$', '',text)
    return ' '.join(text.strip(' *>\n').split())

with tempfile.TemporaryDirectory() as tmp:
    shutil.copy(root/'TempleOS.ISO',tmp)
    subprocess.run([sys.executable,root/'source/extract.py'],cwd=tmp,check=True)
    docs=Path(tmp)/'T/Doc'
    for name in '''Welcome CmdLineOverview HolyC MultiCore RedSea DolDocOverview
        TimeJiffy AutoComplete CompilerOverview MemOverview Tips FileUtils
        GraphicsOverview Windows FileMgr Snd KeyDev Menus Profiler Sprite
        Print HelpSystem Customize ScopingLinkage PreProcessor InFile TimeDate
        CharOverview GuideLines Strategy Reliability TimeHPET DbgOverview'''.split():
        text=(docs/(name+'.DD')).read_bytes().split(b'\0')[0].decode('ascii','ignore')
        passages=[]
        for raw in text.split('\n\n'):
            t=clean(raw)
            if 69<=len(t)<=310 and t[-1] in '.?!' and '$' not in t and 'http' not in t and t not in passages:
                passages.append(t)
        for t in passages[:2]:
            add('doc',name+'.DD','What does the TempleOS manual say in '+name+'.DD about '+ ' '.join(t.split()[:5])+'?',t)
    for line in (HERE/'dialogue.txt').read_text().splitlines():
        if not line: continue
        name,q,a=line.split('|')
        if name not in ('Style','Identity','Project'):
            assert (docs/(name+'.DD')).exists(),name
        add('dialogue',name,q,a.replace(r'}\nHello;\n','}\nHello;\n'))

from filters import check_identity
check_identity([json.dumps(r) for r in rows])
with (work/'examples.jsonl').open('w') as f:
    for row in rows: print(json.dumps(row),file=f)
print(Counter(r['kind'] for r in rows))
