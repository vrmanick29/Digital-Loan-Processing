export const validateRegister = (user) => {

    const errors = {};

    if (!user.firstName.trim()) {
        errors.firstName = "First Name is required";
    } else if (user.firstName.length < 3) {
        errors.firstName = "Minimum 3 characters";
    }

    if (!user.lastName.trim()) {
        errors.lastName = "Last Name is required";
    }

    if (!user.email.trim()) {
        errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
        errors.email = "Invalid Email";
    }

    if (!user.phone.trim()) {
        errors.phone = "Phone Number is required";
    } else if (!/^[6-9]\d{9}$/.test(user.phone)) {
        errors.phone = "Enter valid mobile number";
    }

    if (!user.password) {
        errors.password = "Password is required";
    } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(user.password)
    ) {
        errors.password =
            "Password must contain uppercase, lowercase, number & special character";
    }

    if (!user.confirmPassword) {
        errors.confirmPassword = "Confirm Password is required";
    } else if (user.password !== user.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
    }

    return errors;
};


export const validateLogin = (login) => {

    const errors = {};

    if (!login.email.trim()) {
        errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(login.email)) {
        errors.email = "Invalid Email";
    }

    if (!login.password.trim()) {
        errors.password = "Password is required";
    }

    return errors;
};