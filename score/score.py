# The score of the premiere, written and played by this file. D minor, 84 to the minute, eight bars that go round; the end is D major.
import numpy as np, subprocess, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100;BPM=84;BEAT=60/BPM;BAR=4*BEAT;LOOP=8*BAR;NL=int(round(LOOP*SR));rng=np.random.default_rng(7)
f=lambda m:440*2**((m-69)/12)
N=dict(C=0,Db=1,D=2,Eb=3,E=4,F=5,Gb=6,G=7,Ab=8,A=9,Bb=10,B=11)
def n(s):return N[s[:-1]]+12*(int(s[-1])+1)
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo/(SR/2),min(.99,hi/(SR/2))],'band',output='sos'),x,axis=0)
def lp(x,c,o=2):return sosfilt(butter(o,min(.99,c/(SR/2)),'low',output='sos'),x,axis=0)
def hp(x,c,o=2):return sosfilt(butter(o,c/(SR/2),'high',output='sos'),x,axis=0)
def env(L,a,r,pw=1.):
    t=np.arange(L);e=np.ones(L);a=max(1,int(a*SR));r=max(1,int(r*SR));e[:a]=np.sin(np.linspace(0,np.pi/2,min(a,L)))[:L]**2 if a<=L else np.linspace(0,1,L);e[-r:]*=np.cos(np.linspace(0,np.pi/2,min(r,L)))[-r:]**2 if r<=L else 1;return e**pw
def hall(sec=3.4,pre=.026,bright=5200):
    L=int(sec*SR);t=np.arange(L)/SR;out=np.zeros((L+int(pre*SR),2))
    for c in range(2):
        w=rng.standard_normal(L);low=lp(w,900)*np.exp(-t*2.0);mid=bp(w,900,bright)*np.exp(-t*3.0);hi=hp(w,bright)*np.exp(-t*7.5)*.4;x=low*1.1+mid+hi;x[:int(.012*SR)]*=np.linspace(0,1,int(.012*SR));out[int(pre*SR):,c]=x
    for k in range(9):
        d=int((.011+.013*k+.004*rng.random())*SR);out[d,k%2]+=6*(.8**k)
    return out/np.sqrt((out**2).sum(0))
IR=hall()
def wet(x,m,dry=1.):
    y=np.zeros((len(x)+len(IR),2));y[:len(x)]=x*dry
    for c in range(2):y[:len(x)+len(IR)-1,c]+=m*fftconvolve(x[:,c],IR[:,c])
    return y
def add(b,x,at,g=1.,pan=0.):
    i=int(at*SR);j=min(len(b),i+len(x))
    if i>=len(b):return
    if x.ndim==1:x=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*1.2
    b[i:j]+=x[:j-i]*g
def saw(fr,L,ph):
    t=np.arange(L)/SR;y=np.zeros(L);k=1
    while fr*k<7000 and k<44:y+=np.sin(2*np.pi*fr*k*t+ph*k)/k;k+=1
    return y*.6
def strings(m,dur,cut=1500,a=.7,r=1.1,vo=5):
    L=int((dur+r)*SR);o=np.zeros((L,2));t=np.arange(L)/SR
    for v in range(vo):
        d=(v-(vo-1)/2)*.0032+rng.normal(0,.0008);vib=1+.0028*np.sin(2*np.pi*(5.1+.25*v)*t+rng.random()*6)*np.minimum(1,t/1.2);ph=np.cumsum(f(m)*(1+d)*vib)*2*np.pi/SR+rng.random()*6;y=np.zeros(L);k=1
        while f(m)*k<min(6500,cut*4) and k<34:y+=np.sin(ph*k+k*.3)/k/(1+(f(m)*k/cut)**2);k+=1
        p=(v/(vo-1)*2-1)*.7;o[:,0]+=y*np.cos((p+1)*np.pi/4);o[:,1]+=y*np.sin((p+1)*np.pi/4)
    bow=bp(rng.standard_normal(L),1800,5200)*.012;o+=bow[:,None];return o/vo*env(L,a,r)[:,None]
