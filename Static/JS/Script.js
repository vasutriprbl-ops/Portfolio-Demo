const form = document.getElementById("contactForm");
const responseText = document.getElementById("response");

/* Contact form submit */
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: name.value,
        email: email.value,
        message: message.value
    };

    const res = await fetch("/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    responseText.innerText = result.status;

    form.reset();
});


/* Smooth scroll for navbar */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute("href"));
        section.scrollIntoView({ behavior: "smooth" });
    });
});
