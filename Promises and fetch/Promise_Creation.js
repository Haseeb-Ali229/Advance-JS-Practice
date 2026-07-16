let promise_one = new Promise((resolve, reject) => {
    console.log('Promise is created');
    resolve();
})
promise_one.then(function () {
    console.log('Promise is resolved/successful');
})
/*
Line 1: JavaScript creates a new Promise object in memory.
Line 2: The code inside runs instantly, printing "Promise is created".
Line 3: resolve() is called, which flags this promise as a success.
Line 5-6: .then() sees that the promise was successful, so it triggers its own function, printing "Promise is resolved/successful".
*/
let promise_two = new Promise(function (resolve, reject) {
    console.log('Async task 2 ');
    resolve();
}).then(function () {
    console.log('task 2 is resolved');
})


const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({ username: "Chai", email: "chai@example.com" })
    }, 1000)

})

promiseThree.then(function (user) {
    console.log(user);
})

let promise_four = new Promise(function (resolve, reject) {
    let error = false;
    setTimeout(function () {
        if (!error)
            resolve({ username: "example", password: "123" })
        else
            reject('ERROR: Data is lost')
    }, 1000);

})
promise_four.
    then(function (data) {
        console.log(data)
        return data.username;
    }).
    then((name) => {
        console.log(name)
    })
    .catch((err) => {
        console.log(err);
    }).finally(() => {
        console.log("Either promise rejected or resolved")
    })


let promise_five = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true;
        if (!error) {
            resolve({ username: "javascript", password: "123" })
        } else {
            reject('ERROR:JS went wrong')
        }
    }, 1000)
})
async function getdata() {
    try {
        let data = await promise_five;
        console.log(data)
    }
    catch (err) {
        console.log(err)
    }
}
