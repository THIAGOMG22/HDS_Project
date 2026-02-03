// ======================
// NAVBAR - efeito ao rolar
// ======================
const menu = document.querySelector(".menu");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        menu.style.backgroundColor = "#020617";
        menu.style.boxShadow = "0 4px 10px rgba(0,0,0,0.5)";
    } else {
        menu.style.boxShadow = "none";
    }
});

// ======================
// DESTAQUE DO MENU ATIVO
// ======================
const sections = document.querySelectorAll("section div");
const navLinks = document.querySelectorAll(".menu ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// ======================
// FORMULÁRIO DE CONTATO
// ======================
const form = document.querySelector(".contato form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (!validarEmail(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");

    form.reset();
});

// ======================
// VALIDAÇÃO DE E-MAIL
// ======================
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
