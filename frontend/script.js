console.log("SCRIPT.JS IS RUNNING!");
const loanForm = document.getElementById("loanForm");

const predictBtn = document.getElementById("predictBtn");
const errorBox = document.getElementById("error");

const emptyState = document.getElementById("emptyState");
const resultState = document.getElementById("resultState");

loanForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    errorBox.classList.add("hidden");

    predictBtn.disabled = true;
    predictBtn.textContent = "Analyzing...";

    const formData = new FormData(loanForm);

    const data = {
        person_age: Number(formData.get("person_age")),
        person_income: Number(formData.get("person_income")),
        person_home_ownership: formData.get("person_home_ownership"),
        person_emp_length: Number(formData.get("person_emp_length")),
        loan_intent: formData.get("loan_intent"),
        loan_grade: formData.get("loan_grade"),
        loan_amnt: Number(formData.get("loan_amnt")),
        loan_int_rate: Number(formData.get("loan_int_rate")),
        loan_percent_income: Number(formData.get("loan_percent_income")),
        cb_person_default_on_file: formData.get("cb_person_default_on_file"),
        cb_person_cred_hist_length: Number(
            formData.get("cb_person_cred_hist_length")
        )
    };

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/predict",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(result.detail || result));
        }

        showResult(result);

    } catch (error) {

        errorBox.textContent = "⚠ " + error.message;
        errorBox.classList.remove("hidden");

        console.error("Prediction error:", error);

    } finally {

        predictBtn.disabled = false;
        predictBtn.textContent = "Analyze Credit Risk →";

    }

});


function showResult(data) {

    emptyState.classList.add("hidden");
    resultState.classList.remove("hidden");

    const isDefault = data.prediction === 1;

    document.getElementById("riskBadge").textContent =
        isDefault ? "⚠ HIGH CREDIT RISK" : "✓ LOWER CREDIT RISK";

    document.getElementById("riskBadge").className =
        isDefault ? "risk-badge danger" : "risk-badge safe";

    document.getElementById("resultTitle").textContent = data.result;

    document.getElementById("resultDescription").textContent =
        isDefault
            ? "The model predicts a potential loan default."
            : "The model predicts a lower likelihood of loan default.";

    const probability = data.probability_of_default * 100;

    document.getElementById("probability").textContent =
        probability.toFixed(2);

    const progressBar = document.getElementById("progressBar");

    progressBar.style.width =
        Math.min(100, Math.max(0, probability)) + "%";

    progressBar.className =
        isDefault ? "danger-fill" : "";

    document.getElementById("predictionClass").textContent =
        data.prediction;

    document.getElementById("modelResult").textContent =
        data.result;

    resultState.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


document.getElementById("anotherBtn").addEventListener("click", function () {

    resultState.classList.add("hidden");
    emptyState.classList.remove("hidden");

    loanForm.reset();

    errorBox.classList.add("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


loanForm.addEventListener("reset", function () {

    resultState.classList.add("hidden");
    emptyState.classList.remove("hidden");

    errorBox.classList.add("hidden");

});
