// Welcome message in browser console
console.log("Welcome to Sindhuja's Portfolio!");

// Navigation active link
const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " Sindhuja Mamidipelli. All Rights Reserved.";
}
