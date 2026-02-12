document.addEventListener("DOMContentLoaded", function () {

    console.log("Homepage Loaded Successfully!");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(function(button) {
        button.addEventListener("click", function () {
            this.style.transform = "scale(0.95)";
            setTimeout(() => {
                this.style.transform = "scale(1)";
            }, 150);
        });
    });

    const features = document.querySelectorAll(".feature");

    features.forEach(function(feature) {
        feature.addEventListener("mouseenter", function () {
            this.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
            this.style.transition = "0.3s";
        });

        feature.addEventListener("mouseleave", function () {
            this.style.boxShadow = "none";
        });
    });

    const newsItems = document.querySelectorAll(".news-item, .event-item");

    newsItems.forEach(function(item) {
        item.addEventListener("click", function () {
            alert("Opening: " + this.querySelector("h2").innerText);
        });
    });

});
