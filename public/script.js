// Legal Expert System Frontend Logic

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('legal-search');
    const searchBtn = document.getElementById('search-btn');
    const rulesList = document.getElementById('rules-list');
    const adviceText = document.getElementById('advice-text');
    const loadingIndicator = document.getElementById('loading');

    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Handle search functionality
    async function handleSearch() {
        const query = searchInput.value.trim();
        
        if (!query) {
            showError('Please enter a legal situation');
            return;
        }

        // Show loading indicator
        loadingIndicator.classList.remove('hidden');
        rulesList.innerHTML = '';
        adviceText.textContent = 'Analyzing...';

        try {
            const response = await fetch('/api/legal-advice', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ situation: query })
            });

            if (!response.ok) {
                throw new Error('Server error');
            }

            const data = await response.json();
            displayResults(data);
        } catch (error) {
            showError('Error connecting to the legal reasoning engine');
            console.error('Error:', error);
        } finally {
            loadingIndicator.classList.add('hidden');
        }
    }

    // Display legal analysis results
    function displayResults(data) {
        // Clear previous results
        rulesList.innerHTML = '';
        
        // Display applicable rules
        if (data.rules && data.rules.length > 0) {
            data.rules.forEach(rule => {
                const li = document.createElement('li');
                li.textContent = rule;
                rulesList.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'No specific rules apply to this situation';
            rulesList.appendChild(li);
        }

        // Display legal advice
        adviceText.textContent = data.advice || 'No specific legal advice available for this situation';
    }

    // Show error message
    function showError(message) {
        adviceText.textContent = message;
        adviceText.style.color = 'var(--accent-color)';
        
        // Reset color after 3 seconds
        setTimeout(() => {
            adviceText.style.color = '';
        }, 3000);
    }

    // Fill example in search box
    window.fillExample = function(example) {
        searchInput.value = example;
        handleSearch();
    };
});