import Image from "next/image";
import { MapPin, Sun } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import CircularProgressBar from "./CircularProgressBar";
import { Navigation } from 'swiper/modules';
import { Site } from "@/app/dashboard/historique/page"; // ✅ shared type
import 'swiper/css/navigation';
import 'swiper/css';

interface Recommandation {
  plante_id: number;
  nom: string;
  score: number;
  suggestions: string;
}

interface CardHistoryProps {
  site_id: number;
  site?: Site;           // ✅ full Site object, optional while loading
  temperature: number;
  humidity: number;
  luminosity: number;
  ph: number;
  conductivity: number;
  date: string;
  recommandations: Recommandation[];
}

function formatLieu(site: Site): string {
  const { lieu } = site;
  return [lieu.village, lieu.petite_ville,lieu.quartier_grande_ville,lieu.district, lieu.grande_ville]
    .filter(Boolean)
    .join(", ") || site.nom;
}

function formatSuggestion(text: string): React.ReactNode[] {
  const lines = text.split(/(?<=site\s*:)\s+|(?<=\.)\s+/);
  return lines.map((line, lineIndex) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    const formattedParts = parts.map((part, partIndex) =>
      partIndex % 2 === 1 ? (
        <strong key={partIndex} className="text-black font-bold">{part}</strong>
      ) : (
        <span key={partIndex}>{part}</span>
      )
    );
    return <span key={lineIndex} className="block">{formattedParts}</span>;
  });
}

export default function CardHistory({
  site_id,
  site,
  temperature,
  humidity,
  luminosity,
  ph,
  conductivity,
  date,
  recommandations,
}: CardHistoryProps) {

  return (
    <div className="bg-white rounded-xl p-6">
      <p className="text-xs text-gray-400 mb-3">{date}</p>

      {recommandations?.length > 0 ? (
        <Swiper spaceBetween={30} slidesPerView={1} loop={true} modules={[Navigation]} className="mySwiper cursor-grab">
          {recommandations.map((item, index) => (
            <SwiperSlide key={item.plante_id ?? index}>
              <div className="flex gap-4 p-4">
                <CircularProgressBar
                  minValue={0} maxValue={100} currentValue={item.score}
                  size={80} strokeWidth={8}
                  color={item.score.toPrecision(3) > 90 ? "#06AB00" : item.score < 60 ? "#FF6651" : "#FFBD44"}
                />
                <div>
                  <h2 className="text-xl font-bold">{item.nom}</h2>
                  <p className="text-[#7A7A7A]">{formatSuggestion(item.suggestions)}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-gray-400 text-sm text-center mb-4">Aucune recommandation</p>
      )}

      <div className="grid grid-cols-3 mt-4">
        <div className="flex items-center gap-2">
          <Image src="/temperature.svg" alt="Temperature" width={24} height={24} />
          <p className="text-sm">{temperature ?? 0}°C</p>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/humidity.svg" alt="Humidity" width={24} height={24} />
          <p className="text-sm">{humidity ?? 0}%</p>
        </div>
        <div className="flex items-center gap-2">
          <Sun className="text-[#FFBD44]" width={24} height={24} />
          <p className="text-sm">{luminosity ?? 0} lux</p>
        </div>
      </div>

      <div className="grid grid-cols-3 mt-4">
        <div className="flex items-center gap-2">
          <Image src="/ph.svg" alt="pH" width={24} height={24} />
          <p className="text-sm">{ph ?? 0}</p>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/conductivity.svg" alt="Conductivity" width={24} height={24} />
          <p className="text-sm">{conductivity ?? 0} μS/cm</p>
        </div>

        {/* ✅ Resolved site location */}
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-gray-500 shrink-0" />
          {site ? (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-800">{site.nom}</span>
              <span className="text-xs text-gray-400">{formatLieu(site)}</span>
            </div>
          ) : (
            <p className="text-sm text-gray-400">Site #{site_id}</p>
          )}
        </div>
      </div>
    </div>
  );
}