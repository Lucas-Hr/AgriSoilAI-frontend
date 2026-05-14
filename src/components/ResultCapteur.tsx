import CircularProgressBar from "./CircularProgressBar";

interface ResultCapteurProps {
  name: string;
  percentage: number;
  suggestion: string;
  colorValue?: string;
}

function formatSuggestion(text: string): React.ReactNode[] {
  // Split on ". " to insert line breaks after sentences (keep the period)
 const lines = text.split(/(?<=site\s*:)\s+|(?<=\.)\s+/);

  return lines.map((line, lineIndex) => {
    // Split each line by **...** to handle bold segments
    const parts = line.split(/\*\*(.*?)\*\*/g);

    const formattedParts = parts.map((part, partIndex) =>
      partIndex % 2 === 1 ? (
        <strong key={partIndex} className="text-black font-bold">
          {part}
        </strong>
      ) : (
        <span key={partIndex}>{part}</span>
      )
    );

    return (
      <span key={lineIndex} className="block">
        {formattedParts}
      </span>
    );
  });
}

export default function ResultCapteur({
  name,
  percentage,
  suggestion,
  colorValue,
}: ResultCapteurProps) {
  return (
    <div className="flex gap-4 p-4">
      <div className="chart">
        <CircularProgressBar
          minValue={0}
          maxValue={100}
          currentValue={percentage}
          size={80}
          strokeWidth={8}
          color={colorValue}
        />
      </div>
      <div>
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="text-[#7A7A7A]">{formatSuggestion(suggestion)}</p>
      </div>
    </div>
  );
}