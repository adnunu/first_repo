document.getElementById('searchForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const word = document.getElementById('wordInput').value.trim();
    
    if (!word) {
        showError('Please enter a word');
        return;
    }
    
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('error').classList.add('hidden');
    document.getElementById('results').classList.add('hidden');
    
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        
        if (!response.ok) {
            throw new Error('Word not found');
        }
        
        const data = await response.json();
        displayWord(data[0]);
        
    } catch (error) {
        showError('Word not found. Try another word.');
    } finally {
        document.getElementById('loading').classList.add('hidden');
    }
});

function displayWord(wordData) {
    document.getElementById('wordTitle').textContent = wordData.word;
    
    let definitionsHTML = '';
    wordData.meanings.forEach(meaning => {
        meaning.definitions.slice(0, 3).forEach(def => {
            definitionsHTML += `<div class="definition">${def.definition}</div>`;
        });
    });
    
    document.getElementById('definitions').innerHTML = definitionsHTML;
    document.getElementById('results').classList.remove('hidden');
}

function showError(message) {
    document.getElementById('error').textContent = message;
    document.getElementById('error').classList.remove('hidden');
}