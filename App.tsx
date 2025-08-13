import React, { useState, useCallback } from 'react';
import { TECHNIQUES_BY_COLOR } from './constants/techniques';
import type { Technique } from './types';
import Button from './components/Button';
import TechniqueCard from './components/TechniqueCard';
import BeltSelector from './components/BeltSelector';

const KarateIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10c0-2.3-1.1-4.6-2.6-6.1"/>
        <path d="M12 2a10 10 0 0 0-7.4 16.1"/>
        <path d="M12 2a10 10 0 0 1 7.4 16.1"/>
        <circle cx="12" cy="12" r="3"/>
    </svg>
);


const App: React.FC = () => {
  const beltColors = Object.keys(TECHNIQUES_BY_COLOR);
  const [selectedBelt, setSelectedBelt] = useState<string>(beltColors[0]);
  const [selectedTechnique, setSelectedTechnique] = useState<Technique | null>(null);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);

  const handleSelectBelt = useCallback((belt: string) => {
    setSelectedBelt(belt);
    setSelectedTechnique(null);
    setShowAnswer(false);
  }, []);

  const handleRandomize = useCallback(() => {
    setShowAnswer(false);
    const currentTechniques = TECHNIQUES_BY_COLOR[selectedBelt as keyof typeof TECHNIQUES_BY_COLOR];
    if (!currentTechniques || currentTechniques.length === 0) return;
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * currentTechniques.length);
      let newTechnique = currentTechniques[randomIndex];
      
      // Ensure we don't pick the same technique twice in a row if possible
      if (selectedTechnique && newTechnique.name === selectedTechnique.name && currentTechniques.length > 1) {
        newTechnique = currentTechniques[(randomIndex + 1) % currentTechniques.length];
      }
      
      setSelectedTechnique(newTechnique);
    }, 150);

  }, [selectedBelt, selectedTechnique]);

  const handleShowAnswer = useCallback(() => {
    if (selectedTechnique) {
      setShowAnswer(true);
    }
  }, [selectedTechnique]);
  
  const currentTechniques = TECHNIQUES_BY_COLOR[selectedBelt as keyof typeof TECHNIQUES_BY_COLOR] || [];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 selection:bg-blue-500/30">
      <main className="flex flex-col items-center justify-center w-full text-center">
        <div className="flex items-center gap-4 mb-4">
            <KarateIcon />
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                Treino de <span className="text-blue-400">Karatê</span>
            </h1>
        </div>
        <p className="mb-8 text-lg text-gray-400 max-w-3xl">
            Selecione uma cor de faixa para praticar. As técnicas de graduações da mesma cor estão agrupadas.
        </p>

        <BeltSelector belts={beltColors} selectedBelt={selectedBelt} onSelectBelt={handleSelectBelt} />

        <TechniqueCard technique={selectedTechnique} showAnswer={showAnswer} />

        <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
          <Button 
            onClick={handleRandomize} 
            variant="primary"
            disabled={currentTechniques.length === 0}
          >
            Sortear Técnica
          </Button>
          <Button 
            onClick={handleShowAnswer} 
            variant="secondary"
            disabled={!selectedTechnique || showAnswer}
          >
            Mostrar Resposta
          </Button>
        </div>
      </main>
       <footer className="absolute bottom-4 text-center text-gray-600 text-sm">
         <p>Desenvolvido para praticantes de Karatê. Oss!</p>
       </footer>
    </div>
  );
};

export default App;