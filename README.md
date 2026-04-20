# Pour Toi, Johanne ❤️

A romantic interactive web project designed as a love letter for someone special. This project features smooth animations, floating hearts, a typewriter effect, and a beautiful night/sunset-themed design.

## Features

✨ **Romantic Design**
- Soft pastel colors (pink, light pink, deep purple)
- Night/sunset gradient background
- Modern and elegant UI

💌 **Interactive Love Letter**
- Typewriter effect that displays text progressively
- Beautiful letter container with glass-morphism effect
- Smooth transitions between sections

❤️ **Floating Hearts Animation**
- Continuously floating hearts in the background
- Burst effect on surprise reveal
- Responsive to screen size

🎨 **Smooth Animations**
- Page transitions with cubic-bezier easing
- Button hover effects
- Text animations
- Heartbeat effect on final message

📱 **Fully Responsive**
- Works perfectly on desktop, tablet, and mobile devices
- Optimized layout for all screen sizes

## Project Structure

```
romantic-love-letter-project/
│
├── index.html          # Main HTML file with page structure
├── style.css           # Complete styling with animations
├── script.js           # JavaScript for interactivity
├── README.md           # This file
└── assets/             # (Optional) For future images or fonts
```

## Files Description

### index.html
Contains the complete HTML structure with:
- Homepage section with introduction
- Letter section with typewriter display area
- Surprise section for final message
- Floating hearts container

### style.css
Comprehensive styling including:
- CSS variables for easy customization
- Gradient backgrounds and text effects
- Keyframe animations (floating hearts, typewriter, transitions)
- Glass-morphism effects
- Full responsive design

### script.js
JavaScript functionality:
- Section navigation and transitions
- Typewriter effect implementation
- Floating hearts generation
- Event handling for buttons
- Smooth page transitions

## How to Deploy on GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and log in to your account
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Enter the repository name: `romantic-love-letter-project` (or your preferred name)
5. Choose **Public** visibility
6. Click **"Create repository"**

### Step 2: Push Your Files to GitHub

Choose one of the following methods:

#### Option A: Using Git Command Line

1. Open your terminal/command prompt
2. Navigate to your project folder:
   ```bash
   cd path/to/romantic-love-letter-project
   ```

3. Initialize git and add files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Romantic love letter project"
   ```

4. Connect to your GitHub repository (replace `YOUR_USERNAME`):
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/romantic-love-letter-project.git
   git push -u origin main
   ```

#### Option B: Using GitHub Web Interface

1. On your GitHub repository page, click **"Add file"** → **"Upload files"**
2. Drag and drop or select these files:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. Scroll down and click **"Commit changes"**

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (gear icon)
3. In the left sidebar, click **"Pages"**
4. Under **"Source"**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **"Save"**
6. Wait a few seconds for GitHub to process
7. A link will appear: `https://YOUR_USERNAME.github.io/romantic-love-letter-project`

### Step 4: Access Your Project

After a minute or two, your project will be live at:
```
https://YOUR_USERNAME.github.io/romantic-love-letter-project
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Customization

You can easily customize the project:

### Change Colors
In `style.css`, modify the CSS variables in `:root`:
```css
:root {
    --primary-color: #ff69b4;        /* Main pink color */
    --secondary-color: #ff85c1;      /* Secondary pink */
    --accent-color: #ffd4e5;         /* Light pink */
    --dark-bg: #0a0e27;              /* Dark background */
    --light-text: #f5f5f5;           /* Text color */
}
```

### Adjust Typewriter Speed
In `script.js`, modify the `speed` variable:
```javascript
const speed = 30; // Milliseconds per character (lower = faster)
```

### Change the Background
In `style.css`, modify the `background` property in `html, body`:
```css
background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2d1b4e 100%);
```

## Browser Support

- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Pages Not Loading
- Wait 2-3 minutes after pushing files
- Check that your repository is public
- Verify all files are in the root directory
- Clear your browser cache (Ctrl+Shift+Delete)

### Styling Not Applied
- Make sure `style.css` is in the same folder as `index.html`
- Check file names are exactly: `index.html`, `style.css`, `script.js`
- Clear browser cache and reload

### JavaScript Not Working
- Check browser console for errors (F12 → Console)
- Verify `script.js` is in the root directory
- Ensure script src in HTML matches the filename

## Features Details

### Typewriter Effect
The love letter text appears character by character, creating an emotional, personal touch.

### Floating Hearts
Continuously falling hearts in the background add to the romantic atmosphere. The hearts fade and disappear as they float up.

### Smooth Transitions
All page transitions use smooth animations with professional easing curves for a polished feel.

### Surprise Effect
Clicking the "Click here ❤️" button reveals the final message with a burst of hearts and a heartbeat animation.

## Performance Notes

- Lightweight: No external dependencies or frameworks
- Fast loading: Only vanilla HTML, CSS, and JavaScript
- Optimized animations: Hardware-accelerated transforms
- Mobile-friendly: Responsive design works on all devices

## License

This project is personal and created with love. Feel free to use and modify as you wish.

---

**Made with ❤️ for someone special**
