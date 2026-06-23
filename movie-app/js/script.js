// --- MOCK DATABASE ---
const movieDatabase = [
    {
        id: "fb-secrets",
        title: "Fantastic Beasts: The Secrets of Dumbledore",
        type: "movie",
        genre: "Fantasy / Adventure",
        rating: "7.8",
        year: "2022",
        duration: "2h 22m",
        description: "Le professeur Albus Dumbledore sait que le puissant mage noir Gellert Grindelwald cherche à prendre le contrôle du monde des sorciers. Incapable de l'arrêter seul, il confie au magizoologiste Norbert Dragonneau la direction d'une équipe intrépide composée de sorciers, de sorcières et d'un courageux boulanger Moldu pour une mission périlleuse.",
        poster: "https://m.media-amazon.com/images/M/MV5BMjMxOTM1OTI4MV5BMl5BanBnXkFtZTgwODE5OTYxMDI@._V1_.jpg",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnaTkE5L6v5E-dB2EUR5Ys4viPJ-lfyi_rqQziJQDVSVQl4F4YKozH4bw&s=10",
        cast: "Eddie Redmayne, Jude Law, Mads Mikkelsen, Ezra Miller",
        director: "David Yates"
    },
    {
        id: "mulan-2020",
        title: "Mulan",
        type: "movie",
        genre: "Action / Adventure",
        rating: "6.7",
        year: "2020",
        duration: "1h 55m",
        description: "Lorsque l'empereur de Chine publie un décret stipulant qu'un homme par famille doit servir dans l'armée impériale chinoise pour défendre le pays contre les Huns, Hua Mulan, la fille aînée d'un guerrier honoré, intervient pour prendre la place de son père malade. ",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWdZ0IZ_-W4N2NUpAMGOODGu4jHiPj1Mt-w1zR0LEsrQ&s=10",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhjxAFQahtt0Oy6ttWL8G_l4YdFkF_2JixSPx0Km0XXQ&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhjxAFQahtt0Oy6ttWL8G_l4YdFkF_2JixSPx0Km0XXQ&s=10",
        cast: "Yifei Liu, Donnie Yen, Gong Li, Jet Li",
        director: "Niki Caro"
    },
    {
        id: "ambulance-2022",
        title: "Ambulance",
        type: "action",
        genre: "Action / Thriller",
        rating: "7.1",
        year: "2022",
        duration: "2h 16m",
        description: "Le vétéran décoré Will Sharp, désespéré de trouver de l'argent pour couvrir les frais médicaux de sa femme, demande de l'aide à son frère adoptif Danny, un criminel de carrière charismatique. En guise d'alternative, Danny lui propose un coup : le plus grand braquage de banque de l'histoire de Los Angeles.",
        poster: "https://play-lh.googleusercontent.com/IfZbeZDvcGifyHrjtT09mfHXaZ5623T2xoPaobcTWIUFXxm8GsEYhlv6RcgZLu84fFZEgLoS14uGLZjHyjg_",
        backdrop: "https://fr.web.img6.acsta.net/c_310_420/pictures/22/02/21/18/59/0222383.jpg",
        cast: "Jake Gyllenhaal, Yahya Abdul-Mateen II, Eiza González",
        director: "Michael Bay"
    },
    {
        id: "op-mincemeat",
        title: "Operation Mincemeat",
        type: "series",
        genre: "Drama / History / War",
        rating: "6.6",
        year: "2021",
        duration: "2h 08m",
        description: "En 1943, deux officiers du renseignement britannique conçoivent un stratagème de tromperie farfelu impliquant un cadavre et de faux documents pour dissimuler le débarquement allié en Sicile, dans le but de sauver des milliers de vies et de renverser le cours de la Seconde Guerre mondiale.",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqzb0KgBtCd9C3-hIQ-fVMGZX7Y_wHOEfQVDcbfQSx2A&s=10",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOgaGrdtg0Okn2WsFyZpcVyRz9cPtxtiyo6R7NDGrR8vrxxV1ZMukViUU&s=10",
        cast: "Colin Firth, Matthew Macfadyen, Kelly Macdonald, Johnny Flynn",
        director: "John Madden"
    },
    {
        id: "memory-2022",
        title: "Memory",
        type: "movie",
        genre: "Action / Thriller",
        rating: "6.2",
        year: "2022",
        duration: "1h 54m",
        description: "Alex Lewis est un assassin professionnel reconnu pour sa précision et sa discrétion. Pris dans un dilemme moral, Alex refuse d’accomplir une mission qui va à l’encontre de son code d’honneur et doit rapidement traquer et éliminer les personnes qui l’ont engagé avant qu’elles ne le retrouvent.",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ-_igPx6e9GQW_HUdOE-zg5gCXEFUAFluEBnINeTjaw&s=10",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ-_igPx6e9GQW_HUdOE-zg5gCXEFUAFluEBnINeTjaw&s=10",
        cast: "Liam Neeson, Guy Pearce, Monica Bellucci, Harold Torres",
        director: "Martin Campbell"
    },
    {
        id: "privilege-2022",
        title: "Privilege",
        type: "tvshow",
        genre: "Horror / Mystery",
        rating: "5.8",
        year: "2022",
        duration: "1h 47m",
        description: "Un adolescent fortuné et ses amis, qui fréquentent une école privée prestigieuse, découvrent une sombre conspiration en enquêtant sur une série d’événements surnaturels étranges qui semblent viser les élèves privilégiés de leur promotion.",
        poster: "https://image.tmdb.org/t/p/w500/qBLi3Nd5JMQGMiOmmfuPgLw5SzD.jpg",
        backdrop: "https://image.tmdb.org/t/p/w500/qBLi3Nd5JMQGMiOmmfuPgLw5SzD.jpg",
        cast: "Max Schimmelpfennig, Lise Risom Olsen, Roman Knižka, Lea van Acken",
        director: "Felix Fuchssteiner"
    },
    {
        id: "the-batman-2022",
        title: "The Batman",
        type: "series",
        genre: "Action / Crime / Drama",
        rating: "8.3",
        year: "2022",
        duration: "2h 56m",
        description: "Lorsque un tueur en série sadique commence à assassiner des figures politiques importantes à Gotham, Batman est forcé d'enquêter sur la corruption cachée de la ville et de remettre en question l'implication de sa famille, tout en forgeant de nouvelles alliances pour arrêter la menace.",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4HrdBAjaHJ_F-fRuz5JVUtOEpQkjwMg9JvUo_iyk_Vw&s=10",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfJYncvQL3JY_ROVEeIDekmpJBvp_A9ly_2EwZ7wCHMNqzTDY3QdD8xgCL&s=10",
        cast: "Robert Pattinson, Zoë Kravitz, Jeffrey Wright, Colin Farrell",
        director: "Matt Reeves"
    },
    {
        id: "dune-2-2024",
        title: "Dune: Part Two",
        type: "animation",
        genre: "Sci-Fi / Adventure",
        rating: "8.8",
        year: "2024",
        duration: "2h 46m",
        description: "Paul Atréides s’allie à Chani et aux Fremen tout en cherchant à se venger des conspirateurs qui ont détruit sa famille. Face à un choix entre l’amour de sa vie et le destin de l’univers, il tente d’empêcher un terrible avenir de se réaliser.",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8RHB2-5b_4eygbI0SL-uBQbQs8-MmsE9ojSuH6K-yIOl8-_ZaxOAlRR1EiPZ9i4v6ehzjbEA2WUp80rqbwNPgJDLLxc5ol9evQooxpQ&s=10",
        backdrop: "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Austin Butler",
        director: "Denis Villeneuve"
    }
];

