import React from 'react';
import type { Technique } from '../types';

interface TechniqueCardProps {
  technique: Technique | null;
  showAnswer: boolean;
}

const TechniqueCard: React.FC<TechniqueCardProps> = ({ technique, showAnswer }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-2xl min-h-[280px] p-8 flex flex-col justify-center items-center transition-all duration-500 ease-in-out">
      {!technique ? (
        <div className="text-center text-gray-400">
          <p className="text-2xl">Bem-vindo ao Treino de Karatê!</p>
          <p className="mt-2 text-lg">Selecione uma cor de faixa e clique em "Sortear Técnica" para começar.</p>
        </div>
      ) : (
        <div className="text-center w-full">
          <div className="transition-opacity duration-500 ease-in-out">
            <p className="text-lg font-medium text-blue-400 mb-2 uppercase tracking-wider">{technique.category}</p>
            <h2 className="text-4xl font-bold text-white mb-4">{technique.name}</h2>
          </div>
          <div className="mt-4 flex items-center justify-center min-h-[4rem]">
            {showAnswer && (
               <p className="text-xl text-gray-200 transition-opacity duration-700 ease-in-out opacity-100">
                 {technique.description}
               </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechniqueCard;