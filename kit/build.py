"""使い方（動画ごとの作業フォルダで実行。scenes_h.js / lines_h.txt などを置いておく）
  python3 KIT/build.py readings h|v          読みをカナで表示（誤読の確認）
  python3 KIT/build.py preview  h|v          録音し、全セリフの静止画を preview_h.jpg に並べる
  python3 KIT/build.py render   h|v out.mp4  書き出し
  python3 KIT/build.py thumb    thumb.html thumbnail.png
  python3 KIT/build.py check    out.mp4      長さ・音量・映像の確認、frames_*.jpg を作成
"""
import sys,os,json,shutil,subprocess,glob
KIT=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,KIT)
CH=next(p for p in ['/usr/bin/google-chrome','/usr/bin/chromium',*glob.glob(os.path.expanduser('~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome')),*glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')] if os.path.exists(p))
def size(k):return dict(width=1920,height=1080) if k=='h' else dict(width=1080,height=1920)
def page(p,k):
    b=p.chromium.launch(executable_path=CH,args=['--allow-file-access-from-files']);g=b.new_page(viewport=size(k));err=[];g.on('pageerror',lambda e:err.append(str(e)));g.goto('file://'+os.path.abspath(f'page_{k}.html'))
    if err:raise SystemExit('画面のエラー: '+err[0])
    T=json.load(open(f'time_{k}.json'));g.evaluate('([t,d])=>init(t,d)',[T['lines'],T['dur']]);g.evaluate('document.fonts.ready');g.wait_for_timeout(500);return g,T
def record(k):
    import numpy as np,soundfile as sf
    from voice import speak
    from mix import mix
    from playwright.sync_api import sync_playwright
    s=open(f'{KIT}/frame_{k}.html').read().replace('/*SCENES*/',open(f'scenes_{k}.js').read());open(f'page_{k}.html','w').write(s);shutil.copy(KIT+'/pochi.svg','.')
    R=24000;T=[];buf=[np.zeros(int(.25*R),np.float32)];t=.25;sc=-1;i=0
    for l in open(f'lines_{k}.txt').read().split('\n'):
        if not l.strip():continue
        if l[0]=='#':
            sc+=1;i=0
            if sc:buf.append(np.zeros(int(.22*R),np.float32));t+=.22
            continue
        c,_,sp=l.partition('|');a,_=speak(sp or c);g=.7 if c=='ポチッ！' else .24 if c[-1] in '。！？' else .05
        T.append(dict(s=sc,i=i,cap=c,a=round(t,3),b=round(t+len(a)/R,3)));i+=1;buf+=[a,np.zeros(int(g*R),np.float32)];t+=len(a)/R+int(g*R)/R
    n=int((t+1.6)*30)+1;D=n/30;buf.append(np.zeros(int((D-t)*R)+R,np.float32));v=np.concatenate(buf);v*=.12/np.sqrt((v[np.abs(v)>.01]**2).mean());sf.write(f'narr_{k}.wav',np.tanh(v),R)
    json.dump(dict(lines=T,dur=D,frames=n),open(f'time_{k}.json','w'),ensure_ascii=False)
    with sync_playwright() as p:g,_=page(p,k);press=g.evaluate("EL.filter(q=>q.p).map(q=>q.p)")
    mix(f'narr_{k}.wav',D,press,f'mix_{k}.wav');return D
def part(k,a,e,o):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        g,_=page(p,k);last=None
        f=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','tmp_'+o],stdin=-1)
        for n in range(a,e):
            s=g.evaluate('t=>seek(t)',n/30)
            if s!=last:im=g.screenshot(type='jpeg',quality=92);last=s
            f.stdin.write(im)
        f.stdin.close();assert f.wait()==0;os.rename('tmp_'+o,o)
c=sys.argv[1]
if c=='readings':
    from voice import kana
    for l in open(f'lines_{sys.argv[2]}.txt').read().split('\n'):
        if l and l[0]!='#':print(l,'→',kana(l.split('|')[-1]))
elif c=='preview':
    k=sys.argv[2];D=record(k)
    from playwright.sync_api import sync_playwright
    [os.remove(f) for f in glob.glob('pv_*.jpg')]
    with sync_playwright() as p:
        g,T=page(p,k)
        for i,q in enumerate(T['lines']):g.evaluate('t=>seek(t)',q['b']-.05);g.screenshot(path=f'pv_{i:02d}.jpg',type='jpeg',quality=85)
    n=len(T['lines']);w,h=(4,480) if k=='h' else (7,270)
    subprocess.run(f'ffmpeg -loglevel error -y -i pv_%02d.jpg -vf "scale={h}:-1,tile={w}x{-(-n//w)}" -frames:v 1 preview_{k}.jpg',shell=True,check=True);print(f'preview_{k}.jpg を見る。長さ {D:.1f}秒')
elif c=='part':part(sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5])
elif c=='render':
    k,o=sys.argv[2:4];record(k);T=json.load(open(f'time_{k}.json'));n=T['frames'];h=n//2
    P=[subprocess.Popen([sys.executable,__file__,'part',k,str(a),str(b),f'{k}{j}.mp4']) for j,(a,b) in enumerate([(0,h),(h,n)])];assert not any([p.wait() for p in P])
    open(f'l_{k}.txt','w').write(f'file {k}0.mp4\nfile {k}1.mp4\n')
    subprocess.run(f"ffmpeg -loglevel error -y -f concat -safe 0 -i l_{k}.txt -i mix_{k}.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -t {T['dur']} -movflags +faststart {o}",shell=True,check=True);print(o,T['dur'])
elif c=='thumb':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=CH);g=b.new_page(viewport=dict(width=1280,height=720));g.goto('file://'+os.path.abspath(sys.argv[2]));g.wait_for_timeout(300);g.screenshot(path=sys.argv[3])
elif c=='check':
    o=sys.argv[2];d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o],capture_output=True,text=True).stdout)
    subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration','-of','compact',o])
    e=subprocess.run(['ffmpeg','-hide_banner','-i',o,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;print([l.strip() for l in e.split('\n') if 'I:' in l][-1],'（目標 -14 前後）', os.path.getsize(o)//1024,'KB')
    subprocess.run(f'ffmpeg -loglevel error -y -i {o} -vf "fps={12/d},scale=480:-1,tile=4x3" -frames:v 1 frames_{os.path.basename(o)[:-4]}.jpg',shell=True)
