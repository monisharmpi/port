
function updateDateTime() {
  const dateTime = new Date();
  const output = document.getElementById("liveDateTime");
  const year = document.getElementById("currentYear");

  if (output) {
    output.textContent = dateTime.toLocaleString();
  }

  if (year) {
    year.textContent = dateTime.getFullYear();
  }
}

updateDateTime();
setInterval(updateDateTime, 1000);


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      document.getElementById("formFeedback").textContent =
        "Please correct the highlighted fields and try again.";
      document.getElementById("formFeedback").className = "mt-3 text-danger";
      return;
    }

    document.getElementById("formFeedback").textContent =
      "Your form is valid! This practice form does not send data to a server.";
    document.getElementById("formFeedback").className = "mt-3 text-success";
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
}
