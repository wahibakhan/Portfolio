# How to Run Your Portfolio

## 🚀 Quick Start (Easiest Method)

### Method 1: Double-Click (Recommended for First Time)
1. Go to your portfolio folder: `C:\portflio`
2. Find the file `index.html`
3. **Double-click** on `index.html`
4. It will open in your default web browser automatically!

---

## 🌐 Using a Web Server (Best for Testing)

### Option A: Using Python
1. Open PowerShell or Command Prompt
2. Navigate to your portfolio folder:
   ```powershell
   cd C:\portflio
   ```
3. Run the server:
   ```powershell
   python -m http.server 8000
   ```
4. Open your browser and go to: `http://localhost:8000`

### Option B: Using the Provided Scripts
- **Double-click** `start-server.bat` (Windows)
- **Or** right-click `start-server.ps1` → Run with PowerShell
- Then open: `http://localhost:8000`

### Option C: Using Node.js
```powershell
npx http-server -p 8000
```
Then open: `http://localhost:8000`

---

## 📝 Video Player Support

Your portfolio now supports **3 types of videos**:

1. **YouTube Videos**: Use `data-video-type="youtube"` and `data-video-url="VIDEO_ID"`
2. **Vimeo Videos**: Use `data-video-type="vimeo"` and `data-video-url="VIDEO_ID"`
3. **Direct Video Files**: Use `data-video-type="direct"` and `data-video-url="VIDEO_URL"`

### Example:
```html
<div class="video-item" data-video-type="youtube" data-video-url="dQw4w9WgXcQ">
```

---

## 🎯 What Works Now

✅ Real video playback (YouTube, Vimeo, Direct videos)  
✅ Responsive design (works on mobile, tablet, desktop)  
✅ Interactive portfolio gallery  
✅ Smooth animations  
✅ Contact form  
✅ All sections fully functional  

---

## 💡 Tips

- **No internet required** for basic functionality (except for loading fonts and example images)
- **Videos require internet** connection to load from YouTube/Vimeo
- To use your own videos, replace the `data-video-url` values in `index.html`
- All videos will play in a modal popup when you click the play button

---

## 🆘 Troubleshooting

**Video not playing?**
- Check your internet connection (for YouTube/Vimeo)
- Make sure the video URL is correct
- For direct videos, ensure the video file is accessible

**Page looks broken?**
- Make sure all files are in the same folder:
  - `index.html`
  - `styles.css`
  - `script.js`
- Try refreshing the page (Ctrl+F5)

**Portfolio won't open?**
- Try right-clicking `index.html` → Open with → Choose your browser
- Make sure you have a modern browser (Chrome, Firefox, Edge, Safari)

---

Enjoy your portfolio! 🎉

---

## ✉️ Enable Direct Email From Contact Form (EmailJS)

By default, the contact form opens your email app (mailto). To send messages directly to your inbox without opening the user's email app:

1) Create a free account at `https://www.emailjs.com`  
2) Add an Email Service (get a SERVICE_ID)  
3) Create an Email Template (get a TEMPLATE_ID)  
4) Get your Public Key (PUBLIC_KEY)
5) Open `script.js` and fill these at the top:

```js
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
```

6) In your EmailJS template, define variables: `from_name`, `from_email`, `subject`, `message`  
7) Save and test the form at `http://localhost:8000`

Notes:
- If the EmailJS config is missing or a send fails, the form will automatically fall back to opening your email app using `mailto:`.
- No backend server is required for this setup.

### Alternative (No Keys): Formspree
If you prefer not to use keys, use Formspree:

1) Create a form at `https://formspree.io/` and copy your endpoint (looks like `https://formspree.io/f/abcdwxyz`)  
2) Open `script.js` and set:

```js
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your_form_id';
```

3) Submit the contact form. If Formspree is set, it will send directly.  
4) If both EmailJS and Formspree are unset, the form falls back to `mailto:` (browser opens email app).

