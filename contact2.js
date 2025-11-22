// ====== Contact Form Script ======
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".contact-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // page reload hone se roke

    const name = form.querySelector("input[placeholder='Your Name']").value.trim();
    const email = form.querySelector("input[placeholder='Your Email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("⚠️ Please fill in all fields before sending your message.");
      return;
    }

    // Simple email check
    if (!email.includes("@") || !email.includes(".")) {
      alert("📧 Please enter a valid email address.");
      return;
    }

    // Success Message
    alert(`✅ Thank you, ${name}! Your message has been sent successfully.`);

    // Clear the form
    form.reset();
  });
});
