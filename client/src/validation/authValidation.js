
export function validateRegister(form) {
    const errors = {};
    validateUsername(form.userName, errors);
    validateEmail(form.email, errors);
    validatePassword(form.password, errors);
    validateFirstName(form.firstName, errors);
    validateLastName(form.lastName, errors);

    return errors;
}

export function validateLogin(form) {
    const errors = {};
    validateEmail(form.email, errors);
    if (!form.password) {
        errors.password = "Password is required";
    }
    return errors;
}

function validateUsername(data, errors) {
    const userName = data.trim().toLowerCase();
    if (!userName) {
        errors.userName = "Username is required";
    }
    else if (!/^[a-z0-9_.]+$/.test(userName)) {
        errors.userName = "Only letters, numbers, _ and .";
    }
    else if (userName.length < 3 || userName.length > 20) {
        errors.userName = "Username must be 3 to 20 characters";
    }

}

function validateEmail(data, errors) {
    const email = data.trim();
    if (!email) {
        errors.email = "Email is required";
    }
    else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ) {
        errors.email = "Enter a valid email, e.g. example@example.com";
    }
}

function validatePassword(data, errors) {
    if (!data) {
        errors.password = "Password is required";
    }
    else if (data.length < 8 || data.length > 40) {
        errors.password = "Password length must be between 8 to 40 characters";
    }
}

function validateFirstName(data, errors) {
    const name = data.trim();
    if (!name) {
        errors.firstName = "FirstName is required";
    }
    else if (name.length < 2 || name.length > 50) {
        errors.firstName = "FirstName length must be between 2 to 50 characters";
    }
}

function validateLastName(data, errors) {
    const name = data.trim();
    if (!name) {
        errors.lastName = "LastName is required";
    }
    else if (name.length < 2 || name.length > 50) {
        errors.lastName = "LastName length must be between 2 to 50 characters";
    }
}