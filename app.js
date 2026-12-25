const tab = document.querySelector(".tab");

window.addEventListener("scroll", (event) => {
  const top = window.scrollY;

  if (tab && tab.offsetTop - top < 550) {
    tab.classList.add("active");
  } else if (tab) {
    tab.classList.remove("active");
  }
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = `Message du site - ${name}`;
    const body = `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`;
    const mailto = `mailto:atibuben48@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    contactForm.querySelector(".contact-form-status").textContent =
      "Votre application de messagerie va s’ouvrir avec votre message.";
    window.location.href = mailto;
  });
}
