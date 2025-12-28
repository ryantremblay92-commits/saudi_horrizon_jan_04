import sys
import io

# Set stdout to handle UTF-8
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

import fitz  # PyMuPDF
import csv
from pathlib import Path
import os

# Define paths
pdf_path = r"C:\Users\vv\Desktop\Suadi_horrizon_website\category_list\Tüm Ürünler.pdf"
out_dir = Path("images_out")
out_dir.mkdir(exist_ok=True)

print(f"Opening PDF: {pdf_path}")
if not os.path.exists(pdf_path):
    print(f"Error: PDF file not found at {pdf_path}")
    exit(1)

doc = fitz.open(pdf_path)
rows = []

print(f"Processing {len(doc)} pages...")

for page_index in range(len(doc)):
    page = doc[page_index]
    image_list = page.get_images(full=True)
    
    # Get all text blocks with their coordinates
    text_blocks = page.get_text("blocks")
    
    if (page_index + 1) % 10 == 0:
        print(f"Processing page {page_index + 1}...")

    for image_index, img in enumerate(image_list, start=1):
        xref = img[0]
        try:
            # Get image location on the page
            img_rects = page.get_image_rects(xref)
            if not img_rects:
                continue
            
            img_rect = img_rects[0] # Take the first occurrence
            
            # Look for nearby text (part names are usually below or to the side)
            # We search in a slightly expanded area around the image
            search_area = fitz.Rect(img_rect.x0, img_rect.y1, img_rect.x1, img_rect.y1 + 50)
            
            part_name = ""
            closest_dist = float('inf')
            
            for block in text_blocks:
                block_rect = fitz.Rect(block[:4])
                block_text = block[4].strip()
                
                # If block is below the image and within reasonable horizontal range
                if block_rect.y0 >= img_rect.y1 and block_rect.y0 <= img_rect.y1 + 100:
                    dist = block_rect.y0 - img_rect.y1
                    if dist < closest_dist and block_text:
                        closest_dist = dist
                        part_name = block_text

            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            # Include part name in file name if possible, but keep it clean
            clean_part_name = "".join(x for x in part_name if x.isalnum() or x in " -_").strip()
            clean_part_name = clean_part_name.replace(" ", "_").replace("__", "_")
            
            if clean_part_name and len(clean_part_name) > 2:
                # Use ONLY the part name if it exists and isn't a generic short string
                image_name = f"{clean_part_name[:50]}.{image_ext}"
            else:
                image_name = f"page{page_index+1}_img{image_index}.{image_ext}"
                
            # Handle potential duplicate names by adding a suffix if needed
            base_image_name = image_name
            counter = 1
            while (out_dir / image_name).exists():
                name_part, ext_part = os.path.splitext(base_image_name)
                image_name = f"{name_part}_{counter}{ext_part}"
                counter += 1
            
            image_path = out_dir / image_name
            
            with open(image_path, "wb") as f:
                f.write(image_bytes)
            
            rows.append([page_index+1, image_index, part_name, image_name])
        except Exception as e:
            print(f"Error extracting image at page {page_index+1}, index {image_index}: {e}")

doc.close()

csv_file = "images_index.csv"
print(f"Saving index to {csv_file}...")
with open(csv_file, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["page", "image_index", "part_name", "file"])
    writer.writerows(rows)

print(f"Done! Extracted {len(rows)} images.")
