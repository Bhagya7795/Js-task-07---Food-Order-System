// --- Task 1: Order System (setTimeout) ---
console.log("Task 1: Order placed");

setTimeout(() => console.log("Preparing food..."), 2000);
setTimeout(() => console.log("Food ready!"), 4000);
setTimeout(() => console.log("Delivered"), 5000);


// --- Task 2: Digital Clock (setInterval) ---
let count = 0;
const clock = setInterval(() => {
    let now = new Date();
    console.log("Clock:", now.toLocaleTimeString());
    count++;
    
    if (count === 10) {
        clearInterval(clock);
        console.log("Clock Stopped.");
    }
}, 1000);

// --- Task 3: Callback Hell Simulation ---
function loginUser(callback) {
    setTimeout(() => {
        console.log("User Logged In");
        callback();
    }, 1000);
}

function getUserData(callback) {
    setTimeout(() => {
        console.log("User Data Fetched");
        callback();
    }, 1000);
}

function getUserPosts() {
    setTimeout(() => {
        console.log("User Posts Fetched");
    }, 1000);
}

// Executing the flow
loginUser(() => {
    getUserData(() => {
        getUserPosts();
    });
});

// --- Task 4: Fake API Promise ---
function getProducts() {
    return new Promise((resolve, reject) => {
        let success = true; // Change to false to see the .catch() error
        
        console.log("Fetching products...");
        setTimeout(() => {
            if (success) {
                resolve(["Laptop", "Phone", "Watch"]);
            } else {
                reject("API Failed ❌");
            }
        }, 2000);
    });
}

// Handling the Promise
getProducts()
    .then((data) => {
        console.log("Products received:", data);
    })
    .catch((error) => {
        console.error(error);
    })
    .finally(() => {
        console.log("API Operation Finished.");
    });

    