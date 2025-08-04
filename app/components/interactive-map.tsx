"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix pour les icônes Leaflet avec Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  iconUrl: "/leaflet/marker-icon.png",
  shadowUrl: "/leaflet/marker-shadow.png",
})

interface FishingSpot {
  id: number
  name: string
  lat: number
  lng: number
  danger: string
  fishActivity: number
  description: string
  species: string[]
  depth: string
}

interface MapComponentProps {
  spots: FishingSpot[]
  selectedSpot: FishingSpot
  onSpotSelect: (spotId: number) => void
}

export default function InteractiveMap({ spots, selectedSpot, onSpotSelect }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])

  // Fonction pour obtenir la couleur du marqueur selon le danger
  const getMarkerColor = (danger: string) => {
    switch (danger) {
      case "low":
        return "#22c55e" // vert
      case "medium":
        return "#eab308" // jaune
      case "high":
        return "#ef4444" // rouge
      default:
        return "#6b7280" // gris
    }
  }

  // Fonction pour créer une icône personnalisée
  const createCustomIcon = (danger: string, isSelected = false) => {
    const color = getMarkerColor(danger)
    const size = isSelected ? 35 : 25
    const emoji = "🎣"
    const borderColor = "white"

    return L.divIcon({
      className: "custom-marker",
      html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: 3px solid ${borderColor};
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: white;
        font-weight: bold;
        ${isSelected ? "animation: pulse 2s infinite;" : ""}
      ">
        ${emoji}
      </div>
      <style>
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      </style>
    `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    })
  }

  useEffect(() => {
    if (!mapRef.current) return

    // Initialiser la carte centrée sur La Réunion
    const map = L.map(mapRef.current).setView([-21.1151, 55.5364], 10)

    // Ajouter les tuiles de la carte
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map)

    // Ajouter une couche satellite alternative
    const satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles © Esri",
        maxZoom: 18,
      },
    )

    // Contrôle des couches
    const baseMaps = {
      "Carte standard": L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }),
      "Vue satellite": satelliteLayer,
    }

    L.control.layers(baseMaps).addTo(map)

    mapInstanceRef.current = map

    return () => {
      map.remove()
    }
  }, [])

  useEffect(() => {
    if (!mapInstanceRef.current) return

    // Nettoyer les anciens marqueurs
    markersRef.current.forEach((marker) => {
      mapInstanceRef.current?.removeLayer(marker)
    })
    markersRef.current = []

    // Ajouter les nouveaux marqueurs
    spots.forEach((spot) => {
      const isSelected = spot.id === selectedSpot.id
      const marker = L.marker([spot.lat, spot.lng], {
        icon: createCustomIcon(spot.danger, isSelected),
      })

      // Popup avec informations détaillées
      const popupContent = `
    <div style="min-width: 200px;">
      <h3 style="margin: 0 0 8px 0; font-weight: bold; color: #1f2937;">
        ${spot.name}
      </h3>
      <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">${spot.description}</p>
      <div style="margin-bottom: 8px;">
        <strong>Activité poissons:</strong> ${spot.fishActivity}%
      </div>
      <div style="margin-bottom: 8px;">
        <strong>Profondeur:</strong> ${spot.depth}
      </div>
      <div style="margin-bottom: 8px;">
        <strong>Danger:</strong> 
        <span style="color: ${getMarkerColor(spot.danger)}; font-weight: bold;">
          ${spot.danger === "low" ? "Faible" : spot.danger === "medium" ? "Modéré" : "Élevé"}
        </span>
      </div>
      <div style="margin-bottom: 8px;">
        <strong>Espèces:</strong> ${spot.species.join(", ")}
      </div>
      <button 
        onclick="window.selectSpot(${spot.id})" 
        style="
          background: #3b82f6; 
          color: white; 
          border: none; 
          padding: 6px 12px; 
          border-radius: 4px; 
          cursor: pointer;
          font-size: 12px;
          margin-top: 8px;
        "
      >
        Sélectionner ce spot
      </button>
    </div>
  `

      marker.bindPopup(popupContent)

      marker.on("click", () => {
        onSpotSelect(spot.id)
      })

      marker.addTo(mapInstanceRef.current!)
      markersRef.current.push(marker)
    })

    // Fonction globale pour sélectionner un spot depuis le popup
    ;(window as any).selectSpot = (spotId: number) => {
      onSpotSelect(spotId)
    }
  }, [spots, selectedSpot, onSpotSelect])

  // Centrer la carte sur le spot sélectionné
  useEffect(() => {
    if (mapInstanceRef.current && selectedSpot) {
      mapInstanceRef.current.setView([selectedSpot.lat, selectedSpot.lng], 12, {
        animate: true,
        duration: 1,
      })
    }
  }, [selectedSpot])

  return (
    <div className="relative">
      <div ref={mapRef} className="h-96 w-full rounded-lg border border-gray-200 shadow-sm" />

      {/* Légende */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-200 z-[1000]">
        <h4 className="font-semibold text-sm mb-2">Niveau de danger</h4>
        <div className="space-y-1 text-xs mb-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
            <span>Faible risque</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full border-2 border-white shadow-sm"></div>
            <span>Risque modéré</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
            <span>Risque élevé</span>
          </div>
        </div>
      </div>

      {/* Informations sur le spot sélectionné */}
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-200 z-[1000] max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-3 h-3 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: getMarkerColor(selectedSpot.danger) }}
          ></div>
          <h4 className="font-semibold text-sm">{selectedSpot.name}</h4>
        </div>
        <p className="text-xs text-gray-600 mb-2">{selectedSpot.description}</p>
        <div className="text-xs">
          <div className="flex justify-between">
            <span>Activité:</span>
            <span className="font-medium">{selectedSpot.fishActivity}%</span>
          </div>
          <div className="flex justify-between">
            <span>Profondeur:</span>
            <span className="font-medium">{selectedSpot.depth}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
