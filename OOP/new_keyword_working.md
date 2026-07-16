
# How the `new` Keyword Works in JavaScript

- When the `new` keyword is used with a constructor function, JavaScript performs the following steps automatically:


## 1. Object Creation

- A new, empty object is created. This object is called an **instance** of the constructor.

---

## 2. Constructor Function Call

- The constructor function is executed with the arguments passed to `new`. At the same time, the function parameters are initialized with the provided argument values.

---

## 3. Binding of `this`

- The `this` keyword is automatically bound to the newly created object. Any assignment made using `this` (such as `this.username = username`) creates or updates properties on that object.

---

## 4. Return the Object

- After the constructor finishes executing, JavaScript automatically returns the newly created object (unless the constructor explicitly returns a different object).

---

## Summary

- Using `new` automatically:

1. Creates a new empty object.
2. Calls the constructor function with the provided arguments.
3. Binds `this` to the new object, allowing properties and methods to be added.
4. Returns the fully initialized object.