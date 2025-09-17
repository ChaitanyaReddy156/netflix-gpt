export const checkValidData = (email, password) => {
    // Validate email
    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    // const isNameValid = /^[a-zA-Z]+(?:[\\s'-][a-zA-Z]+)*$/.test(name);
    
    // Validate password: minimum 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special char

     const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);
    // if (!isNameValid) return "Name is not valid";
    if (!isEmailValid) return "Email is not valid";
    if (!isPasswordValid) return "Password is not valid";
    

    return null;
};
