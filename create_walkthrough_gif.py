from PIL import Image, ImageDraw, ImageFont
import os

def create_scrolling_gif(image_paths, output_path, viewport_size=(900, 600), scroll_step=20, duration=50):
    frames = []
    
    for img_path in image_paths:
        if not os.path.exists(img_path):
            print(f"Warning: Image not found: {img_path}")
            continue
            
        try:
            full_img = Image.open(img_path)
            
            # Resize image to fit viewport width while maintaining aspect ratio
            width_percent = (viewport_size[0] / float(full_img.size[0]))
            new_height = int((float(full_img.size[1]) * float(width_percent)))
            full_img = full_img.resize((viewport_size[0], new_height), Image.Resampling.LANCZOS)
            
            # If image is shorter than viewport, create a white background canvas
            if new_height < viewport_size[1]:
                 canvas = Image.new('RGB', viewport_size, (255, 255, 255))
                 canvas.paste(full_img, (0, 0))
                 # Add this frame a few times to pause
                 for _ in range(20):
                     frames.append(canvas)
                 continue

            # Scroll down the image
            current_y = 0
            while current_y + viewport_size[1] < new_height:
                frame = full_img.crop((0, current_y, viewport_size[0], current_y + viewport_size[1]))
                frames.append(frame)
                current_y += scroll_step
            
            # Add the final frame (bottom of the page)
            frame = full_img.crop((0, new_height - viewport_size[1], viewport_size[0], new_height))
            frames.append(frame)
            
            # Pause at the bottom for a moment (e.g., 20 frames)
            for _ in range(20):
                frames.append(frame)
                
        except Exception as e:
            print(f"Error processing {img_path}: {e}")

    if frames:
        print(f"Saving GIF to {output_path} with {len(frames)} frames...")
        # Save as GIF
        frames[0].save(
            output_path,
            save_all=True,
            append_images=frames[1:],
            optimize=True,
            duration=duration,
            loop=0
        )
        print("GIF created successfully!")
    else:
        print("No frames created. Check image paths.")

if __name__ == "__main__":
    # Define the order of pages to show
    pages = [
        'docs/screenshots/homepage_full.png',
        'docs/screenshots/products_page.png',
        'docs/screenshots/machinery_page.png',
        'docs/screenshots/product_detail_page.png',
        'docs/screenshots/cart_page.png',
        'docs/screenshots/news_page.png',
        'docs/screenshots/about_page.png',
        'docs/screenshots/contact_page.png'
    ]
    
    create_scrolling_gif(pages, 'docs/Saudi_Horizon_Walkthrough.gif')
