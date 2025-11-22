// ====== SEARCH FUNCTION ======
const searchButton = document.querySelector('.search-bar button');
const searchInput = document.querySelector('.search-bar input');
const products = document.querySelectorAll('.card');

searchButton.addEventListener('click', () => {
  const searchValue = searchInput.value.toLowerCase().trim();
  products.forEach(card => {
    const productName = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = productName.includes(searchValue) ? 'block' : 'none';
  });
});

// Enter key press se bhi search chale
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    searchButton.click();
  }
});

// ====== SHOP NOW BUTTON SCROLL ======
document.getElementById('shop-now').addEventListener('click', () => {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

// ====== SHOP OFFERS BUTTON SCROLL ======
const shopOffersButton = document.querySelector('.buy-button');
if (shopOffersButton) {
  shopOffersButton.addEventListener('click', (event) => {
    event.preventDefault();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
}

// ====== BUY NOW BUTTON ALERT ======
const buyButtons = document.querySelectorAll('.buy-btn');
buyButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productName = button.parentElement.querySelector('h3').textContent;
    alert(`🛒 Thank you for showing interest in "${productName}"!\nOur team will contact you soon.`);
  });
});
