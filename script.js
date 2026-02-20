
document.addEventListener("DOMContentLoaded", function() {

    var homeAboutBtn = document.getElementById("homeAboutBtn");
    if (homeAboutBtn) {
        homeAboutBtn.addEventListener("click", function() {
            window.location.href = "about.html";
        });
    }

    var homeEventBtn = document.getElementById("homeEventBtn");
    if (homeEventBtn) {
        homeEventBtn.addEventListener("click", function() {
            window.location.href = "event.html";
        });
    }

    var homeContactBtn = document.getElementById("homeContactBtn");
    if (homeContactBtn) {
        homeContactBtn.addEventListener("click", function() {
            window.location.href = "contact.html";
        });
    }

    var moreBtn = document.getElementById("moreBtn");
    if (moreBtn) {
        moreBtn.addEventListener("click", function() {
            var moreText = document.getElementById("moreText");
            if (moreText.style.display === "none") {
                moreText.style.display = "block";
                moreBtn.innerHTML = "Show Less";
            } else {
                moreText.style.display = "none";
                moreBtn.innerHTML = "Show More";
            }
        });
    }

    var detailsBtn = document.getElementById("detailsBtn");
    if (detailsBtn) {
        detailsBtn.addEventListener("click", function() {
            var projectDetails = document.getElementById("projectDetails");
            if (projectDetails.style.display === "none") {
                projectDetails.style.display = "block";
            } else {
                projectDetails.style.display = "none";
            }
        });
    }

    var count = 0;
    var counterBtn = document.getElementById("counterBtn");
    if (counterBtn) {
        counterBtn.addEventListener("click", function() {
            count += 1;
            document.getElementById("counter").innerHTML = count;
        });
    }

    var timerElement = document.getElementById("timer");
    if (timerElement) {
        var eventDate = new Date("July 20, 2026 09:00:00").getTime();
        var countdown = setInterval(function() {
            var now = new Date().getTime();
            var distance = eventDate - now;

            var days = Math.floor(distance / (1000 * 60 * 60 * 24));
            var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            timerElement.innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

            if (distance < 0) {
                clearInterval(countdown);
                timerElement.innerHTML = "The Event Has Started!";
            }
        }, 1000);
    }


    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var message = document.getElementById("message").value;
            var result = document.getElementById("result");

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return false;
            }

            if (email.indexOf("@") === -1) {
                alert("Please enter a valid email address.");
                return false;
            }

            result.innerHTML = "Thank you, " + name + "! Your message has been sent.";
            contactForm.reset();
        });
    }

});
