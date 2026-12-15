
// Display a welcome message
console.log("Welcome to Jagan Rout's Portfolio!");

// View My Work button
const workButton = document.querySelector(".btn");

if (workButton) {
    workButton.addEventListener("click", function () {
        console.log("You clicked View My Work!");
    });
}

// Navigation links
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + link.textContent);
    });
});

// Portfolio loaded message
window.addEventListener("load", function () {
    console.log("Portfolio loaded successfully!");
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .about-content, .skill-card, .project-card, .education-card, .contact"
);

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// Back to Top Button
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Contact Form - AJAX Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const successMessage = document.createElement("p");
    successMessage.className = "form-message";
    successMessage.setAttribute("aria-live", "polite");
    contactForm.appendChild(successMessage);

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector("button");
        successMessage.textContent = "Sending your message...";
        
        if (submitButton) {
            submitButton.disabled = true;
        }

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                successMessage.textContent =
                    "Thank you! Your message has been sent successfully.";

                successMessage.style.color = "#38bdf8";
                contactForm.reset();

            } else {
                throw new Error("Message could not be sent.");
            }

        } catch (error) {
            successMessage.textContent =
                "Sorry! Something went wrong. Please try again.";

            successMessage.style.color = "#ff6b6b";

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    });
}
