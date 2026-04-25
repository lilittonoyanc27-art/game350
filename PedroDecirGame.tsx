import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  Smile, 
  Frown, 
  RotateCcw, 
  Sparkles, 
  PartyPopper,
  Trophy,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  id: number;
  subject: string;
  translation: string;
  correct: string;
}

const QUESTIONS: Question[] = [
  { id: 1, subject: "Yo", translation: "Ես ասում եմ", correct: "digo" },
  { id: 2, subject: "Tú", translation: "Դու ասում ես", correct: "dices" },
  { id: 3, subject: "Él", translation: "Նա (ար.) ասում է", correct: "dice" },
  { id: 4, subject: "Ella", translation: "Նա (իգ.) ասում է", correct: "dice" },
  { id: 5, subject: "Nosotros", translation: "Մենք ասում ենք", correct: "decimos" },
  { id: 6, subject: "Ustedes", translation: "Դուք (հոգն.) ասում եք", correct: "dicen" },
  { id: 7, subject: "Ellos", translation: "Նրանք ասում են", correct: "dicen" },
  { id: 8, subject: "Yo (en el pasado)", translation: "Ես ասացի", correct: "dije" },
  { id: 9, subject: "Tú (en el pasado)", translation: "Դու ասացիր", correct: "dijiste" },
  { id: 10, subject: "Nosotros (en el pasado)", translation: "Մենք ասացինք", correct: "dijimos" },
  { id: 11, subject: "Él (en el pasado)", translation: "Նա ասաց", correct: "dijo" },
  { id: 12, subject: "Ellos (en el pasado)", translation: "Նրանք ասացին", correct: "dijeron" },
  { id: 13, subject: "Usted", translation: "Դուք (հարգ.) ասում եք", correct: "dice" },
  { id: 14, subject: "Vosotros", translation: "Դուք (Իսպանիա) ասում եք", correct: "decís" },
  { id: 15, subject: "Yo (en el futuro)", translation: "Ես կասեմ", correct: "diré" }
];

const PedroErnesto = ({ variant }: { variant: 'smile' | 'dance' | 'idle' }) => {
  return (
    <div className="flex gap-8 justify-center items-end h-64">
      {/* Pedro */}
      <motion.div 
        animate={variant === 'dance' ? { 
          x: [0, -20, 20, 0],
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0]
        } : variant === 'smile' ? {
          scale: [1, 1.1, 1]
        } : {}}
        transition={variant === 'dance' ? { duration: 0.5, repeat: Infinity } : { duration: 2, repeat: Infinity }}
        className="relative"
      >
        <div className="w-24 h-32 bg-amber-200 rounded-t-full border-4 border-black relative">
          <div className="absolute top-4 left-4 w-4 h-4 bg-black rounded-full" />
          <div className="absolute top-4 right-4 w-4 h-4 bg-black rounded-full" />
          <motion.div 
            animate={variant === 'smile' ? { height: [8, 20, 8] } : {}}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-4 bg-white border-2 border-black rounded-full flex items-center justify-center overflow-hidden"
          >
             {variant === 'smile' && <div className="w-full h-px bg-black opacity-20" />}
          </motion.div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl">🎩</div>
        </div>
        <div className="text-center font-black uppercase tracking-widest text-[10px] mt-2">Pedro</div>
      </motion.div>

      {/* Ernesto */}
      <motion.div 
        animate={variant === 'dance' ? { 
          x: [0, 20, -20, 0],
          y: [0, -30, 0],
          rotate: [0, -10, 10, 0]
        } : variant === 'smile' ? {
          scale: [1, 1.1, 1]
        } : {}}
        transition={variant === 'dance' ? { duration: 0.5, repeat: Infinity, delay: 0.1 } : { duration: 2, repeat: Infinity, delay: 0.5 }}
        className="relative"
      >
        <div className="w-24 h-32 bg-orange-200 rounded-t-full border-4 border-black relative">
          <div className="absolute top-4 left-4 w-4 h-4 bg-black rounded-full" />
          <div className="absolute top-4 right-4 w-4 h-4 bg-black rounded-full" />
          <motion.div 
            animate={variant === 'smile' ? { height: [8, 20, 8] } : {}}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-4 bg-white border-2 border-black rounded-full flex items-center justify-center overflow-hidden"
          >
             {variant === 'smile' && <div className="w-full h-px bg-black opacity-20" />}
          </motion.div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl">🌵</div>
        </div>
        <div className="text-center font-black uppercase tracking-widest text-[10px] mt-2">Ernesto</div>
      </motion.div>
    </div>
  );
};

