"""Baked true 3D smooth-union frames for the two-material sphere collision.
Ray-intersect the implicit surface, calculate its normal, and light it with
the same studio softboxes as the standalone spheres.
"""
from pathlib import Path
import numpy as np
from PIL import Image

W,H=760,532
X=(np.arange(W)+.5-W/2)*4.08/W
Y=-(np.arange(H)+.5-H/2)*4.08/W
x,y=np.meshgrid(X,Y)
OUT=Path(__file__).resolve().parent.parent/'public'/'editorial'
def unit(a):
    a=np.asarray(a);return a/np.linalg.norm(a)
def lin(c):
    c=np.asarray(c);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(c):
    c=np.maximum(c,0);return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
def tone(c):
    return np.clip((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0,1)
def dot(a,b):return np.einsum('ijk,k->ij',a,b)
red=lin([.63,.023,.10]);rose=lin([.83,.48,.57])
neutral=np.array([1.,.95,.92]);warm=np.array([.98,.46,.36]);pink=np.array([.68,.14,.24])
for frame in range(17):
    t=frame/16
    eased=t*t*(3-2*t)
    center=.91*(1-t)
    radius=1+.24*eased
    k=.08+.49*np.sin(np.pi*t)
    a=(x+center)**2+y*y;b=(x-center)**2+y*y
    def distances(z):
        d1=np.sqrt(a+z*z)-radius;d2=np.sqrt(b+z*z)-radius
        f=np.clip(.5+.5*(d2-d1)/k,0,1)
        return d1,d2,f,d2*(1-f)+d1*f-k*f*(1-f)
    _,_,_,edge=distances(0)
    alpha=np.clip(.5-edge*(W/4.08),0,1)
    lo=np.zeros_like(x);hi=np.full_like(x,1.62)
    for _ in range(16):
        m=(lo+hi)*.5;_,_,_,sd=distances(m);inside=sd<0
        lo=np.where(inside,m,lo);hi=np.where(inside,hi,m)
    z=(lo+hi)*.5
    d1,d2,h,_=distances(z)
    n1=np.stack([x+center,y,z],axis=-1)/np.maximum((d1+radius)[...,None],1e-7)
    n2=np.stack([x-center,y,z],axis=-1)/np.maximum((d2+radius)[...,None],1e-7)
    normal=n1*h[...,None]+n2*(1-h[...,None])
    normal/=np.maximum(np.linalg.norm(normal,axis=-1)[...,None],1e-7)
    nz=np.maximum(normal[...,2],0)
    reflection=2*nz[...,None]*normal-np.array([0,0,1])
    def softbox(direction,width,height,exponent=5):
        light=unit(direction);tangent=unit(np.cross([0,1,0],light));vertical=np.cross(light,tangent)
        facing=np.maximum(dot(reflection,light),0);u=dot(reflection,tangent);vv=dot(reflection,vertical)
        return np.exp(-.5*((np.abs(u)/width)**exponent+(np.abs(vv)/height)**exponent))*facing**2
    def soft(direction,sharpness=8):return np.maximum(dot(reflection,unit(direction)),0)**sharpness
    def diffuse(direction):return np.maximum(dot(normal,unit(direction)),0)
    key=softbox([-.65,.68,.50],.225,.45,7)
    left_fill=soft([-1,.12,.48],6)
    strip=softbox([.9,.12,.32],.075,.36,6)
    top_fill=softbox([.18,1,.22],.40,.13,5)
    lower=softbox([.22,-.9,.18],.57,.13,4)
    rim=soft([.62,.16,-.74],9)
    broad=soft([-.4,.76,.47],2.4)
    fresnel=(1-nz)**3.6
    illum=.045+.92*diffuse([-.6,.7,.55])+.09*diffuse([.9,.15,.3])+.035*diffuse([.1,-1,.5])
    norm_r=radius+k*.25
    sx=x/norm_r;sy=y/norm_r;sz=z/norm_r
    seam=sx*.84+sy*.48+.22*np.sin(sy*5.2+sz*3.1)+.06*np.sin(sz*11-sx*4)
    marble=np.clip((seam+.025)/.05,0,1);marble=marble*marble*(3-2*marble)
    blend=np.clip((t-.26)/.74,0,1);blend=blend*blend*(3-2*blend)
    fraction=(1-h)*(1-blend)+marble*blend
    base=red*(1-fraction[...,None])+rose*fraction[...,None]
    metal=(.27*(1-fraction)+.52*fraction)*(1-blend)+.38*blend
    diffuse_rgb=base*illum[...,None]*(1-metal[...,None]*.35)
    reflected=base*(.055+.26*broad[...,None]+.13*left_fill[...,None])
    reflected+=(key*.84+top_fill*.32+strip*.62)[...,None]*neutral*(.64+metal[...,None]*.56)
    reflected+=left_fill[...,None]*np.array([.16,.035,.048])
    reflected+=lower[...,None]*pink*.23
    reflected+=rim[...,None]*warm*.26
    reflected+=fresnel[...,None]*(.095*warm+.20*base)
    rgb=np.clip(srgb(tone(diffuse_rgb+reflected)),0,1)
    out=np.concatenate([rgb*255,alpha[...,None]*255],axis=-1).astype(np.uint8)
    Image.fromarray(out,'RGBA').resize((640,448),Image.Resampling.LANCZOS).save(OUT/f'fusion-merge-{frame:02d}.webp',quality=89,method=4)
    print('merge frame',frame,flush=True)
