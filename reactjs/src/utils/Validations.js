export function nameValidation(name){
    if(name.length > 0){
        if(name.length < 4){
            return "Enter atleast four characters"
        }else{
            return "success"
        }
    }else{
        return "Enter your name then only data will display"
    }
}

export function phoneNumberValidation(phonenumber){
    const phonePattern = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;
    let check = phonePattern.test(phonenumber);
    if(check == true){
        return "success"
    }else{
        return "Enter a valid phonenumber"
    }
}

export function emailValidation(email){
    let emailaddress = email.toLowerCase();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let check = emailIsValid.test(emailaddress);
    if(check == true){
        return "success"
    }else{
        return "Enter a valid email address"
    }
}

export function passwordValidation(password){
    if(password.length > 0){
        let passwordvalid = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/
        let check = passwordvalid.test(password);
        if(check == false){
            return `Has minimum 8 characters in length. Adjust it by modifying {8,}
                    At least one uppercase English letter. You can remove this condition by removing (?=.*?[A-Z])
                    At least one lowercase English letter.  You can remove this condition by removing (?=.*?[a-z])
                    At least one digit. You can remove this condition by removing (?=.*?[0-9])
                    At least one special character,  You can remove this condition by removing (?=.*?[#?!@$%^&*-])`
        }else{
            return "success"
        }
    }else{
        return "Enter a password"
    }
}

