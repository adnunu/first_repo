console.log('Script.js loaded successfully!');

// DOM Elements
const searchForm = document.getElementById('searchForm');
const wordInput = document.getElementById('wordInput');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up event listeners');
    
    if (!searchForm) {
        console.error('Search form not found!');
        return;
    }
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const word = wordInput.value;
        console.log('Searching for:', word);
        
        if (!word) {
            alert('Please enter a word');
            return;
        }
        
        // Simple test
        document.getElementById('wordTitle').textContent = `You searched: ${word}`;
        document.getElementById('results').classList.remove('hidden');
    });
});

console.log('Script execution complete');