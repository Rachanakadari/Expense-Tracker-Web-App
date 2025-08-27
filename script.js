let transactions = [];

function addTransaction() {
  const type = document.getElementById("type").value;
  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const date = document.getElementById("date").value;

  if (!category || !amount || !date) {
    alert("Please fill all fields!");
    return;
  }

  transactions.push({ type, category, amount, date });
  updateUI();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

function updateUI() {
  let income = 0, expense = 0;
  const tbody = document.getElementById("transaction-list");
  tbody.innerHTML = "";

  transactions.forEach((t, index) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;

    tbody.innerHTML += `
      <tr>
        <td>${t.type}</td>
        <td>${t.category}</td>
        <td>₹${t.amount}</td>
        <td>${t.date}</td>
        <td>
          <button class="delete" onclick="deleteTransaction(${index})">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = income - expense;

  updateCharts();
}

// Charts
let pieChart, barChart;
function updateCharts() {
  const ctx1 = document.getElementById("pieChart").getContext("2d");
  const ctx2 = document.getElementById("barChart").getContext("2d");

  const categories = transactions.map(t => t.category);
  const amounts = transactions.map(t => t.amount);

  if (pieChart) pieChart.destroy();
  if (barChart) barChart.destroy();

  pieChart = new Chart(ctx1, {
    type: "pie",
    data: {
      labels: categories,
      datasets: [{
        data: amounts,
        backgroundColor: ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#a29bfe"]
      }]
    }
  });

  barChart = new Chart(ctx2, {
    type: "bar",
    data: {
      labels: categories,
      datasets: [{
        label: "Amount",
        data: amounts,
        backgroundColor: "#6c5ce7"
      }]
    }
  });
}
