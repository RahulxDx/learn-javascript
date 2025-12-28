const session = {
    id: 1,
    time: "20-May-2026",
    device: "mobile",
    browser: "Chrome",
    getSummary() {
        return `${this.device} - ${this.browser}`;
    }
};

console.log(Object.keys(session));
console.log(Object.values(session));
console.log(Object.entries(session));

for (let key in session) {
    console.log(key, session[key]);
}

function User(name, role) {
    this.name = name;
    this.role = role;
}

User.prototype.getRole = function () {
    return `${this.name} is a ${this.role}`;
};

const user1 = new User("Rahul", "AI Developer");
console.log(user1.getRole());

class SessionTracker {
    constructor(id, user) {
        this.id = id;
        this.user = user;
    }

    info() {
        return `Session ${this.id} started by ${this.user}`;
    }
}

const tracker = new SessionTracker(101, "Rahul");
console.log(tracker.info());

function parseData(data) {
    try {
        if (!data) throw new Error("No data received");
        return JSON.parse(data);
    } catch (err) {
        console.log(err.message);
    } finally {
        console.log("Done");
    }
}

parseData();
parseData('{"status":"active"}');

function fetchSession() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ sessionId: 999, status: "active" });
        }, 1000);
    });
}

fetchSession()
    .then(data => console.log(data))
    .catch(err => console.log(err));
