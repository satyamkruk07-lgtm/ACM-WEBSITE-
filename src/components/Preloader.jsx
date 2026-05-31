import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const textRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const phrases = [
      "Initializing ACM...",
      "Loading Innovation...",
      "Connecting Members...",
      "Building Future Leaders..."
    ];
    
    let currentPhrase = 0;
    
    const animateText = () => {
      if (currentPhrase >= phrases.length) {
        // Finish sequence
        setTimeout(() => {
          setIsVisible(false);
          setTimeout(onComplete, 800); // Wait for fade out
        }, 500);
        return;
      }

      if (textRef.current) {
        textRef.current.innerHTML = phrases[currentPhrase].split('').map(char => 
          `<span class="letter inline-block">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');

        anime.timeline({ loop: false })
          .add({
            targets: '.letter',
            opacity: [0, 1],
            easing: "easeInOutQuad",
            duration: 50,
            delay: (el, i) => 30 * (i + 1)
          })
          .add({
            targets: '.letter',
            opacity: 0,
            duration: 300,
            easing: "easeOutExpo",
            delay: 500,
            complete: () => {
              currentPhrase++;
              animateText();
            }
          });
      }
    };

    animateText();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
          <div className="relative">
            <motion.img 
              src="/logo.png" 
              alt="ACM Logo"
              className="w-24 h-24 mb-8 mx-auto object-contain filter drop-shadow-[0_0_40px_rgba(37,99,235,0.5)]"
              animate={{ 
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div 
              ref={textRef} 
              className="font-mono text-secondary text-sm md:text-base h-6 tracking-wider text-center"
            >
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
