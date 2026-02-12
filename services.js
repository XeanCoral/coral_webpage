document.addEventListener("DOMContentLoaded", function () {

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(function(card) {

        card.addEventListener("click", function () {

            const title = this.querySelector("h3").innerText;

            alert("You selected: " + title);

        });

        card.addEventListener("mouseenter", function () {
            this.style.backgroundColor = "#b5e3ea";
        });

        card.addEventListener("mouseleave", function () {
            this.style.backgroundColor = "#ffffff";
        });

    });

});
