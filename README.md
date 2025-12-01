# Salami Map - Interactive Branch Locator

An interactive map application that displays branch locations from a Google Spreadsheet using React, TypeScript, and Leaflet.

## 🌐 Live Demo

**[View Live Map →](https://YOUR-USERNAME.github.io/salami-map/)**

*Replace YOUR-USERNAME with your GitHub username after deployment*

## Features

- 📍 **Dynamic Data Loading**: Fetches branch data from a published Google Spreadsheet
- 🗺️ **Interactive Map**: Built with Leaflet and OpenStreetMap
- 🕌 **Custom Icons**: Green markers for mosques, blue for schools, purple for both
- 📱 **Responsive Design**: Full-screen map that works on all devices
- 🎯 **Auto-fit Bounds**: Automatically zooms to show all branch locations
- 💬 **Rich Popups**: Display detailed information about each branch
- ⚡ **Fast Development**: Built with Vite for instant HMR

## 🚀 Quick Deploy to GitHub Pages (FREE!)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full instructions, or quick start:

```bash
# 1. Create repository on GitHub
# 2. Connect and push
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/salami-map.git
git branch -M main
git push -u origin main

# 3. Deploy!
npm run deploy
```

Your site will be live at: `https://YOUR-USERNAME.github.io/salami-map/`

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000` to see the app.

### Build for Production

```bash
npm run build
npm run preview
```

## Google Spreadsheet Setup

The app reads data from a Google Spreadsheet. See [SPREADSHEET_FORMAT.md](./SPREADSHEET_FORMAT.md) for detailed instructions on formatting your spreadsheet.

### Quick Setup:

1. Create a Google Spreadsheet with columns: `id`, `name`, `city`, `state`, `lat`, `lng`, `ceo`, `description`, `url`
2. Publish it to the web (File → Share → Publish to web)
3. Update the `SHEET_ID` in `src/hooks/useSheetData.ts` with your spreadsheet ID

### Current Spreadsheet

The app is currently configured to use:
```
https://docs.google.com/spreadsheets/d/e/2PACX-1vS992DNgfCrud1t7jkDfAozpmL1yNqsVs-MIcqa5d0FyNfDvzDQSnoU8d0ZzIFC6NNmfUgkaxGGZtlj/pub?output=csv
```

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Leaflet** - Map library
- **React-Leaflet** - React wrapper for Leaflet
- **PapaParse** - CSV parsing
- **ESLint** - Code linting

## Project Structure

```
src/
├── components/
│   ├── SalamiMap.tsx      # Main map component
│   └── SalamiMap.css      # Map styles
├── hooks/
│   └── useSheetData.ts    # Custom hook to fetch Google Sheets data
├── data/
│   └── branches.ts        # TypeScript types for branch data
├── App.jsx                # Root component
└── main.jsx              # App entry point
```

## License

MIT