// --- HERO BANNER DATA (SLIDES) ---
const sliderDatabase = [
    {
        id: "fb-secrets",
        badge: "Live",
        title: "Fantastic Beasts:<br>The Secrets of Dumbledore",
        description: "Découvrez des aventures magiques et des histoires inoubliables du monde magique. Le professeur Albus Dumbledore entreprend pour arrêter le redoutable Gellert Grindelwald.",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoZ0PST6mdHvVc3Ukb49gP7n7cyah25WNjLOm2Wzn6_A&s=10"
    },
    {
        id: "the-batman-2022",
        badge: "New Release",
        title: "The Batman",
        description: "Découvrez la vérité sur les secrets sombres de Gotham. Lorsqu'un tueur en série sadique commence à assassiner des figures politiques, Batman doit descendre dans les ombres de la corruption.",
        backdrop: "https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        id: "dune-2-2024",
        badge: "Trending",
        title: "Dune: Part Two",
        description: "La légendaire histoire de Paul Atreides continue. Assistez à l'émergence des Fremen et à la guerre ultime pour le précieux spice d'Arrakis.",
        backdrop: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqbB6WlBNzaWgKp163R4Yp9touM5JWFi86vJ7MU7S9cXCYAFls7FSpb_8&s=10"
    }
];

// --- APP STATE ---
let state = {
    favorites: JSON.parse(localStorage.getItem('tvmov_favorites')) || [],
    activeCategory: 'all', // 'all', 'movies', 'tvshows', 'series', 'animations', 'favorites', 'library', 'history'
    searchQuery: '',
    currentSlideIndex: 0,
    slideInterval: null
};

