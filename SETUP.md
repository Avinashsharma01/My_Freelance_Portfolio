# 🚀 Quick Setup Guide

A fast-track guide to get this portfolio running on your machine.

## Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn package manager
-   Git (optional)

## Installation Steps

### 1. Clone or Download

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# OR download and extract the ZIP file
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# OR using yarn
yarn install
```

### 3. Start Development Server

```bash
# Using npm
npm run dev

# OR using yarn
yarn dev
```

### 4. Open in Browser

Navigate to `http://localhost:5173` in your browser.

## Project Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Key Files to Customize

### Personal Information

-   `src/components/Hero.jsx` - Your name and title
-   `src/components/About.jsx` - About section content
-   `src/components/Contact.jsx` - Contact information

### GitHub Integration

-   `src/components/Achievements.jsx` - Update GitHub username

```javascript
// Line 30-35, replace with your GitHub username
const userResponse = await axios.get(
    "https://api.github.com/users/YOUR_USERNAME"
);
const reposResponse = await axios.get(
    "https://api.github.com/users/YOUR_USERNAME/repos"
);
```

### Projects Section

-   `src/components/Projects.jsx` - Add your projects

```javascript
const projects = [
    {
        title: "Your Project Name",
        description: "Project description",
        image: "/path-to-image.jpg",
        technologies: ["React", "Node.js"],
        github: "https://github.com/yourusername/project",
        live: "https://your-project.com",
    },
];
```

### Social Links

-   `src/components/Header.jsx` - Navigation links
-   `src/components/Footer.jsx` - Social media links
-   `src/components/Contact.jsx` - Contact links

## Environment Variables (Optional)

Create `.env.local` file in root directory:

```env
VITE_GITHUB_USERNAME=your-github-username
VITE_CONTACT_EMAIL=your-email@example.com
```

## Customization Tips

### Colors and Branding

-   Modify gradient colors in components (search for `from-blue-600 to-purple-600`)
-   Update color scheme in Tailwind classes

### Content Sections

-   Add/remove sections in `src/App.jsx`
-   Create new components in `src/components/`
-   Import and use in main App component

### Images and Assets

-   Add images to `public/` folder
-   Reference as `/image-name.jpg` in components
-   Optimize images for web (use tools like TinyPNG)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify

1. Build project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure domain

### GitHub Pages

```bash
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "gh-pages -d dist"

# Deploy
npm run build
npm run deploy
```

## Troubleshooting

### Common Issues

**Port already in use:**

```bash
# Kill process on port 5173
npx kill-port 5173
# Then restart dev server
npm run dev
```

**Dependencies not installing:**

```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

**Build errors:**

```bash
# Check for TypeScript errors
npm run lint
# Fix any issues and rebuild
npm run build
```

### Performance Tips

-   Optimize images before adding
-   Limit API calls in development
-   Use production build for testing
-   Enable browser caching

## Support

If you encounter issues:

1. Check the main DOCUMENTATION.md file
2. Review component code for examples
3. Check browser console for errors
4. Ensure all dependencies are installed

## Next Steps

1. Customize content with your information
2. Add your projects and achievements
3. Update social links and contact info
4. Test on different devices and browsers
5. Deploy to your preferred platform

---

_Happy coding! 🎉_
