
// DC Motor Performance Simulator
// EEE 3003 - Electromechanical Energy Conversion

function runSimulation() {

    // Read motor parameters

    const Va = document.getElementById("voltage").valueAsNumber;
    const Ra = document.getElementById("resistance").valueAsNumber;
    const K = document.getElementById("constant").valueAsNumber;
    const TL = document.getElementById("torque").valueAsNumber;

    const status = document.getElementById("status");

    const resultIds = [
        "current", "emf", "omega", "speed",
        "inputPower", "outputPower",
        "copperLoss", "efficiency"
    ];

    // Clear previous results

    resultIds.forEach(id => {
        document.getElementById(id).textContent = "--";
    });

    status.textContent = "";

    // Validate input parameters

    if (
        ![Va, Ra, K, TL].every(Number.isFinite) ||
        Va <= 0 || Ra <= 0 || K <= 0 || TL < 0
    ) {
        status.style.color = "#fbbf24";
        status.textContent = "Please enter valid motor parameters.";
        return;
    }

    // Maximum available torque

    const stallTorque = K * Va / Ra;

    if (TL > stallTorque) {
        status.style.color = "#fbbf24";
        status.textContent =
            "Warning: Load torque exceeds the stall torque.";
        return;
    }

    // 1. Armature current (A)

    const Ia = TL / K;

    // 2. Back electromotive force (V)

    const Eb = Math.max(0, Va - Ia * Ra);

    // 3. Angular velocity (rad/s)

    const omega = Eb / K;

    // 4. Motor speed (RPM)

    const speed = omega * 60 / (2 * Math.PI);

    // 5. Electrical input power (W)

    const Pin = Va * Ia;

    // 6. Mechanical output power (W)

    const Pout = TL * omega;

    // 7. Copper losses (W)

    const Pcu = Ia * Ia * Ra;

    // 8. Motor efficiency (%)

    const efficiency = Pin > 0
        ? (Pout / Pin) * 100
        : null;

    // Display simulation results

    document.getElementById("current").textContent =
        Ia.toFixed(2);

    document.getElementById("emf").textContent =
        Eb.toFixed(2);

    document.getElementById("omega").textContent =
        omega.toFixed(2);

    document.getElementById("speed").textContent =
        speed.toFixed(2);

    document.getElementById("inputPower").textContent =
        Pin.toFixed(2);

    document.getElementById("outputPower").textContent =
        Pout.toFixed(2);

    document.getElementById("copperLoss").textContent =
        Pcu.toFixed(2);

    document.getElementById("efficiency").textContent =
        efficiency === null ? "N/A" : efficiency.toFixed(2);

    // Simulation status

    status.style.color = "#4ade80";

    if (TL === 0) {
        status.textContent =
            "Ideal no-load condition. Efficiency is undefined.";
    } else if (omega < 0.000001) {
        status.style.color = "#fbbf24";
        status.textContent = "Motor is at the stall condition.";
    } else {
        status.textContent =
            "Simulation completed successfully.";
    }
}

// Run simulation when the button is clicked

document.getElementById("calculate")
    .addEventListener("click", runSimulation);

// Run simulation automatically when the page loads

runSimulation();



// ==========================================
// MOTOR PERFORMANCE GRAPHS
// ==========================================

function drawGraph(id, title, yLabel, data, color) {

    const canvas = document.getElementById(id);
    const ctx = canvas.getContext("2d");

    canvas.width = 800;
    canvas.height = 400;

    const W = canvas.width;
    const H = canvas.height;

    const left = 85;
    const right = 30;
    const top = 65;
    const bottom = 65;

    const plotW = W - left - right;
    const plotH = H - top - bottom;

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    // Graph title

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 23px Arial";
    ctx.textAlign = "center";
    ctx.fillText(title, W / 2, 35);

    const maxX = Math.max(...data.map(p => p.x)) || 1;
    const maxY = Math.max(...data.map(p => p.y)) || 1;

    // Grid lines and axis labels

    ctx.font = "15px Arial";

    for (let i = 0; i <= 5; i++) {

        const x = left + plotW * i / 5;
        const y = top + plotH * i / 5;

        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, top + plotH);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(left + plotW, y);
        ctx.stroke();

        ctx.fillStyle = "#94a3b8";
        ctx.textAlign = "center";

        ctx.fillText(
            (maxX * i / 5).toFixed(2),
            x,
            H - bottom + 23
        );

        ctx.textAlign = "right";

        ctx.fillText(
            (maxY * (1 - i / 5)).toFixed(1),
            left - 10,
            y + 5
        );
    }

    // Draw axes

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, top + plotH);
    ctx.lineTo(left + plotW, top + plotH);
    ctx.stroke();

    // X-axis title

    ctx.fillStyle = "#e2e8f0";
    ctx.textAlign = "center";
    ctx.font = "17px Arial";

    ctx.fillText(
        "Load Torque (Nm)",
        left + plotW / 2,
        H - 15
    );

    // Y-axis title

    ctx.save();
    ctx.translate(20, top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    // Draw performance curve

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((point, index) => {

        const x = left + point.x / maxX * plotW;

        const y = top + plotH
            - point.y / maxY * plotH;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();
}


// Calculate graph data

function updateGraphs() {

    const Va = document.getElementById("voltage").valueAsNumber;
    const Ra = document.getElementById("resistance").valueAsNumber;
    const K = document.getElementById("constant").valueAsNumber;
    const TL = document.getElementById("torque").valueAsNumber;

    const chartIds = [
        "speedChart",
        "currentChart",
        "powerChart",
        "efficiencyChart"
    ];

    // Clear previous graphs

    chartIds.forEach(id => {
        const canvas = document.getElementById(id);
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    // Validate parameters

    if (
        ![Va, Ra, K, TL].every(Number.isFinite) ||
        Va <= 0 || Ra <= 0 || K <= 0 || TL < 0
    ) {
        return;
    }

    const stallTorque = K * Va / Ra;

    if (TL > stallTorque) {
        return;
    }

    const speedData = [];
    const currentData = [];
    const powerData = [];
    const efficiencyData = [];

    // Calculate 101 operating points

    for (let i = 0; i <= 100; i++) {

        const torque = stallTorque * i / 100;

        const Ia = torque / K;
        const Eb = Math.max(0, Va - Ia * Ra);
        const omega = Eb / K;

        const speed = omega * 60 / (2 * Math.PI);

        const Pin = Va * Ia;
        const Pout = torque * omega;

        speedData.push({
            x: torque,
            y: speed
        });

        currentData.push({
            x: torque,
            y: Ia
        });

        powerData.push({
            x: torque,
            y: Pout
        });

        // Efficiency is undefined at zero input power

        if (Pin > 0) {
            efficiencyData.push({
                x: torque,
                y: Pout / Pin * 100
            });
        }
    }

    // Draw all four graphs

    drawGraph(
        "speedChart",
        "Speed vs. Torque",
        "Speed (RPM)",
        speedData,
        "#38bdf8"
    );

    drawGraph(
        "currentChart",
        "Current vs. Torque",
        "Current (A)",
        currentData,
        "#4ade80"
    );

    drawGraph(
        "powerChart",
        "Output Power vs. Torque",
        "Output Power (W)",
        powerData,
        "#fbbf24"
    );

    drawGraph(
        "efficiencyChart",
        "Efficiency vs. Torque",
        "Efficiency (%)",
        efficiencyData,
        "#c084fc"
    );
}


// Update graphs when simulation button is clicked

document.getElementById("calculate")
    .addEventListener("click", updateGraphs);

// Draw graphs when the page loads

updateGraphs();
