# Our Love Story - Photo Book 💕

A vintage romantic photo book web app with realistic page-turning animations.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your photos:**
   Place your photos in the `public/photos/` folder with these names:
   - `01.jpg` through `12.jpg`
   
   The book has 12 photo slots arranged across 10 beautiful pages.

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Deploy to Vercel:**
   ```bash
   npx vercel
   ```
   Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## Customizing

### Change titles & quotes
Edit the `pages` array in `src/app/page.tsx` — each page has:
- `title` — The romantic heading (displayed in cursive)
- `quote` — The love quote beneath the photo
- `photos` — Array of `{ src, caption }` objects

### Change colors
Edit the CSS variables at the top of `src/app/globals.css`:
- `--burgundy` — Primary dark accent
- `--rose-gold` — Secondary warm accent
- `--cream` — Page background
- `--gold` — Cover & decoration color

### Add more pages
Add new entries to the `pages` array. Supported types:
- `photo` — Single photo with title & quote
- `dual` — Two photos side by side
- `dedication` — Text-only dedication page
- `closing` — Closing message page

## Photo Tips
- Use landscape (4:3) photos for best results
- Recommended size: 800×600px or larger
- JPG or PNG formats work great
