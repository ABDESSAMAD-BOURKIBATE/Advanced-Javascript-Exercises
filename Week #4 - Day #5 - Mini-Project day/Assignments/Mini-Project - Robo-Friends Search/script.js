// ====================================
// ROBOFRIENDS - JAVASCRIPT FUNCTIONALITY
// Advanced Robot Search & Filter System
// ====================================

console.log("🤖 RoboFriends - Loading...");

// ====================================
// ROBOT DATA ARRAY (PROVIDED ASSETS)
// ====================================
const robots = [
    {
        id: 1,
        name: 'Leanne Graham',
        username: 'Bret',
        email: 'Sincere@april.biz',
        image: 'https://robohash.org/1?200x200'
    },
    {
        id: 2,
        name: 'Ervin Howell',
        username: 'Antonette',
        email: 'Shanna@melissa.tv',
        image: 'https://robohash.org/2?200x200'
    },
    {
        id: 3,
        name: 'Clementine Bauch',
        username: 'Samantha',
        email: 'Nathan@yesenia.net',
        image: 'https://robohash.org/3?200x200'
    },
    {
        id: 4,
        name: 'Patricia Lebsack',
        username: 'Karianne',
        email: 'Julianne.OConner@kory.org',
        image: 'https://robohash.org/4?200x200'
    },
    {
        id: 5,
        name: 'Chelsey Dietrich',
        username: 'Kamren',
        email: 'Lucio_Hettinger@annie.ca',
        image: 'https://robohash.org/5?200x200'
    },
    {
        id: 6,
        name: 'Mrs. Dennis Schulist',
        username: 'Leopoldo_Corkery',
        email: 'Karley_Dach@jasper.info',
        image: 'https://robohash.org/6?200x200'
    },
    {
        id: 7,
        name: 'Kurtis Weissnat',
        username: 'Elwyn.Skiles',
        email: 'Telly.Hoeger@billy.biz',
        image: 'https://robohash.org/7?200x200'
    },
    {
        id: 8,
        name: 'Nicholas Runolfsdottir V',
        username: 'Maxime_Nienow',
        email: 'Sherwood@rosamond.me',
        image: 'https://robohash.org/8?200x200'
    },
    {
        id: 9,
        name: 'Glenna Reichert',
        username: 'Delphine',
        email: 'Chaim_McDermott@dana.io',
        image: 'https://robohash.org/9?200x200'
    },
    {
        id: 10,
        name: 'Clementina DuBuque',
        username: 'Moriah.Stanton',
        email: 'Rey.Padberg@karina.biz',
        image: 'https://robohash.org/10?200x200'
    }
];

// ====================================
// GLOBAL VARIABLES & STATE
// ====================================
let filteredRobots = [...robots];
let currentSearchTerm = '';
let isLoading = false;

// DOM Element References
const searchInput = document.getElementById('searchInput');
const clearButton = document.getElementById('clearSearch');
const searchResults = document.getElementById('searchResults');
const robotsGrid = document.getElementById('robotsGrid');
const loadingState = document.getElementById('loadingState');
const noResults = document.getElementById('noResults');
const showAllButton = document.getElementById('showAllRobots');

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Debounce function to limit search frequency
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @param {boolean} immediate - Execute immediately
 * @returns {Function} Debounced function
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

/**
 * Sanitize HTML to prevent XSS attacks
 * @param {string} str - String to sanitize
 * @returns {string} Sanitized string
 */
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

/**
 * Format search results text
 * @param {number} count - Number of results
 * @param {string} searchTerm - Current search term
 * @returns {string} Formatted results text
 */
function formatSearchResults(count, searchTerm) {
    if (!searchTerm) {
        return `Showing all ${count} robots`;
    }
    
    if (count === 0) {
        return `No robots found for "${searchTerm}"`;
    }
    
    if (count === 1) {
        return `Found 1 robot matching "${searchTerm}"`;
    }
    
    return `Found ${count} robots matching "${searchTerm}"`;
}

/**
 * Highlight search terms in text
 * @param {string} text - Text to highlight
 * @param {string} searchTerm - Term to highlight
 * @returns {string} Text with highlighted terms
 */
function highlightSearchTerm(text, searchTerm) {
    if (!searchTerm) return sanitizeHTML(text);
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return sanitizeHTML(text).replace(regex, '<mark>$1</mark>');
}

// ====================================
// ROBOT CARD GENERATION
// ====================================

/**
 * Create HTML for a single robot card
 * @param {Object} robot - Robot data object
 * @param {string} searchTerm - Current search term for highlighting
 * @returns {string} HTML string for robot card
 */
