import React, { useState, useEffect, useRef } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number; // ms per character
  className?: string;
  cursor?: boolean;
  cursorColor?: string;
  onComplete?: () => void;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  speed = 28,
  className = '',
  cursor = true,
  cursorColor = '#C6B39A',
  onComplete,
}) => {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Reset on text change
    setDisplayedText('');
    setIsTyping(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    let charIndex = 0;
    const typeNextChar = () => {
      if (charIndex <= text.length) {
        setDisplayedText(text.slice(0, charIndex));
        charIndex++;
        timeoutRef.current = setTimeout(typeNextChar, speed);
      } else {
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    };

    timeoutRef.current = setTimeout(typeNextChar, 40);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text, speed]);

  return (
    <span className={`inline-block ${className}`}>
      {displayedText}
      {cursor && (
        <span
          className={`inline-block w-[2px] ml-1 transition-opacity duration-200 ${
            isTyping ? 'opacity-100 animate-pulse' : 'opacity-0'
          }`}
          style={{
            backgroundColor: cursorColor,
            height: '0.85em',
            verticalAlign: 'baseline',
          }}
        />
      )}
    </span>
  );
};

