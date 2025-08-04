"use server"

import { format } from "date-fns"

// Fonction pour convertir les degrés en direction cardinale
function getCardinalDirection(degrees: number): string {
  const directions = ["Nord", "Nord-Est", "Est", "Sud-Est", "Sud", "Sud-Ouest", "Ouest", "Nord-Ouest"]
  const index = Math.round(degrees / 45) % 8
  return directions[index]
}

export async function getMeteoblueData() {
  let API_KEY = process.env.METEOBLUE_API_KEY

  // Fallback for demonstration/preview purposes if env var is not set
  // In a real application, this hardcoded key should NEVER be used in production.
  if (!API_KEY) {
    console.warn(
      "METEOBLUE_API_KEY environment variable not found. Using hardcoded key for demonstration. Please set METEOBLUE_API_KEY in your Vercel project settings for production.",
    )
    API_KEY = "hJ8aoZtuBC1O3Vim" // Key provided by the user in previous prompt
  }

  if (!API_KEY) {
    // If still no API key (e.g., hardcoded key was also missing)
    console.error("METEOBLUE_API_KEY is not set and no fallback key is available.")
    return { error: "API key not configured." }
  }

  const lat = -20.8823 // Latitude de Saint-Denis, La Réunion
  const lon = 55.4504 // Longitude de Saint-Denis, La Réunion
  const asl = 44 // Altitude au-dessus du niveau de la mer (pour Saint-Denis)

  // URL révisée : Suppression des packages "multimodel" qui causaient l'erreur "Single Variable Multimodel".
  // Les packages 'basic-1h', 'wind-1h', 'sea-1h' devraient fournir les données nécessaires.
  const url = `https://my.meteoblue.com/packages/basic-15min_basic-1h_basic-3h_basic-day_current_solar-day_wind-1h_sea-1h_sea-3h_sea-day_air-15min_air-1h_air-3h_air-day?apikey=${API_KEY}&lat=${lat}&lon=${lon}&asl=${asl}&format=json&forecast_days=1&history_days=1&windspeed=kmh&precipitation=mm&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,winddirection_10m,pressure_msl,precipitation,wave_height,wave_direction,wave_period,visibility,uv_index,cloudcover_total&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,moonphase,moonillumination,uv_index_max`

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } }) // Revalidate every hour
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Meteoblue API error: ${response.status} - ${errorText}`)
    }
    const data = await response.json()

    // Add a console.log to inspect the raw API response data.
    console.log("Meteoblue API Raw Response Data:", JSON.stringify(data, null, 2))

    // Extraire les données actuelles ou les plus récentes
    const hourlyData = data.hourly
    const dailyData = data.daily

    if (!hourlyData || !hourlyData.time || hourlyData.time.length === 0) {
      return { error: "No hourly data available from Meteoblue API." }
    }

    // Trouver l'index de l'heure la plus proche de maintenant
    const now = new Date()
    let closestIndex = 0
    let minDiff = Number.POSITIVE_INFINITY

    for (let i = 0; i < hourlyData.time.length; i++) {
      const time = new Date(hourlyData.time[i])
      const diff = Math.abs(now.getTime() - time.getTime())
      if (diff < minDiff) {
        minDiff = diff
        closestIndex = i
      }
    }

    const currentHourly = {
      time: hourlyData.time[closestIndex],
      temperature: hourlyData.temperature_2m[closestIndex],
      windSpeed: hourlyData.windspeed_10m[closestIndex],
      windDirectionDegrees: hourlyData.winddirection_10m[closestIndex],
      waveHeight: hourlyData.wave_height ? hourlyData.wave_height[closestIndex] : null,
      waveDirectionDegrees: hourlyData.wave_direction ? hourlyData.wave_direction[closestIndex] : null,
      wavePeriod: hourlyData.wave_period ? hourlyData.wave_period[closestIndex] : null,
      visibility: hourlyData.visibility ? hourlyData.visibility[closestIndex] : null,
      humidity: hourlyData.relativehumidity_2m[closestIndex],
      pressure: hourlyData.pressure_msl[closestIndex],
      precipitation: hourlyData.precipitation[closestIndex],
      uvIndex: hourlyData.uv_index ? hourlyData.uv_index[closestIndex] : null,
      cloudCover: hourlyData.cloudcover_total ? hourlyData.cloudcover_total[closestIndex] : null,
    }

    // Extraire les données journalières pour la phase lunaire, etc.
    const currentDaily = {
      moonPhase: dailyData.moonphase ? dailyData.moonphase[0] : null,
      moonIllumination: dailyData.moonillumination ? dailyData.moonillumination[0] : null,
      sunrise: dailyData.sunrise ? dailyData.sunrise[0] : null,
      sunset: dailyData.sunset ? dailyData.sunset[0] : null,
      uvIndexMax: dailyData.uv_index_max ? dailyData.uv_index_max[0] : null,
    }

    // Convertir les directions en texte
    const windDirection =
      currentHourly.windDirectionDegrees !== null ? getCardinalDirection(currentHourly.windDirectionDegrees) : "N/A"
    const waveDirection =
      currentHourly.waveDirectionDegrees !== null ? getCardinalDirection(currentHourly.waveDirectionDegrees) : "N/A"

    // Simuler la température de l'eau (Meteoblue ne fournit pas directement la température de l'eau de surface dans ce package)
    // Pour une donnée réelle, il faudrait une API marine spécifique ou un autre package Meteoblue.
    const waterTemperature = currentHourly.temperature ? currentHourly.temperature - 2 : 24 // Estimation

    // Simuler la marée (Meteoblue ne fournit pas de données de marée)
    const tideLevel = "marée montante" // Placeholder
    const tideCoefficient = 75 // Placeholder

    // Déterminer la saison (simplifié pour La Réunion)
    const month = now.getMonth()
    let season = "inter-saison"
    if (month >= 10 || month <= 3)
      season = "été" // Octobre à Mars
    else if (month >= 5 && month <= 8) season = "hiver" // Mai à Août

    return {
      success: true,
      weatherData: {
        temperature: currentHourly.temperature,
        windSpeed: currentHourly.windSpeed,
        waveHeight: currentHourly.waveHeight,
        visibility: currentHourly.visibility,
        humidity: currentHourly.humidity,
        pressure: currentHourly.pressure,
        moonPhase: currentDaily.moonPhase,
        tideLevel: tideLevel, // Simulé
        windDirection: windDirection,
        uvIndex: currentHourly.uvIndex,
      },
      extendedWeatherData: {
        temperature: currentHourly.temperature,
        waterTemperature: waterTemperature, // Simulé
        windSpeed: currentHourly.windSpeed,
        windDirection: windDirection,
        windGusts: currentHourly.windSpeed * 1.5, // Estimation simple des rafales
        waveHeight: currentHourly.waveHeight,
        waveDirection: waveDirection,
        wavePeriod: currentHourly.wavePeriod,
        visibility: currentHourly.visibility,
        humidity: currentHourly.humidity,
        pressure: currentHourly.pressure,
        moonPhase: currentDaily.moonPhase,
        moonIllumination: currentDaily.moonIllumination,
        tideLevel: tideLevel, // Simulé
        tideCoefficient: tideCoefficient, // Simulé
        rainfall: currentHourly.precipitation,
        uvIndex: currentHourly.uvIndex,
        timeOfDay: now.getHours(),
        season: season,
      },
      lastUpdated: format(now, "dd/MM/yyyy HH:mm"),
    }
  } catch (error) {
    console.error("Failed to fetch Meteoblue data:", error)
    return { error: `Failed to fetch weather data: ${(error as Error).message}` }
  }
}
