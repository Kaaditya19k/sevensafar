// Toggle menu for mobile
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Filter & Sort Hotels
const hotelList = document.getElementById('hotelList');
const cityFilter = document.getElementById('cityFilter');
const priceFilter = document.getElementById('priceFilter');
const ratingFilter = document.getElementById('ratingFilter');
const sortBy = document.getElementById('sortBy');

function filterAndSortHotels() {
  const hotels = Array.from(document.querySelectorAll('.hotel-card'));
  const city = cityFilter.value;
  const maxPrice = priceFilter.value ? parseFloat(priceFilter.value) : Infinity;
  const minRating = parseFloat(ratingFilter.value);

  let filtered = hotels.filter(hotel => {
    const hotelCity = hotel.dataset.city;
    const hotelPrice = parseFloat(hotel.dataset.price);
    const hotelRating = parseFloat(hotel.dataset.rating);

    return (city === 'all' || hotelCity === city)
           && hotelPrice <= maxPrice
           && hotelRating >= minRating;
  });

  // Sort
  const sortValue = sortBy.value;
  filtered.sort((a, b) => {
    const priceA = parseFloat(a.dataset.price);
    const priceB = parseFloat(b.dataset.price);
    const ratingA = parseFloat(a.dataset.rating);
    const ratingB = parseFloat(b.dataset.rating);

    if (sortValue === 'priceAsc') return priceA - priceB;
    if (sortValue === 'priceDesc') return priceB - priceA;
    if (sortValue === 'ratingDesc') return ratingB - ratingA;
    return 0;
  });

  // Render
  hotelList.innerHTML = '';
  filtered.forEach(hotel => hotelList.appendChild(hotel));
}

// Event listeners
cityFilter.addEventListener('change', filterAndSortHotels);
priceFilter.addEventListener('input', filterAndSortHotels);
ratingFilter.addEventListener('change', filterAndSortHotels);
sortBy.addEventListener('change', filterAndSortHotels);

// Initial render
filterAndSortHotels();
