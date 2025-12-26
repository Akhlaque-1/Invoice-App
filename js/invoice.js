const itemsBody = document.getElementById("itemsBody");
const addRowBtn = document.getElementById("addRow");

const subTotalEl = document.getElementById("subTotal");
const taxEl = document.getElementById("tax");
const grandTotalEl = document.getElementById("grandTotal");

const TAX_RATE = 0.10;

// Add first row by default
addItemRow();

addRowBtn.addEventListener("click", addItemRow);

function addItemRow() {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" class="form-control item-name" placeholder="Item name"></td>
    <td><input type="number" class="form-control qty" value="1" min="1"></td>
    <td><input type="number" class="form-control price" value="0" min="0"></td>
    <td class="pt-3">Rs <span class="row-subtotal">0</span></td>
    <td><button class="btn btn-sm btn-danger remove">×</button></td>
  `;
  itemsBody.appendChild(tr);

  tr.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", calculateTotals);
  });

  tr.querySelector(".remove").addEventListener("click", () => {
    tr.remove();
    calculateTotals();
  });
}

function calculateTotals() {
  let subtotal = 0;

  document.querySelectorAll("#itemsBody tr").forEach(row => {
    const qty = Number(row.querySelector(".qty").value);
    const price = Number(row.querySelector(".price").value);
    const rowTotal = qty * price;
    row.querySelector(".row-subtotal").textContent = rowTotal.toFixed(2);
    subtotal += rowTotal;
  });

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  subTotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  grandTotalEl.textContent = total.toFixed(2);
}

// Save Invoice
document.getElementById("saveInvoice").addEventListener("click", () => {
  const client = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const date = document.getElementById("invoiceDate").value;

  if (!client || !date) {
    alert("Please enter client name and date");
    return;
  }

  const items = [];
  document.querySelectorAll("#itemsBody tr").forEach(row => {
    const name = row.querySelector(".item-name").value;
    const qty = row.querySelector(".qty").value;
    const price = row.querySelector(".price").value;

    if (name) {
      items.push({ name, qty, price });
    }
  });

  const invoice = {
    id: "INV-" + Date.now(),
    client,
    email,
    date,
    items,
    subtotal: subTotalEl.textContent,
    tax: taxEl.textContent,
    total: grandTotalEl.textContent,
    status: "Unpaid"
  };

  const invoices = getInvoices();
  invoices.push(invoice);
  saveInvoices(invoices);

  alert("✅ Invoice saved successfully!");
  window.location.href = "history.html";
});