export default function DecirGame() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [gameState, setGameState] = useState<'idle' | 'answering' | 'result'>('idle');
  const [variant, setVariant] = useState<'idle' | 'smile' | 'dance'>('idle');
  const [options, setOptions] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<boolean | null>(null);

  const currentQ = QUESTIONS[currentIdx];

  useEffect(() => {
    // Generate options
    const correct = currentQ.correct;
    const others = QUESTIONS
      .map(q => q.correct)
      .filter(c => c !== correct);
    
    const shuffledOthers = others.sort(() => Math.random() - 0.5);
    const selectedOptions = [correct, shuffledOthers[0], shuffledOthers[1]].sort(() => Math.random() - 0.5);
    
    setOptions(selectedOptions);
    setGameState('answering');
    setVariant('idle');
    setFeedback(null);
  }, [currentIdx]);

  const handleSelect = (opt: string) => {
    if (gameState !== 'answering') return;

    const isCorrect = opt === currentQ.correct;
    setFeedback(isCorrect);
    setGameState('result');

    if (isCorrect) {
      setScore(s => s + 1);
      setVariant('smile');
      if (currentIdx === QUESTIONS.length - 1) {
        confetti({ particleCount: 150, spread: 70 });
      }
    } else {
      setVariant('dance');
    }

    setTimeout(() => {
      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(i => i + 1);
      } else {
        setGameState('idle'); // Game end state (reusing idle for simplicity or add finish state)
      }
    }, 2500);
  };

  const restart = () => {
    setCurrentIdx(0);
    setScore(0);
    setGameState('answering');
    setVariant('idle');
  };

  if (currentIdx === QUESTIONS.length - 1 && gameState === 'idle' && score > 0) {
    return (
      <div className="min-h-screen bg-yellow-400 flex flex-col items-center justify-center p-8 space-y-8">
        <Trophy size={120} className="text-white drop-shadow-2xl animate-bounce" />
        <h1 className="text-6xl font-black italic tracking-tighter text-center uppercase">¡FIESTA FINAL!</h1>
        <p className="text-2xl font-bold uppercase tracking-widest text-black/60">Միավորներ: {score} / 15</p>
        <button onClick={restart} className="px-12 py-6 bg-black text-white rounded-full font-black uppercase text-xl shadow-2xl transition-transform active:scale-90">
           Կրկին խաղալ
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#ffecd2] text-slate-900 font-sans selection:bg-black selection:text-white flex flex-col items-center overflow-hidden">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-yellow-400/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-orange-400/20 rounded-full blur-[120px]" />
      </div>

      <header className="w-full max-w-5xl p-8 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shadow-xl">
            <Music size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">El Baile</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Verbo: Decir</p>
          </div>
        </div>
        <div className="px-6 py-2 bg-black text-white rounded-full font-black text-lg shadow-xl flex items-center gap-2">
          <Smile size={18} />
          {score}
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl flex flex-col items-center justify-center p-6 space-y-12 relative z-10">
        
        <PedroErnesto variant={variant} />

        <div className="w-full bg-white rounded-[3rem] p-12 shadow-2xl border-b-[12px] border-slate-100 space-y-12">
          
          <div className="text-center space-y-4">
             <div className="inline-block px-4 py-1.5 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400">
               {currentQ.translation}
             </div>
             <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase">
               {currentQ.subject} ______
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {options.map(opt => (
               <button
                 key={opt}
                 onClick={() => handleSelect(opt)}
                 disabled={gameState !== 'answering'}
                 className={`py-8 px-4 rounded-[2.5rem] border-2 font-black italic text-2xl uppercase transition-all shadow-xl
                   ${gameState === 'result' 
                     ? opt === currentQ.correct 
                       ? 'bg-green-500 border-green-500 text-white scale-105' 
                       : feedback === false && opt === currentQ.correct ? 'bg-green-500/20 border-green-500' : 'bg-slate-50 border-transparent opacity-30'
                     : 'bg-white border-slate-100 hover:border-black hover:bg-black hover:text-white'
                   }
                 `}
               >
                 {opt}
               </button>
             ))}
          </div>

          <AnimatePresence>
            {gameState === 'result' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                {feedback ? (
                  <div className="text-green-500 font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                    <Sparkles /> ¡Muy bien! Pedro y Ernesto están felices
                  </div>
                ) : (
                  <div className="text-rose-500 font-black uppercase tracking-widest text-lg flex items-center justify-center gap-2">
                    <Music /> ¡Ups! ¡Hora de bailar Latino!
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        <div className="flex justify-center gap-2">
           {QUESTIONS.map((_, i) => (
             <div 
               key={i} 
               className={`w-2 h-2 rounded-full transition-all ${i === currentIdx ? 'w-8 bg-black' : i < currentIdx ? 'bg-green-500' : 'bg-slate-200'}`} 
             />
           ))}
        </div>

      </main>

      <footer className="p-8 text-center opacity-20 select-none">
         <p className="text-[10px] font-black uppercase tracking-[1em]">Pedro & Ernesto Decir Challenge v1.0</p>
      </footer>

    </div>
  );
}
