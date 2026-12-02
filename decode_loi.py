import re
from collections import Counter

raw = open("Loi_2004_63_pymupdf.txt", encoding="utf-8", errors="ignore").read()
# Keep only printable + whitespace; split into tokens
clean = re.sub(r"[^\x20-\x7e\s]", " ", raw)
tokens = clean.split()

# Known French legal cribs for this law (title + recurring words)
cribs = [
    "LOI", "ORGANIQUE", "PROTECTION", "DONNEES", "CARACTERE", "PERSONNEL",
    "TRAITEMENT", "RESPONSABLE", "SOUS-TRAITANT", "CNIL", "COMMISSION",
    "INFORMATIQUE", "LIBERTE", "DECLARATION", "AUTORISATION",
]

# Frequency of cipher tokens
freq = Counter(tokens)
print("Top cipher tokens:")
for t, c in freq.most_common(25):
    print(f"  {c:4d}  {t}")
