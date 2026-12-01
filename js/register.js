const registerBtn = document.getElementById("register-btn")
registerBtn.addEventListener("click", function(e){
    e.preventDefault();
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const passowrd = document.getElementById("userPassword").value.trim();
    const cPassowrd = document.getElementById("cPassword").value.trim();

    if(firstName === "" || lastName === "" || email === "" || cPassowrd === "" || passowrd === "")
    {
        alert("Please fill in all the fields.");
        return;
    }
    if(passowrd !== cPassowrd)
    {
        alert("Password confirmation must match the password.")
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if(users.some((user)=> user.email === email)){
        alert("This email is already registered.");
        return;
    }

    users.push({
        firstName
        ,lastName
        ,email
        ,passowrd
    })
    localStorage.setItem("users",JSON.stringify(users));
    alert("Account created successfully!")
    window.location.href = "login.html";
})

