
 // Explore More button
const exploreButton = document.querySelector(".hero button, .hero a");
const servicesSection = document.querySelector(".services");

if (exploreButton && servicesSection) {
    exploreButton.addEventListener("click", function (event) {
        event.preventDefault();

        servicesSection.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth"
        });
    });
}

// Accessible interactive service cards
const serviceCards = document.querySelectorAll(".service-card");

function toggleCard(card) {
    const isActive = card.classList.toggle("active");
    card.setAttribute("aria-pressed", isActive);
}

serviceCards.forEach(function (card) {
    card.addEventListener("click", function () {
        toggleCard(card);
    });

    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleCard(card);
        }
    });
});
