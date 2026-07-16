class User {
    constructor(username) {
        this.username = username;
    }
    static getUserCount() {
        return 10;
    }
}
console.log(User.getUserCount()); //accessible by only class, not for instances of class
let user1 = new User("noName");
// console.log(user1.getUserCount()); //not accessible by instances of class
class Student extends User {
    constructor(username, rollno) {
        super(username);
        this.rollno = rollno;
    }
}