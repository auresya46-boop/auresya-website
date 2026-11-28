
document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
  const menuButton = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".navlinks");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  // Automatic copyright year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {

      event.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value;

      const subject = encodeURIComponent(
        "AURESYA Project Enquiry - " + name
      );

      const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nService: " + service +
        "\n\nMessage:\n" + message
      );

      const mailLink =
        "mailto:auresya46@gmail.com?subject=" +
        subject +
        "&body=" +
        body;

      window.location.href = mailLink;

    });
  }

});
