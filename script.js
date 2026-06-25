let lengthInput = document.querySelector("#length-input");
let lengthOutput = document.querySelector("#length-output");
let inputBox = document.querySelector("#input-box");
let outputBox = document.querySelector("#output-box");

function lengthCalculator() {
    let inputType = lengthInput.value;
    let outputType = lengthOutput.value;
    let result;

    if (inputType === outputType) {
        outputBox.value = inputBox.value;
    }

    else if (inputType === "kilometre") {
        if (outputType === "metre") {
            outputBox.value = inputBox.value * 1000;
        }
        else if (outputType === "centimetre") {
            outputBox.value = inputBox.value * 100000;
        }
        else if (outputType === "millimetre") {
            result = inputBox.value * 1000000;
            outputBox.value = result;
        }
        else if (outputType === "micrometre") {
            result = inputBox.value * 1000000000;
            outputBox.value = result.toExponential();
        }
        else if (outputType === "nanometre") {
            result = inputBox.value * 1000000000000;
            outputBox.value = result.toExponential(2);
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 0.621371;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 1093.61;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 3280.84;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 39370.1;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.539957;
        }
    }

    else if (inputType === "metre") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value / 1000;
        }
        else if (outputType === "centimetre") {
            outputBox.value = inputBox.value * 100;
        }
        else if (outputType === "millimetre") {
            result = inputBox.value * 1000;
            outputBox.value = result;
        }
        else if (outputType === "micrometre") {
            result = inputBox.value * 1000000;
            outputBox.value = result.toExponential();
        }
        else if (outputType === "nanometre") {
            result = inputBox.value * 1000000000;
            outputBox.value = result.toExponential();
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 0.000621371;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 1.09361;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 3.28084;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 39.3701;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.000539957;
        }
    }

    else if (inputType === "centimetre") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value / 100000;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value / 100;
        }
        else if (outputType === "millimetre") {
            result = inputBox.value * 10;
            outputBox.value = result;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 10000;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 1e7;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 0.00000621371;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 0.0109361;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 0.0328084;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 0.393701;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.00000539957;
        }
    }

    else if (inputType === "millimetre") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value / 1000000;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value / 1000;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value / 10;
            outputBox.value = result;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 1000;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 1e6;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 0.000000621371;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 0.00109361;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 0.00328084;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 0.0393701;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.000000539957;
        }
    }

    else if (inputType === "micrometre") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value / 1e9;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value / 1e6;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value / 10000;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value / 1000;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 1000;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 6.21371e-10;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 1.09361e-6;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 3.28084e-6;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 0.0000393701;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 5.39957e-10;
        }
    }

    else if (inputType === "nanometre") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value / 1e12;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value / 1e9;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value / 1e7;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value / 1e6;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value / 1000;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 6.21371e-13;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 1.09361e-9;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 3.28084e-9;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 3.93701e-8;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 5.39957e-13;
        }
    }

    else if (inputType === "mile") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value * 1.609344;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value * 1609.344;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value * 160934.4;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value * 1609344;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 1.609344e9;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 1.609344e12;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 1760;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 5280;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 63360;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.868976;
        }
    }

    else if (inputType === "yard") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value * 0.0009144;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value * 0.9144;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value * 91.44;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value * 914.4;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 914400;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 9.144e8;
        }
        else if (outputType === "mile") {
            outputBox.value = (inputBox.value / 1760).toExponential();
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 3;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 36;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.000493737;
        }
    }

    else if (inputType === "foot") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value * 0.0003048;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value * 0.3048;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value * 30.48;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value * 304.8;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 304800;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 3.048e8;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value / 5280;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value / 3;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 12;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.000164579;
        }
    }

    else if (inputType === "inch") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value * 0.0000254;
        }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value * 0.0254;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value * 2.54;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value * 25.4;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 25400;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 2.54e7;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value / 63360;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value / 12;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value / 36;
        }
        else if (outputType === "nautical mile") {
            outputBox.value = inputBox.value * 0.000013714;
        }
    }

    else if (inputType === "nautical mile") {
        if (outputType === "kilometre") {
            outputBox.value = inputBox.value *1.852;      
          }
        else if (outputType === "metre") {
            outputBox.value = inputBox.value * 1852;
        }
        else if (outputType === "centimetre") {
            result = inputBox.value * 185200;
            outputBox.value = result;
        }
        else if (outputType === "millimetre") {
            outputBox.value = inputBox.value * 1852000;
        }
        else if (outputType === "micrometre") {
            outputBox.value = inputBox.value * 1.852e9;
        }
        else if (outputType === "nanometre") {
            outputBox.value = inputBox.value * 1.852e12;
        }
        else if (outputType === "mile") {
            outputBox.value = inputBox.value * 1.15078;
        }
        else if (outputType === "yard") {
            outputBox.value = inputBox.value * 2025.37;
        }
        else if (outputType === "foot") {
            outputBox.value = inputBox.value * 6076.12;
        }
        else if (outputType === "inch") {
            outputBox.value = inputBox.value * 72913.4;
        }
    }

    else {
        alert("Enter Correct Data");
    }
}
lengthOutput.addEventListener("click", lengthCalculator);