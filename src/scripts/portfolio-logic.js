// src/scripts/portfolio-logic.js

// Access global sampleWorksData from the Astro page (renamed from sampleWorks to avoid conflicts)
const allWorks = window.sampleWorksData;

// --- DOM Element References ---
const searchInput = document.getElementById('search-input');
const serviceFilterButtons = document.querySelectorAll('.filter-button');
const portfolioGrid = document.getElementById('portfolio-grid');
const noResultsMessage = document.getElementById('no-results-message');

// Modal elements
const modal = document.getElementById('car-detail-modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalImageBadge = document.getElementById('modal-image-badge');
const showBeforeBtn = document.getElementById('show-before-btn');
const showAfterBtn = document.getElementById('show-after-btn');
const modalServicesContainer = document.getElementById('modal-services-container');
const modalDescription = document.getElementById('modal-description');
const modalDate = document.getElementById('modal-date');
const modalCloseButtonTop = document.getElementById('modal-close-button-top');
const modalCloseButtonBottom = document.getElementById('modal-close-button-bottom');

// --- State Variables ---
let currentSearchTerm = '';
let currentSelectedService = '';
let currentSelectedWork = null; // Stores the currently viewed work in the modal

// --- Filtering and Rendering Logic ---

/**
 * Filters the car cards displayed on the page based on current search term and selected service.
 * Toggles visibility of cards and the "no results" message.
 */
function filterAndRenderCards() {
    const searchTermLower = currentSearchTerm.toLowerCase();
    let hasResults = false;

    // Iterate over all car cards already rendered by Astro
    const allCarCards = document.querySelectorAll('.car-card');
    allCarCards.forEach(card => {
        const make = card.dataset.make || '';
        const model = card.dataset.model || '';
        const services = JSON.parse(card.dataset.services || '[]'); // Parse services back from string

        const matchesSearch = make.includes(searchTermLower) || model.includes(searchTermLower);
        const matchesService = currentSelectedService === '' || services.includes(currentSelectedService);

        if (matchesSearch && matchesService) {
            card.style.display = ''; // Show the card
            hasResults = true;
        } else {
            card.style.display = 'none'; // Hide the card
        }
    });

    // Show/hide the "no results" message
    if (hasResults) {
        noResultsMessage.classList.add('hidden');
    } else {
        noResultsMessage.classList.remove('hidden');
    }
}

// Event listener for search input
searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value;
    filterAndRenderCards();
});

// Event listeners for service filter buttons
serviceFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Reset styles for all filter buttons
        serviceFilterButtons.forEach(btn => {
            btn.classList.remove('bg-amber-500', 'text-white');
            btn.classList.add('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
        });
        // Apply active style to the clicked button
        button.classList.add('bg-amber-500', 'text-white');
        button.classList.remove('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');

        currentSelectedService = button.dataset.serviceFilter || '';
        filterAndRenderCards();
    });
});

// Initial filter application when the script loads
document.addEventListener('DOMContentLoaded', filterAndRenderCards);


// --- Car Card Hover Effect (Pure JS) ---
document.querySelectorAll('.car-card').forEach(card => {
    const beforeImage = card.querySelector('.before-image');
    const afterImage = card.querySelector('.after-image');
    const imageBadge = card.querySelector('.image-badge');

    // Only add hover effects if both images and badge exist
    if (beforeImage && afterImage && imageBadge) {
        card.addEventListener('mouseenter', () => {
            beforeImage.style.opacity = '0';
            afterImage.style.opacity = '1';
            imageBadge.textContent = 'After';
            imageBadge.classList.remove('bg-amber-500');
            imageBadge.classList.add('bg-neutral-700');
        });

        card.addEventListener('mouseleave', () => {
            beforeImage.style.opacity = '1';
            afterImage.style.opacity = '0';
            imageBadge.textContent = 'Before';
            imageBadge.classList.remove('bg-neutral-700');
            imageBadge.classList.add('bg-amber-500');
        });
    }
});


// --- Modal Logic ---

/**
 * Populates the modal with data for the selected car work and displays it.
 * @param {object} work The car work object to display.
 */
function openModal(work) {
    currentSelectedWork = work; // Store the currently viewed work

    // Populate modal content
    modalTitle.textContent = `${work.year} ${work.make} ${work.model}`;
    modalDescription.textContent = work.description;
    modalDate.textContent = `Completed on ${work.date}`;

    // Clear and re-populate services
    modalServicesContainer.innerHTML = '';
    work.services.forEach(service => {
        const badge = document.createElement('span');
        badge.className = 'inline-flex items-center rounded-full border border-transparent bg-neutral-700 px-3 py-1 text-xs font-semibold text-neutral-300';
        badge.textContent = service;
        modalServicesContainer.appendChild(badge);
    });

    // Set initial image state to 'After'
    modalImage.src = work.afterImage;
    modalImageBadge.textContent = 'After Detailing';
    modalImageBadge.classList.remove('bg-neutral-700');
    modalImageBadge.classList.add('bg-amber-500'); // Active state for 'After' badge
    
    // Set button active states for 'After'
    showAfterBtn.classList.add('bg-amber-500', 'text-white');
    showAfterBtn.classList.remove('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
    showBeforeBtn.classList.add('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
    showBeforeBtn.classList.remove('bg-amber-500', 'text-white');

    modal.classList.remove('hidden'); // Show the modal
    document.body.classList.add('overflow-hidden'); // Prevent background scrolling
}

/**
 * Hides the modal and re-enables background scrolling.
 */
function closeModal() {
    modal.classList.add('hidden'); // Hide the modal
    document.body.classList.remove('overflow-hidden'); // Re-enable background scrolling
    currentSelectedWork = null; // Clear the selected work
}

// --- Event Listeners for Modal Interaction ---

// Attach event listeners to all "View Details" buttons on car cards
// Using event delegation for efficiency and for dynamically added cards (though here they are static)
document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('.view-details-button')) {
        const button = e.target.closest('.view-details-button');
        const workId = button.dataset.workId;
        const work = allWorks.find(w => w.id === workId);
        if (work) {
            openModal(work);
        }
    }
});

// Event listener for "Before" button in modal
showBeforeBtn.addEventListener('click', () => {
    if (currentSelectedWork) {
        modalImage.src = currentSelectedWork.beforeImage;
        modalImageBadge.textContent = 'Before Detailing';
        modalImageBadge.classList.remove('bg-amber-500');
        modalImageBadge.classList.add('bg-neutral-700');

        showBeforeBtn.classList.add('bg-amber-500', 'text-white');
        showBeforeBtn.classList.remove('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
        showAfterBtn.classList.add('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
        showAfterBtn.classList.remove('bg-amber-500', 'text-white');
    }
});

// Event listener for "After" button in modal
showAfterBtn.addEventListener('click', () => {
    if (currentSelectedWork) {
        modalImage.src = currentSelectedWork.afterImage;
        modalImageBadge.textContent = 'After Detailing';
        modalImageBadge.classList.remove('bg-neutral-700');
        modalImageBadge.classList.add('bg-amber-500');

        showAfterBtn.classList.add('bg-amber-500', 'text-white');
        showAfterBtn.classList.remove('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
        showBeforeBtn.classList.add('bg-neutral-700', 'text-neutral-300', 'hover:bg-neutral-600');
        showBeforeBtn.classList.remove('bg-amber-500', 'text-white');
    }
});

// Close modal buttons
modalCloseButtonTop.addEventListener('click', closeModal);
modalCloseButtonBottom.addEventListener('click', closeModal);

// Close modal when clicking outside its content area
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});