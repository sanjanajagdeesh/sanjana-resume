
document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});

document.getElementById("contactForm")?.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage: " + message
    );

    window.location.href =
        "mailto:your-email@example.com?subject=" +
        subject + "&body=" + body;
});
