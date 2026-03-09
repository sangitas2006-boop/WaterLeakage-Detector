let labels = []
let speedData = []

const ctx = document.getElementById('flowChart').getContext('2d')

const flowChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: labels,
        datasets: [{
            label: 'Water Speed (m/s)',
            data: speedData,
            borderColor: "#3282b8",
            backgroundColor: "rgba(50,130,184,0.2)",
            borderWidth: 3,
            tension: 0.3,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation:false,
        scales: {
            y: {
                min: 0,
                max: 4,
                ticks: {
                    stepSize: 0.5
                },
                title: {
                    display: true,
                    text: "Water Speed (m/s)"
                }
            }
        }
    }
})

async function generateSensorData(){

    const response = await fetch("https://YOUR-RENDER-URL.onrender.com/sensor-data")
    const data = await response.json()

    let speed = data.water_speed
    let moisture = data.moisture
    let pressure = data.pressure
    let vibration = data.vibration

    /* UPDATE SENSOR CARDS */

    document.getElementById("speed").innerText = speed + " m/s"
    document.getElementById("moisture").innerText = moisture + "%"
    document.getElementById("pressure").innerText = pressure + " bar"
    document.getElementById("vibration").innerText = vibration

    /* UPDATE TABLE */

    document.getElementById("t_speed").innerText = speed + " m/s"
    document.getElementById("t_moisture").innerText = moisture + "%"
    document.getElementById("t_pressure").innerText = pressure + " bar"
    document.getElementById("t_vibration").innerText = vibration

    /* LEAK DETECTION */

    if(speed < 2 && moisture > 40 && pressure < 3){

        document.getElementById("status").innerText="LEAKAGE DETECTED"
        document.getElementById("status").className="leak"

        document.getElementById("alert").innerText="⚠ Pipeline Leakage Detected! Maintenance Required."
        document.querySelector(".alert-box").style.borderLeft="6px solid red"

        document.getElementById("t_status").innerText="Leakage"

    } 
    else {

        document.getElementById("status").innerText="SAFE"
        document.getElementById("status").className="safe"

        document.getElementById("alert").innerText="No leakage detected."
        document.querySelector(".alert-box").style.borderLeft="6px solid #2ecc71"

        document.getElementById("t_status").innerText="Safe"
    }

    /* GRAPH UPDATE */

    let time = new Date().toLocaleTimeString()

    labels.push(time)
    speedData.push(speed)

    if(labels.length > 10){
        labels.shift()
        speedData.shift()
    }

    flowChart.update()
}

/* RUN FIRST TIME */

generateSensorData()

/* UPDATE EVERY 12 SECONDS */

setInterval(generateSensorData,12000)