export default function WeatherBox({ weather }) {
  console.log("weather?", weather);

  // 수정: weather?.main.temp -> weather?.main?.temp
  // API 에러 응답({ cod, message })은 main이 없어서 main.temp 접근 시 TypeError가 났음. main 뒤에도 ?.를 붙여 방어
  // 수정: Math.round로 섭씨 소수점 제거 (units=metric 적용으로 섭씨 값이 들어옴)
  const celsius =
    weather?.main?.temp !== undefined ? Math.round(weather.main.temp) : undefined;
  const fahrenheit = celsius !== undefined ? Math.round(celsius * 1.8 + 32) : "";
  return (
    <>
      <div className="weather-box">
        <div>{weather?.name}</div>
        <h2>
          {celsius}°C / {fahrenheit}
        </h2>
        {/* 수정: weather?.weather[0].description -> weather?.weather?.[0]?.description
            weather 배열이 없는 에러 응답에서도 TypeError가 나지 않도록 방어 */}
        <h3>{weather?.weather?.[0]?.description}</h3>
      </div>
    </>
  );
}
