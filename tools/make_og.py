# X / SNS 共有用の画像（assets/og.png、1200x630）を作る
import os
import re
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1200,630
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
html=open(root+'index.html').read()
skip={'apple-touch-icon','favicon-32','site-icon-192','site-icon-512','og'}
names=[]
for n in re.findall(r'assets/([a-z0-9_-]+)\.png',html):
    if n not in skip and n not in names: names.append(n)
img=Image.new('RGB',(W,H),'#111111')
# うっすら青い光
glow=Image.new('L',(W,H),0); d=ImageDraw.Draw(glow)
d.ellipse((-200,-300,700,400),fill=70); d.ellipse((700,300,1500,900),fill=50)
glow=glow.filter(ImageFilter.GaussianBlur(160))
img=Image.composite(Image.new('RGB',(W,H),'#2a3a6a'),img,glow)
F='/System/Library/Fonts/Hiragino Sans GB.ttc'
dr=ImageDraw.Draw(img)
dr.text((60,58),'hideto apps',font=ImageFont.truetype(F,64,index=2),fill='#ffffff')
dr.text((64,148),f'個人開発の iPhone アプリ {len(names)} 本',font=ImageFont.truetype(F,30,index=0),fill='#b8c0d0')
dr.text((W-60,92),'hideto0926.github.io',font=ImageFont.truetype(F,24,index=0),fill='#8090b0',anchor='rs')
cols=11; s=88; g=12
rows=(len(names)+cols-1)//cols
x0=(W-(cols*s+(cols-1)*g))//2; y0=H-50-(rows*s+(rows-1)*g)
mask=Image.new('L',(s*4,s*4),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,s*4-1,s*4-1),radius=int(s*4*0.225),fill=255)
mask=mask.resize((s,s),Image.LANCZOS)
for i,n in enumerate(names):
    ic=Image.open(root+f'assets/{n}.png').convert('RGB').resize((s,s),Image.LANCZOS)
    r,c=divmod(i,cols)
    img.paste(ic,(x0+c*(s+g),y0+r*(s+g)),mask)
img.save(root+'assets/og.png',optimize=True)
print(len(names),'icons')
