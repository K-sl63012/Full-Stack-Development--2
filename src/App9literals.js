import React from 'react';

function Weather() {
    const city = "Hyderabad";
    const temperature = 35;
    const weather = "Sunny";
    const suggestion = temperature > 30 ? "Stay hydrated" : "Enjoy your day!";

    return (
        <div>
            <h2>{`Weather update for ${city}`}</h2>
            <p>{`It's ${weather} and ${temperature}°C today.`}</p>
            <p>{suggestion}</p>
        </div>
    );
}

export default Weather;
