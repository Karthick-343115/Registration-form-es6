// Constructor
function loid(name, email, adhar, type) {
  this.name = name;
  this.email = email;
  this.adhar = adhar;
  this.type = type;
}

// Display constructor
function Display() {}

// Add methods to Display prototype
Display.prototype.validate = function (loid) {
  console.log("validating");
  if (loid.name.length < 2 || loid.email.length < 5 || loid.adhar.length < 12) {
    return false;
  } else {
    return true;
  }
};

// Clear form
Display.prototype.clear = function () {
  let loidform = document.getElementById("registrationform");
  loidform.reset();
};

// Add to table
Display.prototype.add = function (covid) {
  let tableBody = document.getElementById("tableBody");
  let uilist = `<tr>
        <td>${covid.name}</td>
        <td>${covid.email}</td>
        <td>${covid.adhar}</td>
        <td>${covid.type}</td>
    </tr>`;
  tableBody.innerHTML += uilist;
};

// Show alert ABOVE table, don't overwrite table
Display.prototype.show = function (type, displayMessage) {
  let alertContainer = document.getElementById("alertContainer");
  if (!alertContainer) {
    alertContainer = document.createElement("div");
    alertContainer.id = "alertContainer";
    let showMessageDiv = document.getElementById("showmessage");
    showMessageDiv.insertBefore(alertContainer, showMessageDiv.firstChild);
  }
  alertContainer.innerHTML = `<div class="alert alert-${type}" role="alert">
    ${displayMessage} 
  </div>`;
  setTimeout(function () {
    alertContainer.innerHTML = "";
  }, 5000);
};

// Main function
document.addEventListener("DOMContentLoaded", function () {
  let loidform = document.getElementById("registrationform");
  loidform.addEventListener("submit", loidformSubmit);

  function loidformSubmit(e) {
    e.preventDefault();
    console.log("form is getting submitted");

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let adhar = document.getElementById("aadhar").value;
    let male = document.getElementById("male");
    let female = document.getElementById("female");

    console.log(name, email, adhar, male.checked, female.checked);

    let type;
    if (male.checked) type = male.value;
    else if (female.checked) type = female.value;
    else type = "Not specified";

    let data = new loid(name, email, adhar, type);
    let display = new Display();

    if (display.validate(data)) {
      display.add(data);
      display.clear();
      display.show("success", "Registration is successful");
    } else {
      display.show("danger", "Registration failed");
    }
  }
});
