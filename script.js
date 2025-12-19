const standards = {
    temperature: { min: 40, max: 42, unit: "°C" },
    pulse: { min: 250, max: 300, unit: "bpm" },
    bp: { min: 90, max: 120, unit: "mmHg" }
};

function analyzeHealth() {
    const values = {
        temperature: Number(document.getElementById("temp").value),
        pulse: Number(document.getElementById("pulse").value),
        bp: Number(document.getElementById("bp").value)
    };

    if (Object.values(values).some(isNaN)) {
        alert("Please enter all sensor values correctly.");
        return;
    }

    const reportList = document.getElementById("reportList");
    const output = document.getElementById("output");
    const overallStatus = document.getElementById("overallStatus");

    reportList.innerHTML = "";
    output.classList.remove("hidden");

    let abnormalCount = 0;

    for (let key in standards) {
        const { min, max, unit } = standards[key];
        const value = values[key];

        const li = document.createElement("li");

        if (value < min || value > max) {
            li.className = "warning";
            li.textContent = `${key.toUpperCase()} (${value} ${unit}) → ABNORMAL`;
            abnormalCount++;
        } else {
            li.className = "normal";
            li.textContent = `${key.toUpperCase()} (${value} ${unit}) → NORMAL`;
        }

        reportList.appendChild(li);
    }

    if (abnormalCount === 0) {
        overallStatus.className = "normal";
        overallStatus.textContent = "✅ Overall Health Status: NORMAL";
    } else {
        overallStatus.className = "warning";
        overallStatus.textContent = "⚠️ Overall Health Status: ATTENTION REQUIRED";
    }
}
