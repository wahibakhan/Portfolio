# Video Setup Guide

## How to Add Your Own Videos

Your portfolio supports three types of video sources:

### 1. YouTube Videos

**Format:**
```html
<div class="video-item" data-video-type="youtube" data-video-url="VIDEO_ID">
```

**To get a YouTube Video ID:**
- Go to your YouTube video
- Copy the URL: `https://www.youtube.com/watch?v=VIDEO_ID`
- Use only the `VIDEO_ID` part (e.g., `LXb3EKWsInQ`)

**Example:**
```html
<div class="video-item" data-video-type="youtube" data-video-url="LXb3EKWsInQ">
```

### 2. Vimeo Videos

**Format:**
```html
<div class="video-item" data-video-type="vimeo" data-video-url="VIDEO_ID">
```

**To get a Vimeo Video ID:**
- Go to your Vimeo video
- Copy the URL: `https://vimeo.com/VIDEO_ID`
- Use only the `VIDEO_ID` part (e.g., `148751763`)

**Example:**
```html
<div class="video-item" data-video-type="vimeo" data-video-url="148751763">
```

### 3. Direct Video Files

**Format:**
```html
<div class="video-item" data-video-type="direct" data-video-url="VIDEO_URL">
```

**Requirements:**
- Video must be hosted online (not local file)
- Supports MP4, WebM, OGG formats
- Video URL must be accessible (CORS enabled if needed)

**Example:**
```html
<div class="video-item" data-video-type="direct" data-video-url="https://example.com/video.mp4">
```

## Current Video Configuration

The portfolio currently uses placeholder videos. To use your own videos:

1. Open `index.html`
2. Find the video items in the "AI Videos" section
3. Replace the `data-video-url` values with your video IDs/URLs
4. Make sure `data-video-type` matches your video source (youtube, vimeo, or direct)

## Troubleshooting

### Video Not Playing?

1. **Check Video ID/URL:**
   - For YouTube: Make sure video is public or unlisted
   - For Vimeo: Make sure video allows embedding
   - For direct: Make sure URL is accessible and video file exists

2. **Check Internet Connection:**
   - YouTube and Vimeo videos require internet connection
   - Direct videos need to be hosted online

3. **Browser Console:**
   - Press F12 to open browser console
   - Look for any error messages
   - Check Network tab to see if video is loading

4. **Video Permissions:**
   - YouTube: Video must be public, unlisted, or you must have permission
   - Vimeo: Video must allow embedding
   - Direct: Server must allow CORS if video is on different domain

## Testing Your Videos

1. Open `index.html` in your browser
2. Scroll to "AI Videos" section
3. Click the play button on any video
4. Video should open in a modal and start playing

## Recommended Video Hosting

- **YouTube:** Free, reliable, good for demos
- **Vimeo:** Professional, good quality, paid plans available
- **Self-hosted:** More control, but requires server setup
- **Cloud Storage:** AWS S3, Google Cloud Storage, etc.

## Notes

- Videos will autoplay when modal opens
- All videos are responsive and work on mobile devices
- Video player supports fullscreen mode
- Close modal by clicking X or outside the modal

