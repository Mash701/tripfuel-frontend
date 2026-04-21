const API_URL = "https://tripfuel-backend.onrender.com/calculate_fuel";

async function calculateFuel() {
    const payload = {
        distance_km: parseFloat(document.getElementById("distance").value),
        fuel_efficiency_km_per_litre: parseFloat(document.getElementById("efficiency").value),
        fuel_price_per_litre: parseFloat(document.getElementById("fuelPrice").value),
        ac_on: document.getElementById("acOn").value === "true",
        passenger_weight_kg: parseFloat(document.getElementById("passengerWeight").value),
        luggage_weight_kg: parseFloat(document.getElementById("luggageWeight").value),
        city_ratio: parseFloat(document.getElementById("cityRatio").value),
        idle_minutes: parseFloat(document.getElementById("idleMinutes").value),
        vehicle_type: document.getElementById("vehicleType").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        document.getElementById("result").innerHTML = `
            <h3>Results</h3>
            <p><strong>Fuel Needed:</strong> ${data.fuel_needed_litres} L</p>
            <p><strong>Total Cost:</strong> $${data.fuel_cost}</p>
        `;
    } catch (error) {
        document.getElementById("result").innerHTML = `
            <p style="color:red;">Error contacting backend.</p>
        `;
        console.error(error);
    }
}
