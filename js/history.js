const historyBody = document.getElementById("historyBody");
let invoices = getInvoices();

renderTable();

function renderTable() {
  if (invoices.length === 0) {
    historyBody.innerHTML = `<tr><td colspan="6" class="text-center">No invoices found</td></tr>`;
    return;
  }

  let rows = '';
  invoices.forEach((inv, index) => {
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
        <td>
          <button class="btn btn-sm btn-info me-1" onclick="viewInvoice(${index})">View</button>
          <button class="btn btn-sm btn-danger" onclick="deleteInvoice(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
  historyBody.innerHTML = rows;
}

function deleteInvoice(index) {
  if (!confirm("Delete this invoice?")) return;
  invoices.splice(index, 1);
  saveInvoices(invoices);
  renderTable();
}

function viewInvoice(index) {
  const inv = invoices[index];
  const previewBody = document.getElementById("previewBody");

  let itemsHtml = inv.items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>Rs ${item.price}</td>
      <td>Rs ${(item.qty * item.price).toFixed(2)}</td>
    </tr>
  `).join("");

  previewBody.innerHTML = `
    <div class="p-3">
      <h4 class="mb-3">🧾 Invoice ${inv.id}</h4>
      <p><strong>Client:</strong> ${inv.client}</p>
      <p><strong>Email:</strong> ${inv.email || "-"}</p>
      <p><strong>Date:</strong> ${inv.date}</p>

      <table class="table mt-3">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <div class="text-end">
        <p>Subtotal: Rs ${inv.subtotal}</p>
        <p>Tax: Rs ${inv.tax}</p>
        <h5>Total: Rs ${inv.total}</h5>
      </div>
    </div>
  `;

  const modal = new bootstrap.Modal(document.getElementById("previewModal"));
  modal.show();

  document.getElementById("printBtn").onclick = () => {
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(previewBody.innerHTML);
    printWindow.document.close();
    printWindow.print();
  };
}
