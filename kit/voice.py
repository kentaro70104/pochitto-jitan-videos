import glob,io,os,re,soundfile as sf
from voicevox_core.blocking import Onnxruntime,OpenJtalk,Synthesizer,VoiceModelFile
B=os.environ.get('VV_DIR',os.path.expanduser('~/voicevox'))+'/'
_s=Synthesizer(Onnxruntime.load_once(filename=glob.glob(B+'ort/**/libvoicevox_onnxruntime.so.1.17.3',recursive=True)[0]),OpenJtalk(glob.glob(B+'dic/open_jtalk*')[0]))
with VoiceModelFile.open(B+'0.vvm') as m:_s.load_voice_model(m)
SID=8  # 春日部つむぎ（ノーマル）。変えない
def query(t):return _s.create_audio_query(t,SID)
def kana(t):return query(t).kana.replace("'",'').replace('/',' ').replace('_','')
# この語を含む行だけ、少しゆっくり読む（早口でつぶれやすい語）
HARD=re.compile('ドル|ゼロ|サムイフス|れつ|まん、|ぎょうすう|データ|結合|フォルダ|読み込|開く|手順|表|足して|数式|関数')
def speak(t,base=1.2,hard=1.06,cons=1.5):
    q=query(t);q.speed_scale=hard if HARD.search(t) else base;q.intonation_scale=1.15;q.pre_phoneme_length=.06;q.post_phoneme_length=.07;q.pause_length_scale=.7
    for p in q.accent_phrases:
        for m in p.moras:
            if m.consonant_length and m.consonant in('d','g','b','k','ky','p','r','h','hy','t','ts'):m.consonant_length*=cons
    a,r=sf.read(io.BytesIO(_s.synthesis(q,SID)),dtype='float32');return a,r
