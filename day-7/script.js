let storedName = localStorage.getItem("name");

if (!storedName) {
  while (!storedName) {
    const name = prompt("Enter your name:");

    if (name === null) {
      alert("Please enter your name.");
      continue;
    }

    storedName = name.trim();

    if (!storedName) {
      alert("Name cannot be empty.");
    }
  }

  localStorage.setItem("name", storedName);
}

console.log("Stored Name:", storedName);

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (const cookie of cookies) {
    console.log("cookie", cookie);

    const [key, value] = cookie.split("=");

    if (key === name) {
      return value;
    }
  }
  return null;
}

function setCookie(name, value, days) {
  const expDate = new Date();
  expDate.setDate(expDate.getDate() + days);

  document.cookie = `${name}=${value}; expires=${expDate.toUTCString()}; path=/`;
}

const visitCookie = getCookie("visitCount");

let visitCount = visitCookie ? Number(visitCookie) : 0;
visitCount++;
setCookie("visitCount", visitCount, 7);

console.log("Visit Count:", visitCount);

function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return `Hello ${this.name}`;
};

const user1 = new User("John");

const user2 = new User("Alice");

function Visitor(name, visitCount) {
  User.call(this, name);
  this.visitCount = visitCount;
}

Visitor.prototype = Object.create(User.prototype);

Visitor.prototype.constructor = Visitor;

Visitor.prototype.getVisitMessage = function () {
  return `You have visited ${this.visitCount} times.`;
};

if (!Array.prototype.includes) {
  Array.prototype.includes = function (searchElement) {
    for (let i = 0; i < this.length; i++) {
      if (this[i] === searchElement) {
        return true;
      }
    }

    return false;
  };
}

function getVisitSuffix(count) {
  if (count % 100 >= 11 && count % 100 <= 13) {
    return "th";
  }

  switch (count % 10) {
    case 1:
      return "st";

    case 2:
      return "nd";

    case 3:
      return "rd";

    default:
      return "th";
  }
}

const suffix = getVisitSuffix(visitCount);

const visitText = `${visitCount}${suffix}`;
const greeting = document.getElementById("greeting");
greeting.innerText = `Hello ${storedName}, this is your ${visitCount}${getVisitSuffix(visitCount)} visit!`;

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", function () {
  localStorage.removeItem("name");

  deleteCookie("visitCount");

  location.reload();
});
