import fitz # PyMuPDF
import os

pdf_path = "public/Erre One Sheet.pdf"
doc = fitz.open(pdf_path)
for i in range(len(doc)):
    for img in doc.get_page_images(i):
        xref = img[0]
        pix = fitz.Pixmap(doc, xref)
        if pix.n - pix.alpha < 4:       # this is GRAY or RGB
            pix.save(f"public/photo_{i}_{xref}.png")
        else:               # CMYK: convert to RGB first
            pix1 = fitz.Pixmap(fitz.csRGB, pix)
            pix1.save(f"public/photo_{i}_{xref}.png")
            pix1 = None
        pix = None
print("Images extracted successfully!")