// --- DOM ELEMENTS ---
const elements = {
    movieGrid: document.getElementById('movieGrid'),
    searchInput: document.getElementById('searchInput'),
    searchWrapper: document.getElementById('searchWrapper'),
    searchBtn: document.getElementById('searchBtn'),
    heroSection: document.getElementById('heroSection'),
    heroBadgeText: document.getElementById('heroBadgeText'),
    heroTitle: document.getElementById('heroTitle'),
    heroDescription: document.getElementById('heroDescription'),
    heroPrevBtn: document.getElementById('heroPrevBtn'),
    heroNextBtn: document.getElementById('heroNextBtn'),
    heroWatchNowBtn: document.getElementById('heroWatchNowBtn'),
    sidebarLinks: document.querySelectorAll('.sidebar-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-item'),
    navLinks: document.querySelectorAll('.navbar-nav .nav-link'),
    navbar: document.querySelector('.navbar'),
    detailModal: document.getElementById('movieDetailsModal')
};

// --- MOVIE CARD RENDERING ---
function renderMovies() {
    elements.movieGrid.innerHTML = '';
    
    // Filter movies based on search and category
    const filteredMovies = movieDatabase.filter(movie => {
        // Search filter (title or genre match)
        const matchesSearch = movie.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                              movie.genre.toLowerCase().includes(state.searchQuery.toLowerCase());
        
        // Category filter
        let matchesCategory = true;
        if (state.activeCategory === 'movies') {
            matchesCategory = movie.type === 'movie' || movie.type === 'action';
        } else if (state.activeCategory === 'tvshows') {
            matchesCategory = movie.type === 'tvshow';
        } else if (state.activeCategory === 'series') {
            matchesCategory = movie.type === 'series';
        } else if (state.activeCategory === 'animations') {
            matchesCategory = movie.type === 'animation';
        } else if (state.activeCategory === 'favorites') {
            matchesCategory = state.favorites.includes(movie.id);
        } else if (state.activeCategory === 'library' || state.activeCategory === 'history') {
            // Mock empty states for these subcategories
            matchesCategory = false;
        }
        
        return matchesSearch && matchesCategory;
    });

    // Handle empty state
    if (filteredMovies.length === 0) {
        let emptyMessage = `
            <div class="no-results fade-in-up">
                <i class="bi bi-camera-reels"></i>
                <h4>Aucun film trouvé</h4>
                <p class="text-secondary">Essayez d'autres mots-clés ou modifiez vos filtres.</p>
            </div>
        `;
        if (state.activeCategory === 'favorites') {
            emptyMessage = `
                <div class="no-results fade-in-up">
                    <i class="bi bi-heart"></i>
                    <h4>Aucun favori pour le moment</h4>
                    <p class="text-secondary">Cliquez sur l'icône de cœur sur les films pour les ajouter ici.</p>
                </div>
            `;
        }
        elements.movieGrid.innerHTML = emptyMessage;
        return;
    }

    // Render cards
    filteredMovies.forEach(movie => {
        const isFav = state.favorites.includes(movie.id);
        const cardCol = document.createElement('div');
        cardCol.className = 'col-6 col-md-4 col-lg-3 col-xl-2 movie-card-wrapper fade-in-up';
        
        cardCol.innerHTML = `
            <div class="movie-card">
                <!-- Heart icon overlays -->
                <div class="favorite-btn-overlay">
                    <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${movie.id}" aria-label="Ajouter aux favoris">
                        <i class="bi bi-heart"></i>
                    </button>
                </div>
                
                <!-- Poster -->
                <div class="movie-poster-wrapper">
                    <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
                    <div class="movie-card-overlay">
                        <button class="btn-details" data-id="${movie.id}">Voir détails</button>
                    </div>
                </div>
                
                <!-- Card Footer Info -->
                <div class="movie-card-body">
                    <h5 class="movie-card-title" title="${movie.title}">${movie.title}</h5>
                    <div class="movie-card-info">
                        <span class="movie-card-genre">${movie.genre.split(' / ')[0]}</span>
                        <span class="movie-card-rating">
                            <i class="bi bi-star-fill"></i> ${movie.rating}
                        </span>
                    </div>
                </div>
            </div>
        `;

        // Bind Favorite Action
        const favBtn = cardCol.querySelector('.favorite-btn');
        favBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(movie.id);
        });

        // Bind Details Action
        const detailsBtn = cardCol.querySelector('.btn-details');
        detailsBtn.addEventListener('click', () => {
            openDetails(movie.id);
        });

        elements.movieGrid.appendChild(cardCol);
    });
}

