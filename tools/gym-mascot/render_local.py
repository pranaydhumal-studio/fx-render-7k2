import subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
W,H,FPS=720,1280,30
segs=[
 ('clips/hook.mp4',0,5,["Want a bigger chest?","Do these three exercises."],3.07),
 ('clips/bench.mp4',3,7,["One. Dumbbell bench press.","Lower slowly, then press up."],3.46),
 ('clips/incline.mp4',0.5,7,["Two. Incline press,","for your upper chest."],2.43),
 ('clips/pushups.mp4',0.5,7,["Three. Push-ups.","Keep your body straight."],2.60),
 ('clips/outro.mp4',3,4,["Follow for your next workout."],1.88),
]
cap_font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',52)
audio_inputs=[]; filters=[]
for i,o in enumerate([400,5400,12400,19400,26400]):
    audio_inputs+=['-i',D+f'voice30-{i}.wav']
    filters.append(f'[{i+1}:a]adelay={o}|{o}[a{i}]')
filters.append('[a0][a1][a2][a3][a4]amix=inputs=5:normalize=0,apad,atrim=0:30[aout]')
enc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-']+audio_inputs+
 ['-filter_complex',';'.join(filters),'-map','0:v','-map','[aout]','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t','30','-movflags','+faststart',D+'gymverse-chest-30s-slate.mp4'],stdin=subprocess.PIPE)
for fname,start,dur,caps,vdur in segs:
    dec=subprocess.Popen(['ffmpeg','-v','error','-ss',str(start),'-i',D+fname,'-t',str(dur),'-vf',f'scale={W}:{H},fps={FPS}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    total=sum(len(c) for c in caps); t0=0.4; windows=[]
    for c in caps:
        d=vdur*len(c)/total; windows.append((t0,t0+d,c)); t0+=d
    for fi in range(int(dur*FPS)):
        raw=dec.stdout.read(W*H*3)
        if len(raw)<W*H*3: raw+=b'\x00'*(W*H*3-len(raw))
        a=np.frombuffer(raw,dtype=np.uint8).reshape(H,W,3).astype(float)
        r,g,b=a[:,:,0],a[:,:,1],a[:,:,2]; mn=a.min(2); mx=a.max(2)
        bg=(mn>198)&((mx-mn)<28)
        a[bg]=217
        blue=(b>r+70)&(b>g+30)&(b>90)&~bg  # blue bench -> neutral dark grey
        lum=(0.299*r+0.587*g+0.114*b)*0.75
        a[blue]=np.stack([lum,lum,lum],axis=2)[blue]
        img=Image.fromarray(a.astype(np.uint8))
        t=fi/FPS
        for s,e,c in windows:
            if s<=t<e:
                d=ImageDraw.Draw(img); f=cap_font
                while d.textlength(c,font=f)>W-60:
                    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',f.size-4)
                d.text((W//2,H-150),c,font=f,fill=(255,255,255),anchor='mm',stroke_width=6,stroke_fill=(0,0,0))
        enc.stdin.write(np.array(img).tobytes())
    dec.wait(); print(fname,'done',flush=True)
enc.stdin.close(); enc.wait(); print('exit',enc.returncode)
