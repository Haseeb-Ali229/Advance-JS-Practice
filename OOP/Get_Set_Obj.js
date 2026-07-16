function User(name, age) {
    this.name = name;
    this.age = age;
    Object.defineProperty(this, 'age', {
        get: function () {
            return `Age: ${this._age}`;
        },
        set: function (age) {
            this._age = age;
        }
    });
    Object.defineProperty(this, 'name', {
        get: function () {
            return `${this._name}`;
        },
        set: function (name) {
            this._name = name;
        }
    })
}
let user1 = new User('Ali', 29);
user1.name = "Ali"
console.log(user1.name);
user1.age = 33;
console.log(user1.age);