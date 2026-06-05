// Total Cost Calculator

function calculateTotal(){

  const carPrice =
  parseInt(document.getElementById("carPrice").value);

  const downPayment =
  parseInt(document.getElementById("downPayment").value);

  const result =
  document.getElementById("result");

  if(isNaN(downPayment)){

    result.innerHTML =
    "Please enter a valid down payment.";

    result.style.color = "red";

  } else {

    const total =
    carPrice - downPayment;

    result.innerHTML =
    "Remaining Balance: ₱" +
    total.toLocaleString();

    result.style.color = "white";

  }

}


// Contact Form Validation

const form =
document.getElementById("contactForm");

if(form){

  form.addEventListener("submit",
  function(e){

    e.preventDefault();

    const name =
    document.getElementById("name").value;

    const email =
    document.getElementById("email").value;

    const message =
    document.getElementById("message").value;

    const formMessage =
    document.getElementById("formMessage");

    if(name === "" ||
      email === "" ||
      message === ""){

      formMessage.innerHTML =
      "Please complete all fields.";

      formMessage.style.color = "red";

    } else {

      formMessage.innerHTML =
      "Message sent successfully!";

      formMessage.style.color = "green";

    }

  });

}   