from fpdf import FPDF
import os
import re

class PDF(FPDF):
    def header(self):
        self.set_font('Arial', 'B', 15)
        self.cell(0, 10, 'Saudi Horizon - Feature Check Report', 0, 1, 'C')
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.cell(0, 10, 'Page ' + str(self.page_no()) + '/{nb}', 0, 0, 'C')

    def chapter_title(self, num, label):
        self.set_font('Arial', 'B', 12)
        self.set_fill_color(200, 220, 255)
        # Encode label to handle non-latin characters roughly
        label = label.encode('latin-1', 'replace').decode('latin-1')
        self.cell(0, 6, 'Chapter %d : %s' % (num, label), 0, 1, 'L', 1)
        self.ln(4)

    def chapter_body(self, body):
        self.set_font('Arial', '', 12)
        # Encode body to handle non-latin characters roughly
        body = body.encode('latin-1', 'replace').decode('latin-1')
        self.multi_cell(0, 5, body)
        self.ln()

def create_pdf(markdown_file, output_pdf):
    pdf = PDF()
    pdf.alias_nb_pages()
    pdf.add_page()
    
    with open(markdown_file, 'r') as f:
        lines = f.readlines()

    section_count = 0
    current_text = ""
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        if line.startswith('## '):
            if current_text:
                pdf.chapter_body(current_text)
                current_text = ""
            section_count += 1
            title = line.replace('## ', '')
            pdf.chapter_title(section_count, title)
        elif line.startswith('**Screenshot:**'):
            if current_text:
                pdf.chapter_body(current_text)
                current_text = ""
            
            # Extract image path
            match = re.search(r'`([^`]+)`', line)
            if match:
                img_path = match.group(1)
                # Clean up path separators and make relative to script location if needed
                # Assuming script runs from root, paths like 'docs/screenshots/...' are valid
                if os.path.exists(img_path):
                    try:
                        # FPDF typically expects width in mm. 190mm is roughly full width A4 minus margins
                        pdf.image(img_path, w=170) 
                        pdf.ln(5)
                    except Exception as e:
                        current_text += f"\n[Error inserting image: {img_path}]\n"
                else:
                    current_text += f"\n[Image not found: {img_path}]\n"
        elif line.startswith('# '):
            # Main title is handled by header or just added as bold text
            pdf.set_font('Arial', 'B', 16)
            pdf.cell(0, 10, line.replace('# ', ''), 0, 1, 'C')
            pdf.ln(10)
        elif line.startswith('- '):
             current_text += "  " + line + "\n"
        else:
            current_text += line + "\n"

    if current_text:
        pdf.chapter_body(current_text)

    pdf.output(output_pdf, 'F')
    print(f"PDF generated: {output_pdf}")

if __name__ == "__main__":
    create_pdf('docs/FEATURE_CHECK_REPORT.md', 'docs/Saudi_Horizon_Feature_Report.pdf')
