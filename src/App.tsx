import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  getRankedMatches,
  Lang,
  MbtiCode,
  QUESTIONS,
  SLUG_TO_TEMPERAMENT,
  Temperament,
  TEMPERAMENT_SLUGS,
  TYPES,
} from './data/mbtiData';
import { buildPlan, computeScores, isAssessmentComplete } from './utils/scoring';
import { Screen, TopNav } from './components/TopNav';
import { EngravedPlate } from './components/EngravedPlate';
import { HomeView } from './components/HomeView';
import { QuizView } from './components/QuizView';
import { TypeProfileView } from './components/TypeProfileView';
import { BrowseTypesView } from './components/BrowseTypesView';
import { FunctionsView } from './components/FunctionsView';
import { CompatibilityView } from './components/CompatibilityView';
import { WaveFooter } from './components/WaveFooter';

interface RouteState {
  screen: Screen;
  typeCode: MbtiCode;
  browseGroup: 'ALL' | Temperament;
}

function readInitialRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { screen: 'home', typeCode: 'INTJ', browseGroup: 'ALL' };
  }
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();

  if (hash.startsWith('type-')) {
    const candidate = hash.slice(5).toUpperCase() as MbtiCode;
    if (candidate in TYPES) {
      return { screen: 'type', typeCode: candidate, browseGroup: 'ALL' };
    }
  }
  if (hash.startsWith('type=')) {
    const candidate = hash.slice(5).toUpperCase() as MbtiCode;
    if (candidate in TYPES) {
      return { screen: 'type', typeCode: candidate, browseGroup: 'ALL' };
    }
  }
  if (hash === 'browse' || hash === 'types-all' || hash === 'types') {
    return { screen: 'browse', typeCode: 'INTJ', browseGroup: 'ALL' };
  }
  if (hash.startsWith('types-')) {
    const slug = hash.slice(6);
    const matched = SLUG_TO_TEMPERAMENT[slug];
    if (matched) {
      return { screen: 'browse', typeCode: 'INTJ', browseGroup: matched };
    }
  }
  if (hash === 'functions') {
    return { screen: 'functions', typeCode: 'INTJ', browseGroup: 'ALL' };
  }
  if (hash === 'compatibility' || hash === 'compare') {
    return { screen: 'compatibility', typeCode: 'INTJ', browseGroup: 'ALL' };
  }
  return { screen: 'home', typeCode: 'INTJ', browseGroup: 'ALL' };
}

