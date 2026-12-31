# The sound of the paper book: a small waltz for music box and plucked strings, and paper that turns and pops.
import sys;sys.path.insert(0,'/home/claude/score')
import numpy as np,subprocess,os,score as S
SR=S.SR;add=S.add;n=S.n;f=S.f;rng=np.random.default_rng(3);BEAT=60/112;BAR=3*BEAT;LOOP=16*BAR;S.LOOP=LOOP;S.NL=int(round(LOOP*SR))
def box(m,v=.6,d=2.6):
    t=np.arange(int(d*SR))/SR;F=f(m);y=sum(a*np.sin(2*np.pi*F*r*t+i)*np.exp(-t*k) for i,(r,a,k) in enumerate(((1,1,2.1),(2.001,.32,3.4),(3.01,.10,5),(5.42,.16,13),(8.9,.06,26))));c=S.hp(rng.standard_normal(int(.012*SR)),3000)*np.linspace(1,0,int(.012*SR));y[:len(c)]+=c*.10;y[:40]*=np.linspace(0,1,40);return y*v*.5
def pizz(m,v=.6,d=1.1):
    F=f(m);N=int(SR/F);L=int(d*SR);b=rng.uniform(-1,1,N);b=np.convolve(b,np.ones(5)/5,'same');y=np.zeros(L);y[:N]=b
    for i in range(N,L):y[i]=.4985*(y[i-N]+y[i-N-1 if i>N else 0])*.993
    t=np.arange(L)/SR;y=S.lp(y,2600)*np.exp(-t*2.2);body=np.sin(2*np.pi*F*t)*np.exp(-t*6)*.35;return (y+body)*v
CH=[('C3',('E4','G4')),('A2',('E4','A4')),('F2',('F4','A4')),('G2',('D4','G4')),('E3',('E4','B4')),('A2',('C4','E4')),('D3',('F4','A4')),('G2',('F4','B4')),('C3',('E4','C5')),('E3',('G4','B4')),('F2',('A4','C5')),('D3',('F4','A4')),('G2',('E4','G4')),('A2',('C4','E4')),('G2',('F4','B4')),('C3',('E4','G4'))]
TOP=[('G5',0,1),('E5',1,.6),('G5',2,.7),('A5',3,1),('C6',5,.8),('A5',6,.9),('F5',7,.6),('A5',8,.7),('G5',9,1),('D5',11,.6),('B5',12,.95),('G5',13,.6),('E5',14,.6),('A5',15,.9),('E5',17,.6),('F5',18,.9),('A5',19,.7),('D6',20,.9),('B5',21,.95),('G5',23,.6),('E6',24,1),('C6',25,.6),('G5',26,.6),('B5',27,.9),('E6',29,.7),('D6',30,.8),('C6',30.5,.6),('A5',31,.7),('F5',32,.6),('A5',33,.9),('F5',34,.6),('D5',35,.6),('G5',36,.95),('E5',37,.6),('C5',38,.6),('E5',39,.7),('A5',40,.8),('C6',41,.8),('B5',42,.95),('D6',43,.7),('F5',44,.6),('E5',45,.9),('G5',46,.6),('C6',47,.9)]
def low(b,t0):
    for i,(r,h) in enumerate(CH):
        add(b,pizz(n(r),.9,1.4),t0+i*BAR,.62)
        for k in(1,2):
            for j,x in enumerate(h):add(b,pizz(n(x),.42),t0+i*BAR+k*BEAT+.004*j,.42,.35 if j else -.35)
def top(b,t0):
    for x,q,v in TOP:add(b,box(n(x),v),t0+q*BEAT+abs(rng.normal(0,.004)),.46,.12)
    for i,(r,h) in enumerate(CH):add(b,box(n(h[0])+12,.22),t0+i*BAR+1.5*BEAT,.34,-.4)
def turn(b,L=1.5):
    t=np.arange(int(L*SR))/SR;u=t/L;e=np.sin(np.pi*u**.7)**2
    for c in range(2):
        w=rng.standard_normal(len(t));b[:len(t),c]+=(S.bp(w,900,7800)*.5+S.bp(w,220,900)*.6)*e*(1+.5*np.sin(2*np.pi*(6+c)*t))*.30
    for q in np.cumsum(rng.exponential(.05,22)):
        if q<L-.2:add(b,S.bp(rng.standard_normal(int(.012*SR)),2600,9000)*np.linspace(1,0,int(.012*SR))**2,q,.28*np.sin(np.pi*q/L),rng.uniform(-.7,.7))
def pops(b):
    for i,q in enumerate(np.sort(rng.uniform(0,.75,7))):
        t=np.arange(int(.12*SR))/SR;y=np.sin(2*np.pi*(190+60*i)*np.exp(-t*9)*t)*np.exp(-t*42)*.8+S.bp(rng.standard_normal(len(t)),700,4200)*np.exp(-t*85)*.7;add(b,y,q,.5,rng.uniform(-.6,.6))
def snipp(b):
    for q in(0,.17):
        L=int(.13*SR);t=np.arange(L)/SR;add(b,S.bp(rng.standard_normal(L),2400,9500)*np.exp(-((t-.05)/.03)**2)*.5,q,.6,-.2);add(b,(np.sin(2*np.pi*3900*t)+.6*np.sin(2*np.pi*6100*t))*np.exp(-t*70),q+.085,.10,.2)
D='/home/claude/portfolio-/public/paper/sound/';os.makedirs(D,exist_ok=True);real=subprocess.run
def run(a,**k):a=[x.replace('/public/premiere/sound/','/public/paper/sound/') if isinstance(x,str) else x for x in a];return real(a,**k)
S.subprocess.run=run;print(LOOP);S.save('low',S.loop(low,.26),.62,True);S.save('top',S.loop(top,.40),.62,True)
for i in range(2):S.save(f'turn{i}',S.one(turn,1.6,.22),.62)
S.save('pop',S.one(pops,1.0,.25),.66,False,'64k');S.save('snip',S.one(snipp,.5,.18),.6,False,'64k')