def felt(m,vel=.7,dur=3.2):
    L=int(dur*SR);t=np.arange(L)/SR;F=f(m);B=.00035;y=np.zeros(L)
    for k in range(1,16):
        fk=F*k*np.sqrt(1+B*k*k)
        if fk>7500:break
        am=np.exp(-.42*(k-1)*(1.25-.45*vel))/k**.35;dec=(1.1+F/420)*(1+.32*(k-1));y+=am*(.72*np.exp(-t*dec)+.28*np.exp(-t*dec*.28))*(np.sin(2*np.pi*fk*t)+.6*np.sin(2*np.pi*fk*1.0009*t+.7))
    th=lp(rng.standard_normal(int(.05*SR)),520)*np.exp(-np.arange(int(.05*SR))/SR*75);y[:len(th)]+=th*.55*vel;y[:60]*=np.linspace(0,1,60);y*=np.minimum(1,(L-np.arange(L))/(.3*SR));return lp(y,1500+3600*vel)*vel*.5
def low(m,dur,a=.02,r=.25):
    L=int((dur+r)*SR);t=np.arange(L)/SR;F=f(m);y=np.sin(2*np.pi*F*t)+.42*np.sin(4*np.pi*F*t+.4)+.2*np.sin(6*np.pi*F*t+1);return np.tanh(y*1.2)*env(L,a,r)
def spic(m,vel=.6,dur=.24):
    L=int((dur+.16)*SR);y=saw(f(m),L,rng.random()*6)+saw(f(m)*1.004,L,2.);t=np.arange(L)/SR;return lp(y,700+2100*vel)*np.exp(-t*8.5)*np.minimum(1,t/.012)*vel
def taiko(F=62,vel=1.,L=2.2):
    t=np.arange(int(L*SR))/SR;ph=2*np.pi*np.cumsum(F*(1+1.5*np.exp(-t*34)))/SR;y=np.sin(ph)*np.exp(-t*3.6)+.45*np.sin(ph*1.59)*np.exp(-t*8);y+=bp(rng.standard_normal(len(t)),180,1500)*np.exp(-t*46)*.9;return np.tanh(y*1.4)*vel
def tick(vel=.4,c=7600):
    t=np.arange(int(.09*SR))/SR;return hp(rng.standard_normal(len(t)),c)*np.exp(-t*85)*vel
def brass(m,dur,vel=1.,swell=.35):
    L=int((dur+1.0)*SR);t=np.arange(L)/SR;y=np.zeros(L);o=np.minimum(1,t/swell)
    for d in(-.004,0,.0045):
        F=f(m)*(1+d);ph=2*np.pi*F*t+rng.random()*6
        for k in range(1,26):
            if F*k>5200:break
            y+=np.sin(ph*k)*k**-.75*np.exp(-((F*k)/(260+1500*vel*o))**1.15)
    return np.tanh(y*.55)*env(L,swell*.6,.9)
def loop(fn,m,dry=1.):
    b=np.zeros((NL*2+SR,2));[fn(b,k*LOOP) for k in(0,1)];y=wet(b,m,dry);y=np.concatenate([y,np.zeros((max(0,NL*2-len(y)),2))]);tail=y[NL*2:NL*2+NL];o=y[NL:NL*2].copy();o[:len(tail)]+=0*tail;return o
CH=[(('D2','A2'),('D3','A3','E4','F4')),(('Bb1','F2'),('D3','A3','D4','F4')),(('F2','C3'),('C3','A3','C4','G4')),(('C2','G2'),('D3','G3','C4','E4')),(('G1','D2'),('D3','Bb3','D4','F4')),(('F2','A2'),('D3','A3','D4','A4')),(('Bb1','F2'),('F3','Bb3','D4','F4')),(('A1','E2'),('E3','A3','D4','E4'))]
def pad(b,t0):
    for i,(lo,hi) in enumerate(CH):
        for j,x in enumerate(lo):add(b,strings(n(x),BAR*1.02,620,.9,1.3),t0+i*BAR,.34)
        for x in hi:add(b,strings(n(x),BAR*1.02,1150,1.1,1.5),t0+i*BAR,.17)
    top=['A5','F5','G5','E5','D5','F5','D5','E5']
    for i,x in enumerate(top):add(b,strings(n(x)-(0),BAR*.98,2300,1.5,1.7),t0+i*BAR,.055)
