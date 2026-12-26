"""Render original ray/sphere studio-light material sprites for the scroll scene.
No stock imagery or third-party textures. Alpha is baked for fast canvas draws.
"""
from pathlib import Path
import numpy as np
from PIL import Image

N=960
v=(np.arange(N)+.5-N/2)/(N*.488)
x,y=np.meshgrid(v,-v)
d=x*x+y*y
z=np.sqrt(np.maximum(0,1-d))
normal=np.stack([x,y,z],axis=-1)
reflection=2*z[...,None]*normal-np.array([0,0,1])
alpha=np.clip((1-np.sqrt(d))*N*.488+.5,0,1)
def unit(a):
    a=np.asarray(a,dtype=np.float64);return a/np.linalg.norm(a)
def dot(a,b):return np.einsum('ijk,k->ij',a,b)
def softbox(direction,width,height,exponent=5):
    light=unit(direction)
    tangent=unit(np.cross([0,1,0],light))
    vertical=np.cross(light,tangent)
    facing=np.maximum(dot(reflection,light),0)
    u=dot(reflection,tangent); vv=dot(reflection,vertical)
    return np.exp(-.5*((np.abs(u)/width)**exponent+(np.abs(vv)/height)**exponent))*facing**2
def soft(direction,sharpness=8):
    return np.maximum(dot(reflection,unit(direction)),0)**sharpness
def diffuse(direction):
    return np.maximum(dot(normal,unit(direction)),0)
def srgb_to_linear(c):
    c=np.asarray(c);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def linear_to_srgb(c):
    c=np.maximum(c,0);return np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)
def tone(c):
    # Filmic shoulder retains highlight detail without making the metal chalky.
    return np.clip((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0,1)
red=srgb_to_linear([.63,.023,.10]); rose=srgb_to_linear([.83,.48,.57])
key=softbox([-.65,.68,.50],.225,.45,7)
left_fill=soft([-1,.12,.48],6)
strip=softbox([.9,.12,.32],.075,.36,6)
top_fill=softbox([.18,1,.22],.40,.13,5)
lower=softbox([.22,-.9,.18],.57,.13,4)
rim=soft([.62,.16,-.74],9)
broad=soft([-.4,.76,.47],2.4)
fresnel=(1-z)**3.6
illum=.045+.92*diffuse([-.6,.7,.55])+.09*diffuse([.9,.15,.3])+.035*diffuse([.1,-1,.5])
for name in ("red","rose","merged"):
    if name=="red":base=np.broadcast_to(red,(N,N,3));metal=.27
    elif name=="rose":base=np.broadcast_to(rose,(N,N,3));metal=.52
    else:
        # One ceramic/metal globe: a curved continuous seam around its volume.
        seam=x*.84+y*.48+.22*np.sin(y*5.2+z*3.1)+.06*np.sin(z*11-x*4)
        fraction=np.clip((seam+.025)/.05,0,1);fraction=fraction*fraction*(3-2*fraction)
        base=red*(1-fraction[...,None])+rose*fraction[...,None];metal=.38
    diffuse_rgb=base*illum[...,None]*(1-metal*.35)
    # Reflected studio vanes are projected through the actual spherical normals.
    neutral=np.array([1.0,.95,.92])
    warm=np.array([.98,.46,.36])
    pink=np.array([.68,.14,.24])
    reflected=base*(.055+.26*broad[...,None]+.13*left_fill[...,None])
    white=(key*.84+top_fill*.32+strip*.62)[...,None]*neutral*(.64+metal*.56)
    # Soft whitebox perimeter, subtle rim, and a lower reflected card.
    reflected+=white
    reflected+=left_fill[...,None]*np.array([.16,.035,.048])
    reflected+=lower[...,None]*pink*.23
    reflected+=rim[...,None]*warm*.26
    reflected+=(fresnel[...,None])*(.095*warm+.20*base)
    # Shoulder the exposure; preserve a smooth lacquer with a tiny dither.
    linear=diffuse_rgb+reflected
    rgb=linear_to_srgb(tone(linear))
    rng=np.random.default_rng(13)
    rgb=np.clip(rgb+rng.normal(0,.0011,(N,N,1)),0,1)
    out=np.concatenate([rgb*255,alpha[...,None]*255],axis=-1).astype(np.uint8)
    im=Image.fromarray(out,'RGBA').resize((768,768),Image.Resampling.LANCZOS)
    im.save(Path(__file__).resolve().parent.parent/'public'/'editorial'/f'fusion-orb-{name}.webp',quality=94,method=6)
    print(name, im.size)
