
const params = new URLSearchParams({
    latitude: "16.0678",
    longitude: "108.2208",
    current: "temperature_2m,weather_code,wind_speed_10m",
    daily: "precipitation_probability_max",
    wind_speed_unit: "kmh",
    timezone: "auto",
    forecast_days: "10"
});
const apiUrl = "https://api.open-meteo.com/v1/forecast?" + params.toString();

async function loadWeather() {
    const status = document.getElementById("status");
    status.textContent = "Đang tải thời tiết...";

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();
        const current = data.current;
        const rainChance = data.daily?.precipitation_probability_max?.[0];
        const code = current.weather_code;
        const date = new Date(current.time + ":00");


        document.getElementById("place").textContent = "Đà Nẵng";
        document.getElementById("temperature").textContent = Math.round(current.temperature_2m);
        document.getElementById("wind").textContent = Math.round(current.wind_speed_10m);
        document.getElementById("rain").textContent = rainChance == null ? "--" : rainChance;
        document.getElementById("updated").textContent = current.time.slice(11, 16);
        document.getElementById("date").textContent = date.toLocaleDateString("vi-VN", {
            weekday: "long", day: "numeric", month: "long", year: "numeric"
        });

        // Đổi mã thời tiết thành chữ và đưa vào thẻ id="condition".
        let condition = "Mã thời tiết " + code;
        if (code === 0) condition = "Trời quang";
        else if (code >= 1 && code <= 3) condition = "Trời có mây";
        else if (code === 45 || code === 48) condition = "Sương mù";
        else if (code >= 51 && code <= 57) condition = "Mưa phùn";
        else if (code >= 61 && code <= 67) condition = "Mưa";
        else if ((code >= 71 && code <= 75) || code === 77) condition = "Có tuyết";
        else if (code >= 80 && code <= 82) condition = "Mưa rào";
        else if (code === 85 || code === 86) condition = "Tuyết rào";
        else if (code === 95 || code === 96 || code === 99) condition = "Có dông";
        document.getElementById("condition").textContent = condition;

        // Gom các lời nhắc phù hợp rồi đưa vào thẻ id="advice".
        const advice = [];
        if (code >= 95) {
            advice.push("Hôm nay có thể có dông, bạn nhớ mang áo mưa và hạn chế ra ngoài khi trời sấm chớp nhé.");
        } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || rainChance >= 60) {
            advice.push("Hôm nay có khả năng mưa, nhớ mang theo ô hoặc áo mưa nhé.");
        }
        if (current.wind_speed_10m >= 30) {
            advice.push("Gió khá mạnh, bạn nhớ chú ý khi di chuyển.");
        }
        if (current.temperature_2m >= 33) {
            advice.push("Trời khá nóng, hãy uống đủ nước và che nắng bạn nhé.");
        } else if (current.temperature_2m <= 18) {
            advice.push("Trời hơi lạnh, nhớ mang thêm áo khoác nhé.");
        }
        if (advice.length === 0) {
            advice.push("Thời tiết có vẻ dễ chịu. Chúc bạn có một ngày thật nhẹ nhàng nhé!");
        }
        document.getElementById("advice").textContent = advice.join(" ");
        status.textContent = "";
    } catch (error) {
        status.textContent = "Không thể tải thời tiết lúc này. Vui lòng kiểm tra kết nối và thử lại.";
        console.error("Lỗi tải thời tiết:", error);
    }
}

loadWeather();
