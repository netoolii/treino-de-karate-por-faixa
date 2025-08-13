import React from 'react';

interface BeltSelectorProps {
  belts: string[];
  selectedBelt: string;
  onSelectBelt: (belt: string) => void;
}

const beltColors: Record<string, string> = {
  'FAIXA BRANCA': 'bg-white text-black hover:bg-gray-200',
  'FAIXA AZUL': 'bg-blue-600 text-white hover:bg-blue-700',
  'FAIXA AMARELA': 'bg-yellow-400 text-black hover:bg-yellow-500',
  'FAIXA VERDE': 'bg-green-600 text-white hover:bg-green-700',
  'FAIXA PRETA': 'bg-black text-white hover:bg-gray-800'
};

const defaultColor = 'bg-gray-600 text-white hover:bg-gray-700';

const BeltSelector: React.FC<BeltSelectorProps> = ({ belts, selectedBelt, onSelectBelt }) => {
  
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 px-4">
      {belts.map((belt) => {
        const isSelected = belt === selectedBelt;
        const colorClass = beltColors[belt] || defaultColor;
        const ringClass = isSelected ? 'ring-4 ring-offset-2 ring-offset-gray-900 ring-white/80 scale-105' : 'ring-transparent';
        const opacityClass = isSelected ? 'opacity-100' : 'opacity-70 hover:opacity-100';

        return (
          <button
            key={belt}
            onClick={() => onSelectBelt(belt)}
            className={`px-4 py-2 text-sm sm:text-base font-bold rounded-lg shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105
              ${colorClass} ${ringClass} ${opacityClass}
            `}
            aria-pressed={isSelected}
          >
            {belt.replace('FAIXA ', '')}
          </button>
        );
      })}
    </div>
  );
};

export default BeltSelector;