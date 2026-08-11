const employees = [
  {
    name: "ajay",
    salary: 40000,
  },
  {
    name: "sunny",
    salary: 45000,
  },
  {
    name: "kalyan",
    salary: 34000,
  },
];

calculateBtn.addEventListener("click", function () {
  function calculateBonus(bonusRate = 10) {
    return (this.salary * bonusRate) / 100;
  }

  console.log("Ajay bonus...", calculateBonus.call(employees[0]));

  const applyBonus = calculateBonus.apply(employees[2]);

  console.log("applyBonus", applyBonus);

  console.log("sunny bonus...", calculateBonus.call(employees[1]));

  const ajayBonusFunction = calculateBonus.bind(employees[0]);
  const ajayBindBonus = ajayBonusFunction();

  console.log("Ajay Bonus BInd ", ajayBindBonus);

  const highEarners = employees.filter((emp) => emp.salary >= 40000);

  console.log("High Earners ", highEarners);

  const employeeWithBonus = highEarners.map((emp) => {
    const bonus = calculateBonus.call(emp);

    return {
      ...emp,
      bonus: bonus,
    };
  });
  console.log("Employees With Bonus:", employeeWithBonus);

  const totalBonus = employeeWithBonus.reduce((total, emp) => {
    return total + emp.bonus;
  }, 0);

  console.log(" Total BOnus :" + totalBonus);

  const calculateBtn = document.getElementById("calculateBtn");
  const employeeList = document.getElementById("employeeList");
  const totalBonusElement = document.querySelector("#totalBonus");
  console.log(calculateBonus);
  console.log(employeeList);
  console.log(totalBonusElement);

  totalBonusElement.innerHTML = `Total Bonus Given ${totalBonus}`;

  const messages = employeeWithBonus.map(({ name, salary, bonus }) => {
    return `${name} earns ₹${salary} and got a bonus of ₹${bonus}`;
  });

  employeeList.innerHTML = messages.map((msg) => `<p> ${msg}`);
});
