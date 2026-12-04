"""Создаёт простые картинки-заглушки для недостающих файлов в app/images.
Существующие файлы НЕ трогает — свои картинки просто положи в app/images."""
import os, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "images")
os.makedirs(IMG, exist_ok=True)

def font(size):
    for n in ("DejaVuSans-Bold.ttf", "arialbd.ttf", "Arial.ttf"):
        try: return ImageFont.truetype(n, size)
        except Exception: pass
    return ImageFont.load_default()

def save(img, name):
    path = os.path.join(IMG, name)
    if os.path.exists(path): return False
    img.save(path, "WEBP" if name.endswith(".webp") else "PNG")
    return True

def burger(bun=(222,150,60), patty=(95,55,30), leaf=(90,190,70), cheese=(255,200,40), size=512):
    im = Image.new("RGBA", (size, size), (0,0,0,0)); d = ImageDraw.Draw(im); s = size/512
    def R(x0,y0,x1,y1,c,r=30): d.rounded_rectangle([x0*s,y0*s,x1*s,y1*s], r*s, fill=c)
    d.pieslice([50*s,60*s,462*s,330*s], 180, 360, fill=bun)            # верхняя булка
    for (x,y) in [(170,130),(250,105),(330,135),(210,175),(300,180)]:
        d.ellipse([(x-9)*s,(y-5)*s,(x+9)*s,(y+5)*s], fill=(255,240,200))
    R(40,200,472,245,leaf,22)                                           # салат
    R(60,245,452,262,cheese,6)                                          # сыр
    R(50,262,462,330,patty,32)                                          # котлета
    R(40,330,472,372,(235,70,60),20)                                    # томат
    R(60,372,452,440,bun,34)                                            # нижняя булка
    return im

def tint(im, rgb, amt=0.55):
    solid = Image.new("RGBA", im.size, rgb + (255,))
    out = Image.blend(im, solid, amt); out.putalpha(im.getchannel("A")); return out

def badge(color, kind, size=256):
    im = Image.new("RGBA", (size,size), (0,0,0,0)); d = ImageDraw.Draw(im)
    c = size/2; r = size*0.42
    if kind == "coin":
        d.ellipse([c-r,c-r,c+r,c+r], fill=(255,200,40), outline=(190,130,0), width=int(size*.05))
        d.ellipse([c-r*.7,c-r*.7,c+r*.7,c+r*.7], outline=(220,150,0), width=int(size*.03))
        f = font(int(size*.5)); d.text((c,c),"$",font=f,fill=(170,110,0),anchor="mm")
    elif kind == "diamond":
        d.polygon([(c,c-r),(c+r,c-r*.1),(c,c+r),(c-r,c-r*.1)], fill=(90,200,255), outline=(20,110,190))
        d.polygon([(c,c-r),(c+r*.35,c-r*.1),(c,c+r),(c-r*.35,c-r*.1)], fill=(150,230,255))
    elif kind == "label":
        d.rounded_rectangle([c-r,c-r,c+r,c+r], size*.15, fill=color, outline=(255,255,255), width=int(size*.03))
    return im

def icon(symbol, color, size=256):
    im = badge(color, "label", size); d = ImageDraw.Draw(im)
    f = font(int(size*.5))
    d.text((size/2,size/2), symbol, font=f, fill=(255,255,255), anchor="mm")
    return im

created = []
def mk(name, img):
    if save(img, name): created.append(name)

b = burger()
mk("burger.png", b)
mk("skin_fire.webp",    tint(b,(255,80,20),.45))
mk("skin_ice.webp",     tint(b,(120,210,255),.55))
mk("skin_gold.webp",    tint(b,(255,205,50),.6))
mk("skin_dark.png",     tint(b,(40,20,60),.65))
mk("skin_rainbow.webp", tint(b,(200,90,255),.5))
mk("skin_space.webp",   tint(b,(40,60,160),.6))
mk("skin_neon.webp",    tint(b,(255,0,200),.6))
mk("coin.webp", badge(None,"coin")); mk("coins.webp", badge(None,"coin"))
mk("diamond.webp", badge(None,"diamond"))

# логотип
lg = Image.new("RGBA",(900,300),(0,0,0,0)); d = ImageDraw.Draw(lg)
lg.paste(burger(size=240),(0,30),burger(size=240))
f = font(110); d.text((260,150),"Burgerini",font=f,fill=(255,200,60),anchor="lm",stroke_width=6,stroke_fill=(120,50,0))
f2 = font(90);  d.text((780,235),"67",font=f2,fill=(255,255,255),anchor="mm",stroke_width=5,stroke_fill=(200,40,40))
mk("logo.png", lg)

icons = {  # имя файла: (символ, цвет)
 "ad.png":("▶",(220,60,60)), "gift.png":("★",(230,90,160)), "crown.png":("♛",(240,170,20)),
 "trophy.png":("♕",(210,150,30)), "save.png":("▣",(60,130,220)),
 "settings.webp":("⚙",(110,120,140)), "autoclick.webp":("➜",(60,170,100)),
 "offline.webp":("☾",(90,80,200)),
 "finger.webp":("1",(235,150,60)), "cook.webp":("2",(220,90,70)), "cafe.webp":("3",(160,110,70)),
 "truck.webp":("4",(70,150,200)), "restaurant.webp":("5",(180,70,160)), "factory.webp":("6",(100,110,130)),
}
for n,(sym,col) in icons.items(): mk(n, icon(sym,col))

# фон
W,H = 1280,720
bg = Image.new("RGB",(W,H)); px = bg.load()
for y in range(H):
    for x in range(0,W):
        t = y/H; px[x,y] = (int(40+60*t), int(15+20*t), int(60+40*(1-t)))
mk("background.webp", bg)
print("created:", len(created), created)
