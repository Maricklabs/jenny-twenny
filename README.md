# Jenny's 20th Birthday Website 🎉

A personalized birthday website for Jenny's 20th birthday on February 3, 2026, featuring a BT21 theme with interactive components.

## Features

- **Landing Page**: Animated greeting with BT21-themed navigation buttons (COOKY, TATA, CHIMMY)
- **Bounce Cards**: Interactive photo gallery with Jenny's pictures
- **Dome Gallery**: 3D dome gallery showcasing pictures together
- **Video Greetings**: Stack of video greetings from friends
- **Secret Page**: Hidden page with a personalized message

## Tech Stack

- React 18
- Vite
- React Router
- GSAP (animations)
- Motion (Framer Motion alternative)
- @use-gesture/react

## Installation

1. Install dependencies:
```bash
npm install
```

## Running Locally

Start the development server:
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

## Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Deploying to Vercel

### Method 1: Using Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

For production deployment:
```bash
vercel --prod
```

### Method 2: Using Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Vercel will auto-detect it's a Vite project
6. Click "Deploy"

## Customization

### Adding Your Own Images

Replace placeholder images in the following files:

- **Jenny's Pictures**: `src/pages/BounceCardsPage.jsx` - Update the `images` array
- **Couple Pictures**: `src/pages/DomeGalleryPage.jsx` - Update the `images` array
- **Video Greetings**: `src/pages/VideoGreetingsPage.jsx` - Update the `videoThumbnails` array

### Personalizing the Secret Message

Edit the message in `src/pages/SecretPage.jsx` and replace `[Your Name Here]` with your name.

### Adding BT21 Character Animations

Replace the character placeholders in `src/pages/Landing.jsx` with actual BT21 character images or animations.

## Project Structure

```
JenBdayWebsite/
├── public/
├── src/
│   ├── components/
│   │   ├── BounceCards.jsx
│   │   ├── BounceCards.css
│   │   ├── DomeGallery.jsx
│   │   ├── DomeGallery.css
│   │   ├── SplitText.jsx
│   │   ├── Stack.jsx
│   │   └── Stack.css
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Landing.css
│   │   ├── BounceCardsPage.jsx
│   │   ├── BounceCardsPage.css
│   │   ├── DomeGalleryPage.jsx
│   │   ├── DomeGalleryPage.css
│   │   ├── VideoGreetingsPage.jsx
│   │   ├── VideoGreetingsPage.css
│   │   ├── SecretPage.jsx
│   │   └── SecretPage.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Mobile Responsive

All pages are fully responsive and optimized for mobile devices.

## License

Personal project - Created with love for Jenny's 20th Birthday! ❤️
