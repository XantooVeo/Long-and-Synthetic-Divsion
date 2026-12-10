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
            "❌ Not correct. Try again or view the solution.";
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
// Checks synthetic division answer
function checkProblem3() {

    let answer =
        document.getElementById("answer3")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "2x² + x - 6";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback3")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback3")
            .textContent =
            "❌ Not correct. Try again or view the solution.";
    }
}


// Shows synthetic division solution
function showProblem3Solution() {

    document.getElementById("solution3")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Coefficients: 2, 3, -5, 4</p>" +

        "<p>Root = -1</p>" +

        "<p>Bring down 2.</p>" +

        "<p>2 × -1 = -2</p>" +

        "<p>3 + (-2) = 1</p>" +

        "<p>1 × -1 = -1</p>" +

        "<p>-5 + (-1) = -6</p>" +

        "<p>-6 × -1 = 6</p>" +

        "<p>4 + 6 = 10</p>" +

        "<p><strong>Quotient:</strong> 2x² + x - 6</p>" +

        "<p><strong>Remainder:</strong> 10</p>";
}


// Hides synthetic division solution
function hideProblem3Solution() {

    document.getElementById("solution3").innerHTML = "";
}


// Checks synthetic division answer
function checkProblem4() {

    let answer =
        document.getElementById("answer4")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "x² - x - 2";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback4")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback4")
            .textContent =
            "❌ Not correct. Try again or view the solution.";
    }
}


// Shows synthetic division solution
function showProblem4Solution() {

    document.getElementById("solution4")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Coefficients: 1, -4, 1, 6</p>" +

        "<p>Root = 3</p>" +

        "<p>Bring down 1.</p>" +

        "<p>1 × 3 = 3</p>" +

        "<p>-4 + 3 = -1</p>" +

        "<p>-1 × 3 = -3</p>" +

        "<p>1 + (-3) = -2</p>" +

        "<p>-2 × 3 = -6</p>" +

        "<p>6 + (-6) = 0</p>" +

        "<p><strong>Quotient:</strong> x² - x - 2</p>" +

        "<p><strong>Remainder:</strong> 0</p>";
}


// Hides synthetic division solution
function hideProblem4Solution() {

    document.getElementById("solution4").innerHTML = "";
}


// Checks long division answer
function checkProblem5() {

    let answer =
        document.getElementById("answer5")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "2x² + 3x - 4";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback5")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback5")
            .textContent =
            "❌ Not correct. Try again or view the solution.";
    }
}


// Shows long division solution
function showProblem5Solution() {

    document.getElementById("solution5")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Divide 2x⁴ by x² to get 2x².</p>" +

        "<p>Place 2x² above the division bar.</p>" +

        "<p>Multiply: 2x²(x² + 2) = 2x⁴ + 4x²</p>" +

        "<p>Subtract from the dividend.</p>" +

        "<p>Bring down the remaining terms.</p>" +

        "<p>Divide the new leading term by x² and continue the process.</p>" +

        "<p><strong>Quotient:</strong> 2x² + 3x - 4</p>";
}


// Hides long division solution
function hideProblem5Solution() {

    document.getElementById("solution5").innerHTML = "";
}


// Checks long division answer
function checkProblem6() {

    let answer =
        document.getElementById("answer6")
            .value
            .toLowerCase()
            .trim();

    let correct =
        "x² + 2x - 4";

    if (answer === correct.toLowerCase()) {

        document.getElementById("feedback6")
            .textContent =
            "✅ Correct! Great job.";

    } else {

        document.getElementById("feedback6")
            .textContent =
            "❌ Not correct. Try again or view the solution.";
    }
}


// Shows long division solution
function showProblem6Solution() {

    document.getElementById("solution6")
        .innerHTML =

        "<h4>Solution</h4>" +

        "<p>Divide x⁴ by x² to get x².</p>" +

        "<p>Place x² above the division bar.</p>" +

        "<p>Multiply: x²(x² + 1) = x⁴ + x²</p>" +

        "<p>Subtract from the dividend.</p>" +

        "<p>Bring down the remaining terms.</p>" +

        "<p>Continue dividing until the remainder has a lower degree than the divisor.</p>" +

        "<p><strong>Quotient:</strong> x² + 2x - 4</p>";
}


// Hides long division solution
function hideProblem6Solution() {

    document.getElementById("solution6").innerHTML = "";
}