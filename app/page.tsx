"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  MapPin,
  Waves,
  Wind,
  Thermometer,
  Eye,
  Fish,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Moon,
  Droplets,
  Navigation,
  Skull,
} from "lucide-react"
import { getMeteoblueData } from "./actions" // Import de la Server Action

// Import dynamique pour éviter les erreurs SSR avec Leaflet
const MapComponent = dynamic(() => import("./components/interactive-map"), {
  ssr: false,
  loading: () => (
    <div className="h-96 bg-blue-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Chargement de la carte...</p>
      </div>
    </div>
  ),
})

// Données des spots de pêche avec coordonnées réelles de La Réunion
const fishingSpots = [
  {
    id: 1,
    name: "Saint-Denis",
    lat: -20.8823,
    lng: 55.4504,
    danger: "medium",
    fishActivity: 65,
    description: "Chef-lieu, barachois et front de mer",
    species: ["Bichique", "Cabot", "Mulet"],
    depth: "2-8m",
  },
  {
    id: 2,
    name: "Sainte-Marie",
    lat: -20.8962,
    lng: 55.5494,
    danger: "low",
    fishActivity: 70,
    description: "Côte calme, idéale pour la pêche familiale",
    species: ["Carangue", "Capitaine", "Bichique"],
    depth: "3-10m",
  },
  {
    id: 3,
    name: "Sainte-Suzanne",
    lat: -20.9085,
    lng: 55.6106,
    danger: "medium",
    fishActivity: 68,
    description: "Embouchure de rivière, zone rocheuse",
    species: ["Cabot", "Mulet", "Bichique"],
    depth: "2-12m",
  },
  {
    id: 4,
    name: "Saint-André",
    lat: -20.9626,
    lng: 55.6765,
    danger: "medium",
    fishActivity: 72,
    description: "Côte Est, courants variables",
    species: ["Carangue", "Capitaine", "Cordonnier"],
    depth: "5-15m",
  },
  {
    id: 5,
    name: "Saint-Benoît",
    lat: -21.0341,
    lng: 55.7133,
    danger: "high",
    fishActivity: 75,
    description: "Côte sauvage, houle importante",
    species: ["Thon", "Carangue", "Barracuda"],
    depth: "10-30m",
  },
  {
    id: 6,
    name: "Sainte-Rose",
    lat: -21.1267,
    lng: 55.7969,
    danger: "high",
    fishActivity: 80,
    description: "Coulées de lave, pêche technique",
    species: ["Carangue", "Capitaine", "Perroquet"],
    depth: "8-25m",
  },
  {
    id: 7,
    name: "Saint-Philippe",
    lat: -21.3581,
    lng: 55.7689,
    danger: "high",
    fishActivity: 85,
    description: "Sud sauvage, très poissonneuse mais dangereuse",
    species: ["Thon", "Marlin", "Dorade coryphène"],
    depth: "15-50m",
  },
  {
    id: 8,
    name: "Saint-Joseph",
    lat: -21.3767,
    lng: 55.6167,
    danger: "medium",
    fishActivity: 78,
    description: "Côte Sud, spots variés",
    species: ["Dorade", "Carangue", "Capitaine"],
    depth: "8-20m",
  },
  {
    id: 9,
    name: "Petite-Île",
    lat: -21.3389,
    lng: 55.5647,
    danger: "medium",
    fishActivity: 74,
    description: "Petite commune côtière tranquille",
    species: ["Capitaine", "Carangue", "Cordonnier"],
    depth: "5-18m",
  },
  {
    id: 10,
    name: "Saint-Pierre",
    lat: -21.3389,
    lng: 55.4781,
    danger: "low",
    fishActivity: 88,
    description: "Port de plaisance, excellent spot famille",
    species: ["Dorade", "Capitaine", "Carangue"],
    depth: "8-20m",
  },
  {
    id: 11,
    name: "Saint-Louis",
    lat: -21.2889,
    lng: 55.4097,
    danger: "medium",
    fishActivity: 76,
    description: "Embouchure de l'Étang-Salé",
    species: ["Bichique", "Carangue", "Mulet"],
    depth: "3-15m",
  },
  {
    id: 12,
    name: "Étang-Salé",
    lat: -21.2639,
    lng: 55.3347,
    danger: "low",
    fishActivity: 82,
    description: "Plage de sable noir volcanique, pêche facile",
    species: ["Bichique", "Carangue", "Capitaine"],
    depth: "3-12m",
  },
  {
    id: 13,
    name: "Les Avirons",
    lat: -21.2389,
    lng: 55.3347,
    danger: "medium",
    fishActivity: 71,
    description: "Côte rocheuse, attention aux vagues",
    species: ["Carangue", "Perroquet", "Chirurgien"],
    depth: "5-20m",
  },
  {
    id: 14,
    name: "Saint-Leu",
    lat: -21.1697,
    lng: 55.2889,
    danger: "medium",
    fishActivity: 85,
    description: "Récif corallien, biodiversité exceptionnelle",
    species: ["Perroquet", "Chirurgien", "Carangue"],
    depth: "5-25m",
  },
  {
    id: 15,
    name: "Trois-Bassins",
    lat: -21.1089,
    lng: 55.2647,
    danger: "high",
    fishActivity: 73,
    description: "Côte sauvage, réservé aux experts",
    species: ["Thon", "Barracuda", "Carangue"],
    depth: "10-35m",
  },
  {
    id: 16,
    name: "Saint-Paul",
    lat: -21.0099,
    lng: 55.2708,
    danger: "low",
    fishActivity: 90,
    description: "Port historique, excellent pour tous niveaux",
    species: ["Carangue", "Capitaine", "Cordonnier"],
    depth: "5-15m",
  },
  {
    id: 17,
    name: "Le Port",
    lat: -20.9378,
    lng: 55.2928,
    danger: "medium",
    fishActivity: 67,
    description: "Port commercial, pêche urbaine",
    species: ["Mulet", "Carangue", "Capitaine"],
    depth: "4-12m",
  },
  {
    id: 18,
    name: "La Possession",
    lat: -20.9378,
    lng: 55.3347,
    danger: "low",
    fishActivity: 69,
    description: "Côte protégée, idéale débutants",
    species: ["Bichique", "Cabot", "Mulet"],
    depth: "2-10m",
  },
]

