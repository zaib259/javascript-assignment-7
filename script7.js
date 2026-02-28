clearOutput = () => {
    document.getElementById("clearOutput").onclick = function () {
        document.getElementById("output").innerHTML = ""
    }
}

output = (html) => {
    document.getElementById("output").innerHTML = html
}

input = () => {
    return document.getElementById("input").value
}
clearOutput()

function toastify(msg) {
    Toastify({
        text: msg,
        duration: 3000,
        destination: "https://github.com/apvarun/toastify-js",
        newWindow: true,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "left", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, #000000, #c93d3d)",
        },
        onClick: function () { } // Callback after click
    }).showToast();
}


//If  Else
function handleElse() {
    const today = new Date();
    const day = today.getDay()

    if (day === 0) {
        html = "It's Sunday."
        alert(html);
        output(html)
    }
    else if (day === 2) {
        html = "It's Tuesday."
        alert(html);
        output(html)
    }
    else if (day === 5) {
        html = "It's Friday."
        alert(html);
        output(html)
    }
    else {
        html = "It's Some Other Day.."
        alert(html);
        output(html)
    }
}


//Switch
function handleSwitch() {
    let today = new Date();
    let day = today.getDay();
    switch (day) {
        case 0: output("It's Sunday"); break;
        case 2: output("It's Tuesday"); break;
        case 5: output("It's Friday"); break;
        default: output("It's Some Other Day.")
    }
}

//Keep Asking the Name
function askName() {
    let name;

    do {
        name = prompt("Enter Your Name.");
    } while (name === null || name.length < 3);

    output(name); // or console.log(name)
}