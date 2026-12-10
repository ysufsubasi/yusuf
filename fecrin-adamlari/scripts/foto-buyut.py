"""
Fotoğrafı yapay zekâ ile 4 kat büyütür (Real-ESRGAN x4plus, BSD-3 lisanslı model; Upscayl'ın da kullandığı).
Büyük baskıda (A3, 50x70) fotoğraf yumuşamasın diye.

  pip install torch --index-url https://download.pytorch.org/whl/cpu
  model: https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth
  python3 scripts/foto-buyut.py <giriş.jpg> <çıkış.jpg> <model.pth>
"""
import sys, time
import numpy as np
import torch
from torch import nn
from torch.nn import functional as Fn
from PIL import Image


class RDB(nn.Module):
    def __init__(s, nf=64, gc=32):
        super().__init__()
        s.conv1 = nn.Conv2d(nf, gc, 3, 1, 1)
        s.conv2 = nn.Conv2d(nf + gc, gc, 3, 1, 1)
        s.conv3 = nn.Conv2d(nf + 2 * gc, gc, 3, 1, 1)
        s.conv4 = nn.Conv2d(nf + 3 * gc, gc, 3, 1, 1)
        s.conv5 = nn.Conv2d(nf + 4 * gc, nf, 3, 1, 1)
        s.l = nn.LeakyReLU(0.2, True)

    def forward(s, x):
        x1 = s.l(s.conv1(x))
        x2 = s.l(s.conv2(torch.cat((x, x1), 1)))
        x3 = s.l(s.conv3(torch.cat((x, x1, x2), 1)))
        x4 = s.l(s.conv4(torch.cat((x, x1, x2, x3), 1)))
        return s.conv5(torch.cat((x, x1, x2, x3, x4), 1)) * 0.2 + x


class RRDB(nn.Module):
    def __init__(s):
        super().__init__()
        s.rdb1, s.rdb2, s.rdb3 = RDB(), RDB(), RDB()

    def forward(s, x):
        return s.rdb3(s.rdb2(s.rdb1(x))) * 0.2 + x


class RRDBNet(nn.Module):
    def __init__(s):
        super().__init__()
        s.conv_first = nn.Conv2d(3, 64, 3, 1, 1)
        s.body = nn.Sequential(*[RRDB() for _ in range(23)])
        s.conv_body = nn.Conv2d(64, 64, 3, 1, 1)
        s.conv_up1 = nn.Conv2d(64, 64, 3, 1, 1)
        s.conv_up2 = nn.Conv2d(64, 64, 3, 1, 1)
        s.conv_hr = nn.Conv2d(64, 64, 3, 1, 1)
        s.conv_last = nn.Conv2d(64, 3, 3, 1, 1)
        s.l = nn.LeakyReLU(0.2, True)

    def forward(s, x):
        f = s.conv_first(x)
        f = f + s.conv_body(s.body(f))
        f = s.l(s.conv_up1(Fn.interpolate(f, scale_factor=2, mode='nearest')))
        f = s.l(s.conv_up2(Fn.interpolate(f, scale_factor=2, mode='nearest')))
        return s.conv_last(s.l(s.conv_hr(f)))


def main(src, dst, model_path, tile=200, pad=12):
    torch.set_num_threads(max(1, torch.get_num_threads()))
    net = RRDBNet()
    sd = torch.load(model_path, map_location='cpu')
    net.load_state_dict(sd.get('params_ema', sd), strict=True)
    net.eval()
    img = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255.0
    h, w, _ = img.shape
    x = torch.from_numpy(img).permute(2, 0, 1)[None]
    out = np.zeros((h * 4, w * 4, 3), dtype=np.uint8)
    ny, nx = (h + tile - 1) // tile, (w + tile - 1) // tile
    t0 = time.time()
    with torch.no_grad():
        for iy in range(ny):
            for ix in range(nx):
                y0, x0 = iy * tile, ix * tile
                y1, x1 = min(y0 + tile, h), min(x0 + tile, w)
                py0, px0 = max(y0 - pad, 0), max(x0 - pad, 0)
                py1, px1 = min(y1 + pad, h), min(x1 + pad, w)
                o = net(x[:, :, py0:py1, px0:px1]).clamp(0, 1)[0].permute(1, 2, 0).numpy()
                oy, ox = (y0 - py0) * 4, (x0 - px0) * 4
                out[y0 * 4:y1 * 4, x0 * 4:x1 * 4] = (o[oy:oy + (y1 - y0) * 4, ox:ox + (x1 - x0) * 4] * 255 + .5).astype(np.uint8)
            print(f'satır {iy + 1}/{ny}  {time.time() - t0:.0f} sn', flush=True)
    Image.fromarray(out).save(dst, quality=95, subsampling=0)
    print('✓', dst, out.shape[1], 'x', out.shape[0])


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])
