import CircularProgressBar from "./CircularProgressBar";

interface ResultCapteurProps {
  name: string;
  percentage: number;
  suggestion: string;
  colorValue?: string; // Couleur personnalisée pour le cercle de progression
 
}
export default function ResultCapteur({ name, percentage, suggestion, colorValue }: ResultCapteurProps) {

  return (
   <div className="flex gap-4 p-4">
        <div className="chart">
            <CircularProgressBar minValue={0} maxValue={100} currentValue={percentage} size={80} strokeWidth={8} color={colorValue} />
        </div>
        <div>
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="text-[#7A7A7A]">{suggestion}</p>
        </div>
   </div>
  );
}