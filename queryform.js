document.getElementById("enquiryForm").addEventListener("submit", function(e){
  e.preventDefault();

  const formData = {
    name: document.querySelector('input[placeholder="Name"]').value,
    email: document.querySelector('input[type="email"]').value,
    mobile: document.querySelector('input[placeholder="Mobile"]').value,
    city: document.querySelector('input[placeholder="City"]').value,
    state: document.querySelector('select').value,
    pin: document.querySelector('input[placeholder="Pin Code"]').value,
    installation: document.querySelector('input[placeholder="Type Installation"]').value,
    capacity: document.querySelector('input[placeholder="Capacity (KWp)"]').value,
    area: document.querySelector('input[placeholder="Area in Sq Ft"]').value,
    bill: document.querySelector('input[placeholder="Avg Monthly Bill (INR)"]').value,
    leadsource: document.querySelector('input[placeholder="Lead Source"]').value,
    website: document.querySelector('input[placeholder="Website"]').value,
    description: document.querySelector('textarea').value
  };

  fetch("https://script.google.com/macros/s/AKfycbzWBU3r8RkStWvRXqmWhHraFQxDPbCp3v6MIxRITtqlVmOQKo062xowliy08XttD0Fs/exec", {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" }
  })
  .then(res => res.text())
  .then(data => {
    alert("Form submitted successfully!");
    document.getElementById("enquiryForm").reset();
  })
  .catch(err => console.error(err));
});
