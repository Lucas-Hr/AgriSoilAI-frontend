import Image from "next/image";
import { MapPin } from "lucide-react";
import { Sun } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react'
import CircularProgressBar from "./CircularProgressBar";
import {Navigation} from 'swiper/modules'
import 'swiper/css/navigation'
import 'swiper/css'
interface CardHistoryProps {
  temperature : number;
  humidity : number;
  luminosity : number;
  ph : number;
  conductivity : number;
  localisation : string;
  result : {
    name: string;
    percentage: number;
    suggestion: string;
    colorValue: string;
  }[];

}

export default function CardHistory({ temperature, humidity, luminosity, ph, conductivity, localisation, result }: CardHistoryProps) {
  return (
   <div className="bg-white rounded-xl p-6">
     <Swiper
        spaceBetween={30}
        slidesPerView={1}
        autoplay
        className="mySwiper cursor-grab"
        loop={true}
        modules={[Navigation]}
        pagination={{
            clickable: true,   
        }}
        >
            {
              result.map((item , index) => {
                return (
                 <SwiperSlide className="" key={index}>
                    <div className="flex gap-4 p-4">
                        <div className="chart">
                            <CircularProgressBar minValue={0} maxValue={100} currentValue={item.percentage} size={80} strokeWidth={8} color={item.colorValue} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">{item.name}</h2>
                            <p className="text-[#7A7A7A]">{item.suggestion}</p>
                        </div>
                    </div>

                </SwiperSlide>

                )
              })
            }
      </Swiper>

    <div className="grid grid-cols-3 mt-4">
        <div className="flex items-center gap-2">
            <Image src="/temperature.svg" alt="Temperature Icon" width={24} height={24} />
            <p className='text-sm'>{temperature}°C</p>
        </div>
         <div className="flex items-center gap-2">
            <Image src="/humidity.svg" alt="Humidity Icon" width={24} height={24} />
            <p className='text-sm'>{humidity}%</p>
        </div>
        <div className="flex items-center gap-2">
            <Sun className="text-[#FFBD44]" width={24} height={24} />
            <p className='text-sm'>{luminosity} lux</p>
        </div>
    </div>

    <div className="grid grid-cols-3 mt-4">
        <div className="flex items-center gap-2">
            <Image src="/ph.svg" alt="pH Icon" width={24} height={24} />
            <p className='text-sm'>{ph}</p>
        </div>
        <div className="flex items-center gap-2">
            <Image src="/conductivity.svg" alt="Conductivity Icon" width={24} height={24} />
            <p className='text-sm'>{conductivity} μS/cm</p>
        </div>
        <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 text-gray-500" width={24} height={24}/>
            <p className='text-sm'>{localisation}</p>
        </div>
    </div>
   </div>
  );
}