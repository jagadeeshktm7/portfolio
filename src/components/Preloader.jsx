import React, { useState, useEffect } from 'react';

const words = ['Hello', 'வணக்கம்', 'नमस्ते', 'ನಮಸ್ಕಾರ'];
const name = 'Jagadeeshwaran M';

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond&display=swap');

.intro {
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f40808;
  color: #f7f2f2;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(40px, 10vw, 96px);
  transition: opacity 0.5s;
}
.intro-hide { opacity: 0; }
.intro-word { animation: introWord 0.3s both; }
.intro-letter { display: inline-block; animation: introFocus 0.8s both; white-space: pre; }
.intro-line { height: 1px; width: 0; background: #f4a402; animation: introLine 0.8s 0.6s forwards; }

.intro-welcome { margin-top: 16px; font-size: clamp(16px, 3vw, 24px); color: #f9f5f5; animation: introWord 0.6s 0.8s both; }

@keyframes introWord {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
@keyframes introFocus {
  from { opacity: 0; filter: blur(16px); transform: scale(1.25); }
  to { opacity: 1; filter: blur(0); transform: none; }
}
@keyframes introLine {
  to { width: 220px; }
}
`;

const Preloader = () => {
  const [step, setStep] = useState(0);
  const [hide, setHide] = useState(false);
  const [done, setDone] = useState(false);

  // show the next greeting every 300ms, then the name
  useEffect(() => {
    if (step < words.length) {
      const timer = setTimeout(() => setStep(step + 1), 300);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // fade out, then remove the intro
  useEffect(() => {
    const fadeTimer = setTimeout(() => setHide(true), 3100);
    const doneTimer = setTimeout(() => setDone(true), 3600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) {
    return null;
  }

  return (
    <div className={hide ? 'intro intro-hide' : 'intro'}>
      <style>{styles}</style>

      {step < words.length ? (
        <div key={step} className="intro-word">{words[step]}</div>
      ) : (
        <>
          <div>
            {name.split('').map((letter, index) => (
              <span
                key={index}
                className="intro-letter"
                style={{ animationDelay: index * 0.04 + 's' }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div className="intro-line"></div>
          <div className="intro-welcome">Welcome to my Portfolio</div>
        </>
      )}
    </div>
  );
};

export default Preloader;