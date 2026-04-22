import { History, Sun, MapPin, Hash, Lightbulb } from "lucide-react"
import Image from "next/image"
import { Mesure } from "@/app/dashboard/historique/page" // ✅ Import du type partagé
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';
// import CircularProgressBar from "./CircularProgressBar";
import { Swiper, SwiperSlide } from 'swiper/react';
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
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Lightbulb width={14} height={14} className="text-[#FFBD44]" /><span className="hidden lg:block ">Recommandations</span></div></th>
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
                <td className="ps-4 py-4 font-medium text-gray-900 max-w-[200px]">
  {row.recommandations?.length > 0 ? (
    <Swiper
      spaceBetween={10}
      slidesPerView={1}
      loop={true}
      modules={[Navigation]}
      className="cursor-grab"
    >
      {row.recommandations.map((item, i) => {
        const colors = ["#06AB00", "#FFBD44", "#FF6651"];
        return (
          <SwiperSlide key={item.plante_id ?? i}>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-700">{item.score}% {item.nom}</span>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  ) : (
    <span className="text-gray-400 text-xs">—</span>
  )}
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}