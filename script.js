fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(response => response.json())
.then(data =>{
    const apiDiv = document.getElementById("apiData");

    apiDiv.innerHTML = `
    <h3 style="color: #11eff0;">${data.title}</h3>
    <p style="font-size: 18px;">${data.body}</p>
    <p><strong>User ID:</strong> ${data.userId}</p>`;
})
.catch(error => {
    document.getElementById("apiData").innerHTML = "<p style='color: red;'>Failed to load API data.</p>";
    console.log(error);
});

const form=document.getElementById("contactForm");
const errorMsg=document.getElementById("formError");
const successMsg=document.getElementById("formSuccess");

form.addEventListener("submit", function(e){
    e.preventDefault();

    errorMsg.textContent = "";
    successMsg.textContent = "";

    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();

    if(name ===""){
        errorMsg.textContent="Name cannot be empty.";
        return;
    }
    if(email ==="" || !email.includes("@") || !email.includes(".")){
        errorMsg.textContent="Please enter a valid email address.";
        return;
    }
    if(message.length < 10){
        errorMsg.textContent="Message must be at least 10 characters.";
        return;
    }
    successMsg.textContent="Form submitted successfully!";
    form.reset();
});