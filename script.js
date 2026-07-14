function showPage(pageId) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";

    let menu = document.querySelectorAll("aside li");

    menu.forEach(function (item) {
        item.classList.remove("active");
    });

    event.target.classList.add("active");

}



function login() {


    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;



    if (username.length > 0 && password.length > 0) {


        window.location.href = "dashboard.html";


    }


    else {


        document.getElementById("error").innerHTML =
            "Invalid Username or Password";


    }


}


function logout() {
    if (confirm("Are you sure you want to logout?")) {
        window.location.href = "index.html";
    }
}

function updateDateTime() {

    let now = new Date();

    let options = {
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    document.getElementById("currentDate").innerHTML =
        now.toLocaleDateString("en-IN", options);

    document.getElementById("currentTime").innerHTML =
        now.toLocaleTimeString("en-IN");

    let hour = now.getHours();

    let greeting = "";

    if (hour < 12) {
        greeting = "Good Morning";
    }
    else if (hour < 17) {
        greeting = "Good Afternoon";
    }
    else {
        greeting = "Good Evening";
    }

    document.getElementById("greeting").innerHTML =
        greeting + ", Suresh 👋";
}

updateDateTime();
setInterval(updateDateTime, 1000);

// profile

let editing = false;

function editProfile() {

    let inputs = document.querySelectorAll("#profile input");
    let btn = document.getElementById("editBtn");

    if (!editing) {

        inputs.forEach(function (input) {
            input.disabled = false;
        });

        btn.innerHTML = "Save Changes";
        editing = true;

    } else {

        inputs.forEach(function (input) {
            input.disabled = true;
        });

        btn.innerHTML = "Edit Profile";
        editing = false;
    }
}

function saveSettings() {

    alert("Preferences Saved Successfully");

}

function changeTheme() {

    let theme = document.getElementById("themeSelect").value;

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

    }
    else {

        document.body.classList.remove("dark-mode");

    }

}

// contact

function sendMessage() {

    let name = document.getElementById("contactName").value;

    let email = document.getElementById("contactEmail").value;

    let subject = document.getElementById("contactSubject").value;

    let message = document.getElementById("contactMessage").value;

    if (name === "" || email === "" || subject === "" || message === "") {

        alert("Please fill all fields.");

        return;

    }

    alert("Message sent successfully!");

    document.getElementById("contactName").value = "";
    document.getElementById("contactEmail").value = "";
    document.getElementById("contactSubject").value = "";
    document.getElementById("contactMessage").value = "";

}