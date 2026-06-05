const field = document.querySelector(".field");
function enterToField(value) {
  field.value += value;
}

function showResult() {
  let calculation = field.value;
  if (field.value.includes("×")) {
    calculation = field.value.replaceAll("×", "*");
  } else if (field.value.includes("÷")) {
    calculation = field.value.replaceAll("÷", "/");
  } else if (field.value.includes("%")) {
    calculation = field.value.replaceAll("%", "/100");
  }
  else if (field.value.includes("√")) {
    calculation = field.value.replace(/√(\d+(?:\.\d+)?)/g, "($1**0.5)");
  }
  // field.value = calculation;
  field.value = eval(calculation);
}

function clearField() {
  field.value = "";
}

function deleteLast() {
  field.value = field.value.slice(0, -1);
}
