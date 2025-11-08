# KhaanaAI Marketing Website

A modern, responsive marketing website for KhaanaAI with glassmorphism design, AI-powered recipe showcase, and Netlify Forms integration.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** or **pnpm**

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Asaad-Shaikh/khaanaAI-marketing1.0.git
cd khaanaAI-marketing1.0
```

### 2. Install Dependencies

```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

Or if you prefer pnpm:
```bash
pnpm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The website will be available at:
- **Local**: http://localhost:5173
- **Network**: http://[your-ip]:5173 (accessible from other devices on your network)

### 4. Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

## Features

- 🎨 Glassmorphism design with liquid glass text effects
- 📱 Fully responsive (mobile, tablet, desktop)
- ✉️ Email signup forms with Netlify integration
- 🎬 Auto-popup email modal after 20 seconds
- 🎠 Continuously scrolling testimonials carousel
- 🎯 Smooth animations and transitions
- 🖼️ Image showcase for recipes and features

## Project Structure

```
src/
├── components/     # React components
├── pages/           # Page components
├── assets/          # Images and static files
└── index.css        # Global styles and utilities
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a port:

```bash
npm run dev -- --port 8080
```

### Node Version Issues

If you encounter issues, make sure you're using Node.js 18 or higher:

```bash
node --version
```

### Clear Cache

If you're experiencing issues, try clearing the cache and reinstalling:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Testing Checklist

- [ ] Homepage loads correctly
- [ ] Email signup modal appears after 20 seconds
- [ ] All images display properly
- [ ] Forms submit correctly (test with Netlify)
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Animations and transitions are smooth
- [ ] Testimonials carousel scrolls continuously

## Support

For issues or questions, please contact the development team.