// Types pour les données météo
interface WeatherData {
  temperature: number | null
  windSpeed: number | null
  waveHeight: number | null
  visibility: number | null
  humidity: number | null
  pressure: number | null
  moonPhase: string | null
  tideLevel: string | null
  windDirection: string | null
  uvIndex: number | null
}

interface ExtendedWeatherData {
  temperature: number | null
  waterTemperature: number | null
  windSpeed: number | null
  windDirection: string | null
  windGusts: number | null
  waveHeight: number | null
  waveDirection: string | null
  wavePeriod: number | null
  visibility: number | null
  humidity: number | null
  pressure: number | null
  moonPhase: string | null
  moonIllumination: number | null
  tideLevel: string | null
  tideCoefficient: number | null
  rainfall: number | null
  uvIndex: number | null
  timeOfDay: number | null
  season: string | null
}

// Valeurs par défaut pour éviter les erreurs si l'API ne charge pas
const defaultWeatherData: WeatherData = {
  temperature: null,
  windSpeed: null,
  waveHeight: null,
  visibility: null,
  humidity: null,
  pressure: null,
  moonPhase: null,
  tideLevel: "N/A",
  windDirection: "N/A",
  uvIndex: null,
}

const defaultExtendedWeatherData: ExtendedWeatherData = {
  temperature: null,
  waterTemperature: null,
  windSpeed: null,
  windDirection: "N/A",
  windGusts: null,
  waveHeight: null,
  waveDirection: "N/A",
  wavePeriod: null,
  visibility: null,
  humidity: null,
  pressure: null,
  moonPhase: null,
  moonIllumination: null,
  tideLevel: "N/A",
  tideCoefficient: null,
  rainfall: null,
  uvIndex: null,
  timeOfDay: null,
  season: "N/A",
}

function getDangerColor(danger: string) {
  switch (danger) {
    case "low":
      return "text-green-600"
    case "medium":
      return "text-yellow-600"
    case "high":
      return "text-red-600"
    default:
      return "text-gray-600"
  }
}

function getDangerIcon(danger: string) {
  switch (danger) {
    case "low":
      return <CheckCircle className="h-4 w-4" />
    case "medium":
      return <AlertTriangle className="h-4 w-4" />
    case "high":
      return <XCircle className="h-4 w-4" />
    default:
      return <AlertTriangle className="h-4 w-4" />
  }
}

function getDangerText(danger: string) {
  switch (danger) {
    case "low":
      return "Sûr"
    case "medium":
      return "Prudence"
    case "high":
      return "Dangereux"
    default:
      return "Inconnu"
  }
}

