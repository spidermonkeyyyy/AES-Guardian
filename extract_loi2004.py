import fitz
doc = fitz.open("Loi_2004_63.pdf")
out = []
for i, page in enumerate(doc):
    out.append(f"--- PAGE {i+1} ---")
    out.append(page.get_text())
with open("Loi_2004_63_pymupdf.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(out))
print("pages:", doc.page_count)
