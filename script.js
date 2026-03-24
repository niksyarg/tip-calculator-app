const billInput = document.querySelector("#bill-input");
const tipBtns = document.querySelectorAll(".card__tip-option--fixed");
const customTip = document.querySelector("#tip-custom-input");
const peopleInput = document.querySelector("#number-of-people-input");
const errorMsg = document.querySelector(".card__people--input-error");

const tipOutput = document.querySelector("#tip-amount-output");
const totalOutput = document.querySelector("#tip-total-output");
const resetBtn = document.querySelector(".card__reset-btn");

let tipPercent = 0;

function calculate() {
    const bill = parseFloat(billInput.value);
    const people = parseInt(peopleInput.value);

    if (peopleInput.value === "0") {
        errorMsg.classList.remove("hidden");
        peopleInput.classList.add("error");
        return;
    } else {
        errorMsg.classList.add("hidden");
        peopleInput.classList.remove("error");
    }
    if (bill > 0 && people > 0 && tipPercent > 0) {
        const tipAmount = (bill * (tipPercent / 100)) / people;
        const total = (bill / people) + tipAmount;

        tipOutput.value = `$${tipAmount.toFixed(2)}`;
        totalOutput.value = `$${total.toFixed(2)}`;
        resetBtn.disabled = false;
    } else {
        clearOutputs();
    }
}
tipBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        tipBtns.forEach(b => b.classList.remove("selected-tip-option"));
        e.target.classList.add("selected-tip-option");
        customTip.value = ""; 
        tipPercent = parseFloat(e.target.innerText);
        calculate();
    });
});
customTip.addEventListener("input", (e) => {
    tipBtns.forEach(b => b.classList.remove("selected-tip-option"));
    tipPercent = parseFloat(e.target.value) || 0;
    calculate();
});
[billInput, peopleInput].forEach(input => {
    input.addEventListener("input", calculate);
});

resetBtn.addEventListener("click", () => {
    billInput.value = "";
    peopleInput.value = "";
    customTip.value = "";
    tipPercent = 0;
    tipBtns.forEach(b => b.classList.remove("selected-tip-option"));
    clearOutputs();
    resetBtn.disabled = true;
});

function clearOutputs() {
    tipOutput.value = "$0.00";
    totalOutput.value = "$0.00";
}