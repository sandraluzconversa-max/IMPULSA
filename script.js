/* ==========================
   CONTROL DE TAMAÑO DE TEXTO
========================== */

let currentSize = 100;

function increaseText() {
    if (currentSize < 140) {
        currentSize += 10;
        document.body.style.fontSize = currentSize + "%";
    }
}

function decreaseText() {
    if (currentSize > 80) {
        currentSize -= 10;
        document.body.style.fontSize = currentSize + "%";
    }
}

/* ==========================
   ALTO CONTRASTE
========================== */

function toggleContrast() {
    document.body.classList.toggle("high-contrast");
}

/* ==========================
   ANIMACIÓN DE APARICIÓN
========================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.card, .pour-card, .timeline-item, .two-columns div'
).forEach((element) => {
    observer.observe(element);
});

/* ==========================
   FORMULARIO
========================== */

const form = document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert(
            "¡Gracias por contactarnos! Tu mensaje ha sido enviado correctamente."
        );

        form.reset();

    });

}