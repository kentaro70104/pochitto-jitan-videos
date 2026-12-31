#!/usr/bin/env python3
"""使い方（blacksmith/ で実行）
  python3 kit/build.py preview 02   各場面の後半の1枚を episodes/02/work/sheet_*.jpg に並べる
  python3 kit/build.py render 02    全編を書き出し、音を付けて episodes/02/blacksmith-02.mp4 を作る
"""
import sys,os,json,base64,subprocess,glob
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));FPS=30
CH=next((p for p in('/usr/bin/google-chrome','/usr/bin/chromium')if os.path.exists(p)),None)
def page(p,ep):
    b=p.chromium.launch(executable_path=CH,args=['--allow-file-access-from-files']);pg=b.new_page(viewport=dict(width=1080,height=1920))
    pg.goto('file://'+HERE+'/frame.html');pg.evaluate("Promise.all([document.fonts.load('80px Anton'),document.fonts.load('900 80px \"Noto Sans CJK JP\"')])")
    pg.add_script_tag(content=open(ep+'/ep.js').read());return pg,pg.evaluate('setup(EPISODE)')
shot=lambda pg,t:base64.b64decode(pg.evaluate("t=>{draw(t);return c.toDataURL('image/jpeg',.93)}",t).split(',')[1])
def seg(a):
    ep,ids=a
    with sync_playwright() as p:
        pg,tl=page(p,ep)
        for i in ids:
            x,z=round(tl['cuts'][i]*FPS),round(tl['cuts'][i+1]*FPS);w=f'{ep}/work/t{i}.mp4'
            q=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate {FPS} -i - -vf format=yuv420p -c:v libx264 -crf 18 -preset veryfast -threads 1 {w}'.split(),stdin=subprocess.PIPE)
            for n in range(x,z):q.stdin.write(shot(pg,n/FPS))
            q.stdin.close();assert q.wait()==0;os.rename(w,f'{ep}/work/p{i:02d}.mp4')
def main():
    mode,no=sys.argv[1:3];ep=os.path.abspath(f'{HERE}/../episodes/{no}');os.makedirs(ep+'/work',exist_ok=True)
    with sync_playwright() as p:
        pg,tl=page(p,ep);json.dump(tl,open(ep+'/work/timeline.json','w'));print('長さ',round(tl['dur'],1),'秒 /',len(tl['cuts'])-1,'場面')
        if mode=='preview':
            from PIL import Image;import io
            for f in glob.glob(ep+'/work/sheet_*.jpg'):os.remove(f)
            c=tl['cuts'];im=[Image.open(io.BytesIO(shot(pg,a+(b-a)*.88-.05))).resize((432,768)) for a,b in zip(c,c[1:])]
            for k in range(0,len(im),8):
                s=Image.new('RGB',(4*432,2*768))
                for i,x in enumerate(im[k:k+8]):s.paste(x,(i%4*432,i//4*768))
                s.save(f'{ep}/work/sheet_{k//8+1}.jpg',quality=90)
            print('\n'.join(sorted(glob.glob(ep+'/work/sheet_*.jpg'))));return
    n=len(tl['cuts'])-1
    for f in glob.glob(ep+'/work/p*.mp4'):os.remove(f)
    with ProcessPoolExecutor(2) as ex:list(ex.map(seg,[(ep,list(range(k,n,2)))for k in(0,1)]))
    subprocess.check_call([sys.executable,HERE+'/audio.py',ep+'/work'])
    open(ep+'/work/l.txt','w').write(''.join(f"file 'p{i:02d}.mp4'\n"for i in range(n)))
    out=f'{ep}/blacksmith-{no}.mp4'
    subprocess.check_call(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',ep+'/work/l.txt','-i',ep+'/work/a.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',out])
    print(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration','-of','csv',out],text=True),out,os.path.getsize(out)//1024,'KB')
if __name__=='__main__':main()
