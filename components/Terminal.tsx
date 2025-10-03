
import React, { useRef, useEffect } from 'react';
import { Prompt } from './Prompt';
import { HistoryLine } from '../types';

interface TerminalProps {
  history: HistoryLine[];
  onCommand: (command: string) => void;
  isLoading: boolean;
}

const OutputLine: React.FC<{ line: HistoryLine }> = ({ line }) => {
  let textColor = 'text-lime-400';
  if (line.type === 'error') {
    textColor = 'text-red-500';
  } else if (line.type === 'info') {
    textColor = 'text-cyan-400';
  }

  const textWithBreaks = line.text.split('\n').map((str, index, array) => (
    <React.Fragment key={index}>
      {str}
      {index < array.length - 1 && <br />}
    </React.Fragment>
  ));

  if (line.type === 'input') {
    return (
      <div className="flex">
        <span className="text-lime-400 mr-2">&gt;</span>
        <p className="flex-1">{textWithBreaks}</p>
      </div>
    );
  }

  return <p className={textColor}>{textWithBreaks}</p>;
};


export const Terminal: React.FC<TerminalProps> = ({ history, onCommand, isLoading }) => {
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="flex-grow bg-black bg-opacity-70 p-4 rounded-lg border-2 border-lime-900 shadow-lg shadow-lime-500/10 flex flex-col overflow-hidden text-lg md:text-xl leading-relaxed">
      <div className="flex-grow overflow-y-auto pr-2">
        {history.map((line, index) => (
          <OutputLine key={index} line={line} />
        ))}
        <div ref={terminalEndRef} />
      </div>
      <Prompt onCommand={onCommand} disabled={isLoading} />
    </div>
  );
};
