function loginUserMessage1(username) {   
    if (username === undefined) {  // or simply: if(!username)
        console.log("Please Enter a Username");
        return; // stops further execution
    }
    return `${username} just logged In`;
}

console.log(loginUserMessage1());