function calculateAdvancedFishingScore(sector: string, currentExtendedWeatherData: ExtendedWeatherData) {
  const {
    temperature,
    waterTemperature,
    windSpeed,
    windDirection,
    windGusts,
    waveHeight,
    waveDirection,
    wavePeriod,
    visibility,
    pressure,
    moonPhase,
    moonIllumination,
    tideLevel,
    tideCoefficient,
    rainfall,
    timeOfDay,
    season,
  } = currentExtendedWeatherData

  let score = 50 // Score de base

  // 1. TEMPÉRATURE DE L'EAU (20 points max)
  if (waterTemperature !== null) {
    if (waterTemperature >= 23 && waterTemperature <= 27) score += 20
    else if (waterTemperature >= 21 && waterTemperature <= 29) score += 15
    else if (waterTemperature >= 19 && waterTemperature <= 31) score += 10
    else score -= 10
  }

  // 2. CONDITIONS DE VENT (25 points max) - Adapté par secteur
  let windScore = 0
  if (windSpeed !== null && windDirection !== null) {
    const windFactor = getSectorWindFactor(sector, windDirection)

    if (windSpeed <= 10) windScore = 20
    else if (windSpeed <= 15) windScore = 15
    else if (windSpeed <= 20) windScore = 10
    else if (windSpeed <= 30) windScore = 5
    else windScore = -15

    // Pénalité pour rafales importantes
    if (windGusts !== null && windGusts > windSpeed * 1.5) windScore -= 5

    score += windScore * windFactor
  }

  // 3. CONDITIONS DE HOULE (25 points max) - Adapté par secteur
  let waveScore = 0
  if (waveHeight !== null && waveDirection !== null) {
    const waveFactor = getSectorWaveFactor(sector, waveDirection)

    if (waveHeight <= 1) waveScore = 20
    else if (waveHeight <= 1.5) waveScore = 15
    else if (waveHeight <= 2) waveScore = 10
    else if (waveHeight <= 2.5) waveScore = 5
    else waveScore = -20

    // Bonus pour période favorable
    if (wavePeriod !== null) {
      if (wavePeriod >= 8 && wavePeriod <= 12) waveScore += 5
      else if (wavePeriod < 6) waveScore -= 5
    }

    score += waveScore * waveFactor
  }

  // 4. PRESSION ATMOSPHÉRIQUE (10 points max)
  if (pressure !== null) {
    if (pressure >= 1015 && pressure <= 1025) score += 10
    else if (pressure >= 1010 && pressure <= 1030) score += 5
    else if (pressure < 1000) score -= 15
    else if (pressure > 1035) score -= 5
  }

  // 5. PHASE LUNAIRE ET ILLUMINATION (15 points max)
  if (moonPhase !== null) {
    if (moonPhase === "new" || moonPhase === "full") score += 15
    else if (moonPhase === "first quarter" || moonPhase === "last quarter") score += 10
    else score += 5
  }

  if (moonIllumination !== null) {
    // Bonus pour illumination optimale
    if (moonIllumination >= 80 || moonIllumination <= 20) score += 5
  }

  // 6. MARÉES (15 points max)
  if (tideLevel !== null) {
    if (tideLevel === "marée montante") score += 10
    else if (tideLevel === "marée descendante") score += 5
  }

  if (tideCoefficient !== null) {
    // Coefficient de marée
    if (tideCoefficient >= 70 && tideCoefficient <= 90) score += 10
    else if (tideCoefficient >= 50 && tideCoefficient <= 100) score += 5
    else score += 2
  }

  // 7. VISIBILITÉ (10 points max)
  if (visibility !== null) {
    if (visibility >= 10) score += 10
    else if (visibility >= 5) score += 5
    else if (visibility < 2) score -= 10
  }

  // 8. PRÉCIPITATIONS (10 points max)
  if (rainfall !== null) {
    if (rainfall === 0) score += 10
    else if (rainfall <= 2) score += 5
    else if (rainfall <= 5) score += 0
    else score -= 10
  }

  // 9. HEURE DE LA JOURNÉE (10 points max)
  if (timeOfDay !== null) {
    if ((timeOfDay >= 5 && timeOfDay <= 8) || (timeOfDay >= 17 && timeOfDay <= 20)) score += 10
    else if ((timeOfDay >= 4 && timeOfDay <= 10) || (timeOfDay >= 16 && timeOfDay <= 21)) score += 5
    else if (timeOfDay >= 11 && timeOfDay <= 15) score -= 5
  }

  // 10. SAISON (5 points max)
  if (season !== null) {
    if (season === "été") score += 5
    else if (season === "inter-saison") score += 3
    else score += 1
  }

  // Ajustements spécifiques par secteur
  score += getSectorSpecificBonus(sector)

  return Math.max(0, Math.min(100, Math.round(score)))
}

function getSectorWindFactor(sector: string, windDirection: string): number {
  const windFactors: { [key: string]: { [key: string]: number } } = {
    Ouest: {
      Est: 1.2,
      "Nord-Est": 1.1,
      "Sud-Est": 1.1,
      Ouest: 0.7,
      "Nord-Ouest": 0.8,
      "Sud-Ouest": 0.8,
      Nord: 1.0,
      Sud: 1.0,
    },
    Est: {
      Est: 0.6,
      "Nord-Est": 0.7,
      "Sud-Est": 0.7,
      Ouest: 1.2,
      "Nord-Ouest": 1.1,
      "Sud-Ouest": 1.1,
      Nord: 1.0,
      Sud: 1.0,
    },
    Nord: {
      Nord: 0.8,
      "Nord-Est": 0.9,
      "Nord-Ouest": 0.9,
      Sud: 1.1,
      "Sud-Est": 1.0,
      "Sud-Ouest": 1.0,
      Est: 1.0,
      Ouest: 1.0,
    },
    Sud: {
      Sud: 0.7,
      "Sud-Est": 0.8,
      "Sud-Ouest": 0.8,
      Nord: 1.1,
      "Nord-Est": 1.0,
      "Nord-Ouest": 1.0,
      Est: 1.0,
      Ouest: 1.0,
    },
  }
  return windFactors[sector]?.[windDirection] || 1.0
}

function getSectorWaveFactor(sector: string, waveDirection: string): number {
  const waveFactors: { [key: string]: { [key: string]: number } } = {
    Ouest: {
      "Sud-Ouest": 0.8,
      Ouest: 0.7,
      "Nord-Ouest": 0.9,
      "Sud-Est": 1.1,
      Est: 1.2,
      "Nord-Est": 1.1,
      Sud: 1.0,
      Nord: 1.0,
    },
    Est: {
      "Sud-Est": 0.6,
      Est: 0.5,
      "Nord-Est": 0.7,
      "Sud-Ouest": 1.2,
      Ouest: 1.3,
      "Nord-Ouest": 1.1,
      Sud: 0.9,
      Nord: 1.0,
    },
    Nord: {
      Nord: 0.8,
      "Nord-Est": 0.7,
      "Nord-Ouest": 0.8,
      Sud: 1.0,
      "Sud-Est": 1.0,
      "Sud-Ouest": 1.0,
      Est: 0.9,
      Ouest: 1.0,
    },
    Sud: {
      Sud: 0.5,
      "Sud-Est": 0.6,
      "Sud-Ouest": 0.6,
      Nord: 1.2,
      "Nord-Est": 1.1,
      "Nord-Ouest": 1.1,
      Est: 0.8,
      Ouest: 1.0,
    },
  }
  return waveFactors[sector]?.[waveDirection] || 1.0
}

function getSectorSpecificBonus(sector: string): number {
  const bonuses: { [key: string]: number } = {
    Ouest: 5, // Côte la plus protégée
    Nord: 2, // Conditions intermédiaires
    Est: -3, // Plus exposée aux alizés
    Sud: -5, // Côte la plus dangereuse
  }
  return bonuses[sector] || 0
}

