document.addEventListener('DOMContentLoaded'),() =>{
    const loginform = document.getElementById('loginform')
    const submitBtn = document.getElementById('submitBtn')

    loginform.addEventListener('submit', function (e){
        e.preventDefault();

        //Visual feedback for users
        submitBtn.innerText = 'verifying....';
        submitBtn.disabled = true;
        
        const username = document.getElementById('usermame').value;

        //simulate a server request
        setTimeout(() =>{
            alert(`welcom back ${username}!`);

            //Reset button state 
            submitBtn.innerText = 'sign in';
            submitBtn.disabled = false;

            // Reset form
            loginform.reset();
        },1200);
    });
};