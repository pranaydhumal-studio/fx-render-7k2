import subprocess, numpy as np
from PIL import Image, ImageDraw
D='/home/hatch/workspace/gym-channel/mascot/'
W,H,FPS=720,1280,30
dec=subprocess.Popen(['ffmpeg','-v','error','-i',D+'gymverse-chest-8s.mp4','-vf',f'scale={W}:{H},fps={FPS}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',D+'gymverse-chest-8s.mp4','-map','0:v','-map','1:a?','-c:v','libx264','-crf','18','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',D+'gymverse-chest-8s-skinchar.mp4'],stdin=subprocess.PIPE)
palette=np.array([[116,74,48],[146,96,62],[176,120,80],[204,148,102],[230,180,134]],dtype=float)
poly=Image.new('L',(W,H),0); ImageDraw.Draw(poly).polygon([(190,640),(540,640),(540,880),(190,880)],fill=255)
shorts=np.array(poly)>0
n=0
while True:
    raw=dec.stdout.read(W*H*3)
    if len(raw)<W*H*3: break
    a=np.frombuffer(raw,dtype=np.uint8).reshape(H,W,3).astype(float)
    r,g,b=a[:,:,0],a[:,:,1],a[:,:,2]; val=a.max(2)
    eyes=(r>150)&(g>80)&(g<190)&(b<110)
    skin=(b>r+55)&(g>r+5)&(val<195)&~eyes
    col=palette[np.clip((val/42).astype(int),0,4)]
    a[skin]=col[skin]
    a[shorts&skin]=[18,18,18]
    enc.stdin.write(a.astype(np.uint8).tobytes()); n+=1
dec.wait(); enc.stdin.close(); enc.wait(); print(n,'frames exit',enc.returncode)
