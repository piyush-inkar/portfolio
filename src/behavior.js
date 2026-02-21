let form = document.getElementById("contactform");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let subject = document.getElementById("subject").value.trim();

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let success = document.getElementById("successMessage");
    let subjectError= document.getElementById("subjectError");


    nameError.innerText = "";
    emailError.innerText = "";
    messageError.innerText = "";
    subjectError.innerText = "";
    success.innerText = "";

    let valid = true;

    if(name == ""){
        nameError.innerText = "Name is required";
        valid = false;
    }

    if(email == ""){
        emailError.innerText = "Email is required";
        valid = false;
    } else if(email.indexOf("@") == -1){
        emailError.innerText = "Enter valid email";
        valid = false;
    }
    if(message == ""){
        messageError.innerText = "Message cannot be empty";
        valid = false;
    }
     if(subject == ""){
                subjectError.innerText = "Subject cannot be empty";
                valid = false;
            }
    if(valid){
        alert("Form submitted successfully!");
        form.reset();
    }
});