import json,subprocess,sys,os
FF=os.environ['FF']; A='audio/'
silent,meta,out=sys.argv[1:4]
m=json.load(open(meta)); dur=m['dur']; sfx=m['sfx']
ins=['-i',silent,'-stream_loop','-1','-i',A+'background-music.mp3']
for s in sfx: ins+=['-i',A+s[1]]
fc=[f"[1:a]atrim=0:{dur},volume=0.22,afade=t=in:st=0:d=0.6,afade=t=out:st={dur-0.9}:d=0.9[mus]"]
labs=['[mus]']
for i,(t,f,v) in enumerate(sfx):
    ms=int(t*1000); fc.append(f"[{i+2}:a]volume={v},adelay={ms}|{ms}[s{i}]"); labs.append(f"[s{i}]")
fc.append(''.join(labs)+f"amix=inputs={len(labs)}:normalize=0:duration=first,alimiter=limit=0.9,atrim=0:{dur}[a]")
cmd=[FF,'-y','-loglevel','error']+ins+['-filter_complex',';'.join(fc),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-ar','44100','-t',str(dur),'-movflags','+faststart',out]
subprocess.run(cmd,check=True); print('muxed',out)
