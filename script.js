// REGISTER

function register() {

    let username = document.getElementById("regUsername").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if (username == "" || email == "" || password == "") {

        alert("Please enter all details");
        return;
    }

    let user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration successful");

    window.location.href = "login.html";
}


// LOGIN

function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (user == null) {

        alert("Please register first");
        return;
    }

    if (email == user.email && password == user.password) {

        alert("Login successful");

        window.location.href = "calculate.html";

    } else {

        alert("Invalid email or password");
    }
}


 // BUDGET CALCULATOR


let balance = 0;
let totalExpense = 0;

let incomes = [];
let expenses = [];


// Add Income

function addIncome() {

    let type = document.getElementById("incomeType").value;
    let amount = Number(document.getElementById("incomeAmount").value);

    if (type === "" || amount <= 0) {
        alert("Please enter valid income details");
        return;
    }

    balance = balance + amount;

    incomes.push({
        type: type,
        amount: amount,
        balance: balance,
        date: new Date().toLocaleString()
    });

    document.getElementById("incomeType").value = "";
    document.getElementById("incomeAmount").value = "";

    updateDisplay();
}


// Add Expense

function addExpense() {

    let type = document.getElementById("expenseType").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (type === "" || amount <= 0) {
        alert("Please enter valid expense details");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    balance = balance - amount;

    totalExpense = totalExpense + amount;

    expenses.push({
        type: type,
        amount: amount,
        balance: balance,
        date: new Date().toLocaleString()
    });

    document.getElementById("expenseType").value = "";
    document.getElementById("expenseAmount").value = "";

    updateDisplay();
}


// Update screen

function updateDisplay() {

    document.getElementById("balance").innerText = balance;

    document.getElementById("expense").innerText = totalExpense;


    // Income table

    let incomeHTML = "";

    incomes.forEach(function(item) {

        incomeHTML += `
            <tr>
                <td>${item.type}</td>
                <td>+${item.amount}</td>
                <td>${item.balance}</td>
                <td>${item.date}</td>
            </tr>
        `;

    });

    document.getElementById("incomeTable").innerHTML = incomeHTML;


    // Expense table

    let expenseHTML = "";

    expenses.forEach(function(item) {

        expenseHTML += `
            <tr>
                <td>${item.type}</td>
                <td>-${item.amount}</td>
                <td>${item.balance}</td>
                <td>${item.date}</td>
            </tr>
        `;

    });

    document.getElementById("expenseTable").innerHTML = expenseHTML;
}


// Clear everything

function clearAll() {

    let confirmClear = confirm(
        "Are you sure you want to clear all data?"
    );

    if (confirmClear) {

        balance = 0;
        totalExpense = 0;

        incomes = [];
        expenses = [];

        updateDisplay();

        if (window.myChart) {
            window.myChart.destroy();
        }
    }
}


// Pie chart

function showChart() {

    if (expenses.length === 0) {
        alert("Please add some expenses first");
        return;
    }

    let labels = [];
    let values = [];

    expenses.forEach(function(item) {

        labels.push(item.type);
        values.push(item.amount);

    });


    let ctx = document
        .getElementById("expenseChart")
        .getContext("2d");


    if (window.myChart) {
        window.myChart.destroy();
    }


    window.myChart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: labels,

            datasets: [{
                data: values
            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    position: "top"
                }

            }

        }

    });
}


// Logout

function logout() {

    window.location.href = "login.html";

}