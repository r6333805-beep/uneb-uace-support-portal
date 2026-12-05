// Client-side demonstration only: checks required topics and shows a confirmation.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("enquiryForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const topics = form.querySelectorAll('input[name="topic"]:checked');
    const message = document.getElementById("formMessage");

    if (topics.length === 0) {
      message.textContent = "Please select at least one topic of enquiry.";
      message.style.color = "#a12626";
      return;
    }

    if (!form.reportValidity()) return;

    message.textContent = "Your enquiry has passed the form checks. This prototype does not send or save the enquiry.";
    message.style.color = "#17613b";
    form.reset();
  });
});
