// Random Quote Generator - Complete Implementation

// Part 1: Array of quote objects with id, author, and quote
let quotes = [
    {
        id: 0,
        author: "Charles Lindbergh",
        quote: "Life is like a landscape. You live in the midst of it but can describe it only from the vantage point of distance.",
        likes: 5
    },
    {
        id: 1,
        author: "Albert Einstein",
        quote: "Try not to become a person of success, but rather try to become a person of value.",
        likes: 12
    },
    {
        id: 2,
        author: "Maya Angelou",
        quote: "You will face many defeats in life, but never let yourself be defeated.",
        likes: 8
    },
    {
        id: 3,
        author: "Steve Jobs",
        quote: "Innovation distinguishes between a leader and a follower.",
        likes: 15
    },
    {
        id: 4,
        author: "Winston Churchill",
        quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        likes: 10
    },
    {
        id: 5,
        author: "Albert Einstein",
        quote: "Imagination is more important than knowledge.",
        likes: 7
    },
    {
        id: 6,
        author: "Maya Angelou",
        quote: "If you don't like something, change it. If you can't change it, change your attitude.",
        likes: 6
    },
    {
        id: 7,
        author: "Mark Twain",
        quote: "The secret of getting ahead is getting started.",
        likes: 9
    }
];

// Variables for state management
let currentQuoteId = null;
let filteredQuotes = [];
let currentFilteredIndex = 0;
let isFiltered = false;

// DOM Elements
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const generateBtn = document.getElementById('generateBtn');
const quoteActions = document.getElementById('quoteActions');
const likeCount = document.getElementById('likeCount');
const analysisResult = document.getElementById('analysisResult');

// Part 1: Generate Random Quote Function
function generateRandomQuote() {
    // Ensure we don't show the same quote twice in a row
    let availableQuotes = quotes.filter(quote => quote.id !== currentQuoteId);
    
    if (availableQuotes.length === 0) {
        availableQuotes = quotes; // If all quotes have been shown, reset
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    const selectedQuote = availableQuotes[randomIndex];
    
    displayQuote(selectedQuote);
    currentQuoteId = selectedQuote.id;
    
    // Show quote actions
    quoteActions.style.display = 'block';
    analysisResult.textContent = '';
}

// Function to display a quote
function displayQuote(quote) {
    quoteText.textContent = `"${quote.quote}"`;
    quoteAuthor.textContent = `- ${quote.author}`;
    likeCount.textContent = quote.likes;
    
    // Add animation effect
    const quoteSection = document.getElementById('quoteDisplay');
    quoteSection.style.opacity = '0';
    setTimeout(() => {
        quoteSection.style.opacity = '1';
    }, 100);
}

// Part 2: Character and Word Count Functions
function getCharacterCountWithSpaces(text) {
    return text.length;
}

function getCharacterCountWithoutSpaces(text) {
    return text.replace(/\s/g, '').length;
}

function getWordCount(text) {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Part 2: Add new quote function
function addNewQuote(quote, author) {
    const newId = quotes.length > 0 ? Math.max(...quotes.map(q => q.id)) + 1 : 0;
    const newQuote = {
        id: newId,
        author: author.trim(),
        quote: quote.trim(),
        likes: 0
    };
    
    quotes.push(newQuote);
    updateStatistics();
    
    // Show success message
    showMessage('Quote added successfully!', 'success');
    
    // Clear form
    document.getElementById('newQuoteText').value = '';
    document.getElementById('newQuoteAuthor').value = '';
}

// Part 3: Filter quotes by author
function filterQuotesByAuthor(authorName) {
    filteredQuotes = quotes.filter(quote => 
        quote.author.toLowerCase().includes(authorName.toLowerCase())
    );
    
    if (filteredQuotes.length === 0) {
        showMessage(`No quotes found by "${authorName}"`, 'error');
        return;
    }
    
    isFiltered = true;
    currentFilteredIndex = 0;
    
    // Display first filtered quote
    displayQuote(filteredQuotes[currentFilteredIndex]);
    currentQuoteId = filteredQuotes[currentFilteredIndex].id;
    
    // Show navigation section
    updateNavigationDisplay();
    quoteActions.style.display = 'block';
}

// Part 3: Navigation functions
function showPreviousQuote() {
    if (isFiltered && filteredQuotes.length > 1) {
        currentFilteredIndex = (currentFilteredIndex - 1 + filteredQuotes.length) % filteredQuotes.length;
        displayQuote(filteredQuotes[currentFilteredIndex]);
        currentQuoteId = filteredQuotes[currentFilteredIndex].id;
        updateNavigationDisplay();
    }
}

function showNextQuote() {
    if (isFiltered && filteredQuotes.length > 1) {
        currentFilteredIndex = (currentFilteredIndex + 1) % filteredQuotes.length;
        displayQuote(filteredQuotes[currentFilteredIndex]);
        currentQuoteId = filteredQuotes[currentFilteredIndex].id;
        updateNavigationDisplay();
    }
}

function updateNavigationDisplay() {
    const navigationSection = document.getElementById('navigationSection');
    const quotePosition = document.getElementById('quotePosition');
    const totalFiltered = document.getElementById('totalFiltered');
    const filteredAuthor = document.getElementById('filteredAuthor');
    
    if (isFiltered && filteredQuotes.length > 0) {
        navigationSection.style.display = 'block';
        quotePosition.textContent = currentFilteredIndex + 1;
        totalFiltered.textContent = filteredQuotes.length;
        filteredAuthor.textContent = filteredQuotes[currentFilteredIndex].author;
        
        // Enable/disable navigation buttons
        document.getElementById('prevBtn').disabled = filteredQuotes.length <= 1;
        document.getElementById('nextBtn').disabled = filteredQuotes.length <= 1;
    } else {
        navigationSection.style.display = 'none';
    }
}

// Clear filter function
function clearFilter() {
    isFiltered = false;
    filteredQuotes = [];
    currentFilteredIndex = 0;
    document.getElementById('navigationSection').style.display = 'none';
    document.getElementById('authorFilter').value = '';
    
    // Generate a new random quote
    generateRandomQuote();
    showMessage('Filter cleared. Showing random quotes.', 'success');
}

// Like quote function
function likeCurrentQuote() {
    const currentQuote = getCurrentQuote();
    if (currentQuote) {
        currentQuote.likes++;
        likeCount.textContent = currentQuote.likes;
        updateStatistics();
        
        // Add animation effect
        const likeBtn = document.getElementById('likeBtn');
        likeBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            likeBtn.style.transform = 'scale(1)';
        }, 200);
    }
}

