import json
import PyPDF2
import re
import sys
import os

# Ensure UTF-8 output for Windows terminals
if sys.stdout.encoding != 'utf-8':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def clean_text(text):
    if not text:
        return ""
    return re.sub(r'\s+', ' ', text).strip()

def parse_stock_data(pdf_path):
    products = []
    try:
        with open(pdf_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            full_text = ""
            for page in reader.pages:
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
    except Exception as e:
        print(f"Error reading PDF: {e}")
        return []

    if not full_text:
        print("No text extracted from PDF.")
        return []

    # Units list for regex
    units_regex = r'(Ea|MTR|SET|PC|PCS|Mtr|set|pcs)'
    
    # Improved regex for data line that handles ANC being anywhere
    # This pattern attempts to capture the RowNo, then PartNumbers (up to Description), 
    # then Description (up to Unit), then Unit, then TR Description, then Weight.
    # It accounts for ANC being interspersed.
    
    # Strategy: Find all ANC codes first to use as anchor points.
    anc_pattern = re.compile(r'(ANC-[A-Z0-9-]+|ANC\s+\d+)')
    anc_matches = list(anc_pattern.finditer(full_text))
    
    # Pre-process text to remove page headers/footers that might break lines
    # e.g., "Page 1 / 120 16.09.2024 STOCK LIST"
    full_text = re.sub(r'Page \d+ / \d+ \d+\.\d+\.\d+ STOCK LIST', '', full_text)
    
    # Re-find ANC matches after text cleanup
    anc_matches = list(anc_pattern.finditer(full_text))
    
    for i, match in enumerate(anc_matches):
        anc_code = match.group(0).strip()
        start_pos = match.start()
        
        # Determine search boundaries for this record
        search_start = max(0, start_pos - 400)
        search_end = min(len(full_text), start_pos + 400)
        chunk = full_text[search_start:search_end]
        
        lines = chunk.split('\n')
        target_line = ""
        u_match = None
        
        # Look for a line that starts with a number and contains a unit
        for l in lines:
            l = l.strip()
            # Row number at start
            if re.match(r'^\d+\s+', l):
                # Contains a unit
                um = re.search(r'\s+' + units_regex + r'\s+', l, re.IGNORECASE)
                if um:
                    target_line = l
                    u_match = um
                    break
        
        if target_line and u_match:
            unit = u_match.group(1)
            before_unit = target_line[:u_match.start()].strip()
            after_unit = target_line[u_match.end():].strip()
            
            # head_match captures [RowNo] [PartNumbers] [DescEN]
            # PartNumbers usually look like 123/45678 or 123456,ABC...
            head_match = re.match(r'^(\d+)\s+([\d/,\sA-Z0-9-]+?)\s+(.*)$', before_unit)
            
            # Weight is usually at the end of the line
            weight_match = re.search(r'(\d+[,.]\d+)\s*$', after_unit)
            
            if head_match:
                photo_no = head_match.group(1)
                part_numbers = head_match.group(2).strip()
                desc_en = head_match.group(3).strip()
                
                # Cleanup desc_en if it contains parts of the ANC code
                desc_en = re.sub(r'ANC-[A-Z0-9-]+|ANC\s+\d+', '', desc_en).strip()
                
                weight = 0.0
                desc_tr = after_unit
                if weight_match:
                    weight_str = weight_match.group(1).replace(',', '.')
                    try:
                        weight = float(weight_str)
                    except:
                        weight = 0.0
                    desc_tr = after_unit[:weight_match.start()].strip()
                
                products.append({
                    "_id": anc_code,
                    "name": clean_text(desc_en if desc_en else f"Product {anc_code}"),
                    "sku": clean_text(part_numbers),
                    "brand": "ANC",
                    "category": "Spare Parts",
                    "subcategory": "",
                    "price": 0,
                    "image": "",
                    "description": clean_text(desc_tr),
                    "specs": {
                        "Part Numbers": part_numbers,
                        "Photo No": photo_no,
                        "Unit": unit,
                        "Weight": weight
                    },
                    "compatibility": [],
                    "inStock": True,
                    "stock": int(weight * 1000) if weight > 0 else 1,
                    "rating": 0,
                    "reviews": 0,
                    "oemCode": part_numbers.split(',')[0].strip()
                })
                continue

        # Fallback
        products.append({
            "_id": anc_code,
            "name": f"Product {anc_code}",
            "sku": anc_code,
            "brand": "ANC",
            "category": "Spare Parts",
            "subcategory": "",
            "price": 0,
            "image": "",
            "description": "Manual check required.",
            "specs": {},
            "compatibility": [],
            "inStock": True,
            "stock": 1,
            "rating": 0,
            "reviews": 0,
            "oemCode": anc_code
        })

    return products

def main():
    pdf_path = "c:/Users/vv/Desktop/Suadi_horrizon_website/product_list/STOCKLIST.pdf"
    if not os.path.exists(pdf_path):
        print(f"Error: PDF not found at {pdf_path}")
        return

    print(f"Parsing {pdf_path}...")
    products = parse_stock_data(pdf_path)

    # De-duplicate products based on _id
    seen_ids = set()
    unique_products = []
    for p in products:
        if p["_id"] not in seen_ids:
            unique_products.append(p)
            seen_ids.add(p["_id"])

    print(f"Parsed {len(unique_products)} unique products.")

    with open("products.json", "w", encoding="utf-8") as f:
        json.dump(unique_products, f, indent=2, ensure_ascii=False)
    print("Saved results to products.json")

if __name__ == "__main__":
    main()