MEL=[(0,'A4',.62),(1.5,'D5',.7),(2,'E5',.74),(3,'F5',.8),(4,'D5',.66),(6,'A4',.5),(7,'C5',.55),(8,'C5',.66),(9.5,'F5',.72),(10,'G5',.8),(11,'A5',.84),(12,'G5',.7),(14,'E5',.56),(15,'D5',.5),(16,'Bb4',.62),(17.5,'D5',.68),(18,'F5',.76),(19,'G5',.8),(20,'A5',.86),(22,'F5',.6),(23,'E5',.56),(24,'D5',.7),(25.5,'F5',.7),(26,'Bb5',.82),(27,'A5',.78),(28,'E5',.72),(30,'A4',.5),(31,'G4',.45)]
def piano(b,t0):
    for q,x,v in MEL:add(b,felt(n(x),v,4.),t0+q*BEAT+rng.normal(0,.006),.52,.14)
    for i,(lo,hi) in enumerate(CH):
        a=[n(lo[0])+12,n(hi[0]),n(hi[1]),n(hi[2]),n(hi[3]),n(hi[2]),n(hi[1]),n(hi[2])]
        for k,m in enumerate(a):add(b,felt(m,.34+.10*(k==0)+.03*(k%2),2.8),t0+i*BAR+k*BEAT/2+rng.normal(0,.007),.40,-.25+.06*k)
def pulse(b,t0):
    for i,(lo,hi) in enumerate(CH):
        r=n(lo[0])+12
        for k in range(8):add(b,spic([r,r,r+12,r,r+7,r,r+12,r+7][k],.42+.2*(k%4==0)),t0+i*BAR+k*BEAT/2,.36,-.3 if k%2 else .3)
        add(b,low(n(lo[0]),BAR*.9,.05,.5),t0+i*BAR,.20)
        for k,v in((0,.62),(.42,.34),(2,.5),(2.42,.28)):add(b,taiko(46,v,.9),t0+i*BAR+k*BEAT,.34)
def drums(b,t0):
    for i,(lo,hi) in enumerate(CH):
        for k,v,F in((0,1.,58),(.75,.42,84),(1.5,.62,70),(2,.86,58),(2.75,.46,84),(3,.5,76),(3.5,.7,66)):add(b,taiko(F,v,1.6),t0+i*BAR+k*BEAT,.52,(-.35 if F>75 else .12))
        for k in range(16):add(b,tick(.16+.16*(k%4==2)+.05*(k%2==0)),t0+i*BAR+k*BEAT/4,.42,.45 if k%2 else -.45)
        for x,g in((lo[0],.30),(lo[1],.20)):add(b,brass(n(x)+12,BAR*.62,.8,.28),t0+i*BAR,g)
        for k in range(16):add(b,spic([n(hi[1]),n(hi[2]),n(hi[3]),n(hi[2])][k%4]+(12 if k%8>3 else 0),.5+.25*(k%4==0),.13),t0+i*BAR+k*BEAT/4,.20,.4 if k%2 else -.4)
        add(b,low(n(lo[0]),BAR*.92,.02,.3),t0+i*BAR,.24)
def one(fn,L,m=.4,dry=1.):b=np.zeros((int(L*SR),2));fn(b);y=wet(b,m,dry);k=int((L+1.8)*SR);y=y[:k];y[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))[:,None]**2;return y
def velvet(b,L=3.4,up=True):
    t=np.arange(int(L*SR))/SR;u=t/L;sh=np.sin(np.pi*np.clip(u,0,1)**.62)**1.6
    for c in range(2):
        w=rng.standard_normal(len(t));y=np.zeros(len(t));m=1+.55*np.sin(2*np.pi*(3.1+c*.4)*t+3*np.sin(2*np.pi*.8*t));y=bp(w,140,900)*.9*m+bp(w,900,3800)*.34*(1+.6*np.sin(2*np.pi*9.3*t+c))*sh+lp(rng.standard_normal(len(t)),120)*1.4;b[:len(t),c]+=y*sh*.30
    rat=np.cumsum(rng.exponential(.055,60))
    for q in rat[rat<L-.3]:add(b,bp(rng.standard_normal(int(.03*SR)),2400,6000)*np.exp(-np.arange(int(.03*SR))/SR*190),q,.10*np.sin(np.pi*q/L),rng.uniform(-.8,.8))
def reveal(b):
    L=int(2.3*SR);t=np.arange(L)/SR;w=rng.standard_normal(L)
    for c in range(2):
        y=np.zeros(L)
        for k in range(12):F=f(n('D4')+[0,7,12,14,19,24,26,31,36,38,43,48][k]);y+=np.sin(2*np.pi*F*(1+.001*c)*t+k*2+c)*np.clip((t-.1*k)/1.1,0,1)**2*(.9**k)
        b[:L,c]+=y*.035+bp(w,1200,6500)*(t/2.3)**3*.16
    add(b,taiko(40,1.,3.2),2.3,1.0);add(b,taiko(66,.7,2.),2.3,.5)
    for x,g in(('D2',.6),('A2',.4),('D3',.34),('F3',.2)):add(b,brass(n(x),2.4,.9,.10),2.3,g*.8)
