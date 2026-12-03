import re
import openpyxl

MD = "Pre-K through Grade 8 STEM Research Documents Directory.md"
XLSX = "Information_Architecture_MOS_Ed_portal.xlsx"

item_re = re.compile(r"^\d+\.\s+\[.*?\]\((.*?)\)\s*$")
urls = []
with open(MD, encoding="utf-8") as f:
    for line in f:
        mi = item_re.match(line.strip())
        if mi:
            urls.append(mi.group(1).strip())
assert len(urls) == 100, len(urls)

wb = openpyxl.load_workbook(XLSX)
ws = wb.active

# STEM DOCS rows
stem_rows = [r for r in range(1, ws.max_row + 1) if ws.cell(r, 1).value == "STEM DOCS"]
assert len(stem_rows) == 100, len(stem_rows)

for r, url in zip(stem_rows, urls):
    cell = ws.cell(r, 4)
    cell.value = url
    cell.hyperlink = url

wb.save(XLSX)
print("updated", len(stem_rows), "rows with external hyperlinks in column D")
