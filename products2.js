// ===== PRODUCTS PAGE SCRIPT =====
document.addEventListener("DOMContentLoaded", function () {
  
  // 🎯 "Buy Now" button click event
  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach(button => {
    button.addEventListener("click", function () {
      const productName = this.parentElement.querySelector("h3").textContent;
      alert(`🛒 Thank you for choosing ${productName}!\nOur team will contact you soon for confirmation.`);
    });
  });

  // 🎯 "Shop Now" button scrolls to products section
  const shopNowBtn = document.getElementById("shop-now");
  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", function () {
      const productsSection = document.querySelector(".products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // 🎯 "Shop Offers" link click
  const shopOfferBtn = document.querySelector(".buy-button");
  if (shopOfferBtn) {
    shopOfferBtn.addEventListener("click", function (e) {
      e.preventDefault();
      alert("✨ Exclusive offers coming soon! Stay tuned for discounts on premium furniture.");
    });
  }
});
