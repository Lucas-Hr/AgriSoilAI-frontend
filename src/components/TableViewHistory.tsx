import { History, Sun, MapPin, Hash, Lightbulb } from "lucide-react"
import Image from "next/image"
import { Mesure } from "@/app/dashboard/historique/page"
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useEffect, useState } from "react";

interface Lieu {
  village: string;
  petite_ville: string;
  grande_ville: string;
  district: string;
  quartier_grande_ville: string;
}

interface Site {
  id: number;
  nom: string;
  lieu: Lieu;
}

interface TableViewHistoryProps {
  mesures: Mesure[];
}

function formatLieu(lieu: Lieu): string {
  return [lieu.village, lieu.petite_ville,lieu.quartier_grande_ville,lieu.district, lieu.grande_ville]
    .filter(Boolean)
    .join(", ") || "—";
}

export default function TableViewHistory({ mesures }: TableViewHistoryProps) {
  const [sitesMap, setSitesMap] = useState<Record<number, Site>>({});

  useEffect(() => {
    async function fetchSites() {
      try {
        const res = await fetch(`https://agrisoilai-backend.onrender.com/api/sites`);
        const data = await res.json();
        const map: Record<number, Site> = {};
        for (const site of data.sites) {
          map[site.id] = site;
        }
        setSitesMap(map);
      } catch (err) {
        console.error("Failed to fetch sites", err);
      }
    }
    fetchSites();
  }, []);

  return (
    <div className="h-full">
      <div className="relative overflow-y-auto border border-gray-200 rounded-lg shadow-sm">
        <table className="w-full text-xs text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Hash width={14} height={14} /><span className="hidden lg:block">Id</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><History width={14} height={14} /><span className="hidden lg:block">Date et heure</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/temperature.svg" alt="Temperature" width={14} height={14} /><span className="hidden lg:block">Température</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/humidity.svg" alt="Humidity" width={14} height={14} /><span className="hidden lg:block">Humidité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Sun className="text-[#FFBD44]" width={14} height={14} /><span className="hidden lg:block">Luminosité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/ph.svg" alt="pH" width={14} height={14} /><span className="hidden lg:block">pH</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Image src="/conductivity.svg" alt="Conductivity" width={14} height={14} /><span className="hidden xl:block">Conductivité</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><MapPin width={14} height={14} /><span className="hidden lg:block">Localisation</span></div></th>
              <th className="py-4 ps-4"><div className="flex items-center gap-2"><Lightbulb width={14} height={14} className="text-[#FFBD44]" /><span className="hidden lg:block">Recommandations</span></div></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {mesures.map((row, index) => {
              const site = sitesMap[row.site_id];
              const lieuLabel = site ? formatLieu(site.lieu) : row.site_id;

              return (
                <tr key={row.id ?? index} className="hover:bg-gray-50 transition-colors">
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.id}</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">
                    {new Date(row.timestamp).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.temperature ?? 0} °C</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.humidite ?? 0} %</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.luminosite ?? 0} lux</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.ph ?? 0}</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">{row.conductivite ?? 0} μS/cm</td>
                  <td className="ps-4 py-4 font-medium text-gray-900">
                    {site ? (
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-gray-800">{site.nom}</span>
                        <span className="text-gray-400">{lieuLabel}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">Site #{row.site_id}</span>
                    )}
                  </td>
                  <td className="ps-4 py-4 font-medium text-gray-900 max-w-[200px]">
                    {row.recommandations?.length > 0 ? (
                      <Swiper
                        spaceBetween={10}
                        slidesPerView={1}
                        loop={true}
                        modules={[Navigation]}
                        className="cursor-grab"
                      >
                        {row.recommandations.map((item, i) => (
                          <SwiperSlide key={item.plante_id ?? i}>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-700">{item.score.toPrecision(3)}% {item.nom}</span>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    ) : (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}