def bloom(b):
    L=int(1.7*SR);t=np.arange(L)/SR;w=rng.standard_normal((L,2));b[:L]+=bp(w,500,5200)*((t/1.7)**3.2)[:,None]*.30
    for x in('D3','A3','E4','F4','A4','D5'):s=strings(n(x),1.7,2100,1.5,.1);add(b,s*np.linspace(0,1,len(s))[:,None]**2,0,.30)
    add(b,taiko(44,.9,2.6),1.7,.85)
    for k,x in enumerate(('D4','A4','D5','E5','A5','D6')):add(b,felt(n(x),.8,4.),1.7+.018*k,.5,(k-2.5)*.2)
def hit(r):
    def g(b):
        add(b,taiko(48,1.,2.4),0,.95);add(b,taiko(78,.7,1.6),.012,.5);add(b,bp(rng.standard_normal(int(.7*SR)),900,7000)*np.exp(-np.arange(int(.7*SR))/SR*7),0,.14)
        for x,q in((r,.8),(r+7,.5),(r+12,.42)):add(b,brass(x,1.5,1.15,.07),0,q*.62)
    return g
def final(b):
    add(b,taiko(42,1.,3.4),0,1.);add(b,taiko(63,.8,2.4),0,.6)
    for x,g in(('D2',.6),('A2',.42),('D3',.36),('Gb3',.26),('A3',.24)):add(b,brass(n(x),3.4,.9,.16),0,g*.75)
    for x in('D3','A3','D4','Gb4','A4','D5','Gb5','A5'):add(b,strings(n(x),5.4,1900,.35,2.8),0,.24)
    for k,x in enumerate(('D4','Gb4','A4','D5','Gb5','A5','D6')):add(b,felt(n(x),.62,5.),.9+.17*k,.42,(k-3)*.18)
def projector():
    T=4.;L=int(T*SR);b=np.zeros((L*2,2));r=24
    for k in range(int(T*2*r)):
        g=.75+.25*np.sin(k*np.pi/2);c=bp(rng.standard_normal(int(.016*SR)),900,4200)*np.exp(-np.arange(int(.016*SR))/SR*330);add(b,c,k/r,.5*g,-.1);add(b,c[::-1]*.5,k/r+.019,.22*g,.16)
    t=np.arange(L*2)/SR;h=sum(np.sin(2*np.pi*F*t+i)*a for i,(F,a) in enumerate(((48,.10),(96,.06),(144,.035),(216,.02))));w=bp(rng.standard_normal(L*2),240,1300)*.05;b+=(h+w)[:,None];y=wet(b,.22,.8);return y[L:L*2]
def save(name,y,peak,loopd=False,rate='96k'):
    y=hp(y,26);y=y/np.abs(y).max()*peak
    if loopd:k=int(.25*SR);y=np.concatenate([y[-k:],y,y[:k]])
    y=np.tanh(y*1.02)/np.tanh(1.02);p=(np.clip(y,-1,1)*32767).astype('<i2').tobytes();o=f'/home/claude/portfolio-/public/premiere/sound/{name}.mp3';subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a',rate,o],input=p,check=True)
    r=20*np.log10(np.sqrt((y**2).mean())+1e-9);print(f'{name:10s} {len(y)/SR:6.2f}s rms {r:6.1f} dB peak {np.abs(y).max():.2f}',flush=True);return y
if __name__=='__main__':
    import os;os.makedirs('/home/claude/portfolio-/public/premiere/sound',exist_ok=True);print('loop',LOOP)
    S={};S['pad']=save('pad',loop(pad,.55,.7),.62,True);S['piano']=save('piano',loop(piano,.42),.72,True);S['pulse']=save('pulse',loop(pulse,.30),.70,True);S['drums']=save('drums',loop(drums,.32),.86,True,'112k')
    save('projector',projector(),.5,True,'64k')
    S['open']=save('open',one(lambda b:velvet(b),3.6,.35),.8);S['name']=save('name',one(reveal,5.6,.55),.92);S['bloom']=save('bloom',one(bloom,5.4,.55),.9)
    for i,x in enumerate(('D2','F2','A1')):S[f'hit{i}']=save(f'hit{i}',one(hit(n(x)),3.,.5),.92)
    S['shut']=save('shut',one(lambda b:velvet(b,2.6),2.8,.35),.75);S['final']=save('final',one(final,8.,.6),.95)
    np.savez('/home/claude/score/s.npz',**S)
