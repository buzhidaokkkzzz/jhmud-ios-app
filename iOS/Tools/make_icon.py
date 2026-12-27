#!/usr/bin/env python3
"""原创 App 图标：拂晓渡江（全部矢量形状程序绘制，不使用任何外部图片素材）。

用法：python make_icon.py  （在文件所在目录或任意目录执行）
输出：../Resources/Assets.xcassets/AppIcon.appiconset/AppIcon.png（1024）
      ../Resources/Assets.xcassets/BrandLogo.imageset/BrandLogo.png（512）
"""
import math
import os
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "Resources", "Assets.xcassets")

S = 2048  # 先画 2 倍尺寸再缩小，得到平滑边缘


def lerp(c1, c2, t):
    return tuple(int(round(a + (b - a) * t)) for a, b in zip(c1, c2))


def vgradient(img, y0, y1, stops):
    """在 [y0, y1] 区域按 stops [(t, (r,g,b)), ...] 做竖直渐变。"""
    px = img.load()
    for y in range(y0, y1):
        t = (y - y0) / max(1, (y1 - y0 - 1))
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]
            t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                c = lerp(c0, c1, (t - t0) / max(1e-6, t1 - t0))
                break
        else:
            c = stops[-1][1]
        ImageDraw.Draw(img).line([(0, y), (img.width, y)], fill=c)


def ridge_polygon(seed, base_y, amp, phase, width):
    """用叠加正弦生成一条平滑山脊线，返回闭合多边形点列。"""
    pts = [(0, S)]
    for x in range(0, S + 1, 8):
        u = x / width
        h = (
            math.sin(u * 3.1 + phase) * 0.55
            + math.sin(u * 6.7 + phase * 2.3 + seed) * 0.28
            + math.sin(u * 13.3 + phase * 0.7 + seed * 3.1) * 0.12
        )
        pts.append((x, base_y - amp * (0.5 + 0.5 * h)))
    pts.append((S, S))
    return pts


def draw_boat(d, cx, cy, scale, color):
    """一叶乌篷帆船剪影。"""
    s = scale
    # 船身：两头翘起的月牙
    hull = [
        (cx - 110 * s, cy),
        (cx - 78 * s, cy + 26 * s),
        (cx + 78 * s, cy + 26 * s),
        (cx + 112 * s, cy - 4 * s),
        (cx + 70 * s, cy + 4 * s),
        (cx - 74 * s, cy + 4 * s),
    ]
    d.polygon(hull, fill=color)
    # 主帆：略向右鼓的三角帆
    d.polygon(
        [
            (cx + 6 * s, cy - 6 * s),
            (cx + 6 * s, cy - 122 * s),
            (cx + 62 * s, cy - 18 * s),
        ],
        fill=color,
    )
    # 小前帆
    d.polygon(
        [
            (cx - 8 * s, cy - 6 * s),
            (cx - 8 * s, cy - 86 * s),
            (cx - 50 * s, cy - 10 * s),
        ],
        fill=color,
    )
    # 桅杆
    d.line([(cx + 4 * s, cy - 4 * s), (cx + 4 * s, cy - 132 * s)], fill=color, width=max(2, int(5 * s)))
    # 倒影
    reflect = Image.new("RGBA", (int(240 * s), int(70 * s)), (0, 0, 0, 0))
    rd = ImageDraw.Draw(reflect)
    rd.ellipse((10 * s, 8 * s, 230 * s, 40 * s), fill=color)
    reflect = reflect.filter(ImageFilter.GaussianBlur(6 * s))
    return reflect


