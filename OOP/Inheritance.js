class user {
    constructor(username) {
        this.username = username;
    }
    getUsername() {
        console.log(`username: ${this.username}`)
    }
}
class Student extends user {
    constructor(username, rollno) {
        super(username);
        this.rollno = rollno;
    }
    Studentinfo() {
        console.log(`The Roll number is ${this.rollno} and Name is ${this.username}`)
    }
}

let student1 = new Student("Aslam", 23468);
student1.Studentinfo();
student1.getUsername();

console.log(student1 instanceof Student);
console.log(student1 == Student)
console.log(student1 instanceof user);