function getScoreColor(score: number): string {
  if (score >= 75) return "text-green-600"
  if (score >= 60) return "text-lime-600"
  if (score >= 45) return "text-yellow-600"
  if (score >= 30) return "text-orange-600"
  return "text-red-600"
}

function getScoreText(score: number): string {
  if (score >= 75) return "Excellentes conditions"
  if (score >= 60) return "Bonnes conditions"
  if (score >= 45) return "Conditions correctes"
  if (score >= 30) return "Conditions difficiles"
  return "Conditions dangereuses"
}

// Nouvelle fonction pour calculer l'activité des poissons
function calculateFishActivityScore(sector: string, currentExtendedWeatherData: ExtendedWeatherData): number {
  const {
    waterTemperature,
    moonPhase,
    moonIllumination,
    tideLevel,
    tideCoefficient,
    timeOfDay,
    season,
    rainfall,
    windSpeed,
    waveHeight,
  } = currentExtendedWeatherData

  let activityScore = 50 // Score de base

  // Température de l'eau (impact majeur)
  if (waterTemperature !== null) {
    if (waterTemperature >= 24 && waterTemperature <= 28) activityScore += 20
    else if (waterTemperature >= 22 && waterTemperature <= 30) activityScore += 10
    else activityScore -= 10
  }

  // Phase lunaire et illumination (impact significatif)
  if (moonPhase !== null) {
    if (moonPhase === "new" || moonPhase === "full") activityScore += 15
    else if (moonPhase === "first quarter" || moonPhase === "last quarter") activityScore += 5
  }

  if (moonIllumination !== null) {
    if (moonIllumination >= 80 || moonIllumination <= 20) activityScore += 5 // Bonus pour les extrêmes
  }

  // Marées (impact significatif)
  if (tideLevel !== null) {
    if (tideLevel === "marée montante") activityScore += 10
    else if (tideLevel === "marée descendante") activityScore += 5
  }

  if (tideCoefficient !== null) {
    if (tideCoefficient >= 70 && tideCoefficient <= 90) activityScore += 5 // Grandes marées
  }

  // Heure de la journée (impact significatif)
  if (timeOfDay !== null) {
    if ((timeOfDay >= 5 && timeOfDay <= 8) || (timeOfDay >= 17 && timeOfDay <= 20))
      activityScore += 15 // Lever/coucher du soleil
    else if (timeOfDay >= 11 && timeOfDay <= 15) activityScore -= 5 // Plein soleil
  }

  // Saison (impact modéré)
  if (season !== null) {
    if (season === "été")
      activityScore += 5 // Plus d'activité en général
    else if (season === "hiver") activityScore -= 5
  }

  // Pluie (impact négatif si forte)
  if (rainfall !== null) {
    if (rainfall > 5) activityScore -= 10
    else if (rainfall > 0) activityScore -= 2
  }

  // Vent et houle (impact négatif si trop forts)
  if (windSpeed !== null && waveHeight !== null) {
    if (windSpeed > 25 || waveHeight > 2.5) activityScore -= 15
    else if (windSpeed > 15 || waveHeight > 1.5) activityScore -= 5
  }

  // Ajustements spécifiques par secteur (simulés pour l'exemple)
  const sectorBonuses: { [key: string]: number } = {
    Ouest: 10, // Généralement plus calme, bonne activité
    Nord: 5,
    Est: -5, // Plus exposée, peut réduire l'activité
    Sud: -10, // Très exposée, conditions difficiles
  }
  activityScore += sectorBonuses[sector] || 0

  return Math.max(0, Math.min(100, Math.round(activityScore)))
}

// Nouvelle fonction pour déterminer la dangerosité de la houle
function getWaveDangerStatus(waveHeight: number | null) {
  if (waveHeight === null) {
    return { status: "Donnée manquante", color: "text-gray-600", icon: <AlertTriangle className="h-4 w-4" /> }
  }
  if (waveHeight >= 1 && waveHeight < 1.5) {
    return { status: "Bonne condition", color: "text-green-600", icon: <CheckCircle className="h-4 w-4" /> }
  } else if (waveHeight >= 1.5 && waveHeight < 2) {
    return { status: "Prudence", color: "text-orange-600", icon: <AlertTriangle className="h-4 w-4" /> }
  } else if (waveHeight >= 2) {
    return { status: "DANGER MORTEL", color: "text-red-600", icon: <Skull className="h-4 w-4" /> }
  }
  return { status: "Inconnu", color: "text-gray-600", icon: <AlertTriangle className="h-4 w-4" /> }
}

