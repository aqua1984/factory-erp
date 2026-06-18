from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "kangaroo-erp-icon.png"


def rounded_rect(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def main():
    size = 1024
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    rounded_rect(draw, (48, 48, 976, 976), 210, "#eef8f6")
    draw.ellipse((90, 80, 520, 510), fill="#d9f1ee")
    draw.ellipse((540, 510, 925, 900), fill="#eaf1ff")

    # Kangaroo body and tail.
    draw.ellipse((310, 330, 730, 850), fill="#c9873f", outline="#86531f", width=18)
    draw.polygon([(685, 640), (930, 725), (715, 760)], fill="#b97733")
    draw.line([(695, 682), (900, 727), (718, 742)], fill="#86531f", width=18, joint="curve")

    # Head and ears.
    draw.ellipse((335, 190, 665, 505), fill="#d7964b", outline="#86531f", width=18)
    draw.polygon([(385, 225), (330, 70), (470, 190)], fill="#d7964b", outline="#86531f")
    draw.polygon([(575, 218), (650, 78), (630, 250)], fill="#d7964b", outline="#86531f")
    draw.polygon([(390, 195), (360, 105), (440, 188)], fill="#f0bd7a")
    draw.polygon([(585, 195), (632, 120), (615, 220)], fill="#f0bd7a")

    # Face.
    draw.ellipse((440, 325, 585, 455), fill="#f3c27b")
    draw.ellipse((415, 300, 450, 335), fill="#172033")
    draw.ellipse((545, 300, 580, 335), fill="#172033")
    draw.ellipse((427, 309, 437, 319), fill="#ffffff")
    draw.ellipse((557, 309, 567, 319), fill="#ffffff")
    draw.ellipse((488, 360, 525, 386), fill="#172033")
    draw.arc((460, 370, 552, 425), 20, 160, fill="#6b3916", width=9)

    # Pouch.
    draw.ellipse((425, 610, 625, 760), fill="#f1bc73", outline="#8a551e", width=10)
    draw.arc((450, 610, 600, 720), 20, 160, fill="#8a551e", width=8)

    # Clipboard/tablet.
    rounded_rect(draw, (555, 505, 760, 670), 28, "#1f6feb", outline="#174ea6", width=10)
    rounded_rect(draw, (585, 545, 730, 630), 18, "#f8fbfd")
    draw.line((605, 570, 710, 570), fill="#0f766e", width=9)
    draw.line((605, 602, 685, 602), fill="#0f766e", width=9)

    # Arms and feet.
    draw.line((365, 520, 505, 605), fill="#b97733", width=34)
    draw.line((642, 515, 570, 608), fill="#b97733", width=34)
    draw.ellipse((275, 795, 500, 890), fill="#a9682d", outline="#7b491f", width=12)
    draw.ellipse((545, 800, 760, 890), fill="#a9682d", outline="#7b491f", width=12)

    img.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
