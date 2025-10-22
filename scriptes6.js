// ES6 class for user
class loid {
  constructor(name, email, aadhar, type) {
    this.name = name;
    this.email = email;
    this.adhar = aadhar;
    this.type = type;
  }
}

// ES6 class for display
class Display {
  constructor() {
    this.users = []; // store all added users
  }

  validate(covid) {
    if (
      covid.name.length < 2 ||
      covid.email.length < 5 ||
      covid.adhar.length < 12
    ) {
      return false;
    }
    return true;
  }

  clear() {
    document.getElementById("registrationform").reset();
  }

  add(covid) {
    this.users.push(covid); // store in array
    this.renderTable(this.users);
  }

  show(type, message) {
    const showMessage = document.getElementById("showmessage");
    showMessage.innerHTML = `<div class="alert alert-${type}" role="alert">${message}</div>`;
    setTimeout(() => (showMessage.innerHTML = ""), 3000);
  }

  renderTable(usersArray) {
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = ""; // clear existing
    usersArray.forEach((user) => {
      tableBody.innerHTML += `<tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.adhar}</td>
        <td>${user.type}</td>
      </tr>`;
    });
  }

  search(query) {
    const filtered = this.users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.adhar.includes(query) ||
        user.type.toLowerCase().includes(query)
    );
    this.renderTable(filtered);
  }
}

// Main
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationform");
  const display = new Display();

  // Form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const aadhar = document.getElementById("aadhar").value.trim();
    const male = document.getElementById("male");
    const female = document.getElementById("female");

    let type = "";
    if (male.checked) type = male.value;
    else if (female.checked) type = female.value;
    else type = "Not specified";

    const covid = new loid(name, email, aadhar, type);

    if (display.validate(covid)) {
      display.add(covid);
      display.clear();
      display.show("success", "Registration is successful");
    } else {
      display.show("danger", "Registration failed: check your details");
    }
  });

  // Search functionality
  const searchForm = document.getElementById("searchForm");
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document
      .getElementById("searchInput")
      .value.trim()
      .toLowerCase();
    display.search(query);
  });
});
