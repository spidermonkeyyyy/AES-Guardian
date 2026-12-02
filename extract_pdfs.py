import urllib.request
from pypdf import PdfReader

urls = {
    "Loi_2004_63": "https://www.justice.gov.tn/fileadmin/medias/organisation_juridictionelle/Loi2004_63fr.pdf",
    "Decret_loi_2023_17": "https://www.ancs.tn/sites/default/files/2024-04/Decret-loi2023_17_0.pdf",
}

for name, url in urls.items():
    pdf_path = f"C:\\Users\\User\\Desktop\\sure\\AES-Guardian-phase0.2\\{name}.pdf"
    txt_path = f"C:\\Users\\User\\Desktop\\sure\\AES-Guardian-phase0.2\\{name}.txt"
    try:
        print(f"Downloading {name} from {url} ...")
        urllib.request.urlretrieve(url, pdf_path)
        reader = PdfReader(pdf_path)
        text = ""
        for i, page in enumerate(reader.pages):
            text += f"\n--- PAGE {i+1} ---\n"
            text += page.extract_text() or ""
        with open(txt_path, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"  -> {len(reader.pages)} pages, {len(text)} chars written to {txt_path}")
    except Exception as e:
        print(f"  ERROR for {name}: {e}")
