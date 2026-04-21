const API_URL = "https://tripfuel-backend.onrender.com/calculate_fuel";

async function calculateFuel() {
    const payload = {
        distance_km: parseFloat(document.getElementById("distance").value),
        fuel_efficiency_km_per_litre: parseFloat(document.getElementById("efficiency").value),
        fuel_price_per_litre: parseFloat(document.getElementById("price").value),
        ac_on: document.getElementById("ac").checked,
        passenger_weight_kg: parseFloat(document.getElementById("passengerWeight").value),
        luggage_weight_kg: parseFloat(document.getElementById("luggageWeight").value),
        city_ratio: parseFloat(document.getElementById("cityRatio").value),
        idle_minutes: parseFloat(document.getElementById("idleMinutes").value),
        vehicle_type: document.getElementById("vehicleType").value
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    const data = await response.json();
    console.log(data);
}
