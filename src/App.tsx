import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { FunctionCode, getRankedMatches, MbtiCode } from './data/mbtiData';
import { buildPlan, computeScores, isAssessmentComplete } from './utils/scoring';
import { usePersistentState } from './hooks/usePersistentState';
import { useHashRoute } from './hooks/useHashRoute';
import { TopNav } from './components/TopNav';
import { EngravedPlate } from './components/EngravedPlate';
import { HomeView } from './components/HomeView';
import { QuizView } from './components/QuizView';
import { MePage } from './components/MePage';
import { TypePage } from './components/TypePage';
import { BrowseTypesView } from './components/BrowseTypesView';
import { FunctionsView } from './components/FunctionsView';
import { CompatibilityView } from './components/CompatibilityView';
import { FunctionSheet } from './components/FunctionSheet';
import { WaveFooter } from './components/WaveFooter';

export default function App() {
  const {
    answers,
    stepIndex,
    lang,
    setLang,
    setStepIndex,
    updateQuizProgress,
    resetQuiz,
  } = usePersistentState();

  const { route, routeKey, navigate } = useHashRoute();
  const [sheetFn, setSheetFn] = useState<FunctionCode | null>(null);
  const [matrixA, setMatrixA] = useState<MbtiCode>('ENTJ');
  const [matrixB, setMatrixB] = useState<MbtiCode>('INTP');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync #pair-<a>-<b> route params into CompatibilityView state
  useEffect(() => {
    if (route.page === 'matrix' && route.typeA && route.typeB) {
      setMatrixA(route.typeA);
      setMatrixB(route.typeB);
    }
  }, [route]);

  const plan = useMemo(() => buildPlan(answers), [answers]);
  const completed = useMemo(() => isAssessmentComplete(answers), [answers]);
  const result = useMemo(
    () => (completed ? computeScores(answers) : null),
    [completed, answers]
  );

  const answeredCount = useMemo(
    () => plan.filter((idx) => answers[idx] > 0).length,
    [plan, answers]
  );
  const hasProgress = answeredCount > 0 && !completed;

  // Never overwrite a finished result by visiting #quiz; redirect #me -> #home when no result exists
  useEffect(() => {
    if (route.page === 'quiz' && completed) {
      navigate({ page: 'me' });
    } else if (route.page === 'me' && !completed) {
      navigate({ page: 'home' });
    }
  }, [route.page, completed, navigate]);

  const effectivePage =
    route.page === 'quiz' && completed
      ? 'me'
      : route.page === 'me' && !completed
      ? 'home'
      : route.page;

  const handleStartFreshQuiz = useCallback(() => {
    resetQuiz();
    navigate({ page: 'quiz' });
  }, [resetQuiz, navigate]);

  const handleOpenTestOrResult = useCallback(() => {
    if (completed) {
      navigate({ page: 'me' });
      return;
    }
    if (hasProgress) {
      const firstUnanswered = plan.findIndex((idx) => answers[idx] === 0);
      setStepIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
    } else {
      setStepIndex(0);
    }
    navigate({ page: 'quiz' });
  }, [completed, hasProgress, plan, answers, setStepIndex, navigate]);

  const handleAnswer = useCallback(
    (questionIdx: number, value: number) => {
      const nextAnswers = [...answers];
      nextAnswers[questionIdx] = value;
      const nextPlan = buildPlan(nextAnswers);

      if (stepIndex < nextPlan.length - 1) {
        updateQuizProgress(nextAnswers, stepIndex + 1);
      } else {
        const computed = computeScores(nextAnswers);
        setMatrixA(computed.code);
        setMatrixB(getRankedMatches(computed.code)[0]?.code ?? 'ENFP');
        updateQuizProgress(nextAnswers, stepIndex);
        navigate({ page: 'me' });
      }
    },
    [answers, stepIndex, updateQuizProgress, navigate]
  );

  const handleRetake = useCallback(() => {
    resetQuiz();
    navigate({ page: 'quiz' });
  }, [resetQuiz, navigate]);

  const handleSelectType = useCallback(
    (code: MbtiCode) => {
      navigate({ page: 'type', code, tab: 'overview' });
    },
    [navigate]
  );

  const handleOpenMatchPair = useCallback(
    (code: MbtiCode, partner: MbtiCode) => {
      navigate({ page: 'type', code, tab: 'compat', partner });
    },
    [navigate]
  );

  const handleCheckCompatibility = useCallback(
    (code: MbtiCode) => {
      setMatrixA(code);
      if (result && result.code !== code) {
        setMatrixB(result.code);
      } else {
        setMatrixB(getRankedMatches(code)[0]?.code ?? (code === 'INTJ' ? 'ENFP' : 'INTJ'));
      }
      navigate({ page: 'matrix' });
    },
    [result, navigate]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="yz-editorial relative min-h-dvh bg-ink text-ivory overflow-x-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_-8%,color-mix(in_srgb,var(--color-amber-gold)_8%,transparent),transparent_72%)]"
        />
        <EngravedPlate lang={lang} prominent={effectivePage === 'home'} />

        <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-3 pb-[calc(32px+env(safe-area-inset-bottom))]">
          <TopNav
            lang={lang}
            route={route}
            hasResult={Boolean(result)}
            onNavigate={navigate}
            onOpenTestOrResult={handleOpenTestOrResult}
            onSetLang={setLang}
          />

          <motion.div
            key={`${effectivePage}-${route.page === 'type' ? route.code : ''}-${effectivePage === 'quiz' ? stepIndex : ''}`}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            data-editorial-page={effectivePage}\n            className="pt-7 sm:pt-12"
          >
            {effectivePage === 'home' && (
              <HomeView
                lang={lang}
                hasResult={Boolean(result)}
                hasProgress={hasProgress}
                answeredCount={answeredCount}
                totalPlanned={plan.length}
                onStartQuiz={handleStartFreshQuiz}
                onResumeQuiz={handleOpenTestOrResult}
                onSeeResult={() => navigate({ page: 'me' })}
                onBrowseTypes={() => navigate({ page: 'types', group: 'ALL' })}
              />
            )}

            {effectivePage === 'quiz' && (
              <QuizView
                lang={lang}
                stepIndex={stepIndex}
                plan={plan}
                answers={answers}
                onAnswer={handleAnswer}
                onJumpToStep={setStepIndex}
                onBack={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                onExitHome={() => navigate({ page: 'home' })}
              />
            )}

            {effectivePage === 'me' && result && (
              <MePage
                lang={lang}
                code={result.code}
                scores={result.scores}
                onSelectType={handleSelectType}
                onOpenMatchPair={handleOpenMatchPair}
                onCheckCompatibility={handleCheckCompatibility}
                onOpenFunction={setSheetFn}
                onRetake={handleRetake}
              />
            )}

            {effectivePage === 'type' && route.page === 'type' && (
              <TypePage
                lang={lang}
                code={route.code}
                tab={route.tab}
                partner={route.partner}
                userResultCode={result?.code ?? null}
                onChangeTab={(nextTab, partner) =>
                  navigate({ page: 'type', code: route.code, tab: nextTab, partner })
                }
                onSelectType={handleSelectType}
                onSelectTemperamentGroup={(group) => navigate({ page: 'types', group })}
                onCheckCompatibility={handleCheckCompatibility}
                onOpenFunction={setSheetFn}
                onOpenLearnFn={(fnCode) => navigate({ page: 'learn', fn: fnCode })}
                onReturnToResult={() => navigate({ page: 'me' })}
              />
            )}

            {effectivePage === 'types' && route.page === 'types' && (
              <BrowseTypesView
                lang={lang}
                userResultCode={result?.code ?? null}
                groupFilter={route.group}
                onSelectGroupFilter={(group) => navigate({ page: 'types', group })}
                onSelectType={handleSelectType}
              />
            )}

            {effectivePage === 'matrix' && (
              <CompatibilityView
                lang={lang}
                typeA={matrixA}
                typeB={matrixB}
                userResultCode={result?.code ?? null}
                onChangeTypeA={setMatrixA}
                onChangeTypeB={setMatrixB}
                onSelectType={handleSelectType}
                onOpenFunction={setSheetFn}
              />
            )}

            {effectivePage === 'learn' && (
              <FunctionsView
                lang={lang}
                highlightedFn={route.page === 'learn' ? route.fn : undefined}
                onSelectType={handleSelectType}
              />
            )}
          </motion.div>

          <footer className="mt-16" data-route={routeKey}>
            <WaveFooter />
          </footer>
        </main>

        <FunctionSheet
          fnCode={sheetFn}
          lang={lang}
          onClose={() => setSheetFn(null)}
          onOpenInLearn={(fnCode) => navigate({ page: 'learn', fn: fnCode })}
        />
      </div>
    </MotionConfig>
  );
}
