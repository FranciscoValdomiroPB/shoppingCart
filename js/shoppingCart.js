var valorTotal = [0, 0];
var valorProduct = [50.0, 30.0];
var quantidade = [0, 0];

function putElement(index) {
  var quantityElement = document.getElementById("quantity" + index);
  var totalElement = document.getElementById("total" + index);
  quantityElement.innerText = quantidade[index];
  valorTotal[index] = valorProduct[index] * quantidade[index];
  totalElement.innerText = valorTotal[index].toFixed(2);
  UpdateSubtotal();
}
function AddQuantity(index) {
  quantidade[index]++;
  putElement(index);
}

function SubtractQuantity(index) {
  if (quantidade[index] > 0) {
    quantidade[index]--;
    putElement(index);
  } else {
    alert("Quantidade não pode ser menor que 0");
  }
}

function UpdateSubtotal() {
  var subtotal = valorTotal.reduce((a, b) => a + b, 0);
  var subtotalElement = document.getElementById("subtotal");
  subtotalElement.innerText = subtotal.toFixed(2);
}