// --- FAVORITES MANAGEMENT ---
function toggleFavorite(id) {
    const index = state.favorites.indexOf(id);
    if (index === -1) {
        state.favorites.push(id);
    } else {
        state.favorites.splice(index, 1);
    }
    
    // Save to LocalStorage
    localStorage.setItem('tvmov_favorites', JSON.stringify(state.favorites));
    
    // Re-render
    renderMovies();
}

// --- HERO SLIDER ---
function updateSlider(index) {
    // Wrap index around
    if (index >= sliderDatabase.length) {
        state.currentSlideIndex = 0;
    } else if (index < 0) {
        state.currentSlideIndex = sliderDatabase.length - 1;
    } else {
        state.currentSlideIndex = index;
    }

    const slide = sliderDatabase[state.currentSlideIndex];

    // Fade effect on slide change
    elements.heroSection.style.opacity = 0.4;
    setTimeout(() => {
        elements.heroSection.style.backgroundImage = `url('${slide.backdrop}')`;
        elements.heroBadgeText.innerText = slide.badge;
        elements.heroTitle.innerHTML = slide.title;
        elements.heroDescription.innerText = slide.description;
        elements.heroWatchNowBtn.setAttribute('data-id', slide.id);
        elements.heroSection.style.opacity = 1;
    }, 250);
}

function startSliderInterval() {
    clearInterval(state.slideInterval);
    state.slideInterval = setInterval(() => {
        updateSlider(state.currentSlideIndex + 1);
    }, 6000);
}

