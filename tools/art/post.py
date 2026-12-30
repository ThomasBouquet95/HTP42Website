
import sys,numpy as np
from PIL import Image,ImageFilter,ImageDraw
src,dst,size=sys.argv[1],sys.argv[2],int(sys.argv[3])
im=Image.open(src).convert('RGBA'); W,H=im.size
a=np.array(im)[...,3]; ys,xs=np.where(a>128); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
sh=Image.new('L',(W,H),0); low=xs[ys>y1-(y1-y0)*.14]; x0,x1=low.min(),low.max(); m=(x0+x1)/2; w=max(x1-x0,W*.3); x0,x1=m-w/2,m+w/2; h=w*.2
ImageDraw.Draw(sh).ellipse((x0+w*.1,y1-h*.72,x1-w*.1,y1+h*.34),fill=95)
sh=sh.filter(ImageFilter.GaussianBlur(W*.022))
base=Image.new('RGBA',(W,H),(14,42,104,0)); base.putalpha(sh)
out=Image.alpha_composite(base,im).resize((size,size),Image.LANCZOS)
out.save(dst,quality=88,method=6)
