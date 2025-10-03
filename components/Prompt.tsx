
import React, { useState, useRef, useEffect } from 'react';

interface PromptProps {
  onCommand: (command: string) => void;
  disabled: boolean;
}

export const Prompt: React.FC<PromptProps> = ({ onCommand, disabled }) => {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onCommand(value.trim().toLowerCase());
      setValue('');
    }
  };

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  return (
    <form onSubmit={handleSubmit} className="flex items-center mt-4">
      <span className="text-lime-400 mr-2">&gt;</span>
      <input
        ref={inputRef}
        type="text"
        className="bg-transparent border-none text-lime-400 w-full focus:outline-none disabled:opacity-50"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
        autoFocus
        autoComplete="off"
        spellCheck="false"
      />
      {!disabled && <div className="w-2 h-5 bg-lime-400 animate-pulse ml-1"></div>}
    </form>
  );
};
