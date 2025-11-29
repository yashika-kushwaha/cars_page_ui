// Car data
const cars = [
    { id: 1, name: "Lamborghini Aventador", year: 2022, image: "images/sunset-supercar.jpg", description: "The Lamborghini Aventador represents the pinnacle of Italian supercar engineering.", specs: [{ name: "Engine", value: "6.5L V12" }, { name: "Horsepower", value: "770 HP" }, { name: "Top Speed", value: "217 mph" }, { name: "0-60 mph", value: "2.8 sec" }, { name: "Transmission", value: "7-speed ISR" }, { name: "Drive Type", value: "AWD" }] },
    { id: 2, name: "Ferrari 488 GTB", year: 2021, image: "images/488_GTB.jpg", description: "The Ferrari 488 GTB combines stunning Italian design with track-level performance.", specs: [{ name: "Engine", value: "3.9L V8 Twin-Turbo" }, { name: "Horsepower", value: "661 HP" }, { name: "Top Speed", value: "205 mph" }, { name: "0-60 mph", value: "3.0 sec" }, { name: "Transmission", value: "7-speed DCT" }, { name: "Drive Type", value: "RWD" }] },
    { id: 3, name: "Porsche 911 Turbo S", year: 2023, image: "images/Porsche.jpg", description: "The Porsche 911 Turbo S offers unparalleled performance combined with daily driving comfort.", specs: [{ name: "Engine", value: "3.8L Flat-6 Twin-Turbo" }, { name: "Horsepower", value: "640 HP" }, { name: "Top Speed", value: "205 mph" }, { name: "0-60 mph", value: "2.6 sec" }, { name: "Transmission", value: "8-speed PDK" }, { name: "Drive Type", value: "AWD" }] },
    { id: 4, name: "McLaren 720S", year: 2022, image: "images/futuristic-supercar.jpg", description: "The McLaren 720S showcases British engineering excellence with its carbon fiber construction.", specs: [{ name: "Engine", value: "4.0L V8 Twin-Turbo" }, { name: "Horsepower", value: "710 HP" }, { name: "Top Speed", value: "212 mph" }, { name: "0-60 mph", value: "2.8 sec" }, { name: "Transmission", value: "7-speed SSG" }, { name: "Drive Type", value: "RWD" }] },
    { id: 5, name: "Aston Martin DBS", year: 2021, image: "images/Aston.jpg", description: "The Aston Martin DBS combines British luxury with supercar performance in an elegant grand tourer.", specs: [{ name: "Engine", value: "5.2L V12 Twin-Turbo" }, { name: "Horsepower", value: "715 HP" }, { name: "Top Speed", value: "211 mph" }, { name: "0-60 mph", value: "3.2 sec" }, { name: "Transmission", value: "8-speed Automatic" }, { name: "Drive Type", value: "RWD" }] },
    { id: 6, name: "Bugatti Chiron", year: 2023, image: "images/Bugatti.jpg", description: "The Bugatti Chiron represents the ultimate in automotive engineering with its quad-turbo W16 engine.", specs: [{ name: "Engine", value: "8.0L Quad-Turbo W16" }, { name: "Horsepower", value: "1500 HP" }, { name: "Top Speed", value: "261 mph" }, { name: "0-60 mph", value: "2.4 sec" }, { name: "Transmission", value: "7-speed DCT" }, { name: "Drive Type", value: "AWD" }] }
];

// DOM Elements
const el = {
    carsGrid: document.getElementById('cars-grid'),
    searchInput: document.getElementById('search-input'),
    modal: document.getElementById('car-modal'),
    closeModal: document.getElementById('close-modal'),
    modalCarImage: document.getElementById('modal-car-image'),
    modalCarName: document.getElementById('modal-car-name'),
    modalCarYear: document.getElementById('modal-car-year'),
    modalCarDescription: document.getElementById('modal-car-description'),
    modalCarSpecs: document.getElementById('modal-car-specs'),
    contactForm: document.getElementById('contact-form'),
    menuToggle: document.getElementById('menu-toggle'),
    navLinks: document.getElementById('nav-links'),
    navbar: document.querySelector('.navbar'),
    submitBtn: document.querySelector('.submit-btn')
};

// Generate car cards
function generateCarCards(carsArray) {
    el.carsGrid.innerHTML = carsArray.map(car => `
        <div class="car-card">
            <div class="car-image"><img src="${car.image}" alt="${car.name}"></div>
            <div class="car-info">
                <h3>${car.name}</h3><span class="year">${car.year}</span>
                <p>${car.description}</p>
            </div>
        </div>
    `).join('');

    // Add click events to new cards
    document.querySelectorAll('.car-card').forEach((card, index) => {
        card.addEventListener('click', () => openModal(carsArray[index]));
    });
}

// Open modal with car details
function openModal(car) {
    el.modalCarImage.src = car.image;
    el.modalCarName.textContent = car.name;
    el.modalCarYear.textContent = car.year;
    el.modalCarDescription.textContent = car.description;
    el.modalCarSpecs.innerHTML = car.specs.map(spec => `
        <div class="spec-item">
            <span class="spec-name">${spec.name}</span>
            <span class="spec-value">${spec.value}</span>
        </div>
    `).join('');
    el.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModalFunc() {
    el.modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Filter cars based on search input
function filterCars() {
    const searchTerm = el.searchInput.value.toLowerCase();
    generateCarCards(cars.filter(car => car.name.toLowerCase().includes(searchTerm)));
}

// Create ripple effect on button click
function createRipple(e) {
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = (e.clientX - btn.getBoundingClientRect().left - radius) + 'px';
    circle.style.top = (e.clientY - btn.getBoundingClientRect().top - radius) + 'px';
    circle.classList.add('ripple');

    const ripple = btn.querySelector('.ripple');
    if (ripple) ripple.remove();
    btn.appendChild(circle);
}

// Toggle mobile menu
function toggleMenu() {
    el.navLinks.classList.toggle('active');
    const icon = el.menuToggle.querySelector('i');
    icon.className = el.navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
}

// Handle scroll event for navbar
function handleScroll() {
    el.navbar.classList.toggle('scrolled', window.scrollY > 50);
}

// Initialize particles background
function initParticles() {
    const container = document.getElementById('particles-js');
    for (let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 5 + 2;
        p.style.cssText = `position:absolute; width:${size}px; height:${size}px; background:rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.5 + 0.2}); border-radius:50%; left:${Math.random() * 100}%; top:${Math.random() * 100}%; box-shadow:0 0 10px rgba(255,255,255,0.5); animation:float ${Math.random() * 20 + 10}s infinite linear;`;
        container.appendChild(p);
    }

    // Add floating animation keyframes
    if (!document.querySelector('#particle-anim')) {
        const style = document.createElement('style');
        style.id = 'particle-anim';
        style.textContent = `@keyframes float { 0% { transform: translate(0,0) rotate(0); } 100% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(360deg); } }`;
        document.head.appendChild(style);
    }
}

// Initialize the website
function init() {
    generateCarCards(cars);

    // Event listeners
    el.searchInput.addEventListener('input', filterCars);
    el.closeModal.addEventListener('click', closeModalFunc);
    el.modal.addEventListener('click', e => e.target === el.modal && closeModalFunc());
    el.contactForm.addEventListener('submit', e => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        el.contactForm.reset();
    });
    el.submitBtn.addEventListener('click', createRipple);
    el.menuToggle.addEventListener('click', toggleMenu);
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            el.navLinks.classList.remove('active');
            el.menuToggle.querySelector('i').className = 'fas fa-bars';
        });
    });
    window.addEventListener('scroll', handleScroll);
    initParticles();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', init);