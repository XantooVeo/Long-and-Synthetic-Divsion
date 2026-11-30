// Synthetic Division Calculator
function syntheticDivision() {

    let coefficients =
        document.getElementById("coefficients")
        .value
        .split(",")
        .map(Number);

    let divisor =
        parseFloat(
            document.getElementById("divisor").value
        );

    let results = [];

    results[0] = coefficients[0];

    for (let i = 1; i < coefficients.length; i++) {

        results[i] =
            coefficients[i] +
            results[i - 1] * divisor;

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
}