// --- MOVIE DETAILS MODAL ---
function openDetails(id) {
    const movie = movieDatabase.find(m => m.id === id);
    if (!movie) return;

    // Fill Modal Contents
    document.getElementById('modalBanner').style.backgroundImage = `url('${movie.backdrop}')`;
    document.getElementById('modalPoster').src = movie.poster;
    document.getElementById('modalPoster').alt = movie.title;
    document.getElementById('modalTitle').innerText = movie.title;
    document.getElementById('modalYear').innerText = movie.year;
    document.getElementById('modalDuration').innerText = movie.duration;
    document.getElementById('modalRating').innerHTML = `<i class="bi bi-star-fill"></i> ${movie.rating}`;
    document.getElementById('modalGenre').innerText = movie.genre;
    document.getElementById('modalDesc').innerText = movie.description;
    document.getElementById('modalDirector').innerText = movie.director;
    document.getElementById('modalCast').innerText = movie.cast;

    // Bind Favorite button inside modal
    const modalFavBtn = document.getElementById('modalFavBtn');
    const updateModalFavState = () => {
        const isFav = state.favorites.includes(movie.id);
        if (isFav) {
            modalFavBtn.classList.add('active');
            modalFavBtn.innerHTML = `<i class="bi bi-heart-fill me-2"></i> Retirer des favoris`;
        } else {
            modalFavBtn.classList.remove('active');
            modalFavBtn.innerHTML = `<i class="bi bi-heart me-2"></i> Ajouter aux favoris`;
        }
    };
    updateModalFavState();

    // Re-bind click event to toggle fav inside modal
    modalFavBtn.replaceWith(modalFavBtn.cloneNode(true));
    const newModalFavBtn = document.getElementById('modalFavBtn');
    newModalFavBtn.addEventListener('click', () => {
        toggleFavorite(movie.id);
        updateModalFavState();
    });

    // Show Modal
    const bsModal = new bootstrap.Modal(elements.detailModal);
    bsModal.show();
}

// --- NAVIGATION & EVENT LISTENERS ---
function selectCategory(category) {
    state.activeCategory = category;

    // Update Desktop Sidebar Links
    elements.sidebarLinks.forEach(link => {
        const cat = link.getAttribute('data-category');
        if (cat === category) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update Mobile Nav Links
    elements.mobileNavLinks.forEach(link => {
        const cat = link.getAttribute('data-category');
        if (cat === category) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update Top Header Navbar Links
    elements.navLinks.forEach(link => {
        const cat = link.getAttribute('data-category');
        if (cat === category) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update section title text
    const titleMap = {
        'all': 'Popular Movies',
        'movies': 'Movies & Hits',
        'tvshows': 'TV Shows',
        'series': 'Series & Dramas',
        'animations': 'Animations',
        'favorites': 'Mes Favoris',
        'library': 'Ma Bibliothèque',
        'history': 'Mon Historique'
    };
    document.getElementById('sectionTitleText').innerText = titleMap[category] || 'Popular Movies';

    // Rerender list
    renderMovies();
    
    // Auto scroll down to films section on mobile when changing tabs
    if (window.innerWidth < 992) {
        document.getElementById('moviesSection').scrollIntoView({ behavior: 'smooth' });
    }
}

function setupEventListeners() {
    // 1. Scroll listener for Navbar blur styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.navbar.classList.add('scrolled');
        } else {
            elements.navbar.classList.remove('scrolled');
        }
    });

    // 2. Search Dynamic Expand & Trigger
    elements.searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        elements.searchWrapper.classList.toggle('active');
        if (elements.searchWrapper.classList.contains('active')) {
            elements.searchInput.focus();
        }
    });

    elements.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderMovies();
    });

    // Close search input if clicked outside
    document.addEventListener('click', (e) => {
        if (!elements.searchWrapper.contains(e.target) && elements.searchWrapper.classList.contains('active')) {
            if (elements.searchInput.value === '') {
                elements.searchWrapper.classList.remove('active');
            }
        }
    });

    // 3. Category selector events
    // Desktop Sidebar
    elements.sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            selectCategory(category);
        });
    });

    // Mobile Navigation Bottom Bar
    elements.mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            selectCategory(category);
        });
    });

    // Navbar Top Items
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            selectCategory(category);
        });
    });

    // 4. Hero Slider Controls
    elements.heroPrevBtn.addEventListener('click', () => {
        updateSlider(state.currentSlideIndex - 1);
        startSliderInterval(); // Reset interval timer
    });

    elements.heroNextBtn.addEventListener('click', () => {
        updateSlider(state.currentSlideIndex + 1);
        startSliderInterval(); // Reset interval timer
    });

    elements.heroWatchNowBtn.addEventListener('click', (e) => {
        const id = e.target.closest('button').getAttribute('data-id');
        openDetails(id);
    });
}

// --- INITIALIZATION ---
function init() {
    setupEventListeners();
    updateSlider(0);
    startSliderInterval();
    renderMovies();
}

// Start everything when DOM is ready
document.addEventListener('DOMContentLoaded', init);
