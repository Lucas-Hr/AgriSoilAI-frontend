import CardHistory from "./CardHistory";
import { Mesure, Site } from "@/app/dashboard/historique/page"

interface CardViewHistoryProps {
  mesures: Mesure[];
  sitesMap: Record<number, Site>; // ✅ received from page
}

export default function CardViewHistory({ mesures, sitesMap }: CardViewHistoryProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {mesures.map((item, index) => (
        <CardHistory
          key={item.id ?? index}
          site_id={item.site_id}
          site={sitesMap[item.site_id]} // ✅ resolved Site object
          temperature={item.temperature ?? 0}
          humidity={item.humidite ?? 0}
          luminosity={item.luminosite ?? 0}
          ph={item.ph ?? 0}
          conductivity={item.conductivite ?? 0}
          date={new Date(item.timestamp).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
          recommandations={item.recommandations ?? []}
        />
      ))}
    </div>
  );
}