export default function App() {
  const initialRoute = useMemo(() => readInitialRoute(), []);

  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>(initialRoute.screen);
  const [answers, setAnswers] = useState<number[]>(() => Array(QUESTIONS.length).fill(0));
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [selectedType, setSelectedType] = useState<MbtiCode>(initialRoute.typeCode);
  const [browseGroup, setBrowseGroup] = useState<'ALL' | Temperament>(initialRoute.browseGroup);
  const [compareA, setCompareA] = useState<MbtiCode>('ENTJ');
  const [compareB, setCompareB] = useState<MbtiCode>('INTP');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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

  const navigate = useCallback(
    (nextScreen: Screen) => {
      setScreen(nextScreen);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (nextScreen === 'home') {
          history.replaceState(null, '', window.location.pathname);
        } else if (nextScreen === 'browse') {
          const hash =
            browseGroup === 'ALL' ? '#browse' : `#types-${TEMPERAMENT_SLUGS[browseGroup]}`;
          history.replaceState(null, '', hash);
        } else if (nextScreen === 'functions' || nextScreen === 'compatibility') {
          history.replaceState(null, '', `#${nextScreen}`);
        }
      }
    },
    [browseGroup]
  );

  const handleStartQuiz = useCallback(() => {
    setAnswers(Array(QUESTIONS.length).fill(0));
    setStepIndex(0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResumeQuiz = useCallback(() => {
    const firstUnanswered = plan.findIndex((idx) => answers[idx] === 0);
    setStepIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [plan, answers]);

  const handleAnswer = useCallback(
    (questionIdx: number, value: number) => {
      const nextAnswers = [...answers];
      nextAnswers[questionIdx] = value;
      setAnswers(nextAnswers);

      const nextPlan = buildPlan(nextAnswers);
      if (stepIndex < nextPlan.length - 1) {
        setStepIndex(stepIndex + 1);
      } else {
        const computed = computeScores(nextAnswers);
        setSelectedType(computed.code);
        setCompareA(computed.code);
        setScreen('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [answers, stepIndex]
  );

  const handleSelectType = useCallback((code: MbtiCode) => {
    setSelectedType(code);
    setScreen('type');
    if (typeof window !== 'undefined') {
      history.replaceState(null, '', `#type-${code.toLowerCase()}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectBrowseGroup = useCallback(
    (group: 'ALL' | Temperament, shouldScroll = false) => {
      setBrowseGroup(group);
      setScreen('browse');
      if (typeof window !== 'undefined') {
        const hash = group === 'ALL' ? '#browse' : `#types-${TEMPERAMENT_SLUGS[group]}`;
        history.replaceState(null, '', hash);
        if (shouldScroll) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    []
  );

  const handleCompareType = useCallback(
    (code: MbtiCode) => {
      setCompareA(code);
      if (result && result.code !== code) {
        setCompareB(result.code);
      } else {
        const topMatch = getRankedMatches(code)[0]?.code;
        setCompareB(topMatch ?? (code === 'INTJ' ? 'ENFP' : 'INTJ'));
      }
      navigate('compatibility');
    },
    [result, navigate]
  );

  const handleComparePair = useCallback(
    (a: MbtiCode, b: MbtiCode) => {
      setCompareA(a);
      setCompareB(b);
      navigate('compatibility');
    },
    [navigate]
  );

  useEffect(() => {
    const onHashChange = () => {
      const route = readInitialRoute();
      setSelectedType(route.typeCode);
      setBrowseGroup(route.browseGroup);
      setScreen(route.screen);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-ink text-ivory overflow-x-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_-8%,color-mix(in_srgb,var(--color-amber-gold)_8%,transparent),transparent_72%)]"
        />
        <EngravedPlate lang={lang} prominent={screen === 'home'} />

        <main
          className={`relative z-10 max-w-3xl lg:max-w-4xl mx-auto px-4 sm:px-6 pt-2 ${
            screen === 'quiz'
              ? 'pb-8'
              : 'pb-[calc(100px+env(safe-area-inset-bottom))] md:pb-8'
          }`}
        >
          <TopNav
            lang={lang}
            screen={screen}
            hasResult={Boolean(result)}
            onNavigate={navigate}
            onStartQuiz={hasProgress ? handleResumeQuiz : handleStartQuiz}
            onSetLang={setLang}
          />

          <motion.div
            key={`${screen}-${screen === 'type' ? selectedType : ''}-${screen === 'quiz' ? stepIndex : ''}`}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 sm:pt-12"
          >
            {screen === 'home' && (
              <HomeView
                lang={lang}
                hasProgress={hasProgress}
                answeredCount={answeredCount}
                totalPlanned={plan.length}
                onStartQuiz={handleStartQuiz}
                onResumeQuiz={handleResumeQuiz}
                onNavigate={navigate}
              />
            )}

            {screen === 'quiz' && (
              <QuizView
                lang={lang}
                stepIndex={stepIndex}
                plan={plan}
                answers={answers}
                onAnswer={handleAnswer}
                onJumpToStep={setStepIndex}
                onBack={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                onExitHome={() => navigate('home')}
              />
            )}

            {screen === 'result' && result && (
              <TypeProfileView
                lang={lang}
                code={result.code}
                scores={result.scores}
                onSelectType={handleSelectType}
                onBrowseAll={() => handleSelectBrowseGroup('ALL', true)}
                onSelectTemperamentGroup={(group) => handleSelectBrowseGroup(group, true)}
                onCompareType={handleCompareType}
                onComparePair={handleComparePair}
                onRetake={handleStartQuiz}
              />
            )}

            {screen === 'type' && (
              <TypeProfileView
                lang={lang}
                code={selectedType}
                userResultCode={result?.code ?? null}
                onSelectType={handleSelectType}
                onBrowseAll={() => handleSelectBrowseGroup('ALL', true)}
                onSelectTemperamentGroup={(group) => handleSelectBrowseGroup(group, true)}
                onCompareType={handleCompareType}
                onComparePair={handleComparePair}
                onRetake={handleStartQuiz}
                onReturnToResult={() => navigate('result')}
              />
            )}

            {screen === 'browse' && (
              <BrowseTypesView
                lang={lang}
                userResultCode={result?.code ?? null}
                groupFilter={browseGroup}
                onSelectGroupFilter={(group) => handleSelectBrowseGroup(group, false)}
                onSelectType={handleSelectType}
              />
            )}

            {screen === 'functions' && (
              <FunctionsView lang={lang} onSelectType={handleSelectType} />
            )}

            {screen === 'compatibility' && (
              <CompatibilityView
                lang={lang}
                typeA={compareA}
                typeB={compareB}
                userResultCode={result?.code ?? null}
                onChangeTypeA={setCompareA}
                onChangeTypeB={setCompareB}
                onSelectType={handleSelectType}
              />
            )}
          </motion.div>

          <footer className="mt-10">
            <WaveFooter />
          </footer>
        </main>
      </div>
    </MotionConfig>
  );
}
