class User {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }
    encryptPassword() {
        return `${this.password}abc`;
    }
}
let user1 = new User("unknown", "abc@example.com", "12ab")
console.log(user1)
console.log(user1.encryptPassword());

// Behind the scenes

function User1(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
}
User1.prototype.encryptPassword = function () {
    return `${this.password}abc`;
}
let user2 = new User1("Hitesh", "hitesh@example.com", "aa57b");
console.log(user2);
console.log(user2.encryptPassword());