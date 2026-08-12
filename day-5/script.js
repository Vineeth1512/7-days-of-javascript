const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");

console.log("search Input : ", searchInput);
console.log("reasults : ", results);

searchInput.addEventListener("input", function (event) {
  console.log(event.target.value);

  const query = event.target.value;

  debouncedSearch(query);

  throttledLogger(query);
});

function searchDatabase(query) {
  return new Promise(function (resolve, reject) {
    if (!query.trim()) {
      reject("Search query cannot be empty..");
    }

    setTimeout(() => {
      resolve([query, "RESLUT", "RESULT1"]);
    }, 5000);
  });
}

searchDatabase("hello")
  .then(function (results) {
    results.map((result, index) => {
      if (index === 0) {
        return result.toUpperCase();
      }
      return result;
    });
    console.log("Results : ", results[0]);

    results[0] = results[0].toUpperCase();
    return results;
  })

  .then(function (upperCaseResults) {
    return upperCaseResults.join(",");
  })
  .then(function (formatedResults) {
    console.log("Results with coma.. : ", formatedResults);

    results.innerText = `Results : ${formatedResults}`;
  })
  .catch(function (err) {
    errorLoger("Error : ", err);
  });

//debounce function
function debounce(callback, delay) {
  let timer;
  return function (...args) {
    clearInterval(timer);

    timer = setTimeout(function () {
      callback(...args);
    }, delay);
  };
}

const debouncedSearch = debounce(function (query) {
  infoLogger(" Debounced search triggered.", query);

  searchDatabase("vineeth");
}, 5000);

function throttle(callback, delay) {
  let lastExecuiteTime = 0;

  return function (...args) {
    const currentTime = Date.now();

    if (currentTime - lastExecuiteTime >= delay) {
      lastExecuiteTime = currentTime;
      callback(...args);
    }
  };
}

const throttledLogger = throttle(function (text) {
  infoLogger(`Throttled keystroke ${text}`);
  //console.log("(INFO) - Throttled keystroke", text);
}, 500);

function createLogger(type) {
  return function (message) {
    console.log(`${type} - ${message} `);
  };
}

const infoLogger = createLogger("INFO");
const errorLoger = createLogger("ERROR");
const warnLogger = createLogger("WARN");

infoLogger("Search Started");

infoLogger("User typed hello..");

errorLoger("Search failed");
warnLogger("slow repsonse");
