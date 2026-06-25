let lengthInput = document.querySelector("#length-input");
let lengthOutput = document.querySelector("#length-output");
let inputBox = document.querySelector("#input-box");
let outputBox = document.querySelector("#output-box");

inputBox.addEventListener("input", lengthCalculator);
lengthInput.addEventListener("change", lengthCalculator);
lengthOutput.addEventListener("change", lengthCalculator);

const factors = {
    kilometre: 1000,
    metre: 1,
    centimetre: 0.01,
    millimetre: 0.001,
    micrometre: 0.000001,
    nanometre: 0.000000001,
    mile: 1609.344,
    yard: 0.9144,
    foot: 0.3048,
    inch: 0.0254,
    "nautical mile": 1852
};

function lengthCalculator() {
    let value = parseFloat(inputBox.value);
    if (isNaN(value)) {
        outputBox.value = "";
        return;
    }

    let result = Number((value * factors[lengthInput.value])/factors[lengthOutput.value]);

   
    function formatNumber(num){
        return num.toLocaleString('fullwide',{
            useGrouping:false
        });
    }

     outputBox.value = result<100000000?result.toPrecision(7):result.toPrecision(15);

}