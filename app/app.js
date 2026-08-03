// 1. Grab reference points from the HTML DOM
const mediaForm = document.getElementById('media-form');
const mediaGrid = document.getElementById('media-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

// 2. Initialize our collection data array and tracking state
let myCollection = JSON.parse(localStorage.getItem('tastemaker_data')) || [];
let currentFilter = 'all'; // Tracks which category we are looking at

// 3. Helper function to draw a single card
function renderCard(item, originalIndex) {
    const card = document.createElement('div');
    card.classList.add('media-card');
    card.setAttribute('data-index', originalIndex);

    let badgeClass = 'badge-movie';
    if (item.type === 'TV Show') badgeClass = 'badge-tv';
    if (item.type === 'Game') badgeClass = 'badge-game';

    card.innerHTML = `
        <span class="type-badge ${badgeClass}">${item.type}</span>
        <button class="delete-btn" style="position: absolute; top: 8px; right: 8px; background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 1.1rem;">&times;</button>
        <h3 style="margin-top: 0.5rem;">${item.title}</h3>
    `;

    // Handle data item deletion
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        myCollection.splice(originalIndex, 1);
        localStorage.setItem('tastemaker_data', JSON.stringify(myCollection));
        refreshGrid();
    });

    mediaGrid.appendChild(card);
}

// 4. Helper function to clear and selectively redraw the grid matching our active filter category
function refreshGrid() {
    mediaGrid.innerHTML = '';
    
    myCollection.forEach(function(item, index) {
        // Only draw the card if the active filter choice is set to 'all' OR matches the item's type exactly
        if (currentFilter === 'all' || item.type === currentFilter) {
            renderCard(item, index);
        }
    });
}

// 5. Setup event listeners for our category selection buttons
filterButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        // Strip the visual active highlight style from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        
        // Apply the cyan visual highlight to the exact button that was clicked
        btn.classList.add('active');
        
        // Extract the target type rule string out of the button's data-filter attribute
        currentFilter = btn.getAttribute('data-filter');
        
        // Redraw our user interface representation
        refreshGrid();
    });
});

// 6. Run the initial view assembly loop on launch
refreshGrid();

// 7. Listen for form submissions to add new items
mediaForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const titleInput = document.getElementById('media-title');
    const typeInput = document.getElementById('media-type');
    
    const newItem = {
        title: titleInput.value,
        type: typeInput.value
    };

    myCollection.push(newItem);
    localStorage.setItem('tastemaker_data', JSON.stringify(myCollection));

    // Refresh the view layout configuration
    refreshGrid();

    titleInput.value = '';
});