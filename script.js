// --- DOM Elements ---
const searchInput = document.getElementById('search-input');
const movieGrid = document.getElementById('movie-grid');
const messageArea = document.getElementById('message-area');
const modal = document.getElementById('movie-modal');
const modalCloseBtn = modal.querySelector('.close-btn');

// --- MOCK INDIAN MOVIE DATABASE ---
const movies = [
    {
        id: 1,
        title: 'RRR',
        poster: 'https://images.pexels.com/photos/1200450/pexels-photo-1200450.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        year: 2022, director: 'S. S. Rajamouli', rating: '7.9/10',
        plot: 'A fearless revolutionary and an officer in the British force, who once shared a deep bond, decide to join forces and chart out an inspirational path of freedom against the despotic rulers.',
        tags: ['action', 'drama', 'indian', 'epic']
    },
    {
        id: 2,
        title: '3 Idiots',
        poster: 'https://images.pexels.com/photos/255379/pexels-photo-255379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        year: 2009, director: 'Rajkumar Hirani', rating: '8.4/10',
        plot: 'Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently, even as the rest of the world called them "idiots".',
        tags: ['comedy', 'drama', 'indian', 'college']
    },
    {
        id: 3,
        title: 'Sholay',
        poster: 'https://images.pexels.com/photos/1666779/pexels-photo-1666779.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        year: 1975, director: 'Ramesh Sippy', rating: '8.1/10',
        plot: 'After his family is murdered by a notorious and ruthless bandit, a former police officer enlists the services of two outlaws to capture the bandit.',
        tags: ['action', 'adventure', 'classic', 'western']
    },
    {
        id: 4,
        title: 'Dilwale Dulhania Le Jayenge',
        poster: 'https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        year: 1995, director: 'Aditya Chopra', rating: '8.0/10',
        plot: 'When Raj and Simran first met on an inter-rail holiday in Europe, it was not exactly Love at first sight but when Simran is taken to India for an arranged marriage, things change.',
        tags: ['romance', 'drama', 'classic', 'love']
    },
    {
        id: 5,
        title: 'Andhadhun',
        poster: 'https://images.pexels.com/photos/209943/pexels-photo-209943.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        year: 2018, director: 'Sriram Raghavan', rating: '8.2/10',
        plot: 'A series of mysterious events change the life of a blind pianist, who must now report a crime that he should technically not know about.',
        tags: ['thriller', 'crime', 'mystery', 'comedy']
    }
];

// --- Functions ---
function displayMovies(moviesToDisplay) {
    movieGrid.innerHTML = '';
    if (moviesToDisplay.length === 0) {
        messageArea.textContent = 'No movies found for your search.';
        return;
    }
    messageArea.textContent = '';

    moviesToDisplay.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.id = movie.id;

        // --- THIS IS THE FIX ---
        // We are now adding a div with an h3 for the title
        // underneath the image tag.
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-card-info">
                <h3>${movie.title}</h3>
            </div>
        `;
        // --- END OF FIX ---
        
        movieGrid.appendChild(card);
    });
}

function searchMovies(query) {
    const lowerCaseQuery = query.toLowerCase();
    return movies.filter(movie => 
        movie.title.toLowerCase().includes(lowerCaseQuery) ||
        movie.tags.some(tag => tag.includes(lowerCaseQuery))
    );
}

function openModal(movie) {
    modal.querySelector('#modal-poster').src = movie.poster;
    modal.querySelector('#modal-title').textContent = movie.title;
    modal.querySelector('#modal-year').textContent = movie.year;
    modal.querySelector('#modal-rating').textContent = movie.rating;
    modal.querySelector('#modal-director').textContent = movie.director;
    modal.querySelector('#modal-plot').textContent = movie.plot;
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
}

// --- Event Listeners ---
searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim();
    const results = query ? searchMovies(query) : movies;
    displayMovies(results);
});

movieGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.movie-card');
    if (card) {
        const movieId = parseInt(card.dataset.id);
        const movie = movies.find(m => m.id === movieId);
        if (movie) openModal(movie);
    }
});

modalCloseBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// --- Initial Display ---
displayMovies(movies);

// --- Animated Placeholder Logic ---
function startPlaceholderAnimation() {
    const movieTitles = movies.map(movie => movie.title);
    let currentTitleIndex = 0;

    setInterval(() => {
        searchInput.placeholder = `Try searching for "${movieTitles[currentTitleIndex]}"...`;
        currentTitleIndex++;
        if (currentTitleIndex >= movieTitles.length) {
            currentTitleIndex = 0;
        }
    }, 3000);
}

startPlaceholderAnimation();