'use client'
import { useState, useEffect } from "react"
import CardCapteur from "@/components/CardCapteur"
import ProgressBar from "@/components/ProgressBar"
import ResultCapteur from "@/components/ResultCapteur"
import Image from "next/image"
import { Sun, MapPin, Radar } from "lucide-react"

interface Capteur {
  valeur: number;
  unite: string;
}

interface Recommandation {
    nom : string,
    score : number,
    plante_id : number,
    site_id : number,
    suggestions : string
}

interface Mesure {
  timestamp: string;
  capteurs: {
    ph: Capteur;
    humidite: Capteur;
    temperature: Capteur;
    luminosite: Capteur;
    conductivite: Capteur;
  };
  recommandation: Recommandation[];
}

export default function CapteursPage() {
  const [lastMesure, setLastMesure] = useState<Mesure | null>(null)

  const fetchMesure = async () => {
    const res = await fetch('https://agrisoilai-backend.onrender.com/api/mesures/last'); // ✅ URL corrigée
    if (res.ok) {
      const data = await res.json();
      console.log("mesures : ", data)
      setLastMesure(data);
    } else {
      console.error("Failed to fetch mesures:", res.statusText);
    }
  }

  useEffect(() => {
    fetchMesure();
  }, [])

  // ✅ Guard: ne pas rendre les cartes tant que les données ne sont pas chargées
  if (!lastMesure) {
    return (
      <div className="p-8 h-screen">
        <div className="flex items-center gap-4">
          <Radar className="w-6 h-6" />
          <h1 className="text-xl">Capteurs</h1>
        </div>
        <p className="text-gray-500 mt-4">Chargement des mesures...</p>
      </div>
    )
  }

  

  return (
    <div className="p-8 h-screen">
      <div className="flex items-center gap-4">
        <Radar className="w-6 h-6" />
        <h1 className="text-xl">Capteurs</h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <CardCapteur name="Humidité du sol" value={lastMesure.capteurs.humidite.valeur} unit="%" icon={<Image src="/humidity.svg" alt="Humidité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.capteurs.humidite.valeur} minValue={0} maxValue={100} color={"#0D99FF"} />} />
        <CardCapteur name="Acidité" value={lastMesure.capteurs.ph.valeur} unit="pH" icon={<Image src="/ph.svg" alt="Acidité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.capteurs.ph.valeur} minValue={0} maxValue={14} color={"#FF6651"} />} />
        <CardCapteur name="Conductivité électrique" value={lastMesure.capteurs.conductivite.valeur} unit="μS/cm" icon={<Image src="/conductivity.svg" alt="Conductivité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.capteurs.conductivite.valeur} minValue={0} maxValue={1000} color={"#D099F9"} />} />
      </div>

      <div className="flex flex-col lg:flex-row justify-between mt-8 gap-8">
        <div className="flex flex-col gap-4 lg:w-1/3">
          <CardCapteur name="Température" value={lastMesure.capteurs.temperature.valeur} unit="°C" icon={<Image src="/temperature.svg" alt="Température" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.capteurs.temperature.valeur} minValue={0} maxValue={100} color={"#06AB00"} />} />
          <CardCapteur name="Luminosité" value={lastMesure.capteurs.luminosite.valeur} unit="lux" icon={<Sun className="text-[#FFBD44]" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.capteurs.luminosite.valeur} minValue={0} maxValue={20000} color={"#FFBD44"} />} />
          <div className="bg-white rounded-xl p-6 flex items-center gap-4">
            <MapPin className="w-6 h-6 text-gray-500" />
            <h2 className="text-xl font-bold">Site</h2>
          </div>
        </div>

        <div className="lg:w-2/3 flex flex-col justify-between gap-4 bg-white p-6 rounded-xl">
            {lastMesure.recommandation?.length > 0 ? (
                lastMesure.recommandation.map((result) => (
                <ResultCapteur
                    key={result.plante_id}
                    name={result.nom}
                    percentage={result.score}
                    suggestion={result.suggestions}
                    colorValue={result.score > 90 ? "#06AB00" : result.score < 60 ? "#FF6651" : "#FFBD44"}
                />
                ))
            ) : (
                <p className="text-gray-400 text-sm text-center">Aucune recommandation disponible</p>
            )}
          {/* {lastMesure.recommandation ? (
            // ✅ Single object, not an array — no .map() needed
            <ResultCapteur
            key={lastMesure.recommandation.plante_id}
            name={lastMesure.recommandation.nom}
            percentage={lastMesure.recommandation.score}
            suggestion="suggestion"
            colorValue="#FFBD44"
            />
        ) : (
            <p className="text-gray-400 text-sm text-center">Aucune recommandation disponible</p>
        )} */}
        </div>
      </div>
    </div>
  )
}
