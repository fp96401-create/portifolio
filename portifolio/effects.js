const text = "Desenvolvedor Back-End | Foco em Tecnologia e Crescimento";
const typingElement = document.querySelector(".typing");

let index = 0;

function type() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(type, 50);
    }
}

type();