// Get current displayed quote
function getCurrentQuote() {
    return quotes.find(quote => quote.id === currentQuoteId);
}

// Update statistics
function updateStatistics() {
    document.getElementById('totalQuotes').textContent = quotes.length;
    document.getElementById('totalLikes').textContent = quotes.reduce((sum, quote) => sum + quote.likes, 0);
    document.getElementById('uniqueAuthors').textContent = [...new Set(quotes.map(quote => quote.author))].length;
}

// Show message function
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    document.querySelector('.container').insertBefore(messageDiv, document.querySelector('.quote-container'));
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Part 1: Generate Quote Button
    generateBtn.addEventListener('click', generateRandomQuote);
    
    // Part 2: Quote Analysis Buttons
    document.getElementById('charWithSpaceBtn').addEventListener('click', () => {
        const currentQuote = getCurrentQuote();
        if (currentQuote) {
            const count = getCharacterCountWithSpaces(currentQuote.quote);
            analysisResult.textContent = `Characters (with spaces): ${count}`;
        }
    });
    
    document.getElementById('charWithoutSpaceBtn').addEventListener('click', () => {
        const currentQuote = getCurrentQuote();
        if (currentQuote) {
            const count = getCharacterCountWithoutSpaces(currentQuote.quote);
            analysisResult.textContent = `Characters (without spaces): ${count}`;
        }
    });
    
    document.getElementById('wordCountBtn').addEventListener('click', () => {
        const currentQuote = getCurrentQuote();
        if (currentQuote) {
            const count = getWordCount(currentQuote.quote);
            analysisResult.textContent = `Word count: ${count}`;
        }
    });
    
    document.getElementById('likeBtn').addEventListener('click', likeCurrentQuote);
    
    // Part 2: Add Quote Form
    document.getElementById('addQuoteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const quoteText = document.getElementById('newQuoteText').value.trim();
        const authorName = document.getElementById('newQuoteAuthor').value.trim();
        
        if (quoteText && authorName) {
            addNewQuote(quoteText, authorName);
        }
    });
    
    // Part 3: Filter Form
    document.getElementById('filterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const authorName = document.getElementById('authorFilter').value.trim();
        
        if (authorName) {
            filterQuotesByAuthor(authorName);
        }
    });
    
    // Part 3: Navigation Buttons
    document.getElementById('prevBtn').addEventListener('click', showPreviousQuote);
    document.getElementById('nextBtn').addEventListener('click', showNextQuote);
    document.getElementById('clearFilterBtn').addEventListener('click', clearFilter);
    
    // Initialize statistics
    updateStatistics();
    
    // Show welcome message
    setTimeout(() => {
        showMessage('Welcome to Random Quote Generator! Click "Generate Quote" to start.', 'success');
    }, 500);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        generateRandomQuote();
    } else if (e.key === 'ArrowLeft' && isFiltered) {
        showPreviousQuote();
    } else if (e.key === 'ArrowRight' && isFiltered) {
        showNextQuote();
    }
});

// Export for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        quotes,
        generateRandomQuote,
        addNewQuote,
        filterQuotesByAuthor,
        getCharacterCountWithSpaces,
        getCharacterCountWithoutSpaces,
        getWordCount
    };
}