function createRobotCard(robot, searchTerm = '') {
    const { id, name, username, email, image } = robot;
    
    return `
        <div class="robot-card" data-robot-id="${id}">
            <div class="card-header">
                <img 
                    src="${image}" 
                    alt="${sanitizeHTML(name)} - Robot Avatar" 
                    class="robot-image"
                    loading="lazy"
                    onerror="this.src='https://robohash.org/default?200x200'"
                >
            </div>
            <div class="card-body">
                <h2 class="robot-name">${highlightSearchTerm(name, searchTerm)}</h2>
                <p class="robot-username">${highlightSearchTerm(username, searchTerm)}</p>
                <div class="robot-email">
                    <i class="fas fa-envelope"></i>
                    <span>${highlightSearchTerm(email, searchTerm)}</span>
                </div>
            </div>
        </div>
    `;
}

/**
 * Render all robot cards to the DOM
 * @param {Array} robotsToRender - Array of robot objects to render
 * @param {string} searchTerm - Current search term
 */
function renderRobots(robotsToRender, searchTerm = '') {
    console.log(`🎨 Rendering ${robotsToRender.length} robots...`);
    
    if (robotsToRender.length === 0) {
        showNoResults();
        return;
    }
    
    // Hide no results and show grid
    hideNoResults();
    showRobotsGrid();
    
    // Generate HTML for all robots
    const robotsHTML = robotsToRender
        .map(robot => createRobotCard(robot, searchTerm))
        .join('');
    
    // Update DOM with smooth transition
    robotsGrid.style.opacity = '0';
    
    setTimeout(() => {
        robotsGrid.innerHTML = robotsHTML;
        robotsGrid.style.opacity = '1';
        
        // Add staggered animation to cards
        const cards = robotsGrid.querySelectorAll('.robot-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
        
    }, 200);
    
    // Update search results text
    updateSearchResults(robotsToRender.length, searchTerm);
}

// ====================================
// SEARCH & FILTER FUNCTIONALITY
// ====================================

/**
 * Filter robots based on search term
 * @param {string} searchTerm - Term to search for
 * @returns {Array} Filtered array of robots
 */
function filterRobots(searchTerm) {
    if (!searchTerm.trim()) {
        return [...robots];
    }
    
    const term = searchTerm.toLowerCase().trim();
    
    return robots.filter(robot => {
        return (
            robot.name.toLowerCase().includes(term) ||
            robot.username.toLowerCase().includes(term) ||
            robot.email.toLowerCase().includes(term)
        );
    });
}

/**
 * Perform search and update display
 * @param {string} searchTerm - Search term from input
 */
function performSearch(searchTerm) {
    console.log(`🔍 Searching for: "${searchTerm}"`);
    
    currentSearchTerm = searchTerm;
    filteredRobots = filterRobots(searchTerm);
    
    // Show/hide clear button
    if (searchTerm.trim()) {
        clearButton.classList.add('visible');
    } else {
        clearButton.classList.remove('visible');
    }
    
    // Render filtered results
    renderRobots(filteredRobots, searchTerm);
}

/**
 * Debounced search function
 */
const debouncedSearch = debounce((searchTerm) => {
    performSearch(searchTerm);
}, 300);

/**
 * Handle search input changes
 * @param {Event} event - Input event
 */
function handleSearchInput(event) {
    const searchTerm = event.target.value;
    debouncedSearch(searchTerm);
}

/**
 * Clear search and show all robots
 */
function clearSearch() {
    console.log("🧹 Clearing search...");
    
    searchInput.value = '';
    currentSearchTerm = '';
    clearButton.classList.remove('visible');
    
    // Show all robots
    filteredRobots = [...robots];
    renderRobots(filteredRobots);
    
    // Focus back to search input
    searchInput.focus();
}

// ====================================
// UI STATE MANAGEMENT
// ====================================

/**
 * Show loading state
 */
function showLoading() {
    isLoading = true;
    loadingState.classList.remove('hidden');
    robotsGrid.classList.add('hidden');
    noResults.classList.add('hidden');
}

/**
 * Hide loading state
 */
function hideLoading() {
    isLoading = false;
    loadingState.classList.add('hidden');
}

/**
 * Show robots grid
 */
function showRobotsGrid() {
    robotsGrid.classList.remove('hidden');
    noResults.classList.add('hidden');
}

/**
 * Show no results state
 */
function showNoResults() {
    robotsGrid.classList.add('hidden');
    noResults.classList.remove('hidden');
    noResults.classList.add('visible');
}

/**
 * Hide no results state
 */
function hideNoResults() {
    noResults.classList.add('hidden');
    noResults.classList.remove('visible');
}

/**
 * Update search results text
 * @param {number} count - Number of results
 * @param {string} searchTerm - Current search term
 */
function updateSearchResults(count, searchTerm) {
    const resultsText = formatSearchResults(count, searchTerm);
    searchResults.textContent = resultsText;
    
    // Add some visual feedback
    searchResults.style.transform = 'scale(1.05)';
    setTimeout(() => {
        searchResults.style.transform = 'scale(1)';
    }, 200);
}

// ====================================
// EVENT LISTENERS
// ====================================

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    console.log("🎧 Setting up event listeners...");
    
    // Search input events
    searchInput.addEventListener('input', handleSearchInput);
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            clearSearch();
        }
    });
    
    // Clear button event
    clearButton.addEventListener('click', clearSearch);
    
    // Show all robots button
    showAllButton.addEventListener('click', clearSearch);
    
    // Keyboard navigation support
    document.addEventListener('keydown', (event) => {
        // Focus search input with Ctrl+F or Cmd+F
        if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
            event.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });
    
    // Handle image loading errors
    document.addEventListener('error', (event) => {
        if (event.target.tagName === 'IMG' && event.target.classList.contains('robot-image')) {
            console.warn(`Failed to load image: ${event.target.src}`);
            event.target.src = 'https://robohash.org/default?200x200';
        }
    }, true);
}

