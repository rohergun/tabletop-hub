const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function validateUserUpdate(form, user) {
    const errors = {};
    const changes = {};

    const email = form.email.trim().toLowerCase();
    if (email !== user.email) {
        if (!EMAIL_PATTERN.test(email)) {
            errors.email = "Enter a valid email, e.g. example@example.com";
        }
        changes.email = email;
    }

    const firstName = form.firstName.trim();
    if (firstName !== user.firstName) {
        if (firstName.length < 2 || firstName.length > 50) {
            errors.firstName = "First name must be between 2 to 50 characters";
        }
        changes.firstName = firstName;
    }

    const lastName = form.lastName.trim();
    if (lastName !== user.lastName) {
        if (lastName.length < 2 || lastName.length > 50) {
            errors.lastName = "Last name must be between 2 to 50 characters";
        }
        changes.lastName = lastName;
    }

    if (form.password) {
        if (form.password.length < 8 || form.password.length > 40) {
            errors.password = "Password must be between 8 to 40 characters";
        }
        changes.password = form.password;
    }

    return {errors, changes};
}
