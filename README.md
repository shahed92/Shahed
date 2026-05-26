# Personal Portfolio

A modern, responsive portfolio landing page built with React and Vite.
Live: https://shahed92.github.io/Shahed/
## Features

- ✨ Modern dark theme with gradient accents
- 📱 Fully responsive design
- ⚡ Fast development with Vite
- 🎨 Smooth animations and transitions
- 📧 Contact form with validation
- 🔍 SEO-friendly structure

## Sections

- **Hero**: Eye-catching introduction with CTA buttons
- **About**: Bio and key statistics
- **Projects**: Showcase of featured work
- **Skills**: Technologies and expertise
- **Contact**: Contact form and social links

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to see your portfolio.

### Build

```bash
npm run build
```

The output will be in the `dist` folder, ready for deployment.

## Customization

### Update Your Information

1. **Hero Section** (`src/components/Hero.jsx`): Update your title and description
2. **About Section** (`src/components/About.jsx`): Add your bio and stats
3. **Projects** (`src/components/Projects.jsx`): Replace with your actual projects
4. **Skills** (`src/components/Skills.jsx`): Update your tech stack
5. **Contact** (`src/components/Contact.jsx`): Add your email and social links

### Styling

All CSS is modular - each component has its own `.css` file. Modify colors, spacing, and layout as needed.

### Contact Form

The contact form currently logs to console. To integrate with an email service:

- **Option 1**: Use [Formspree](https://formspree.io/)
- **Option 2**: Use [EmailJS](https://www.emailjs.com/)
- **Option 3**: Connect to your own backend

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag the 'dist' folder to Netlify
```

### GitHub Pages

1. Update `vite.config.js` with your repo name
2. Push to GitHub
3. Enable GitHub Pages in repository settings

## License

Free to use for your portfolio!
