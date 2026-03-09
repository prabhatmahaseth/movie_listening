# CineVerse - Modern Movie Listing & Rating Website

A premium, production-level movie discovery and rating platform built with modern web technologies. Features a cinematic dark theme, glassmorphism UI, smooth animations, and real-time movie data from TMDB API.

## 🚀 Features

### Core Functionality
- **Real-time Movie Data**: Integrated with TMDB (The Movie Database) API
- **Advanced Search**: Search movies by title with debounced input
- **Smart Filtering**: Filter by genre, rating, and release year
- **Interactive Ratings**: 5-star rating system with local storage persistence
- **Movie Details Modal**: Comprehensive movie information with cast, trailers, and ratings
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### UI/UX Excellence
- **Glassmorphism Design**: Modern glass-like UI elements with backdrop blur
- **Cinematic Dark Theme**: Professional dark color scheme with neon accents
- **Smooth Animations**: CSS keyframes, transforms, and transitions
- **3D Hover Effects**: Card tilt, glow, and scale animations
- **Parallax Scrolling**: Dynamic background effects
- **Loading Screens**: Cinematic loading animation

### Advanced Components
- **Trending Slider**: Auto-scrolling horizontal carousel
- **Infinite Scroll**: Load more movies dynamically
- **Lazy Loading**: Optimized image loading
- **Local Storage**: Persist user ratings across sessions
- **Error Handling**: Graceful fallbacks when API fails

## 🛠️ Tech Stack

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Advanced styling with Grid, Flexbox, and animations
- **Vanilla JavaScript**: ES6+ features, async/await, and modern APIs
- **TMDB API**: Real movie data and metadata
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter font family for typography

## 📁 Project Structure

```
movie-listening/
├── index.html          # Main HTML structure
├── style.css          # Complete styling and animations
├── script.js          # Application logic and API integration
└── README.md          # Project documentation
```

## 🎨 Design Highlights

### Color Palette
- Primary Background: `#0f172a` (Dark Navy)
- Secondary Background: `#1e293b` (Slate)
- Accent Color: `#6366f1` (Indigo)
- Danger Color: `#f43f5e` (Rose)
- Text Primary: `#f8fafc` (Light Gray)
- Text Secondary: `#94a3b8` (Gray)

### Typography
- Font Family: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700
- Responsive scaling for all screen sizes

### Animations
- Loading screen with film strip animation
- Slide-in animations for content sections
- 3D card hover effects with transform3d
- Smooth modal transitions
- Gradient border animations
- Ripple button effects

## 🚀 Getting Started

### Prerequisites
- Modern web browser with ES6 support
- Internet connection for TMDB API
- Local server for development (recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cineverse.git
   cd cineverse
   ```

2. **Start a local server**
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx http-server

   # Using PHP
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 🔧 API Configuration

The application uses TMDB API with a demo key. For production use:

1. Sign up at [TMDB](https://www.themoviedb.org/)
2. Get your API key
3. Replace the `API_KEY` in `script.js`

```javascript
const API_KEY = 'your_api_key_here';
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🎯 Key Components

### Navigation Bar
- Sticky transparent navbar with backdrop blur
- Animated search bar with expand effect
- Smooth scroll to sections

### Hero Section
- Large background image with gradient overlay
- Animated text and CTA buttons
- Parallax scrolling effect

### Movie Cards
- Glassmorphism design with hover effects
- 3D tilt animation on hover
- Overlay with play button
- Star rating display

### Modal System
- Blur background effect
- Smooth slide-in animation
- YouTube trailer integration
- Interactive rating system

### Trending Slider
- Horizontal scroll with arrow controls
- Auto-scroll functionality
- Smooth card transitions

## 🏆 Performance Optimizations

- **Lazy Loading**: Images load only when needed
- **Debounced Search**: Prevents excessive API calls
- **Efficient Rendering**: Virtual scrolling for large lists
- **Local Storage**: Cache user preferences
- **Error Boundaries**: Graceful error handling

## 🎨 Customization

### Theme Colors
Modify CSS variables in `:root` for custom themes:

```css
:root {
    --primary-bg: #your-color;
    --accent-color: #your-accent;
    /* ... other variables */
}
```

### API Endpoints
Extend functionality by adding more TMDB endpoints:

```javascript
// Example: Add TV shows
const tvShows = await fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}`);
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [TMDB](https://www.themoviedb.org/) for movie data
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) for typography
- [Awwwards](https://www.awwwards.com/) for design inspiration

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ for movie enthusiasts worldwide**