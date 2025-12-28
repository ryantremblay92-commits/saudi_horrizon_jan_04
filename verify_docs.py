import os

files_to_check = [
    'docs/website_documentation.md',
    'docs/Saudi_Horizon_Walkthrough.gif',
    'docs/screenshots/homepage_full.png',
    'docs/screenshots/products_page.png',
    'docs/screenshots/machinery_page.png',
    'docs/screenshots/product_detail_page.png',
    'docs/screenshots/cart_page.png',
    'docs/screenshots/news_page.png',
    'docs/screenshots/about_page.png',
    'docs/screenshots/contact_page.png'
]

print("Verifying documentation assets...")
all_exist = True
for file_path in files_to_check:
    if os.path.exists(file_path):
        print(f"[OK] Found: {file_path}")
    else:
        print(f"[MISSING] Missing: {file_path}")
        all_exist = False

if all_exist:
    print("\nAll documentation assets verified successfully!")
else:
    print("\nSome assets are missing. Please check the list above.")
