import { History, Sun, MapPin, Hash } from "lucide-react"
import Image from "next/image"
import { Mesure } from "@/app/historique/page" // ✅ Import du type partagé

interface TableViewHistoryProps {
  mesures: Mesure[];
}

export default function TableViewHistory({ mesures }: TableViewHistoryProps) {
  return (
    <div className="h-full">
      <div className="relative overflow-y-auto border border-gray-200 rounded-lg shadow-sm">
        <table className="w-full text-xs text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Hash width={14} height={14} /><span className="hidden lg:block">Id</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><History width={14} height={14} /><span className="hidden lg:block">Date</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/temperature.svg" alt="Temperature" width={14} height={14} /><span className="hidden lg:block">Température</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/humidity.svg" alt="Humidity" width={14} height={14} /><span className="hidden lg:block">Humidité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Sun className="text-[#FFBD44]" width={14} height={14} /><span className="hidden lg:block">Luminosité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/ph.svg" alt="pH" width={14} height={14} /><span className="hidden lg:block">pH</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/conductivity.svg" alt="Conductivity" width={14} height={14} /><span className="hidden xl:block">Conductivité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><MapPin width={14} height={14} /><span className="hidden lg:block">Localisation</span></div></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {mesures.map((row, index) => (
              <tr key={row.id ?? index} className="hover:bg-gray-50 transition-colors">
                <td className="ps-4 py-4 font-medium text-gray-900">{row.id}</td>
                {/* ✅ Formatage lisible de la date */}
                <td className="ps-4 py-4 font-medium text-gray-900">
                  {new Date(row.timestamp).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
                </td>
                {/* ✅ Accès direct aux champs plats */}
                <td className="ps-4 py-4 font-medium text-gray-900">{row.temperature ?? 0} °C</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.humidite ?? 0} %</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.luminosite ?? 0} lux</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.ph ?? 0}</td>
                <td className="ps-4 py-4 font-medium text-gray-900">{row.conductivite ?? 0} μS/cm</td>
                <td className="ps-4 py-4 font-medium text-gray-900">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}