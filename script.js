// TMDB API Configuration
const API_KEY = '7c606d7e93f3c04caab2c764f5fb6cb8';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const genreFilter = document.getElementById('genre-filter');
const ratingFilter = document.getElementById('rating-filter');
const yearFilter = document.getElementById('year-filter');
const clearFiltersBtn = document.getElementById('clear-filters');
const moviesGrid = document.getElementById('movies-grid');
const trendingSlider = document.getElementById('trending-slider');
const loadMoreBtn = document.getElementById('load-more-btn');
const movieModal = document.getElementById('movie-modal');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modal-title');
const modalPoster = document.getElementById('modal-poster');
const modalYear = document.getElementById('modal-year');
const modalGenre = document.getElementById('modal-genre');
const modalStars = document.getElementById('modal-stars');
const modalRatingText = document.getElementById('modal-rating-text');
const modalOverview = document.getElementById('modal-overview');
const modalCastList = document.getElementById('modal-cast-list');
const modalTrailerContainer = document.getElementById('modal-trailer-container');
const ratingStars = document.getElementById('rating-stars');
const ratingMessage = document.getElementById('rating-message');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// State variables
let currentPage = 1;
let currentSearchQuery = '';
let currentGenre = '';
let currentRating = '';
let currentYear = '';
let trendingMovies = [];
let popularMovies = [];
let userRatings = JSON.parse(localStorage.getItem('movieRatings')) || {};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    init();
});

async function init() {
    // Hide loading screen after 3 seconds
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 3000);

    // Load initial data
    await loadTrendingMovies();
    await loadPopularMovies();

    // Setup event listeners
    setupEventListeners();

    // Add scroll animations
    setupScrollAnimations();
}

function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Filters
    genreFilter.addEventListener('change', handleFilters);
    ratingFilter.addEventListener('change', handleFilters);
    yearFilter.addEventListener('change', handleFilters);
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Load more
    loadMoreBtn.addEventListener('click', loadMoreMovies);

    // Modal
    closeModal.addEventListener('click', () => movieModal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === movieModal) movieModal.style.display = 'none';
    });

    // Rating system
    ratingStars.addEventListener('click', handleRating);

    // Slider controls
    prevBtn.addEventListener('click', () => slideTrending(-1));
    nextBtn.addEventListener('click', () => slideTrending(1));

    // Auto slide trending
    setInterval(() => slideTrending(1), 5000);
}

async function loadTrendingMovies() {
    try {
        const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch trending movies');
        const data = await response.json();
        trendingMovies = data.results.slice(0, 10);
        renderTrendingSlider();
    } catch (error) {
        console.error('Error loading trending movies:', error);
        // Load fallback data
        loadFallbackMovies('trending');
    }
}

async function loadPopularMovies(loadMore = false) {
    try {
        let url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${currentPage}`;

        if (currentSearchQuery) {
            url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${currentSearchQuery}&page=${currentPage}`;
        } else {
            // Apply filters
            if (currentGenre) url += `&with_genres=${currentGenre}`;
            if (currentYear) url += `&year=${currentYear}`;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch movies');
        const data = await response.json();

        if (data.results.length === 0 && currentPage === 1) {
            // No results found
            moviesGrid.innerHTML = '<div class="no-results">No movies found. Try different search terms or filters.</div>';
            loadMoreBtn.style.display = 'none';
            return;
        }

        if (loadMore) {
            popularMovies = [...popularMovies, ...data.results];
        } else {
            popularMovies = data.results;
        }

        renderMoviesGrid(loadMore);
        currentPage++;

        // Hide load more if no more results
        if (data.page >= data.total_pages) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading popular movies:', error);
        if (!loadMore) {
            loadFallbackMovies('popular');
        }
    }
}

function renderTrendingSlider() {
    trendingSlider.innerHTML = '';

    trendingMovies.forEach(movie => {
        const movieCard = createMovieCard(movie, true);
        trendingSlider.appendChild(movieCard);
    });
}

function renderMoviesGrid(append = false) {
    if (!append) {
        moviesGrid.innerHTML = '';
    }

    popularMovies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesGrid.appendChild(movieCard);
    });
}

function createMovieCard(movie, isSlider = false) {
    const card = document.createElement('div');
    card.className = 'movie-card fade-in-up';
    card.dataset.movieId = movie.id;

    const posterUrl = movie.poster_path
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/300x450/1e293b/f8fafc?text=No+Image';

    const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const userRating = userRatings[movie.id] || 0;

    card.innerHTML = `
        <div class="movie-poster">
            <img src="${posterUrl}" alt="${movie.title}" loading="lazy">
            <div class="movie-overlay">
                <div class="overlay-content">
                    <i class="fas fa-play play-icon"></i>
                    <p>Watch Trailer</p>
                </div>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-genre">${getGenres(movie.genre_ids)}</span>
                <span class="movie-year">${releaseYear}</span>
            </div>
            <div class="movie-rating">
                <div class="stars">
                    ${generateStars(rating)}
                </div>
                <span class="movie-rating-text">${rating}/10</span>
            </div>
            ${userRating > 0 ? `<div class="user-rating">Your rating: ${generateStars(userRating, true)}</div>` : ''}
        </div>
    `;

    // Add click event for modal
    card.addEventListener('click', () => openMovieModal(movie));

    return card;
}

