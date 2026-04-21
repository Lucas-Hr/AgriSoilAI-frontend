'use client'
import { useState } from "react"
import { useEffect } from "react"
import CardCapteur from "@/components/CardCapteur"
import ProgressBar from "@/components/ProgressBar"
import ResultCapteur from "@/components/ResultCapteur"
import Image from "next/image"
import { Sun , MapPin, Radar } from "lucide-react"


interface Mesure {
  ph: { valeur: number; unite: "pH" };
  humidite: { valeur: number; unite: "%" };
  temperature: { valeur: number; unite: "°C" };
  luminosite: { valeur: number; unite: "Lux" };
  conductivite: { valeur: number; unite: "mS/cm" };
  recommandation: [];
}

export default function CapteursPage() {
      const [lastMesure , setLastMesure] = useState<Mesure>({} as Mesure)
       const fetchMesure = async () => {
           const res = await fetch('https://agrisoilai-backend.onrender.com/api/mesure/last');
           if (res.ok) {
          console.log("Logs fetched successfully");
           const data = await res.json();
            console.log("Mesures : ", data)
            setLastMesure(data);
        } else {
          console.error("Failed to fetch logs:", res.statusText);
        }
    }
       useEffect(() => {
           fetchMesure();
       },[])


    const resultMesure = [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  return (
    <div className="p-8 h-screen">
        <div className="flex items-center gap-4">
            <Radar className="w-6 h-6" />
            <h1 className="text-xl">Capteurs</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
            <CardCapteur name="Humidité du sol" value={lastMesure.humidite.valeur} unit="%" icon={<Image src="/humidity.svg" alt="Humidité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.humidite.valeur} minValue={0} maxValue={100} color={"#0D99FF"}/>} />
            <CardCapteur name="Acidité" value={lastMesure.ph.valeur} unit="pH" icon={<Image src="/ph.svg" alt="Acidité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.ph.valeur} minValue={0} maxValue={14} color={"#FF6651"}/>} />
            <CardCapteur name="Conductivité électrique" value={lastMesure.conductivite.valeur} unit="μS/cm" icon={<Image src="/conductivity.svg" alt="Conductivité" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.conductivite.valeur} minValue={0} maxValue={1000} color={"#D099F9"}/>} />
        </div>

        <div className="flex flex-col lg:flex-row justify-between mt-8 gap-8">
            <div className="flex flex-col gap-4 lg:w-1/3">
                <CardCapteur name="Température" value={lastMesure.temperature.valeur} unit="°C" icon={<Image src="/temperature.svg" alt="Température" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.temperature.valeur} minValue={0} maxValue={100} color={"#06AB00"}/>} />
                <CardCapteur name="Luminosité" value={lastMesure.luminosite.valeur} unit="lux" icon={<Sun className="text-[#FFBD44]" width={48} height={48} />} progressBar={<ProgressBar currentValue={lastMesure.luminosite.valeur} minValue={0} maxValue={20000} color={"#FFBD44"}/>} />
                <div className="bg-white rounded-xl p-4 justify-center p-6 flex items-center gap-4">
                    <MapPin className="w-6 h-6 text-gray-500" />
                    <h2 className="text-xl font-bold">Imerikasinina</h2>
                </div>
            </div>

            <div className="lg:w-2/3 flex flex-col justify-between gap-4 bg-white p-6 rounded-xl">
                {resultMesure.map((result) => (
                    <ResultCapteur key={result.name} name={result.name} percentage={result.percentage} suggestion={result.suggestion} colorValue={result.colorValue} />
                ))}
            </div>
        </div>
    </div>
)
}
