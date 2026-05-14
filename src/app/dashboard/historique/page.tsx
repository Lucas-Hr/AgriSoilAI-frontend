'use client'
import { useEffect, useState } from "react"
import { History, LayoutGrid, Table } from "lucide-react"
import TableViewHistory from "@/components/TableViewHistory"
import CardViewHistory from "@/components/CardViewHistory"

interface Recommandation {
  nom: string;
  score: number;
  plante_id: number;
  suggestions: string;
}

export interface Mesure {
  site_id: number;
  site: string;
  id: number;
  timestamp: string;
  ph: number;
  humidite: number;
  temperature: number;
  luminosite: number;
  conductivite: number;
  recommandations: Recommandation[];
}

export interface Lieu {
  village: string;
  petite_ville: string;
  grande_ville: string;
  district: string;
  quartier_grande_ville: string;
}

export interface Site {
  id: number;
  nom: string;
  lieu: Lieu;
}

export default function HistoriquePage() {
  const [view, setView] = useState({ grid: true, card: false, value: 'grid' })
  const [mesures, setMesures] = useState<Mesure[]>([])
  const [sitesMap, setSitesMap] = useState<Record<number, Site>>({}) // ✅ fetched once here

  const fetchLogs = async () => {
    const res = await fetch('https://agrisoilai-backend.onrender.com/api/logs');
    if (res.ok) {
      const data = await res.json();
      setMesures(data.donnees);
    } else {
      console.error("Failed to fetch logs:", res.statusText);
    }
  }

  const fetchSites = async () => {
    try {
      const res = await fetch('https://agrisoilai-backend.onrender.com/api/sites');
      const data = await res.json();
      const map: Record<number, Site> = {};
      for (const site of data.sites) {
        map[site.id] = site;
      }
      setSitesMap(map);
    } catch (err) {
      console.error("Failed to fetch sites:", err);
    }
  }

  useEffect(() => {
    fetchLogs();
    fetchSites(); // ✅ both fetched on mount
  }, [])

  return (
    <div className="p-8 h-screen">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <History className="w-6 h-6" />
          <h1 className="text-xl">Historique</h1>
        </div>
        <div className='mt-4 flex items-center justify-between bg-white px-2 py-2 rounded-xl shadow-sm w-[70px] me-2'>
          <Table
            className={view.grid ? 'w-[20px] h-[20px] mx-1 cursor-pointer' : 'w-[15px] h-[15px] text-gray-500 mx-1 cursor-pointer'}
            onClick={() => setView({ grid: true, card: false, value: 'grid' })}
          />
          <LayoutGrid
            className={view.card ? 'w-[20px] h-[20px] mx-1 cursor-pointer' : 'w-[15px] h-[15px] text-gray-500 mx-1 cursor-pointer'}
            onClick={() => setView({ grid: false, card: true, value: 'card' })}
          />
        </div>
      </div>

      <div className="mt-4">
        {view.value === 'grid'
          ? <TableViewHistory mesures={mesures} />
          : <CardViewHistory mesures={mesures} sitesMap={sitesMap} />}
      </div>
    </div>
  )
}