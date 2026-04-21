import CardHistory from "./CardHistory";

interface CardViewHistoryProps {
  mesures : {
    ph: { valeur: number; unite: "pH" };
    humidite: { valeur: number; unite: "%" };
    temperature: { valeur: number; unite: "°C" };
    luminosite: { valeur: number; unite: "Lux" };
    conductivite: { valeur: number; unite: "mS/cm" };
    recommandation: [];
  }[];
}


export default function CardViewHistory({ mesures }: CardViewHistoryProps) {
  const data = [
  {
    "id": 1,
    "temperature": 25,
    "humidity": 60,
    "luminosity": 500,
    "ph": 6.5,
    "conductivity": 1000,
    "localisation": "Greenhouse A",
    "result" : [
      {
        "name": "Banane",
        "percentage": 80,
        "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
        "colorValue": "#06AB00"
      },
      {
        "name": "Tomate",
        "percentage": 60,
        "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
        "colorValue": "#FFBD44"
      },
      {
        "name": "Pomme de terre",
        "percentage": 40,
        "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
        "colorValue": "#FF6651"
      }
    ]
  },
  {
    "id": 2,
    "temperature": 22,
    "humidity": 55,
    "luminosity": 450,
    "ph": 6.2,
    "conductivity": 950,
    "localisation": "Greenhouse B",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 3,
    "temperature": 28,
    "humidity": 70,
    "luminosity": 800,
    "ph": 7.0,
    "conductivity": 1100,
    "localisation": "Greenhouse A",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 4,
    "temperature": 19,
    "humidity": 45,
    "luminosity": 300,
    "ph": 5.8,
    "conductivity": 800,
    "localisation": "Greenhouse C",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 5,
    "temperature": 24,
    "humidity": 62,
    "luminosity": 600,
    "ph": 6.4,
    "conductivity": 1050,
    "localisation": "Greenhouse B",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 6,
    "temperature": 26,
    "humidity": 58,
    "luminosity": 750,
    "ph": 6.6,
    "conductivity": 1020,
    "localisation": "Greenhouse A",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 7,
    "temperature": 21,
    "humidity": 50,
    "luminosity": 400,
    "ph": 6.0,
    "conductivity": 900,
    "localisation": "Greenhouse D",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 8,
    "temperature": 23,
    "humidity": 65,
    "luminosity": 520,
    "ph": 6.3,
    "conductivity": 980,
    "localisation": "Greenhouse B",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  {
    "id": 9,
    "temperature": 27,
    "humidity": 68,
    "luminosity": 900,
    "ph": 6.8,
    "conductivity": 1150,
    "localisation": "Greenhouse C",
    "result" : [
  {
    "name": "Banane",
    "percentage": 80,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#06AB00"
  },
  {
    "name": "Tomate",
    "percentage": 60,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FFBD44"
  },
  {
    "name": "Pomme de terre",
    "percentage": 40,
    "suggestion": "Le sol est à 50% d'humidité, il est recommandé d'arroser légèrement.",
    "colorValue": "#FF6651"
  }
]
  },
  
]
  return (
   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         
     {mesures.map((entry, index) => (
        <CardHistory 
          key={index}
          temperature={entry.temperature.valeur}
          humidity={entry.humidite.valeur}
          luminosity={entry.luminosite.valeur}
          ph={entry.ph.valeur}
          conductivity={entry.conductivite.valeur}
          localisation="Site"
          result={entry.recommandation}
        />
      ))}
   </div>
  );
}