class user {
    constructor(name, age) {
        this.name = name
        this.age = age
    }
    set age(age) {
        this._age = age;
    }
    get age() {
        return `Age: ${this._age}`;
    }
    set name(name) {
        this._name = name;
    }
    get name() {
        return `${this._name}abc`;
    }
}
user1 = new user('Unknown', 52);
console.log(user1)
user1.name = "unknown2"
console.log(user1.name);
user1.age = 38;
console.log(user1.age);