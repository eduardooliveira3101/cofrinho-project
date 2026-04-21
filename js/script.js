const amount = document.querySelector("#amount");
const form = document.querySelector("form");

const historyList = document.querySelector("#history");

const total = document.querySelector("#total");

amount.oninput = () => {
  const regex = /\D/g;
  let value = amount.value.replace(regex, "");

  amount.value = value;
  value = Number(value) / 100;

  amount.value = formatCurrencyBRL(value);
};

form.onsubmit = (event) => {
  event.preventDefault();

  const newItem = {
    id: new Date().getTime(),
    value: amount.value,
  };

  if (amount.value === "") {
    return alert("Nenhum valor adicionado");
  }

  addNewItem(newItem);

  value = amount.value;

  clearAndFocus();
  updateValue();
};

function addNewItem(newItem) {
  const newItemValue = document.createElement("li");
  newItemValue.append(newItem.value);

  newItemValue.classList.add("list");

  newItemValue.addEventListener("dblclick", (event) => {
    newItemValue.style.backgroundColor = "red";
    newItemValue.remove();

    updateValue();
  });

  historyList.append(newItemValue);
}

function formatCurrencyBRL(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return value;
}

function clearAndFocus() {
  amount.value = "";
  amount.focus();

  updateValue();
}

function updateValue() {
  let list = historyList.children;

  let pigBankTotal = 0;

  for (index = 0; index < list.length; index++) {
    const itemList = list[index];

    let value = itemList.textContent.replace(/[^\d,]/g, "").replace(",", ".");

    value = parseFloat(value);

    pigBankTotal += Number(value);
  }

  total.textContent = `${formatCurrencyBRL(pigBankTotal)}`;

  console.log(list);
}