function generateStars(rating, isUserRating = false) {
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

function getGenres(genreIds) {
    const genreMap = {
        28: 'Action',
        12: 'Adventure',
        16: 'Animation',
        35: 'Comedy',
        80: 'Crime',
        99: 'Documentary',
        18: 'Drama',
        10751: 'Family',
        14: 'Fantasy',
        36: 'History',
        27: 'Horror',
        10402: 'Music',
        9648: 'Mystery',
        10749: 'Romance',
        878: 'Sci-Fi',
        10770: 'TV Movie',
        53: 'Thriller',
        10752: 'War',
        37: 'Western'
    };

    return genreIds.map(id => genreMap[id]).filter(Boolean).slice(0, 2).join(', ') || 'Unknown';
}

async function openMovieModal(movie) {
    // Set basic movie info
    modalTitle.textContent = movie.title;
    modalPoster.src = movie.poster_path
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : 'https://via.placeholder.com/300x450/1e293b/f8fafc?text=No+Image';
    modalYear.textContent = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    modalGenre.textContent = getGenres(movie.genre_ids);
    modalOverview.textContent = movie.overview || 'No description available.';
    modalRatingText.textContent = `${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}/10`;
    modalStars.innerHTML = generateStars(movie.vote_average || 0);

    // Load cast
    await loadMovieCast(movie.id);

    // Load trailer
    await loadMovieTrailer(movie.id);

    // Set user rating
    updateRatingDisplay(movie.id);

    // Show modal
    movieModal.style.display = 'block';
}

async function loadMovieCast(movieId) {
    try {
        const response = await fetch(`${BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`);
        const data = await response.json();

        const cast = data.cast.slice(0, 8);
        modalCastList.innerHTML = '';

        cast.forEach(actor => {
            const castElement = document.createElement('span');
            castElement.className = 'cast-member';
            castElement.textContent = actor.name;
            modalCastList.appendChild(castElement);
        });
    } catch (error) {
        console.error('Error loading cast:', error);
        modalCastList.innerHTML = '<span class="cast-member">Cast information not available</span>';
    }
}

async function loadMovieTrailer(movieId) {
    try {
        const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`);
        const data = await response.json();

        const trailer = data.results.find(video => video.type === 'Trailer' && video.site === 'YouTube');

        if (trailer) {
            modalTrailerContainer.innerHTML = `
                <iframe src="https://www.youtube.com/embed/${trailer.key}"
                        frameborder="0" allowfullscreen></iframe>
            `;
        } else {
            modalTrailerContainer.innerHTML = '<p>No trailer available</p>';
        }
    } catch (error) {
        console.error('Error loading trailer:', error);
        modalTrailerContainer.innerHTML = '<p>Trailer not available</p>';
    }
}

function handleRating(e) {
    if (e.target.tagName !== 'I') return;

    const rating = parseInt(e.target.dataset.rating);
    const movieId = modalTitle.dataset.movieId;

    if (movieId) {
        userRatings[movieId] = rating;
        localStorage.setItem('movieRatings', JSON.stringify(userRatings));
        updateRatingDisplay(movieId);
        ratingMessage.textContent = `You rated this movie ${rating} stars!`;
    }
}

function updateRatingDisplay(movieId) {
    const userRating = userRatings[movieId] || 0;

    ratingStars.querySelectorAll('i').forEach((star, index) => {
        if (index < userRating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });

    modalTitle.dataset.movieId = movieId;
}

function handleSearch() {
    currentSearchQuery = searchInput.value.trim();
    currentPage = 1;
    loadPopularMovies();
}

function handleFilters() {
    currentGenre = genreFilter.value;
    currentRating = ratingFilter.value;
    currentYear = yearFilter.value;
    currentPage = 1;
    loadPopularMovies();
}

function clearFilters() {
    genreFilter.value = '';
    ratingFilter.value = '';
    yearFilter.value = '';
    currentGenre = '';
    currentRating = '';
    currentYear = '';
    currentPage = 1;
    loadPopularMovies();
}

function loadMoreMovies() {
    loadPopularMovies(true);
}

function slideTrending(direction) {
    const cardWidth = 320; // Approximate card width + gap
    const maxSlide = trendingMovies.length - 3; // Show 3 cards at a time
    let currentSlide = parseInt(trendingSlider.dataset.slide || 0);

    currentSlide += direction;

    if (currentSlide < 0) currentSlide = maxSlide;
    if (currentSlide > maxSlide) currentSlide = 0;

    trendingSlider.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
    trendingSlider.dataset.slide = currentSlide;
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe movie cards
    document.querySelectorAll('.movie-card').forEach(card => {
        observer.observe(card);
    });

    // Re-observe when new cards are added
    const gridObserver = new MutationObserver(() => {
        document.querySelectorAll('.movie-card:not(.fade-in-up)').forEach(card => {
            observer.observe(card);
        });
    });

    gridObserver.observe(moviesGrid, { childList: true });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Fallback data for when API fails
function loadFallbackMovies(type) {
    const fallbackMovies = [
        {
            id: 1,
            title: "The Shawshank Redemption",
            poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
            release_date: "1994-09-23",
            vote_average: 9.3,
            genre_ids: [18, 80],
            overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
        },
        {
            id: 2,
            title: "The Godfather",
            poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
            release_date: "1972-03-14",
            vote_average: 9.2,
            genre_ids: [18, 80],
            overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son."
        },
        {
            id: 3,
            title: "The Dark Knight",
            poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
            release_date: "2008-07-18",
            vote_average: 9.0,
            genre_ids: [28, 80, 18],
            overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests."
        },
        {
            id: 4,
            title: "Pulp Fiction",
            poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
            release_date: "1994-09-10",
            vote_average: 8.9,
            genre_ids: [53, 80],
            overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper."
        },
        {
            id: 5,
            title: "Inception",
            poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
            release_date: "2010-07-16",
            vote_average: 8.8,
            genre_ids: [28, 878, 53],
            overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life."
        }
    ];

    if (type === 'trending') {
        trendingMovies = fallbackMovies.slice(0, 5);
        renderTrendingSlider();
    } else {
        popularMovies = fallbackMovies;
        renderMoviesGrid();
    }
}
