// LocalStorage helpers
function getInvoices() {
  return JSON.parse(localStorage.getItem("invoices")) || [];
}

function saveInvoices(data) {
  localStorage.setItem("invoices", JSON.stringify(data));
}
