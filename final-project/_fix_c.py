import openpyxl
from copy import copy

XLSX = "Information_Architecture_MOS_Ed_portal.xlsx"
wb = openpyxl.load_workbook(XLSX)
ws = wb.active

for r in range(1, ws.max_row + 1):
    if ws.cell(r, 1).value == "STEM DOCS":
        ws.cell(r, 3).font = copy(ws.cell(r, 2).font)  # plain text style from col B

wb.save(XLSX)
print("reset column C font for STEM DOCS rows")
