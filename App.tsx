
import React, { useState, useEffect, useCallback } from 'react';
import { Terminal } from './components/Terminal';
import { getGameResponse } from './services/geminiService';
import { HistoryLine } from './types';
import { INITIAL_WELCOME_TEXT } from './constants';

const App: React.FC = () => {
  const [history, setHistory] = useState<HistoryLine[]>(INITIAL_WELCOME_TEXT);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [gameContext, setGameContext] = useState<string>('');

  const fetchInitialState = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getGameResponse('', ''); // Empty command to get initial description
      setHistory(prev => [...prev, { type: 'output', text: response }]);
      setGameContext(response);
    } catch (error) {
      console.error("Failed to start game:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setHistory(prev => [...prev, { type: 'error', text: `Error: Could not connect to the Zork mainframe. ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInitialState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCommand = async (command: string) => {
    if (!command || isLoading) return;

    const newHistory: HistoryLine[] = [...history, { type: 'input', text: command }];
    setHistory(newHistory);
    setIsLoading(true);

    // Limit context to last 10 interactions to avoid oversized prompts
    const recentHistory = newHistory.slice(-20).map(line => `${line.type === 'input' ? '>' : ''} ${line.text}`).join('\n');
    const newGameContext = `${gameContext}\n${command}`;

    try {
      const response = await getGameResponse(command, recentHistory);
      setHistory(prev => [...prev, { type: 'output', text: response }]);
      setGameContext(newGameContext + `\n${response}`);
    } catch (error) {
      console.error("Failed to get game response:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setHistory(prev => [...prev, { type: 'error', text: `I don't understand that. (${errorMessage})` }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <main className="bg-black text-lime-400 min-h-screen flex flex-col p-4 font-mono">
       <div className="absolute inset-0 bg-black opacity-90 z-0"></div>
       <div className="absolute inset-0 bg-grid-lime-900 bg-repeat z-0 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
       <div className="absolute inset-0 z-0" style={{
         backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
         backgroundSize: '100% 2px, 3px 100%',
         pointerEvents: 'none',
       }}></div>
      <div className="relative z-10 flex-grow flex flex-col">
        <h1 className="text-3xl md:text-5xl text-center pb-4 text-white animate-pulse">ZORK I: The Great Underground Empire</h1>
        <p className="text-center text-lime-600 pb-4">(AI Dungeon Master Edition)</p>
        <Terminal history={history} onCommand={handleCommand} isLoading={isLoading} />
      </div>
    </main>
  );
};

export default App;
