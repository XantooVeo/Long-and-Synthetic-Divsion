// Checks synthetic division answer
function checkProblem1() {

    let answer =
        document.getElementById("answer1")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "x² + 7x + 16";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback1")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback1")
            .textContent =
            "❌ Not correct. Try again.";
    }
}


// Shows synthetic division solution
function showProblem1Solution() {

    document.getElementById("solution1")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Coefficients: 1, 5, 2, -8</p>" +

        "<p>Root = 2</p>" +

        "<p>Bring down 1</p>" +

        "<p>1 × 2 = 2</p>" +

        "<p>5 + 2 = 7</p>" +

        "<p>7 × 2 = 14</p>" +

        "<p>2 + 14 = 16</p>" +

        "<p>16 × 2 = 32</p>" +

        "<p>-8 + 32 = 24</p>" +

        "<p><strong>Quotient:</strong> x² + 7x + 16</p>" +

        "<p><strong>Remainder:</strong> 24</p>";
}


// Hides synthetic division solution
function hideProblem1Solution() {

    document.getElementById("solution1").innerHTML = "";
}


// Checks long division answer
function checkProblem2() {

    let answer =
        document.getElementById("answer2")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "x + 4";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback2")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback2")
            .textContent =
            "❌ Not correct. Try again or view the solution.";
    }
}


// Shows long division solution
function showProblem2Solution() {

    document.getElementById("solution2")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Divide x³ by x² to get x.</p>" +

        "<p>Place x above the division bar.</p>" +

        "<p>Multiply:</p>" +

        "<p>x(x² + 1) = x³ + x</p>" +

        "<p>Subtract from the dividend.</p>" +

        "<p>Bring down the remaining terms.</p>" +

        "<p>Divide 4x² by x² to get 4.</p>" +

        "<p>Multiply:</p>" +

        "<p>4(x² + 1) = 4x² + 4</p>" +

        "<p>Subtract.</p>" +

        "<p><strong>Quotient:</strong> x + 4</p>" +

        "<p><strong>Remainder:</strong> -2x + 2</p>";
}


// Hides long division solution
function hideProblem2Solution() {

    document.getElementById("solution2").innerHTML = "";
}