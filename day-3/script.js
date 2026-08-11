const addBtnElement = document.getElementById("addUserBtn");
const showUserBtn = document.getElementById("showUserBtn");
const userListElement = document.querySelector("#userList");
console.log("addBtnElement", addBtnElement);
console.log("userList, ", userListElement);

const users = [];
let nextUserId = 1;
//dispaly users
const displayUsers = () => {
  console.log("from Displayusers");

  const userTexts = users.map(function (user) {
    return `${user.id}. ${user.name} (${user.email})`;
  });

  userListElement.innerText = userTexts.join("\n");
};

//add User
addBtnElement.addEventListener("click", () => {
  console.log("btn clicked..");

  const name = prompt("Enter User Name : ").trim().toUpperCase();
  const email = prompt("Enter the email : ").trim().toLowerCase();

  if (!email.includes("@")) {
    alert("please enter a valid email address");
    return;
  }

  const user = {
    id: nextUserId,
    name: name,
    email: email,
  };
  console.log("User ", user);

  users.push(user);
  nextUserId++;

  alert("User added successfully..");
  displayUsers();

  console.log("Users: ", users);
});

//show User
console.log("show user Btn", showUserBtn);
showUserBtn.addEventListener("click", function () {
  console.log("show btn clicked");
  users.forEach(function (user) {
    console.log("Username : ", user);
    inspectUser(user);
  });
});

//filter users examples

function filterExampleUsers() {
  const exampleUsers = users.filter((user) => {
    return user.email.includes("@example.com");
  });

  console.log("Example users ", exampleUsers);
}

function inspectUser(user) {
  console.log("Keys:", Object.keys(user));

  console.log("Values:", Object.values(user));

  console.log("Entries:", Object.entries(user));

  console.log("Has Email:", user.hasOwnProperty("email"));
}

const clearUserBtn = document.getElementById("clearUserBtn");

clearUserBtn.addEventListener("click", () => {
  users.length = 0;
  userListElement.innerHTML = "";
  window.alert("All users cleared");
});
