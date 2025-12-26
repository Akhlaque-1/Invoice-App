const invoices = getInvoices();

// Dashboard Stats
document.getElementById("totalInvoices").textContent = invoices.length;

const paid = invoices.filter(inv => inv.status === "Paid").length;
document.getElementById("paidInvoices").textContent = paid;

const totalAmount = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
document.getElementById("totalAmount").textContent = totalAmount.toFixed(2);

// Recent Table
const recentTable = document.getElementById("recentTable");
if (invoices.length === 0) {
  recentTable.innerHTML = `<tr><td colspan="5" class="text-center">No invoices yet</td></tr>`;
} else {
  let rows = '';
  invoices.slice(-5).reverse().forEach(inv => {
    rows += `
      <tr>
        <td>${inv.id}</td>
        <td>${inv.client}</td>
        <td>${inv.date}</td>
        <td>Rs ${inv.total}</td>
        <td>
          <span class="badge ${inv.status === "Paid" ? "bg-success" : "bg-warning"}">
            ${inv.status}
          </span>
        </td>
      </tr>
    `;
  });
  recentTable.innerHTML = rows;
}
