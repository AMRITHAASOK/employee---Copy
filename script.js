// Register Logic

function register(){
//    creation of an object 
    const emp = {
        fname:floating_first_name.value,
        lname:floating_last_name.value,
        email:floating_email.value,
        phone:floating_phone.value,
        company:floating_company.value,
        pswd:floating_password.value,
        cpswd:floating_repeat_password.value,
    }

    console.log(emp);

    if(emp.fname==""||emp.lname==""||emp.company==""||emp.cpswd==""||emp.pswd==""||emp.phone==""||emp.email==""){
        alert("Please fill the form")
    }
    else{
        // store empdetailes into localStorage

    localStorage.setItem(emp.email,JSON.stringify(emp))
    alert("register successfull")
    window.location.href="login.html"
    }
    

}