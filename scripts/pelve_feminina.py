"""Campo de deslocamento da pelve feminina (protótipo em Python; a versão usada
no atlas está em src/three/pelveFeminina.js e deve ficar igual a esta)."""
import numpy as np
ACET = np.array([0.078, 0.822, 0.092])
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def g(x,c,s): return np.exp(-((x-c)/s)**2/2)
def deslocar(P):
    x,y,z=P[:,0],P[:,1],P[:,2]; s=np.sign(x); ax=np.abs(x)
    acet=np.stack([s*ACET[0],np.full_like(x,ACET[1]),np.full_like(x,ACET[2])],1)
    d2=((P-acet)**2).sum(1)
    mask=1-np.exp(-d2/(2*0.032**2))
    lado=ss(0.0,0.03,ax)*(1-ss(0.085,0.105,ax))
    dx=np.zeros_like(x); dy=np.zeros_like(x); dz=np.zeros_like(x)
    # abertura superior mais larga (estreito superior oval transverso)
    dx+=0.013*g(y,0.875,0.032)*lado
    # ângulo subpúbico maior: ramos isquiopúbicos e túberes isquiáticos afastados
    dx+=0.024*g(y,0.768,0.026)*ss(0.004,0.055,ax)*(1-ss(0.075,0.095,ax))
    # espinhas isquiáticas afastadas (estreito médio)
    dx+=0.009*g(y,0.80,0.022)*ss(0.02,0.05,ax)*(1-ss(0.07,0.09,ax))*ss(0.10,0.06,z)
    # sacro mais largo e mais curto
    sac=ss(0.10,0.075,z)*g(y,0.86,0.045)*(1-ss(0.06,0.08,ax))
    dx+=x*0.14*sac
    dy+=-(y-0.86)*0.06*sac
    # cóccix e ápice do sacro para trás (estreito inferior maior)
    dz+=-0.007*g(y,0.80,0.022)*ss(0.06,0.035,z)*(1-ss(0.02,0.04,ax))
    # asas do ílio mais abertas
    dx+=0.013*ss(0.90,0.96,y)*ss(0.05,0.12,ax)
    k=0.0 + mask*ss(0.70,0.74,y)*(1-ss(0.99,1.03,y))
    return P+np.stack([dx*s,dy,dz],1)*k[:,None]
