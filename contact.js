/*==========================
CONTACT FORM VALIDATION
===========================*/

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();

const email = document.getElementById("email").value.trim();

const phone = document.getElementById("phone").value.trim();

const message = document.getElementById("message").value.trim();

const emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phonePattern =
/^[0-9]+$/;


// Empty fields

if(name==="" || email==="" || phone==="" || message===""){

alert("Please fill in all fields.");

return;

}


// Email validation

if(!emailPattern.test(email)){

alert("Please enter a valid email address.");

return;

}


// Phone validation

if(!phonePattern.test(phone)){

alert("Phone number must contain only digits.");

return;

}

alert("Message sent successfully!");

contactForm.reset();

});

}