export default function ReunionFishingSafety() {
  const [selectedSpot, setSelectedSpot] = useState(fishingSpots[0])
  const [fishingScore, setFishingScore] = useState(0)
  const [isAddingSpot, setIsAddingSpot] = useState(false)
  const [showAddSpotDialog, setShowAddSpotDialog] = useState(false)
  const [newSpotData, setNewSpotData] = useState({
    lat: 0,
    lng: 0,
    name: "",
    description: "",
    danger: "low",
    fishActivity: 50,
    species: "",
    depth: "",
  })
  const [userSpots, setUserSpots] = useState<typeof fishingSpots>([])
  const [allSpots, setAllSpots] = useState(fishingSpots)

  // États pour les données météo de l'API
  const [currentWeatherData, setCurrentWeatherData] = useState<WeatherData>(defaultWeatherData)
  const [currentExtendedWeatherData, setCurrentExtendedWeatherData] =
    useState<ExtendedWeatherData>(defaultExtendedWeatherData)
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [isLoadingWeather, setIsLoadingWeather] = useState(true)

  useEffect(() => {
    const fetchWeatherData = async () => {
      setIsLoadingWeather(true)
      setApiError(null)
      const result = await getMeteoblueData()
      if (result.success) {
        setCurrentWeatherData(result.weatherData)
        setCurrentExtendedWeatherData(result.extendedWeatherData)
        setLastUpdated(result.lastUpdated)
      } else {
        setApiError(result.error || "Une erreur inconnue est survenue lors de la récupération des données météo.")
        // Fallback to default/simulated data if API fails
        setCurrentWeatherData(defaultWeatherData)
        setCurrentExtendedWeatherData(defaultExtendedWeatherData)
      }
      setIsLoadingWeather(false)
    }

    fetchWeatherData()

    // Charger les spots utilisateur depuis localStorage
    const savedSpots = localStorage.getItem("userFishingSpots")
    if (savedSpots) {
      const parsedSpots = JSON.parse(savedSpots)
      setUserSpots(parsedSpots)
      setAllSpots([...fishingSpots, ...parsedSpots])
    }
  }, [])

  // Mettre à jour le score de pêche lorsque les données météo changent
  useEffect(() => {
    setFishingScore(calculateAdvancedFishingScore("Ouest", currentExtendedWeatherData))
  }, [currentExtendedWeatherData])

  const handleSpotSelect = (spotId: number) => {
    const spot = allSpots.find((s) => s.id === spotId)
    if (spot) {
      setSelectedSpot(spot)
    }
  }

  // Nouvelles fonctions
  const handleMapClick = (lat: number, lng: number) => {
    if (isAddingSpot) {
      setNewSpotData({ ...newSpotData, lat, lng })
      setShowAddSpotDialog(true)
      setIsAddingSpot(false)
    }
  }

  const handleAddSpot = () => {
    if (newSpotData.name && newSpotData.description) {
      const newSpot = {
        id: Date.now(), // ID unique basé sur timestamp
        name: newSpotData.name,
        lat: newSpotData.lat,
        lng: newSpotData.lng,
        danger: newSpotData.danger,
        fishActivity: newSpotData.fishActivity,
        description: newSpotData.description,
        species: newSpotData.species
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s),
        depth: newSpotData.depth,
        isUserAdded: true, // Marquer comme ajouté par l'utilisateur
      }

      const updatedUserSpots = [...userSpots, newSpot]
      const updatedAllSpots = [...allSpots, newSpot]

      setUserSpots(updatedUserSpots)
      setAllSpots(updatedAllSpots)
      setSelectedSpot(newSpot)

      // Sauvegarder dans localStorage
      localStorage.setItem("userFishingSpots", JSON.stringify(updatedUserSpots))

      // Réinitialiser le formulaire
      setNewSpotData({
        lat: 0,
        lng: 0,
        name: "",
        description: "",
        danger: "low",
        fishActivity: 50,
        species: "",
        depth: "",
      })
      setShowAddSpotDialog(false)
    }
  }

  const handleDeleteSpot = (spotId: number) => {
    const updatedUserSpots = userSpots.filter((spot) => spot.id !== spotId)
    const updatedAllSpots = allSpots.filter((spot) => spot.id !== spotId)

    setUserSpots(updatedUserSpots)
    setAllSpots(updatedAllSpots)

    // Si le spot supprimé était sélectionné, sélectionner le premier spot par défaut
    if (selectedSpot.id === spotId) {
      setSelectedSpot(fishingSpots[0])
    }

    localStorage.setItem("userFishingSpots", JSON.stringify(updatedUserSpots))
  }

  // Données de houle simulées par secteur pour la dangerosité
  // Ces données seront remplacées par les données réelles de l'API si disponibles
  const sectorWaveHeights: { [key: string]: number | null } = {
    Ouest: currentExtendedWeatherData.waveHeight, // Utilise la houle réelle de l'API
    Nord: currentExtendedWeatherData.waveHeight, // Pour l'exemple, on utilise la même valeur pour tous les secteurs
    Est: currentExtendedWeatherData.waveHeight,
    Sud: currentExtendedWeatherData.waveHeight,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">🎣 Sécurité Pêche Réunion</h1>
          <p className="text-lg text-gray-600">Conditions météo et sécurité pour la pêche à La Réunion</p>
        </div>

        {/* Alerte générale */}
        {apiError ? (
          <Alert className="border-red-200 bg-red-50">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Erreur de chargement des données météo</AlertTitle>
            <AlertDescription>{apiError} Les données affichées peuvent être obsolètes ou par défaut.</AlertDescription>
          </Alert>
        ) : isLoadingWeather ? (
          <Alert className="border-blue-200 bg-blue-50">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
            <AlertTitle>Chargement des données météo...</AlertTitle>
            <AlertDescription>
              Veuillez patienter pendant que nous récupérons les dernières informations.
            </AlertDescription>
          </Alert>
        ) : (
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Conditions actuelles</AlertTitle>
            <AlertDescription>
              Vagues {currentWeatherData.waveHeight !== null ? `${currentWeatherData.waveHeight.toFixed(1)}m` : "N/A"}{" "}
              sur la côte ouest. Vent {currentWeatherData.windDirection} à{" "}
              {currentWeatherData.windSpeed !== null ? `${currentWeatherData.windSpeed} km/h` : "N/A"}. Prudence
              recommandée pour les sorties en mer.
            </AlertDescription>
          </Alert>
        )}

        {/* Contrôles d'ajout de spots */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Carte interactive */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Carte interactive - La Réunion
                </CardTitle>
                <CardDescription>Cliquez sur un marqueur pour voir les détails du spot</CardDescription>
              </CardHeader>
              <CardContent>
                <MapComponent
                  spots={fishingSpots}
                  selectedSpot={selectedSpot}
                  onSpotSelect={handleSpotSelect}
                  onMapClick={() => {}}
                  isAddingSpot={false}
                />
              </CardContent>
            </Card>

            {/* Détails du spot sélectionné */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {selectedSpot.name}
                  </div>
                  <Badge
                    variant={
                      selectedSpot.danger === "low"
                        ? "default"
                        : selectedSpot.danger === "medium"
                          ? "secondary"
                          : "destructive"
                    }
                    className={getDangerColor(selectedSpot.danger)}
                  >
                    {getDangerIcon(selectedSpot.danger)}
                    {getDangerText(selectedSpot.danger)}
                  </Badge>
                </CardTitle>
                <CardDescription>{selectedSpot.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Activité poissons</p>
                    <div className="flex items-center gap-2">
                      <Progress value={selectedSpot.fishActivity} className="flex-1" />
                      <span className="text-sm font-medium">{selectedSpot.fishActivity}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Profondeur</p>
                    <p className="font-medium">{selectedSpot.depth}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Coordonnées</p>
                    <p className="font-medium text-xs">
                      {selectedSpot.lat.toFixed(4)}, {selectedSpot.lng.toFixed(4)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Espèces communes</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedSpot.species.map((species, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {species}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <Button
                    className="w-full"
                    variant={selectedSpot.danger === "high" ? "destructive" : "default"}
                    disabled={selectedSpot.danger === "high"}
                  >
                    {selectedSpot.danger === "high" ? "⚠️ Sortie déconseillée" : "🎣 Planifier une sortie"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Panneau météo et conditions */}
          <div className="space-y-4">
            {/* Scores de pêche par secteur */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Fish className="h-5 w-5" />
                  Scores de pêche par secteur
                </CardTitle>
                <CardDescription>Conditions optimisées selon l'exposition de chaque côte</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Ouest", "Nord", "Est", "Sud"].map((sector) => {
                  const score = calculateAdvancedFishingScore(sector, currentExtendedWeatherData)
                  return (
                    <div key={sector} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Côte {sector}</span>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold text-lg ${getScoreColor(score)}`}>{score}/100</span>
                          <div
                            className={`w-3 h-3 rounded-full ${
                              score >= 75
                                ? "bg-green-500"
                                : score >= 60
                                  ? "bg-lime-500"
                                  : score >= 45
                                    ? "bg-yellow-500"
                                    : score >= 30
                                      ? "bg-orange-500"
                                      : "bg-red-500"
                            }`}
                          ></div>
                        </div>
                      </div>
                      <Progress value={score} className="h-2" />
                      <p className={`text-xs ${getScoreColor(score)}`}>{getScoreText(score)}</p>
                    </div>
                  )
                })}

                {/* Score global moyen */}
                <div className="pt-3 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {Math.round(
                        (calculateAdvancedFishingScore("Ouest", currentExtendedWeatherData) +
                          calculateAdvancedFishingScore("Nord", currentExtendedWeatherData) +
                          calculateAdvancedFishingScore("Est", currentExtendedWeatherData) +
                          calculateAdvancedFishingScore("Sud", currentExtendedWeatherData)) /
                          4,
                      )}
                      /100
                    </div>
                    <p className="text-sm text-gray-600">Score moyen île</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Conditions météo */}
            <Card>
              <CardHeader>
                <CardTitle>Conditions actuelles</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="weather" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="weather">Météo</TabsTrigger>
                    <TabsTrigger value="marine">Marine</TabsTrigger>
                  </TabsList>

                  <TabsContent value="weather" className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-orange-500" />
                        <div>
                          <p className="text-xs text-gray-600">Température</p>
                          <p className="font-medium">
                            {currentWeatherData.temperature !== null ? `${currentWeatherData.temperature}°C` : "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Wind className="h-4 w-4 text-blue-500" />
                        <div>
                          <p className="text-xs text-gray-600">Vent</p>
                          <p className="font-medium">
                            {currentWeatherData.windSpeed !== null ? `${currentWeatherData.windSpeed} km/h` : "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Eye className="h-4 w-4 text-gray-500" />
                        <div>
                          <p className="text-xs text-gray-600">Visibilité</p>
                          <p className="font-medium">
                            {currentWeatherData.visibility !== null ? `${currentWeatherData.visibility} km` : "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-blue-400" />
                        <div>
                          <p className="text-xs text-gray-600">Humidité</p>
                          <p className="font-medium">
                            {currentWeatherData.humidity !== null ? `${currentWeatherData.humidity}%` : "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="marine" className="space-y-3">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Waves className="h-4 w-4 text-blue-600" />
                        <div>
                          <p className="text-xs text-gray-600">Hauteur des vagues</p>
                          <p className="font-medium">
                            {currentWeatherData.waveHeight !== null
                              ? `${currentWeatherData.waveHeight.toFixed(1)}m`
                              : "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Moon className="h-4 w-4 text-purple-500" />
                        <div>
                          <p className="text-xs text-gray-600">Phase lunaire</p>
                          <p className="font-medium">{currentWeatherData.moonPhase || "N/A"}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Waves className="h-4 w-4 text-teal-500" />
                        <div>
                          <p className="text-xs text-gray-600">Marée</p>
                          <p className="font-medium">{currentWeatherData.tideLevel || "N/A"}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Wind className="h-4 w-4 text-gray-600" />
                        <div>
                          <p className="text-xs text-gray-600">Direction vent</p>
                          <p className="font-medium">{currentWeatherData.windDirection || "N/A"}</p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Conseils de sécurité */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Conseils sécurité
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Vérifiez la météo marine avant de partir</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Portez toujours un gilet de sauvetage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Informez quelqu'un de votre sortie</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Emportez un moyen de communication</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Attention aux requins dans certaines zones</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Section Météo France en direct */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Waves className="h-5 w-5 text-blue-600" />
                Bulletin Météo Marine - Meteoblue
              </CardTitle>
              <CardDescription>Conditions en temps réel autour de La Réunion</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Houle */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Waves className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-lg">État de la mer</h3>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Hauteur significative</span>
                      <span className="font-bold text-blue-600">
                        {currentExtendedWeatherData.waveHeight !== null
                          ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Période</span>
                      <span className="font-bold">
                        {currentExtendedWeatherData.wavePeriod !== null
                          ? `${currentExtendedWeatherData.wavePeriod.toFixed(1)}s`
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Direction</span>
                      <span className="font-bold">{currentExtendedWeatherData.waveDirection || "N/A"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Houle max</span>
                      <span className="font-bold text-orange-600">
                        {currentExtendedWeatherData.waveHeight !== null
                          ? `${(currentExtendedWeatherData.waveHeight * 1.5).toFixed(1)}m`
                          : "N/A"}
                      </span>{" "}
                      {/* Estimation */}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Prévision 24h</h4>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium">6h</div>
                        <div className="text-blue-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">12h</div>
                        <div className="text-blue-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">18h</div>
                        <div className="text-orange-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">24h</div>
                        <div className="text-red-600">N/A</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vent */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Wind className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-lg">Vent</h3>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Vitesse moyenne</span>
                      <span className="font-bold text-green-600">
                        {currentExtendedWeatherData.windSpeed !== null
                          ? `${currentExtendedWeatherData.windSpeed} km/h`
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Rafales</span>
                      <span className="font-bold text-orange-600">
                        {currentExtendedWeatherData.windGusts !== null
                          ? `${currentExtendedWeatherData.windGusts.toFixed(0)} km/h`
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Direction</span>
                      <span className="font-bold">{currentExtendedWeatherData.windDirection || "N/A"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Force</span>
                      <span className="font-bold">N/A</span> {/* Meteoblue ne donne pas directement Beaufort */}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Évolution vent</h4>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium">6h</div>
                        <div className="text-green-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">12h</div>
                        <div className="text-green-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">18h</div>
                        <div className="text-yellow-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">24h</div>
                        <div className="text-orange-600">N/A</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pluie */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <h3 className="font-semibold text-lg">Précipitations</h3>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Actuellement</span>
                      <span className="font-bold text-blue-600">
                        {currentExtendedWeatherData.rainfall !== null
                          ? currentExtendedWeatherData.rainfall > 0
                            ? "Faible"
                            : "Aucune"
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Intensité</span>
                      <span className="font-bold">
                        {currentExtendedWeatherData.rainfall !== null
                          ? `${currentExtendedWeatherData.rainfall} mm/h`
                          : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Cumul 24h</span>
                      <span className="font-bold">N/A</span> {/* Non directement dispo dans current hourly */}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Probabilité</span>
                      <span className="font-bold text-orange-600">N/A</span> {/* Non directement dispo */}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium text-sm mb-2">Radar pluie</h4>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-medium">6h</div>
                        <div className="text-green-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">12h</div>
                        <div className="text-blue-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">18h</div>
                        <div className="text-orange-600">N/A</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">24h</div>
                        <div className="text-red-600">N/A</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alertes météo */}
              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Alertes et avis
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Alert className="border-yellow-200 bg-yellow-50">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Avis de houle</AlertTitle>
                    <AlertDescription>
                      Houle de {currentExtendedWeatherData.waveDirection || "N/A"}{" "}
                      {currentExtendedWeatherData.waveHeight !== null
                        ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                        : "N/A"}{" "}
                      prévue. Prudence sur les côtes exposées.
                    </AlertDescription>
                  </Alert>

                  <Alert className="border-blue-200 bg-blue-50">
                    <Droplets className="h-4 w-4" />
                    <AlertTitle>Averses localisées</AlertTitle>
                    <AlertDescription>
                      Averses modérées attendues en fin de journée sur l'Est et le Sud de l'île.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              {/* Conditions par zone */}
              <div className="mt-6">
                <h3 className="font-semibold text-lg mb-4">Conditions par secteur</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">Côte Ouest</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Houle:</span>
                        <span className="font-medium text-green-600">
                          {currentExtendedWeatherData.waveHeight !== null
                            ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vent:</span>
                        <span className="font-medium">
                          {currentExtendedWeatherData.windSpeed !== null
                            ? `${currentExtendedWeatherData.windSpeed} km/h`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>État:</span>
                        <span className="font-medium text-green-600">Favorable</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                    <h4 className="font-medium text-yellow-800 mb-2">Côte Nord</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Houle:</span>
                        <span className="font-medium text-yellow-600">
                          {currentExtendedWeatherData.waveHeight !== null
                            ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vent:</span>
                        <span className="font-medium">
                          {currentExtendedWeatherData.windSpeed !== null
                            ? `${currentExtendedWeatherData.windSpeed} km/h`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>État:</span>
                        <span className="font-medium text-yellow-600">Modéré</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                    <h4 className="font-medium text-orange-800 mb-2">Côte Est</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Houle:</span>
                        <span className="font-medium text-orange-600">
                          {currentExtendedWeatherData.waveHeight !== null
                            ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vent:</span>
                        <span className="font-medium">
                          {currentExtendedWeatherData.windSpeed !== null
                            ? `${currentExtendedWeatherData.windSpeed} km/h`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>État:</span>
                        <span className="font-medium text-orange-600">Difficile</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <h4 className="font-medium text-red-800 mb-2">Côte Sud</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Houle:</span>
                        <span className="font-medium text-red-600">
                          {currentExtendedWeatherData.waveHeight !== null
                            ? `${currentExtendedWeatherData.waveHeight.toFixed(1)}m`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vent:</span>
                        <span className="font-medium">
                          {currentExtendedWeatherData.windSpeed !== null
                            ? `${currentExtendedWeatherData.windSpeed} km/h`
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>État:</span>
                        <span className="font-medium text-red-600">Dangereux</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer météo */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Dernière mise à jour: {lastUpdated || "N/A"}</span>
                  <span>Source: Meteoblue</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nouvelle section pour l'activité des poissons */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Fish className="h-5 w-5 text-green-600" />
                Activité des poissons par secteur
              </CardTitle>
              <CardDescription>
                Ce score est une estimation basée sur la température de l'eau, la phase lunaire, les marées, l'heure de
                la journée, la saison, ainsi que les conditions de vent, de houle et de pluie, avec des ajustements
                spécifiques à chaque secteur.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {["Ouest", "Nord", "Est", "Sud"].map((sector) => {
                const activity = calculateFishActivityScore(sector, currentExtendedWeatherData)
                return (
                  <div key={`fish-activity-${sector}`} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Côte {sector}</span>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-lg ${getScoreColor(activity)}`}>{activity}/100</span>
                        <div
                          className={`w-3 h-3 rounded-full ${
                            activity >= 75
                              ? "bg-green-500"
                              : activity >= 60
                                ? "bg-lime-500"
                                : activity >= 45
                                  ? "bg-yellow-500"
                                  : activity >= 30
                                    ? "bg-orange-500"
                                    : "bg-red-500"
                          }`}
                        ></div>
                      </div>
                    </div>
                    <Progress value={activity} className="h-2" />
                    <p className={`text-xs ${getScoreColor(activity)}`}>
                      {getScoreText(activity).replace("conditions", "activité")}
                    </p>
                  </div>
                )
              })}
              <p className="text-xs text-gray-500 mt-4 text-center">
                *Cette estimation est basée sur des facteurs météo généraux et ne remplace pas l'expérience locale.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Nouvelle section pour la dangerosité de la pêche */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Dangerosité de la pêche par secteur (Houle)
              </CardTitle>
              <CardDescription>Évaluation du risque basée sur la hauteur de la houle actuelle.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(sectorWaveHeights).map(([sector, waveHeight]) => {
                const { status, color, icon } = getWaveDangerStatus(waveHeight)
                return (
                  <div key={`danger-${sector}`} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Waves className={`h-5 w-5 ${color}`} />
                      <div>
                        <p className="font-medium">Côte {sector}</p>
                        <p className="text-sm text-gray-600">
                          {waveHeight !== null ? `${waveHeight.toFixed(1)}m de houle` : "Donnée manquante"}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 font-bold ${color}`}>
                      {icon}
                      <span>{status}</span>
                    </div>
                  </div>
                )
              })}
              <p className="text-xs text-gray-500 mt-4 text-center">
                *Les données de houle proviennent de Meteoblue. Pour des informations en temps réel, consultez les
                sources officielles comme Windy.com.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Section Carte Windy.com */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Waves className="h-5 w-5 text-blue-600" />
                Carte de Houle - Windy.com
              </CardTitle>
              <CardDescription>Visualisez les prévisions de houle en temps réel</CardDescription>
            </CardHeader>
            <CardContent>
              <iframe
                width="100%"
                height="450"
                src="https://embed.windy.com/embed.html?lat=-21.1151&lon=55.5364&zoom=9&overlay=waves&product=waves&metricWind=km/h&metricTemp=%C2%B0C&metricRain=mm&metricPressure=hPa&level=surface&menu=false&days=3&showLegend=true&showOptions=true"
                frameBorder="0"
                title="Windy.com Waves Map"
                className="rounded-lg shadow-md"
              ></iframe>
              <p className="text-sm text-gray-600 mt-4 text-center">
                Source:{" "}
                <a
                  href="https://www.windy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Windy.com
                </a>
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Nouvelle section pour le Météogramme Marine */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Waves className="h-5 w-5 text-blue-600" />
                Météogramme Marine - Meteoblue
              </CardTitle>
              <CardDescription>
                Visualisez les prévisions détaillées des conditions marines pour les prochains jours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <img
                src="https://my.meteoblue.com/images/meteogram_sea?lat=-20.8823&lon=55.4504&asl=44&tz=Indian%2FReunion&apikey=hJ8aoZtuBC1O3Vim&format=png&dpi=72&lang=fr&temperature_units=C&precipitation_units=mm&windspeed_units=kmh&location_name=Saint-Denisessaie"
                alt="Météogramme Marine de Meteoblue pour Saint-Denis"
                className="w-full h-auto rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 mt-4 text-center">
                Source:{" "}
                <a
                  href="https://www.meteoblue.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Meteoblue.com
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
        {/* Dialog d'ajout de spot */}
      </div>
    </div>
  )
}
