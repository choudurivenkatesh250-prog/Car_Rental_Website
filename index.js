const API_URL = "https://freetestapi.com/api/v1/cars";
const PROXY_URL = "https://api.allorigins.win/raw?url=";

const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

async function fetchCars() {
    const container = document.getElementById('carContainer');
    const loader = document.getElementById('loadingIndicator');
    const errorMsg = document.getElementById('errorMessage');

    container.innerHTML = '';
    loader.classList.remove('d-none');
    errorMsg.classList.add('d-none');

    try {
        const response = await fetch(`${PROXY_URL}${encodeURIComponent(API_URL)}`);
        if (!response.ok) throw new Error("Fetch failed");

        const data = await response.json();

        const shuffled = data.sort(() => Math.random() - 0.5).slice(0, 6);

        displayCars(shuffled);
    } catch (error) {
        errorMsg.classList.remove('d-none');
    } finally {
        loader.classList.add('d-none');
    }
}

function displayCars(cars) {
    const container = document.getElementById('carContainer');
    cars.forEach(car => {
        const carCard = `
            <div class="col-md-6 mb-4">
                <div class="card h-100 border shadow-sm">
                    <img src="${car.image}" class="card-img-top" alt="${car.make}" onerror="this.src='https://via.placeholder.com/300x200?text=Car+Image'">
                    <div class="card-body">
                        <h5 class="card-title">${car.make} ${car.model}</h5>
                        <p class="card-text">
                            <strong>Year:</strong> ${car.year}<br>
                            <strong>Color:</strong> ${car.color}<br>
                            <strong>Price:</strong> $${car.price}/day
                        </p>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += carCard;
    });
}

document.getElementById('refreshCars').addEventListener('click', fetchCars);

document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msgDiv = document.getElementById('bookingMessage');

    msgDiv.innerHTML = `<div class="alert alert-success">Booking successful! We will contact you soon.</div>`;
    e.target.reset();
});

fetchCars();