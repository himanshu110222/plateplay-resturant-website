const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  faders.forEach(fade => {
    const rect = fade.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      fade.classList.add('show');
    }
  });
});
// Sticky Navbar Shadow on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
document.getElementById("reservationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = this.querySelector('input[type="text"]').value;
  const date = this.querySelector('input[type="date"]').value;
  const time = this.querySelector('input[type="time"]').value;
  const persons = this.querySelectorAll('select')[0].value;
  const tableType = this.querySelectorAll('select')[1].value;

  const phoneNumber = "918579060616"; // 👈 APNA WHATSAPP NUMBER YAHAN DALO

  const message = `Hello Plate Play Cafe ☕%0A%0A
Name: ${name}%0A
Date: ${date}%0A
Time: ${time}%0A
Persons: ${persons}%0A
Table Type: ${tableType}`;

  window.open(
    `https://wa.me/${phoneNumber}?text=${message}`,
    "_blank"
  );
});
