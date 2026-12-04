// Synthetic Division Calculator
function syntheticDivision() {

    let coefficients =
        document.getElementById("coefficients")
            .value
            .split(",")
            .map(Number);

    let divisor =
        Number(document.getElementById("divisor").value);

    let results = [];

    let steps = "";

    results[0] = coefficients[0];

    steps += "Bring down " + coefficients[0] + "<br>";

    for (let i = 1; i < coefficients.length; i++) {

        let multiplied =
            results[i - 1] * divisor;

        steps += results[i - 1] +
            " × " + divisor +
            " = " + multiplied + "<br>";

        results[i] =
            coefficients[i] + multiplied;

        steps += coefficients[i] +
            " + " + multiplied +
            " = " + results[i] +
            "<br><br>";
    }

    let remainder =
        results[results.length - 1];

    results.pop();

    document.getElementById("quotientOutput")
        .textContent =
        "Quotient Coefficients: "
        + results.join(", ");

    document.getElementById("remainderOutput")
        .textContent =
        "Remainder: " + remainder;

    document.getElementById("stepsOutput")
        .innerHTML =
        steps;
}