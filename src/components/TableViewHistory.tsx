import {History, Sun, MapPin, Hash} from "lucide-react"
import Image from "next/image"

interface TableViewHistoryProps {
  mesures : {
    ph: { valeur: number; unite: "pH" };
    humidite: { valeur: number; unite: "%" };
    temperature: { valeur: number; unite: "°C" };
    luminosite: { valeur: number; unite: "Lux" };
    conductivite: { valeur: number; unite: "mS/cm" };
    recommandation: [];
  }[];
}


export default function TableViewHistory({ mesures }: TableViewHistoryProps) {
  const data = [
  {
    "id": 1,
    "date": "2024-06-01T10:00:00Z",
    "temperature": 25,
    "humidity": 60,
    "luminosity": 500,
    "ph": 6.5,
    "conductivity": 1000,
    "localisation": "Greenhouse A"
  },
  {
    "id": 2,
    "date": "2024-06-01T11:00:00Z",
    "temperature": 22,
    "humidity": 55,
    "luminosity": 450,
    "ph": 6.2,
    "conductivity": 950,
    "localisation": "Greenhouse B"
  },
  {
    "id": 3,
    "date": "2024-06-01T12:00:00Z",
    "temperature": 28,
    "humidity": 70,
    "luminosity": 800,
    "ph": 7.0,
    "conductivity": 1100,
    "localisation": "Greenhouse A"
  },
  {
    "id": 4,
    "date": "2024-06-01T13:00:00Z",
    "temperature": 19,
    "humidity": 45,
    "luminosity": 300,
    "ph": 5.8,
    "conductivity": 800,
    "localisation": "Greenhouse C"
  },
  {
    "id": 5,
    "date": "2024-06-01T14:00:00Z",
    "temperature": 24,
    "humidity": 62,
    "luminosity": 600,
    "ph": 6.4,
    "conductivity": 1050,
    "localisation": "Greenhouse B"
  },
  {
    "id": 6,
    "date": "2024-06-01T15:00:00Z",
    "temperature": 26,
    "humidity": 58,
    "luminosity": 750,
    "ph": 6.6,
    "conductivity": 1020,
    "localisation": "Greenhouse A"
  },
  {
    "id": 7,
    "date": "2024-06-01T16:00:00Z",
    "temperature": 21,
    "humidity": 50,
    "luminosity": 400,
    "ph": 6.0,
    "conductivity": 900,
    "localisation": "Greenhouse D"
  },
  {
    "id": 8,
    "date": "2024-06-01T17:00:00Z",
    "temperature": 23,
    "humidity": 65,
    "luminosity": 520,
    "ph": 6.3,
    "conductivity": 980,
    "localisation": "Greenhouse B"
  },
  {
    "id": 9,
    "date": "2024-06-01T18:00:00Z",
    "temperature": 27,
    "humidity": 68,
    "luminosity": 900,
    "ph": 6.8,
    "conductivity": 1150,
    "localisation": "Greenhouse C"
  },
  {
    "id": 10,
    "date": "2024-06-01T19:00:00Z",
    "temperature": 20,
    "humidity": 48,
    "luminosity": 350,
    "ph": 5.9,
    "conductivity": 850,
    "localisation": "Greenhouse A"
  }
]
  return (
   <div className=" h-full">
     <div className="relative overflow-y-auto border border-gray-200 rounded-lg shadow-sm" >
        <table className="w-full text-xs text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Hash width={14} height={14} />
                  <span className="hidden lg:block">Id</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <History width={14} height={14} />
                  <span className="hidden lg:block">Date</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Image src="/temperature.svg" alt="Temperature Icon" width={14} height={14} />
                  <span className="hidden lg:block">Température</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Image src="/humidity.svg" alt="Humidity Icon" width={14} height={14} />
                  <span className="hidden lg:block">Humidité</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Sun className="text-[#FFBD44]" width={14} height={14} />
                  <span className="hidden lg:block">Luminosité</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Image src="/ph.svg" alt="pH Icon" width={14} height={14} />
                  <span className="hidden lg:block">pH</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <Image src="/conductivity.svg" alt="Conductivity Icon" width={14} height={14} />
                  <span className="hidden xl:block">Conductivité</span>
                </div>
              </th>
              <th className="py-4 ps-4">
                <div className="flex items-center gap-2">
                  <MapPin className="text-[#00000]" width={14} height={14} />
                  <span className="hidden lg:block">Localisation</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {mesures.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="ps-4 py-4 font-medium text-gray-900">{index}</td>
                <td className="ps-4 py-4 font-medium text-gray-900">Date</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.temperature.valeur}°C</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.humidite.valeur}%</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.luminosite.valeur} lux</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.ph.valeur}</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.conductivite.valeur} μS/cm</td>
                <td className="ps-4 py-4 font-medium text-gray-900">Site</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
   </div>
  );
}