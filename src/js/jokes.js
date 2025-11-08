const API_URL = 'https://geek-jokes.sameerkumar.website/api?format=json';

const userName = sessionStorage.getItem('userName');
if (!userName) {
    window.location.href = 'index.html';
}

document.getElementById('displayName').textContent = userName;

const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
const currentDate = new Date().toLocaleDateString('en-US', options);
document.getElementById('currentDate').textContent = currentDate;

async function fetchJoke() {
    const loading = document.getElementById('loading');
    const jokeContainer = document.getElementById('jokeContainer');
    const errorContainer = document.getElementById('errorContainer');

    loading.style.display = 'block';
    jokeContainer.style.display = 'none';
    errorContainer.style.display = 'none';

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch joke');
        }

        const data = await response.json();
        
        await new Promise(resolve => setTimeout(resolve, 800));

        document.getElementById('jokeText').textContent = data.joke;
        
        loading.style.display = 'none';
        jokeContainer.style.display = 'block';

    } catch (error) {
        console.error('Error fetching joke:', error);
        loading.style.display = 'none';
        errorContainer.style.display = 'block';
    }
}

document.getElementById('btnNewJoke').addEventListener('click', fetchJoke);
document.getElementById('btnRetry').addEventListener('click', fetchJoke);

document.getElementById('btnBack').addEventListener('click', () => {
    sessionStorage.removeItem('userName');
    window.location.href = 'index.html';
});

fetchJoke();