import CardHistory from "./CardHistory";
import { Mesure } from "@/app/dashboard/historique/page" // ✅ Import du type partagé

interface CardViewHistoryProps {
  mesures: Mesure[];
}

export default function CardViewHistory({ mesures }: CardViewHistoryProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {mesures.map((item, index) => (
        <CardHistory
          key={item.id ?? index}
          // ✅ Accès direct aux champs plats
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
