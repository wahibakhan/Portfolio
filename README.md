# AI Creative Portfolio

A professional portfolio website showcasing AI-generated pictures, videos, and animations.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive across all devices (desktop, tablet, mobile)
- **Interactive Gallery**: Filterable portfolio section for AI pictures
- **Video Showcase**: Dedicated section for AI-generated video content
- **Animation Projects**: Interactive animation previews
- **Contact Form**: Contact form for client inquiries
- **Smooth Scrolling**: Smooth navigation between sections
- **Modal Popups**: Detailed project views in modal windows

## Sections

1. **Hero Section**: Eye-catching introduction with call-to-action buttons
2. **About Section**: Personal introduction and skill showcase
3. **AI Pictures**: Filterable gallery of AI-generated images
4. **AI Videos**: Video project showcase with play buttons
5. **Animations**: Interactive animation previews
6. **Contact**: Contact form and information

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- JavaScript (Vanilla JS)
- Google Fonts (Inter & Playfair Display)

## Getting Started

### Method 1: Open Directly in Browser (Easiest)

1. Navigate to the project folder: `C:\portflio`
2. Double-click `index.html` to open it in your default browser
3. **Or** right-click `index.html` → Open with → Choose your browser

### Method 2: Using Local Web Server (Recommended)

For the best experience, especially when testing features, use a local server:

**Using Python:**
```bash
# If you have Python installed
python -m http.server 8000
```

**Using Node.js:**
```bash
# If you have Node.js installed
npx http-server -p 8000
```

**Using the provided scripts:**
- **Windows Batch**: Double-click `start-server.bat`
- **PowerShell**: Right-click `start-server.ps1` → Run with PowerShell

Then open your browser and go to: `http://localhost:8000`

### Method 3: Using VS Code Live Server

If you're using VS Code:
1. Install the "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Quick Start

- **No build process required** - Just open and view!
- **No dependencies** - Pure HTML, CSS, and JavaScript
- **Works offline** - All resources are included

## Customization

### Replacing Placeholder Images

Replace the Unsplash image URLs in `index.html` with your own AI-generated images:

```html
<img src="YOUR_IMAGE_URL" alt="Project Description">
```

### Adding Your Projects

1. **AI Pictures**: Add new items to the `.portfolio-grid` section
2. **AI Videos**: Add new items to the `.video-grid` section
3. **Animations**: Add new items to the `.animation-grid` section

### Updating Contact Information

Edit the contact section in `index.html`:
- Email address
- Phone number
- Location
- Social media links

### Changing Colors

Modify the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This portfolio template is free to use for personal and commercial projects.

## Credits

- Images: Unsplash (replace with your own AI-generated content)
- Fonts: Google Fonts (Inter & Playfair Display)

