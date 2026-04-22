import CardHistory from "./CardHistory";
import { Mesure } from "@/app/dashboard/historique/page" // ✅ Import du type partagé

interface CardViewHistoryProps {
  mesures: Mesure[];
}

export default function CardViewHistory({ mesures }: CardViewHistoryProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {mesures.map((entry, index) => (
        <CardHistory
          key={entry.id ?? index}
          // ✅ Accès direct aux champs plats
          temperature={entry.temperature ?? 0}
          humidity={entry.humidite ?? 0}
          luminosity={entry.luminosite ?? 0}
          ph={entry.ph ?? 0}
          conductivity={entry.conductivite ?? 0}
          date={new Date(entry.timestamp).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}
          recommandation={entry.recommandations?.[0] ?? "Aucune recommandation"}
        />
      ))}
    </div>
  );
}