// ====================================
// INITIALIZATION & APP STARTUP
// ====================================

/**
 * Initialize the application
 */
function initializeApp() {
    console.log("🚀 Initializing RoboFriends App...");
    
    // Show loading state initially
    showLoading();
    
    // Setup event listeners
    setupEventListeners();
    
    // Simulate loading time for better UX
    setTimeout(() => {
        hideLoading();
        
        // Initial render of all robots
        filteredRobots = [...robots];
        renderRobots(filteredRobots);
        
        // Focus search input
        searchInput.focus();
        
        console.log("✅ RoboFriends App initialized successfully!");
        console.log(`📊 Loaded ${robots.length} robots`);
        
    }, 1000);
}

// ====================================
// ADVANCED FEATURES & ENHANCEMENTS
// ====================================

/**
 * Add advanced search analytics
 */
function trackSearchAnalytics(searchTerm, resultCount) {
    // In a real app, this would send data to analytics service
    console.log(`📈 Search Analytics: "${searchTerm}" returned ${resultCount} results`);
}

/**
 * Handle robot card interactions
 */
function setupCardInteractions() {
    robotsGrid.addEventListener('click', (event) => {
        const card = event.target.closest('.robot-card');
        if (card) {
            const robotId = card.dataset.robotId;
            const robot = robots.find(r => r.id === parseInt(robotId));
            
            if (robot) {
                console.log(`🤖 Robot clicked: ${robot.name}`);
                // In a real app, this might open a detailed view
                showRobotDetails(robot);
            }
        }
    });
}

/**
 * Show robot details (placeholder for future feature)
 * @param {Object} robot - Robot data
 */
function showRobotDetails(robot) {
    alert(`🤖 ${robot.name}\n@${robot.username}\n📧 ${robot.email}\n\nClick OK to continue browsing!`);
}

/**
 * Add keyboard shortcuts info
 */
function showKeyboardShortcuts() {
    console.log(`
    ⌨️  Keyboard Shortcuts:
    • Ctrl/Cmd + F: Focus search
    • Escape: Clear search
    • Click on cards: View details
    `);
}

// ====================================
// ERROR HANDLING & FALLBACKS
// ====================================

/**
 * Handle application errors
 * @param {Error} error - Error object
 */
function handleError(error) {
    console.error("❌ RoboFriends Error:", error);
    
    // Show user-friendly error message
    const errorHTML = `
        <div style="text-align: center; padding: 2rem; color: #ff6b6b;">
            <h2>🤖 Oops! Something went wrong</h2>
            <p>We're having trouble loading the robots. Please refresh the page.</p>
            <button onclick="location.reload()" style="
                background: var(--primary-green);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 25px;
                cursor: pointer;
                margin-top: 1rem;
            ">Refresh Page</button>
        </div>
    `;
    
    robotsGrid.innerHTML = errorHTML;
}

// ====================================
// APPLICATION STARTUP
// ====================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        initializeApp();
        setupCardInteractions();
        showKeyboardShortcuts();
    } catch (error) {
        handleError(error);
    }
});

// Handle page visibility changes (performance optimization)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log("📱 App hidden - pausing animations");
    } else {
        console.log("📱 App visible - resuming animations");
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        robots,
        filterRobots,
        createRobotCard,
        sanitizeHTML,
        formatSearchResults
    };
}

console.log("🎉 RoboFriends script loaded successfully!");