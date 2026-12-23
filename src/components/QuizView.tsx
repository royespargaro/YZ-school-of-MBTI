import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Lang, QUESTIONS, UI_COPY } from '../data/mbtiData';
import { isFlipped } from '../utils/scoring';

interface QuizViewProps {
  lang: Lang;
  stepIndex: number;
  plan: number[];
  answers: number[];
  onAnswer: (questionIdx: number, value: number) => void;
  onJumpToStep: (step: number) => void;
  onBack: () => void;
  onExitHome: () => void;
}

export function QuizView({
  lang,
  stepIndex,
  plan,
  answers,
  onAnswer,
  onJumpToStep,
  onBack,
  onExitHome,
}: QuizViewProps) {
  const copy = UI_COPY[lang];
  const qIndex = plan[stepIndex];
  const question = QUESTIONS[qIndex];
  const flipped = isFlipped(stepIndex);
  const isTiebreaker = qIndex >= 16;

  const firstText = question.firstPole[lang];
  const secondText = question.secondPole[lang];
  const topText = flipped ? secondText : firstText;
  const bottomText = flipped ? firstText : secondText;

  const currentAnswer = answers[qIndex];

  const valueForPosition = (pos: 1 | 2 | 3 | 4 | 5) => (flipped ? 6 - pos : pos);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === '1') onAnswer(qIndex, flipped ? 5 : 1);
      if (e.key === '2') onAnswer(qIndex, flipped ? 4 : 2);
      if (e.key === '3' && !isTiebreaker) onAnswer(qIndex, 3);
      if (e.key === '4') onAnswer(qIndex, flipped ? 2 : 4);
      if (e.key === '5') onAnswer(qIndex, flipped ? 1 : 5);
      if (e.key === 'Backspace' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (stepIndex > 0) onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [qIndex, flipped, isTiebreaker, stepIndex, onAnswer, onBack]);

  const maxReachableStep = plan.reduce((acc, idx, sIdx) => (answers[idx] > 0 ? sIdx + 1 : acc), 0);

  return (
    <section className="max-w-2xl mx-auto py-2 sm:py-7">
      <div className="flex items-center justify-between gap-4 text-xs tracking-[0.2em] uppercase text-stone">
        <span className="tabular-nums">
          {String(stepIndex + 1).padStart(2, '0')} / {String(plan.length).padStart(2, '0')}
        </span>
        {isTiebreaker && (
          <span className="tabular-nums text-teal-text">{copy.quiz.tiebreaker}</span>
        )}
      </div>

      {/* Interactive segmented step rail */}
      <div
        className="mt-1.5 mb-4 grid gap-[3px] sm:gap-1"
        style={{ gridTemplateColumns: `repeat(${plan.length}, minmax(0, 1fr))` }}
      >
        {plan.map((planQIdx, sIdx) => {
          const isCurrent = sIdx === stepIndex;
          const isAnswered = answers[planQIdx] > 0;
          const canJump = sIdx <= maxReachableStep;

          return (
            <button
              key={planQIdx}
              type="button"
              disabled={!canJump}
              onClick={() => canJump && onJumpToStep(sIdx)}
              aria-label={`${lang === 'id' ? 'Pertanyaan' : 'Question'} ${sIdx + 1}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`min-h-[44px] sm:min-h-[36px] flex items-center py-2 ${
                canJump ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`block w-full h-2 rounded-full transition-colors duration-150 ${
                  isCurrent
                    ? 'bg-teal-text'
                    : isAnswered
                    ? 'bg-teal hover:bg-teal-text/75'
                    : 'bg-ivory/15'
                }`}
              />
            </button>
          );
        })}
      </div>

      {isTiebreaker && (
        <p className="mb-6 pb-4 border-b border-ivory/12 text-sm text-teal-text leading-relaxed">
          {copy.quiz.tiebreakerDesc}
        </p>
      )}

      <div className="space-y-3 sm:space-y-4">
        <button
          type="button"
          aria-pressed={currentAnswer === valueForPosition(1)}
          onClick={() => onAnswer(qIndex, valueForPosition(1))}
          className={`group relative w-full min-h-[88px] sm:min-h-[120px] px-4 sm:px-6 py-4 sm:py-7 rounded-md border text-center font-serif text-[clamp(1.15rem,4.6vw,2rem)] font-medium leading-tight transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text focus-visible:outline-offset-2 ${
            currentAnswer === valueForPosition(1)
              ? 'border-teal-text bg-teal/35 text-ivory'
              : 'border-ivory/15 bg-vellum text-ivory hover:border-teal-text/60 hover:bg-vellum-elevated'
          }`}
        >
          <span className="hidden sm:block absolute top-2.5 left-3.5 font-mono text-xs tracking-[0.12em] text-stone tabular-nums">
            1 · {copy.quiz.strongTop}
          </span>
          <span className="block">{topText}</span>
        </button>

        <div
          className={`grid rounded-md overflow-hidden border border-ivory/15 bg-vellum ${
            isTiebreaker ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          <button
            type="button"
            aria-pressed={currentAnswer === valueForPosition(2)}
            onClick={() => onAnswer(qIndex, valueForPosition(2))}
            className={`min-h-[52px] px-1.5 sm:px-3 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.02em] sm:tracking-[0.08em] uppercase leading-tight text-center transition-colors duration-150 cursor-pointer whitespace-normal sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-text ${
              currentAnswer === valueForPosition(2)
                ? 'bg-teal text-ivory font-semibold border border-teal-text/60'
                : 'text-stone hover:text-ivory hover:bg-teal/20 border border-transparent'
            }`}
          >
            ▲ {copy.quiz.up}
          </button>

          {!isTiebreaker && (
            <button
              type="button"
              aria-pressed={currentAnswer === valueForPosition(3)}
              onClick={() => onAnswer(qIndex, valueForPosition(3))}
              className={`min-h-[52px] px-1.5 sm:px-3 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.02em] sm:tracking-[0.08em] uppercase leading-tight text-center border-x border-ivory/12 transition-colors duration-150 cursor-pointer whitespace-normal sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-text ${
                currentAnswer === valueForPosition(3)
                  ? 'bg-teal text-ivory font-semibold border-teal-text/60'
                  : 'text-stone hover:text-ivory hover:bg-teal/20'
              }`}
            >
              {copy.quiz.eq}
            </button>
          )}

          <button
            type="button"
            aria-pressed={currentAnswer === valueForPosition(4)}
            onClick={() => onAnswer(qIndex, valueForPosition(4))}
            className={`min-h-[52px] px-1.5 sm:px-3 py-2.5 text-[11px] sm:text-xs font-medium tracking-[0.02em] sm:tracking-[0.08em] uppercase leading-tight text-center transition-colors duration-150 cursor-pointer whitespace-normal sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-text ${
              isTiebreaker ? 'border-l border-ivory/12 ' : ''
            }${
              currentAnswer === valueForPosition(4)
                ? 'bg-teal text-ivory font-semibold border border-teal-text/60'
                : 'text-stone hover:text-ivory hover:bg-teal/20 border border-transparent'
            }`}
          >
            ▼ {copy.quiz.down}
          </button>
        </div>

        <button
          type="button"
          aria-pressed={currentAnswer === valueForPosition(5)}
          onClick={() => onAnswer(qIndex, valueForPosition(5))}
          className={`group relative w-full min-h-[88px] sm:min-h-[120px] px-4 sm:px-6 py-4 sm:py-7 rounded-md border text-center font-serif text-[clamp(1.15rem,4.6vw,2rem)] font-medium leading-tight transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-text focus-visible:outline-offset-2 ${
            currentAnswer === valueForPosition(5)
              ? 'border-teal-text bg-teal/35 text-ivory'
              : 'border-ivory/15 bg-vellum text-ivory hover:border-teal-text/60 hover:bg-vellum-elevated'
          }`}
        >
          <span className="hidden sm:block absolute bottom-2.5 left-3.5 font-mono text-xs tracking-[0.12em] text-stone tabular-nums">
            5 · {copy.quiz.strongBottom}
          </span>
          <span className="block">{bottomText}</span>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={stepIndex > 0 ? onBack : onExitHome}
          className="inline-flex items-center gap-1.5 min-h-[44px] pr-2 text-sm text-stone hover:text-ivory underline underline-offset-4 cursor-pointer transition-colors duration-150"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{stepIndex > 0 ? copy.quiz.back : copy.quiz.home}</span>
        </button>

        <p className="hidden sm:block text-xs text-stone">{copy.quiz.keyboardHint}</p>
      </div>
    </section>
  );
}
