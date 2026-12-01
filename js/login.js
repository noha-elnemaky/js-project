const loginBtn = document.getElementById("login-btn")
loginBtn.addEventListener("click", function(e){
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const passowrd = document.getElementById("loginPassword").value.trim();

    if(email === "" || passowrd === "")
    {
        alert("Please fill in all the fields.");
        return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u)=>u.email === email && u.passowrd === passowrd);
    if(!user){
        alert("Invalid email or password.")
        return;
    }
    localStorage.setItem("currentUser",JSON.stringify(user));
    window.location.href = "index.html";
})