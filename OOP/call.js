const setUsername = function (username) {
    this.username = username
    return this;
}
const SetUser = function (username, pass, email) {
    setUsername.call(this, username);
    this.password = pass
    this.email = email
}

let user = new SetUser("Ali", "1254", "ali@nobody.com");
console.log(user)