import React from 'react';

interface CircularProgressBarProps {
  minValue?: number;
  maxValue?: number;
  currentValue: number;
  color?: string; // Couleur de la progression
  size?: number;  // Diamètre du cercle en pixels
  strokeWidth?: number; // Épaisseur de la ligne
}

const CircularProgressBar: React.FC<CircularProgressBarProps> = ({
  minValue = 0,
  maxValue = 100,
  currentValue,
  color, // Bleu par défaut (Tailwind blue-500)
  size = 120,       // Taille par défaut
  strokeWidth = 10, // Épaisseur par défaut
}) => {
  // 1. Calculer le pourcentage sécurisé (0-100)
  const range = maxValue - minValue;
  const rawPercentage = ((currentValue - minValue) / range) * 100;
  const percentage = Math.max(0, Math.min(100, rawPercentage));

  // 2. Calculs SVG
  const radius = (size - strokeWidth) / 2; // Rayon du cercle central
  const viewBox = `0 0 ${size} ${size}`;
  const center = size / 2;
  
  // Circonférence du cercle (2 * π * r)
  const circumference = radius * 2 * Math.PI;
  
  // Calcul de l'offset (combien de la circonférence est "cachée")
  // Si percentage = 100, offset = 0 (cercle plein)
  // Si percentage = 0, offset = circumference (cercle vide)
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* SVG pour dessiner les cercles */}
      {/* -rotate-90 permet de faire démarrer la progression en haut à midi */}
      <svg width={size} height={size} viewBox={viewBox} className="-rotate-90">
        {/* Cercle de fond (Gris clair) */}
        <circle
          className="text-gray-200"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
        />
        
        {/* Cercle de progression (Dynamique) */}
        <circle
          style={{
            stroke: color,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
          className="transition-all duration-500 ease-out" // Animation fluide
          strokeWidth={strokeWidth}
          strokeLinecap="round" // Bords arrondis pour la progression
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
        />
      </svg>

      {/* Texte au centre (Pas en SVG pour faciliter le style Tailwind) */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        {/* Affichage du pourcentage arrondi */}
        <span className="text-lg font-bold text-gray-800">
          {percentage.toPrecision(3)}%
        </span>
        {/* Optionnel : Afficher la valeur réelle en dessous */}
        {/* <span className="text-xs text-gray-500">{currentValue} / {maxValue}</span> */}
      </div>
    </div>
  );
};

export default CircularProgressBar;