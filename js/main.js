/* MENU MOBILE */
const btnMobile = document.getElementById("btn-mobile");
const nav = document.getElementById("nav");

if (btnMobile) {
  btnMobile.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

/* FAQ */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  const icon = item.querySelector(".faq-icon");

  if (!question || !answer || !icon) return;

  answer.style.maxHeight = null;

  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((i) => {
      i.classList.remove("open");
      const a = i.querySelector(".faq-answer");
      const ic = i.querySelector(".faq-icon");
      if (a) a.style.maxHeight = null;
      if (ic) ic.textContent = "+";
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      icon.textContent = "−";
    }
  });
});

/* BOTÃO DO PLANO PREENCHE FORM */
const planButtons = document.querySelectorAll(".btn-plan");
const selectPlano = document.querySelector('select[name="plano"]');

planButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const plano = btn.dataset.plan;
    if (selectPlano) {
      selectPlano.value = plano;
      const contato = document.getElementById("contato");
      if (contato) {
        contato.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});

/* FORMULÁRIO → WHATSAPP */
const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");
const phoneNumber = "5515991940498";

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const texto = `Olá! Me chamo ${data.get("nome")}

Empresa: ${data.get("empresa")}
Instagram: ${data.get("instagram")}
WhatsApp: ${data.get("whatsapp")}
Plano escolhido: ${data.get("plano")}

Mensagem:
${data.get("mensagem")}
`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");

    if (feedback) {
      feedback.textContent = "Abrimos seu WhatsApp. Envie a mensagem!";
    }
    form.reset();
    if (selectPlano) selectPlano.value = "";
  });
}

/* ANO AUTOMÁTICO */
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
