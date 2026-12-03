document.write("I'm loving LIS467!<br>");

var name = prompt("What is your name?");

if (name.length === 4) {
  alert("Are you Jane?");
} else if (name.length === 6) {
  alert("Are you Naresh?");
} else {
  alert("Who are you?");
}

alert("I'm loving LIS467! How about you, " + name + "?");

var library = prompt("What library do you use?");

let callNumbers = ['PQ2246.M2 E5', 'PR2759 .P3', 'PR6056.A75 T76x', 'PS1744.G57 Y4534'];

document.write("Here are the number of ways I love you: ");

for (let i = 1; i < 11; i++) {
    document.write(i);
}

document.write("<br>");

helloName(name);

if (isPublic(library)) {
    let libraryType = library.includes("Public") ? "Public" : "Free";
    document.write(", looks like you are using our " + libraryType + " library.<br>");
} else {
    document.write("<br>");
}

document.write("Here are the call numbers you were looking for: ");

for (let i = 0; i < callNumbers.length; i++) {
    document.write(callNumbers[i] + " ");
}

document.write("<br>");

function helloName(name) {
    document.write("Hello " + name);
}

function displayHours(hours) {
    for (let i = 0; i < hours.length; i++) {
        document.write(hours[i]);
    }
}

function isPublic(library) {
    if (library.includes("Public")) {
        return true;
    } else if (library.includes("Free")) {
        return true;
    } else {
        return false;
    }
}

let hours = ["Monday: 9am-5pm", "Tuesday: 9am-5pm", "Wednesday: 9am-8pm", "Thursday: 9am-5pm", "Friday: 9am-5pm", "Saturday: 10am-2pm", "Sunday: Closed"];

function writeDaysHours(days_hours, index) {
    if (index === 0) {
        document.write("<b>" + days_hours + "</b><br>");
    } else {
        document.write(days_hours + "<br>");
    }
}

document.write("Here are the hours of operation for " + library + "<br>");

hours.forEach(writeDaysHours);