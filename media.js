document.addEventListener("DOMContentLoaded", function () {

    console.log("Website Connected Successfully!");

    const searchInput = document.getElementById("search");
    const tableRows = document.querySelectorAll("table tr");

    searchInput.addEventListener("keyup", function () {
        const filter = searchInput.value.toLowerCase();

        tableRows.forEach(function (row, index) {
            if (index === 0) return;

            const text = row.innerText.toLowerCase();

            if (text.includes(filter)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });

    const image = document.querySelector("figure img");
    const secretMessage = document.getElementById("secret-message");

    if (image && secretMessage) {
        image.addEventListener("click", function () {
            secretMessage.style.display = "block";
            secretMessage.style.color = "teal";
            secretMessage.style.fontWeight = "bold";
        });
    }

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            this.style.transform = "scale(0.95)";
            setTimeout(() => {
                t
his.style.transform = "scale(1)";
            }, 150);
        }); 
    });

});