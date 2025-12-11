window.addEventListener("load", function () {
    console.log("Website loaded successfully!");
});


document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to:", this.href);
    });
});


let btn = document.querySelector("button");

if (btn) {
    btn.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Your message has been sent!");
    });
}