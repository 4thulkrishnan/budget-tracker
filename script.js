let totalIncome = 0;
let totalExpense = 0;

function addIncome() {
    const incomeInput = document.getElementById("incomeInput");
    const amount = Number(incomeInput.value);

    if (amount <= 0) {
        alert("Enter a valid income amount");
        return;
    }

    totalIncome += amount;
    incomeInput.value = "";

    updateUI();
}

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = Number(document.getElementById("expenseAmount").value);

    if (name === "" || amount <= 0) {
        alert("Enter valid expense details");
        return;
    }

    totalExpense += amount;

    const expenseList = document.getElementById("expenseList");
    const li = document.createElement("li");
    li.textContent = `${name} - ₹${amount}`;
    expenseList.appendChild(li);

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    updateUI();
}

function updateUI() {
    document.getElementById("income").innerText = totalIncome;
    document.getElementById("expense").innerText = totalExpense;
    document.getElementById("balance").innerText = totalIncome - totalExpense;
}
