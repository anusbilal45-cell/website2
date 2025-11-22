// ===== ABOUT PAGE SCRIPT =====
document.addEventListener("DOMContentLoaded", function () {
  
  // 🎯 Smooth scroll to "Shop Now" section when button clicked
  const shopNowBtn = document.querySelector(".buy-btn");
  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", function (e) {
      // agar link products.html par nahi le ja raha to scroll kare
      if (shopNowBtn.getAttribute("href") === "#") {
        e.preventDefault();
        const productsSection = document.querySelector(".values");
        if (productsSection) {
          productsSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  // 🎯 Small greeting animation for visitors
  setTimeout(() => {
    alert("🌿 Welcome to Homestead Creations!\nDiscover craftsmanship and comfort made for your home.");
  }, 800);

  // 🎯 When user clicks any “Core Values” card — show short info
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("click", function () {
      const valueTitle = this.querySelector("h3").textContent;
      alert(`💡 You clicked on: ${valueTitle}\nThank you for exploring our values!`);
    });
  });
});
