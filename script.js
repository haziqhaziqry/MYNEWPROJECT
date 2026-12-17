const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

contactForm.addEventListener("submit", function (event){
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const purposeSlect = document.getElementById("purpose");
    const purposeText = purposeSlect.options[purposeSlect.selectedIndex].text;
    const message = document.getElementById("message").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const messageInput = document.getElementById("message");
    const charCount = document.getElementById("charCount");
    
    messageInput.addEventListener("input", function () {
    charCount.textContent = `${messageInput.value.length} / 300 characters`;
});

    messageBox.className = "";

    if (fullname === "" || email === "" || message === "" || phone === ""){
messageBox.textContent = "please fill in your full name,email and message";
messageBox.className = "msg-error";
return ;
    }

    if (!email.includes("@")|| !email.includes(".")){
        messageBox.textContent = "Please enter a valid email address (e.g.,name@email.com).";
        messageBox.className = "msg-error";
        return ;
    }

    if(message.length < 10){
        messageBox.textContent = "your message must be at least 10 characters long.";
        messageBox.className = "msg-error";
        return;
    }

     if(phone.length < 9){
        messageBox.textContent = "enter 9 digit number.";
        messageBox.className = "msg-error";
        return;
    }

    messageBox.textContent = `Thank you, ${fullname} !Your"${purposeText}"message has been received.`;
    messageBox.className = "msg-success";
    contactForm.reset();
});

    resetBtn.addEventListener("click", function(){
        messageBox.textContent = "";
        messageBox.className = "";
        charCount.textContent = "0 / 300 characters";
        
    });
