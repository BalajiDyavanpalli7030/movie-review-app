# 🎬 Movie Ranking App - Top 10 Movies of 2025

A beautiful and interactive web application for ranking your top 10 movies of 2025. Built with React, TypeScript, Redux Toolkit, and Tailwind CSS.

## ✨ Features

### 1. **Three-Section Layout**
- **Ranked Movies Section**: Display your top 10 movies with beautiful gradient cards and rank badges
- **Current Movie Section**: Preview and drag movies to rank positions
- **Movie List Section**: Manage your movie collection with add/remove functionality

### 2. **Interactive Ranking**
- **Drag & Drop**: Drag movies from the current movie section to any rank position (1-10)
- **Visual Feedback**: Smooth animations and hover effects for better UX
- **Rank Badges**: Clear visual indicators showing movie rankings

### 3. **Swap Functionality**
- Click any two ranked movies to swap their positions
- Visual selection indicators show which movies are selected
- Automatic swap when two movies are selected

### 4. **Movie Management**
- Add new movies with name and optional image URL
- Remove movies from the list
- Select movies to preview in the current movie section
- Remove movies from ranked positions

### 5. **Beautiful Animations**
- Fade-in animations for page load
- Scale and slide animations for cards
- Smooth transitions for all interactions
- Drag overlay with rotation effect

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd "movie review"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🎯 How to Use

### Adding Movies
1. Click the **"+ Add New Movie"** button in the Movie List section
2. Enter the movie name (required)
3. Optionally add an image URL
4. Click **"Add Movie"**

### Ranking Movies
1. Click on a movie in the Movie List to select it
2. The movie appears in the Current Movie section
3. Drag the movie to any rank position (1-10)
4. The movie is now ranked!

### Swapping Ranked Movies
1. Click on a ranked movie (it will highlight with a yellow ring)
2. Click on another ranked movie
3. The two movies automatically swap positions

### Removing Movies
- Click the **×** button on any movie card to remove it
- For ranked movies, this removes them from the ranking
- For list movies, this deletes them from your collection

## 🛠️ Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **@dnd-kit** - Drag and drop functionality
- **Tailwind CSS** - Styling and animations
- **PostCSS** - CSS processing

## 📁 Project Structure

```
movie review/
├── src/
│   ├── components/
│   │   ├── RankedMovieCard.tsx      # Individual ranked movie card
│   │   ├── RankedMoviesSection.tsx  # Top 10 movies grid
│   │   ├── CurrentMovieSection.tsx  # Current movie preview
│   │   ├── MovieListSection.tsx     # Movie list management
│   │   └── AddMovieModal.tsx        # Add movie dialog
│   ├── store/
│   │   ├── store.ts                 # Redux store configuration
│   │   ├── moviesSlice.ts           # Movies state management
│   │   └── hooks.ts                 # Typed Redux hooks
│   ├── types/
│   │   └── movie.ts                 # TypeScript interfaces
│   ├── App.tsx                      # Main app component
│   ├── main.tsx                     # App entry point
│   └── index.css                    # Global styles
├── tailwind.config.js               # Tailwind configuration
├── postcss.config.js                # PostCSS configuration
└── package.json                     # Dependencies
```

## 🎨 Features Breakdown

### State Management (Redux)
- **rankedMovies**: Array of 10 slots for ranked movies
- **currentMovie**: Currently selected movie for preview
- **movieList**: Collection of all available movies
- **selectedRanks**: Tracks selected movies for swapping

### Drag and Drop
- Uses `@dnd-kit/core` for smooth drag and drop
- Draggable current movie
- Droppable rank positions
- Visual feedback during drag operations

### Animations
- **fade-in**: Smooth page load
- **slide-up**: Cards sliding into view
- **scale-in**: Pop-in effect for new elements
- **bounce-subtle**: Gentle bounce for rank badges

## 🎭 Enhancements Included

1. **Gradient Backgrounds**: Beautiful color gradients for cards
2. **Hover Effects**: Scale and shadow effects on hover
3. **Selection Indicators**: Visual feedback for selected items
4. **Drag Overlay**: Rotated preview while dragging
5. **Empty States**: Helpful messages when sections are empty
6. **Responsive Design**: Works on different screen sizes
7. **Smooth Transitions**: All state changes are animated
8. **Visual Hierarchy**: Clear distinction between sections

## 📝 Future Enhancements

- [ ] Persist rankings to local storage
- [ ] Export rankings as image
- [ ] Share rankings on social media
- [ ] Movie search integration with TMDB API
- [ ] Multiple ranking lists
- [ ] Dark/Light theme toggle
- [ ] Mobile-optimized layout

## 🐛 Troubleshooting

If styles are not loading:
1. Make sure all dependencies are installed: `npm install`
2. Restart the dev server: `npm run dev`
3. Clear browser cache and reload

## 📄 License

This project is open source and available for personal use.

## 🤝 Contributing

Feel free to fork this project and add your own enhancements!

---

**Enjoy ranking your favorite movies! 🎬🍿**
