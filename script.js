// Long Division Calculator
function longDivision() {

    let dividend =
        document.getElementById("coefficients")
            .value
            .split(",")
            .map(Number);

    let divisor =
        document.getElementById("divisor")
            .value
            .split(",")
            .map(Number);

    let quotient = [];

    let workingDividend =
        [...dividend];

    let steps =
        "";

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

    document.getElementById("quotientOutput")
        .textContent =
        "Quotient Coefficients: " +
        quotient.join(", ");

    document.getElementById("remainderOutput")
        .textContent =
        "Remainder Coefficients: " +
        workingDividend.join(", ");

    document.getElementById("stepsOutput")
        .innerHTML =
        steps;
}