// Long Division Calculator
// Takes the dividend and divisor coefficients,
// performs polynomial long division,
// and displays the quotient, remainder,
// and step-by-step work.
function longDivision() {

    // Gets the dividend coefficients entered by the user
    let dividend =
        document.getElementById("coefficients")
            .value
            .split(",")
            .map(Number);

    // Gets the divisor coefficients entered by the user
    let divisor =
        document.getElementById("divisor")
            .value
            .split(",")
            .map(Number);

    // Stores the quotient coefficients
    let quotient = [];

    // Creates a copy of the dividend
    // that will be modified during division
    let workingDividend =
        [...dividend];
    // Stores the step-by-step work
    let steps =
        "";

    // Continues dividing while the dividend degree
    // is greater than or equal to the divisor degree
    while (
        workingDividend.length >= divisor.length
    ) {

        let leadingTerm =
            workingDividend[0] /
            divisor[0];

        quotient.push(
            leadingTerm
        );

        steps +=
            "Divide " +
            workingDividend[0] +
            " by " +
            divisor[0] +
            " = " +
            leadingTerm +
            "<br>";


        // Multiplies the divisor by the leading term
        // and subtracts it from the working dividend
        for (
            let i = 0;
            i < divisor.length;
            i++
        ) {

            workingDividend[i] -=
                leadingTerm *
                divisor[i];
        }

        steps +=
            "Subtract multiplied divisor.<br>";

        while (
            workingDividend.length > 0 &&
            Math.abs(workingDividend[0]) < 0.0001
        ) {

            workingDividend.shift();
        }

        steps +=
            "Remaining coefficients: " +
            workingDividend.join(", ") +
            "<br><br>";
    }

    // Displays the quotient coefficients
    document.getElementById("quotientOutput")
        .textContent =
        "Quotient Coefficients: " +
        quotient.join(", ");

    // Displays the remainder coefficients
    document.getElementById("remainderOutput")
        .textContent =
        "Remainder Coefficients: " +
        workingDividend.join(", ");

    // Displays all calculation steps
    document.getElementById("stepsOutput")
        .innerHTML =
        steps;
}