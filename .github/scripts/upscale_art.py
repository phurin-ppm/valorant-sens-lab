#!/usr/bin/env python3
"""Upscale ONLY repo-owned existing artwork using public Real-ESRGAN x2 weights.
The assets retain their original composition. This is image restoration,
not a substitute for native-resolution source artwork or visual approval.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
import torch
from spandrel import ModelLoader

ROOT = Path(__file__).resolve().parents[2]
WEIGHTS=ROOT / ".cache/RealESRGAN_x2plus.pth"
IMAGES={
    "hero-cinematic.webp":"hero-cinematic-hq.webp",
    "card-find-sens.webp":"card-find-sens-hq.webp",
    "card-aim-training.webp":"card-aim-training-hq.webp",
    "card-crosshair-studio.webp":"card-crosshair-studio-hq.webp"
}
torch.set_num_threads(min(3,torch.get_num_threads()))
print("Loading model weights:",WEIGHTS)
model=ModelLoader().load_from_file(str(WEIGHTS))
model=model.to("cpu").eval()
print("Scale",getattr(model,"scale",None))
scale=int(getattr(model,"scale",2))
assert scale==2, "Expected ESRGAN x2"
def upscale(img,tile=160,pad=12):
    w,h=img.size
    dest=Image.new("RGB",(w*scale,h*scale))
    for y in range(0,h,tile):
      for x in range(0,w,tile):
        end_x=min(w,x+tile);end_y=min(h,y+tile)
        sx=max(0,x-pad);sy=max(0,y-pad)
        ex=min(w,end_x+pad);ey=min(h,end_y+pad)
        region=img.crop((sx,sy,ex,ey))
        arr=np.asarray(region,dtype=np.float32)/255.0
        tensor=torch.from_numpy(arr).permute(2,0,1).unsqueeze(0)
        with torch.inference_mode():result=model(tensor)
        result=result.detach().clamp(0,1).squeeze(0).permute(1,2,0).numpy()
        result=Image.fromarray((result*255+0.5).astype("uint8"),"RGB")
        cropped=result.crop(((x-sx)*scale,(y-sy)*scale,(end_x-sx)*scale,(end_y-sy)*scale))
        dest.paste(cropped,(x*scale,y*scale))
    return dest
for src,dest in IMAGES.items():
    path=ROOT/"assets"/src
    image=Image.open(path).convert("RGB")
    sharp=upscale(image)
    sharp=ImageEnhance.Contrast(sharp).enhance(1.05)
    sharp=ImageEnhance.Color(sharp).enhance(1.06)
    sharp=sharp.filter(ImageFilter.UnsharpMask(radius=1.2,percent=65,threshold=3))
    output=ROOT/"assets"/dest
    sharp.save(output,format="WEBP",quality=91,method=6)
    print(f"{src} {image.size} {path.stat().st_size} bytes -> {dest} {sharp.size} {output.stat().st_size} bytes")
