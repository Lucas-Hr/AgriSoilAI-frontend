interface CardCapteurProps {
  name: string;
  value: string | number;
  unit: string;
  icon: React.ReactNode; // You can use an icon component or an image
  progressBar?: React.ReactNode; // Optional progress bar component
  color?: string; // Optional color for the card
}
export default function CardCapteur({ name, value, unit, icon, progressBar }: CardCapteurProps) {

  return (
   <div className="bg-white rounded-xl p-6">
    <h2 className="text-[#7A7A7A]">{name}</h2>
    <div className="flex items-center gap-4 mt-4">
        <div className="mr-4">{icon}</div>
        <div className="w-full">
            <span className="text-2xl font-bold">{value} {unit}</span>
            <div className="mt-2">
                {progressBar}
            </div>
        </div>
    </div>
   </div>
  );
}