const form = document.getElementById("sign-up-form");
    const usernameContainer = document.getElementById('username');
    const usernameInput = document.getElementById('username-input');
    const usernameError = usernameContainer.querySelector('.error-msg');
    const emailContainer = document.getElementById('email');
    const emailInput = document.getElementById('email-input');
    const emailError = emailContainer.querySelector('.error-msg');
    const passwordContainer = document.getElementById('password');
    const passwordInput = document.getElementById('password-input');
    const passwordError = passwordContainer.querySelector('.error-msg');
    const confirmPasswordContainer = document.getElementById('confirm-password');
    const confirmPasswordInput = document.getElementById('confirm-password-input');
    const confirmPasswordError = confirmPasswordContainer.querySelector('.error-msg');
    const anonymousInput = document.getElementById('anonymous-input');
    let UsernameError=[];
    function validateUsername(value){
        if(value.length==0){
            usernameError.innerText = "Username must be between 3 to 25 character ";
        }
        else{
            return true;
        }
        return false;
    } 
    function validateEmail(value){
        if(value.length==0){
        }
    } 
    function validatePasssword(value){
        if(value.length==0){ 
        }
    } 
    function validateConfirmPassword(value){
        if(value.length==0){   
        }
    } 
    function validate(value){
        if(value.length==0){  
        }
    } function handlesubmit(event){ 
    event.preventDefault(); 
    if(usernameInput.value.length===0){
        usernameError.innerText = "Username must be between 3 to 25 character ";
    }
    else if(usernameInput.value.toLowerCase()==='username') {
        usernameError.innerText = "Username must not be 'username'";
    }
    else if(passwordInput.value.length < 8 || passwordInput.value.length > 25 ){
        passwordError.innerText = "Your password must has at least 8 characters that include one uppercase , one lowercase , one number and one special character [!@#$%^&*].";
    }
    else if(passwordInput.value.toLowerCase()==='password') {
        alert("form submitted");
    }
    else if (passwordInput.value !== confirmPasswordInput.value) {
        alert("Passwords do not match!");
    }
    else{
        console.log("form submitted");
        console.log("username:" , usernameInput.value ,"\nanonymous name : " , anonymousInput.value , "\nEmail : " , emailInput.value , "\nPassword : " , passwordInput.value );
    }
}
form.addEventListener('submit',handlesubmit);