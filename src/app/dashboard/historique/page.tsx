'use client'
import { useEffect, useState } from "react"
import { History, LayoutGrid } from "lucide-react"
import TableViewHistory from "@/components/TableViewHistory"
import CardViewHistory from "@/components/CardViewHistory"
import { Table,LayoutDashboard } from "lucide-react"


interface Mesure {
  ph: { valeur: number; unite: "pH" };
  humidite: { valeur: number; unite: "%" };
  temperature: { valeur: number; unite: "°C" };
  luminosite: { valeur: number; unite: "Lux" };
  conductivite: { valeur: number; unite: "mS/cm" };
  recommandation: [];
}

export default function HistoriquePage() {
  const [view, setView] = useState({
    grid : true,
    card : false,
    value : 'grid'
  })

  const [mesures , setMesures] = useState<Mesure[]>([])
    const fetchActivite = async () => {
        const res = await fetch('https://agrisoilai-backend.onrender.com/api/logs');
        if (res.ok) {
          console.log("Logs fetched successfully");
           const data = await res.json();
            console.log("Mesures : ", data)
            setMesures(data);
        } else {
          console.error("Failed to fetch logs:", res.statusText);
        }
       
    }
    useEffect(() => {
        fetchActivite();
    },[])

  return (
    <div className="p-8 h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <History className="w-6 h-6" />
            <h1 className="text-xl">Historique</h1>
        </div>

        <div className="flex gap-6 item-center">
            <div className='mt-4 flex items-center justify-between bg-white px-2 py-2 rounded-xl shadow-sm w-[70px] me-2'>
              <Table className={view.grid ?  'w-[20px] h-[20px] mx-1 cursor-pointer font-bold' : 'w-[15px] h-[15px] text-gray-500 mx-1 cursor-pointer' } onClick={() => setView({grid : true , card : false , value : 'grid'})} />
              <LayoutGrid className={view.card ? 'w-[20px] h-[20px] mx-1 cursor-pointer font-bold' : 'w-[15px] h-[15px] text-gray-500 mx-1 cursor-pointer'} onClick={() => setView({grid : false, card : true , value : 'card'})} />
            </div>
        </div>
      </div>

      <div className="mt-4">
        {view.value === 'grid' ? <TableViewHistory mesures={mesures} /> : <CardViewHistory mesures={mesures} />}
      </div>
    </div>
  )
}
 