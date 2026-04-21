import React from 'react';

interface ProgressBarProps {
  minValue?: number;
  maxValue?: number;
  currentValue: number;
  color?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  minValue = 0,
  maxValue = 100,
  currentValue,
  color = '#3b82f6', // Bleu par défaut
}) => {
  // Calculer le pourcentage et s'assurer qu'il reste entre 0 et 100
  const range = maxValue - minValue;
  const rawPercentage = ((currentValue - minValue) / range) * 100;
  const percentage = Math.max(0, Math.min(100, rawPercentage));

  return (
    <div 
      className="relative w-full h-6 flex items-center" 
      aria-valuemin={minValue} 
      aria-valuemax={maxValue} 
      aria-valuenow={currentValue} 
      role="progressbar"
    >
      {/* Ligne de fond (Background track) */}
      <div className="absolute w-full h-1 bg-gray-200 rounded-full"></div>

      {/* Ligne de progression (Active track) */}
      <div
        className="absolute h-1 rounded-full transition-all duration-300 ease-in-out"
        style={{
          width: `${percentage}%`,
          backgroundColor: color,
        }}
      ></div>

      {/* Point indicateur (Thumb / Dot) */}
      <div
        className="absolute w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300 ease-in-out"
        style={{
          left: `${percentage}%`,
          // C'est cette ligne qui fait la magie :
          // À 0%, il ne se décale pas.
          // À 50%, il se décale de la moitié de sa propre taille vers la gauche.
          // À 100%, il se décale de toute sa taille vers la gauche, restant ainsi dans le conteneur.
          transform: `translateX(-${percentage}%)`, 
          border: `2px solid ${color}`,
        }}
      ></div>
    </div>
  );
};

export default ProgressBar;