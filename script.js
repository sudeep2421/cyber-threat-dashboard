// ================= LEAFLET MAP =================

const map = L.map('map').setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Random attack markers
function addRandomMarker() {
    const lat = (Math.random() * 180) - 90;
    const lng = (Math.random() * 360) - 180;

    L.marker([lat, lng])
        .addTo(map)
        .bindPopup("🚨 Cyber Attack Detected");
}

setInterval(addRandomMarker, 7000);

// ================= CHART =================

const ctx = document.getElementById('attackChart').getContext('2d');

const attackChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Live Attack Count',
            data: [],
            borderColor: 'red',
            backgroundColor: 'rgba(255,0,0,0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { labels: { color: "white" } }
        },
        scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
        }
    }
});

// ================= API DATA =================

async function fetchData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/comments");
        const data = await response.json();

        const total = data.length;
        const high = Math.floor(total * 0.2);
        const active = Math.floor(total * 0.5);

        document.getElementById("totalAttacks").innerText = total;
        document.getElementById("highRisk").innerText = high;
        document.getElementById("activeThreats").innerText = active;

        const newValue = Math.floor(Math.random() * 100) + 20;
        const timeLabel = new Date().toLocaleTimeString();

        attackChart.data.labels.push(timeLabel);
        attackChart.data.datasets[0].data.push(newValue);

        if (attackChart.data.labels.length > 8) {
            attackChart.data.labels.shift();
            attackChart.data.datasets[0].data.shift();
        }

        attackChart.update();

        // ALERT LOGIC
        const alertBox = document.getElementById("alertBox");

        if (newValue > 80) {
            alertBox.style.display = "block";
            alertBox.classList.add("blink");
        } else {
            alertBox.style.display = "none";
            alertBox.classList.remove("blink");
        }

    } catch (error) {
        console.error("API Error:", error);
    }
}

setInterval(fetchData, 5000);
fetchData();