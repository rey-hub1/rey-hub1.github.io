import { useState, useEffect, useRef } from 'react';

const CHARACTERS = '!@#$%^&*()_+{}<>?|[];,./~0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function ShuffleText({ 
  text, 
  duration = 800, 
  className = "",
  delay = 0 
}) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  const isMounted = useRef(false);

  const triggerAnimation = () => {
    let iteration = 0;
    clearInterval(intervalRef.current);
    
    // Total frames based on a 30ms interval
    const totalFrames = duration / 30;
    const step = Math.max(0.1, text.length / totalFrames);

    intervalRef.current = setInterval(() => {
      setDisplayText(() => {
        return text.split('').map((char, index) => {
          // If the character is resolved or it's a space, show the actual character
          if (index < iteration || char === ' ') {
            return text[index];
          }
          // Otherwise, show a random character
          return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        }).join('');
      });

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
      }
      
      iteration += step;
    }, 30);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      triggerAnimation();
      isMounted.current = true;
    }, delay);
    
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalRef.current);
    };
  }, [text, duration, delay]);

  return (
    <span 
      onMouseEnter={isMounted.current ? triggerAnimation : undefined} 
      className={className}
      style={{ display: 'inline-block' }}
    >
      {displayText}
    </span>
  );
}