def build_icon():
    img = Image.new("RGB", (S, S), (0, 0, 0))
    horizon = int(S * 0.585)

    # 1) 天空：靛蓝夜空 → 灰蓝 → 地平线暖橙
    vgradient(
        img,
        0,
        horizon + 4,
        [
            (0.00, (10, 24, 46)),
            (0.38, (22, 52, 86)),
            (0.72, (58, 96, 130)),
            (0.90, (176, 128, 118)),
            (1.00, (245, 158, 108)),
        ],
    )

    # 2) 星点（左上零星）
    d = ImageDraw.Draw(img, "RGBA")
    for (sx, sy, sr, sa) in [
        (0.14, 0.10, 3.2, 150),
        (0.24, 0.17, 2.2, 110),
        (0.09, 0.24, 2.0, 90),
        (0.33, 0.08, 2.4, 120),
        (0.43, 0.15, 1.8, 80),
    ]:
        x, y, r = sx * S, sy * S, sr * 2
        d.ellipse((x - r, y - r, x + r, y + r), fill=(235, 244, 255, sa))

    # 3) 朝阳：珊瑚色圆盘 + 外发光
    sun_x, sun_y, sun_r = int(S * 0.50), int(S * 0.565), int(S * 0.168)
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse(
        (sun_x - sun_r * 2.1, sun_y - sun_r * 2.1, sun_x + sun_r * 2.1, sun_y + sun_r * 2.1),
        fill=(255, 140, 96, 90),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")

    d = ImageDraw.Draw(img, "RGBA")
    # 太阳本体（上半亮橙、下半珊瑚）
    sun = Image.new("RGBA", (sun_r * 2, sun_r * 2), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sun)
    for yy in range(sun_r * 2):
        t = yy / (sun_r * 2 - 1)
        c = lerp((255, 196, 128), (247, 94, 66), t)
        sd.line([(0, yy), (sun_r * 2, yy)], fill=c + (255,))
    mask = Image.new("L", (sun_r * 2, sun_r * 2), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, sun_r * 2 - 1, sun_r * 2 - 1), fill=255)
    img.paste(sun, (sun_x - sun_r, sun_y - sun_r), mask)

    # 4) 远山（雾蓝）
    d = ImageDraw.Draw(img, "RGBA")
    d.polygon(ridge_polygon(1.0, horizon + 6, 120, 0.4, S), fill=(96, 128, 156, 255))
    # 5) 中景山（深钢蓝），右侧带一座小亭剪影
    mid = ridge_polygon(2.0, horizon + 40, 175, 2.0, S)
    d.polygon(mid, fill=(44, 80, 110, 255))
    # 6) 近景山（藏青）
    d.polygon(ridge_polygon(3.0, horizon + 92, 150, 4.1, S), fill=(16, 42, 66, 255))

    # 7) 水面：暖反光 → 深蓝
    water_top = int(horizon + 84)
    water = Image.new("RGB", (S, S - water_top), (0, 0, 0))
    vgradient(
        water,
        0,
        S - water_top,
        [
            (0.00, (226, 140, 104)),
            (0.22, (120, 122, 140)),
            (0.55, (34, 74, 108)),
            (1.00, (9, 28, 50)),
        ],
    )
    img.paste(water, (0, water_top))

    # 8) 太阳在水面的碎金反光（越远越窄越亮，越近越宽越暗）
    d = ImageDraw.Draw(img, "RGBA")
    y = water_top + 6
    i = 0
    while y < int(S * 0.94):
        t = (y - water_top) / (S - water_top)
        half = int(sun_r * (0.20 + 0.95 * t))
        center = sun_x + int(math.sin(i * 1.7) * 14 * t)
        seg_w = int(half * (0.55 + 0.25 * math.sin(i * 2.3)))
        alpha = int(185 * (1 - 0.55 * t))
        col = lerp((255, 206, 148), (244, 120, 82), t)
        d.rounded_rectangle(
            (center - seg_w, y, center + seg_w, y + max(4, int(10 * (0.5 + t)))),
            radius=6,
            fill=col + (alpha,),
        )
        y += int(S * (0.022 + 0.012 * t))
        i += 1

    # 9) 飞鸟（三笔）
    d = ImageDraw.Draw(img, "RGBA")
    for (bx, by, bs) in [(0.30, 0.30, 1.0), (0.36, 0.25, 0.75), (0.41, 0.33, 0.6)]:
        x, y, s = bx * S, by * S, bs * S * 0.028
        d.arc((x - 2 * s, y - s, x, y + s), 200, 340, fill=(232, 238, 246, 210), width=max(3, int(S * 0.0035)))
        d.arc((x, y - s, x + 2 * s, y + s), 200, 340, fill=(232, 238, 246, 210), width=max(3, int(S * 0.0035)))

    # 10) 帆船剪影 + 水中倒影
    boat_layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    bd = ImageDraw.Draw(boat_layer)
    draw_boat(bd, int(S * 0.655), int(S * 0.815), S * 0.00105, (9, 22, 38, 255))
    img = Image.alpha_composite(img.convert("RGBA"), boat_layer).convert("RGB")

    # 11) 四角轻微暗角，让中心更聚焦
    vig = Image.new("L", (S, S), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse((-int(S * 0.25), -int(S * 0.22), int(S * 1.25), int(S * 1.22)), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(140))
    dark = Image.new("RGB", (S, S), (4, 12, 24))
    img = Image.composite(img, dark, vig)

    return img.resize((1024, 1024), Image.LANCZOS)


if __name__ == "__main__":
    icon = build_icon()
    icon_dir = os.path.join(ASSETS, "AppIcon.appiconset")
    logo_dir = os.path.join(ASSETS, "BrandLogo.imageset")
    os.makedirs(icon_dir, exist_ok=True)
    os.makedirs(logo_dir, exist_ok=True)
    icon.save(os.path.join(icon_dir, "AppIcon.png"), "PNG", optimize=True)
    icon.resize((512, 512), Image.LANCZOS).save(os.path.join(logo_dir, "BrandLogo.png"), "PNG", optimize=True)
    print("AppIcon:", os.path.getsize(os.path.join(icon_dir, "AppIcon.png")), "bytes")
    print("BrandLogo:", os.path.getsize(os.path.join(logo_dir, "BrandLogo.png")), "bytes")
