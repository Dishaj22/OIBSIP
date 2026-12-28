
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const result = document.getElementById("result");

function convertTemperature(value, from, to) {
    let celsius;

    // First convert input temperature into Celsius
    if (from === "celsius") {
        celsius = value;
    } else if (from === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Then convert Celsius into the selected unit
    if (to === "celsius") {
        return celsius;
    } else if (to === "fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

convertBtn.addEventListener("click", function () {
    const value = Number(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (temperatureInput.value.trim() === "") {
        result.textContent = "Please enter a temperature!";
        return;
    }

    if (from === "kelvin" && value < 0) {
        result.textContent = "Kelvin cannot be less than 0.";
        return;
    }

    if (from === "celsius" && value < -273.15) {
        result.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    if (from === "fahrenheit" && value < -459.67) {
        result.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    const convertedValue = convertTemperature(value, from, to);

    const units = {
        celsius: "°C",
        fahrenheit: "°F",
        kelvin: "K"
    };

    result.textContent =
        `${value} ${units[from]} = ${convertedValue.toFixed(2)} ${units[to]}`;
});

resetBtn.addEventListener("click", function () {
    temperatureInput.value = "";
    fromUnit.value = "celsius";
    toUnit.value = "fahrenheit";

    result.textContent =
        "Your converted temperature will appear here.";
});
