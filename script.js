const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateUI() {
    list.innerHTML = "";

    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const incomeAmount = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

    const expenseAmount = (
        amounts
        .filter(item => item < 0)
        .reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balance.innerText = `₹${total}`;
    income.innerText = `₹${incomeAmount}`;
    expense.innerText = `₹${expenseAmount}`;

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");
        li.classList.add(transaction.amount < 0 ? "minus" : "plus");

        li.innerHTML = `
            ${transaction.text}
            <span>₹${transaction.amount}</span>
            <span class="delete-btn" onclick="deleteTransaction(${index})">❌</span>
        `;

        list.appendChild(li);
    });
}

function addTransaction() {
    if (text.value.trim() === "" || amount.value.trim() === "") {
        alert("Please enter valid data");
        return;
    }

    const transaction = {
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    saveData();
    updateUI();

    text.value = "";
    amount.value = "";
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveData();
    updateUI();
}

addBtn.addEventListener("click", addTransaction);

updateUI();
