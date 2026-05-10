import Image from "next/image";
import { MapPin, Sun } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import CircularProgressBar from "./CircularProgressBar";
import { Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css';

interface Recommandation {
  plante_id: number;
  nom: string;
  score: number;
  site_id : number,
  suggestions : string
}

interface CardHistoryProps {
  temperature: number;
  humidity: number;
  luminosity: number;
  ph: number;
  conductivity: number;
  date: string;
  recommandations: Recommandation[]; // ✅ array, pas un objet Mesure entier
}

export default function CardHistory({
  temperature,
  humidity,
  luminosity,
  ph,
  conductivity,
  date,
  recommandations,
}: CardHistoryProps) {

  // couleurs selon le rang
  const colors = ["#06AB00", "#FFBD44", "#FF6651"];

  return (
    <div className="bg-white rounded-xl p-6">

      {/* Date */}
      <p className="text-xs text-gray-400 mb-3">{date}</p>

      {/* Swiper recommandations */}
      {recommandations?.length > 0 ? (
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          modules={[Navigation]}
          className="mySwiper cursor-grab"
        >
          {recommandations.map((item, index) => (
            <SwiperSlide key={item.plante_id ?? index}>
              <div className="flex gap-4 p-4">
                <div className="chart">
                  <CircularProgressBar
                    minValue={0}
                    maxValue={100}
                    currentValue={item.score}
                    size={80}
                    strokeWidth={8}
                    color={item.score > 90 ? "#06AB00" : item.score < 60 ? "#FF6651" : "#FFBD44"}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{item.nom}</h2>
                  <p className="text-[#7A7A7A]">{item.suggestions}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-gray-400 text-sm text-center mb-4">Aucune recommandation</p>
      )}

      {/* Sensor values */}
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
        <div className="flex items-center gap-2">
          <MapPin className="w-6 h-6 text-gray-500" />
          <p className="text-sm">Site</p>
        </div>
      </div>
    </div>
  );
}