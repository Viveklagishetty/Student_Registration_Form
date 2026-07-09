const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const themeBtn = document.getElementById("themeBtn");

form.addEventListener("submit", function(event) {
    event.preventDefault();     

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    //Empty Field Validation

    if(fullname === "" || email === "" || phone === "" || course === "" || password === "" || confirmPassword === "") {
        alert("All fields are required.");
        return;
    }

    // Email Validation

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone Number Validation

    let phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Password Validation

    if(password!== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Local Storage

    let students = {
        fullname: fullname,
        email: email,
        phone: phone,
        course: course,
        password: password
    }

    localStorage.setItem("student", JSON.stringify(students));
    form.reset();
    message.textContent = "Registration successful!";
    message.style.color = "green";
});

form.addEventListener("reset", function() {
    message.textContent = "";
    message.style.color = "";
});

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme")) 
    {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode';
    }
    else{
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i> Dark Mode';
    }
});