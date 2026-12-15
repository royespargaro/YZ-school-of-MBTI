import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, Copy, MoveUpRight } from 'lucide-react';
import { Lang, UI_COPY } from '../data/mbtiData';
import { Button } from './ui';

interface HomeViewProps {
  lang: Lang;
  hasResult: boolean;
  hasProgress: boolean;
  answeredCount: number;
  totalPlanned: number;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
  onSeeResult: () => void;
  onBrowseTypes: () => void;
}

export function HomeView({
  lang, hasResult, hasProgress, answeredCount, totalPlanned,
  onStartQuiz, onResumeQuiz, onSeeResult, onBrowseTypes,
}: HomeViewProps) {
  const copy = UI_COPY[lang];
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(copy.about.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch { setEmailCopied(false); }
  };

  const primaryAction = hasResult ? onSeeResult : hasProgress ? onResumeQuiz : onStartQuiz;
  const primaryLabel = hasResult
    ? copy.home.seeResult
    : hasProgress
      ? `${copy.home.resume}  ${answeredCount.toString().padStart(2, '0')} / ${totalPlanned.toString().padStart(2, '0')}`
      : copy.home.start;

  return (
    <div className="yz-institute-home">
      <section className="yz-cover">
        <div className="yz-cover__meta">
          <span>YZ / INSTITUTE FOR HUMAN COGNITION</span>
          <span>FIELD NOTES · VOL. 01 — 16</span>
        </div>
        <div className="yz-cover__body">
          <div className="yz-cover__copy">
            <p className="yz-kicker"><span className="yz-kicker__dot" /> {copy.home.eyebrow}</p>
            <h1 tabIndex={-1}>
              {lang === 'en' ? <>Understand<br /><em>how you think.</em></> : copy.home.title}
            </h1>
            <p className="yz-cover__lead">{copy.home.lead}</p>
            <div className="yz-cover__actions">
              <Button variant="primary" className="yz-primary-action" onClick={primaryAction}>
                <span>{primaryLabel}</span><ArrowRight size={17} aria-hidden="true" />
              </Button>
              <button type="button" className="yz-text-action" onClick={onBrowseTypes}>
                {copy.home.browse}<MoveUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="yz-specimen" aria-label="Abstract cognitive instrument illustration">
            <div className="yz-specimen__ring yz-specimen__ring--one" />
            <div className="yz-specimen__ring yz-specimen__ring--two" />
            <div className="yz-specimen__ring yz-specimen__ring--three" />
            <div className="yz-specimen__axis yz-specimen__axis--h" />
            <div className="yz-specimen__axis yz-specimen__axis--v" />
            <div className="yz-specimen__cross yz-specimen__cross--a" />
            <div className="yz-specimen__cross yz-specimen__cross--b" />
            <div className="yz-specimen__core"><span>YZ</span><small>COGNITIVE<br/>STUDIES</small></div>
            <span className="yz-specimen__label yz-specimen__label--top">01 / PERCEPTION</span>
            <span className="yz-specimen__label yz-specimen__label--right">02 / JUDGEMENT</span>
            <span className="yz-specimen__label yz-specimen__label--bottom">03 / ATTITUDE</span>
            <span className="yz-specimen__coordinate">FIG. 001 — A STUDY OF THE MIND</span>
          </div>
        </div>
        <div className="yz-cover__foot">
          <span>AN INTRODUCTION TO YOUR COGNITIVE PREFERENCES</span>
          <ArrowDownRight size={18} strokeWidth={1.2} />
        </div>
      </section>

      <section className="yz-principles" aria-label={copy.home.benefitsAria}>
        {copy.home.benefits.map((benefit, index) => (
          <article className="yz-principle" key={benefit}>
            <span className="yz-principle__index">0{index + 1}</span>
            <p>{benefit}</p>
          </article>
        ))}
      </section>

      <section className="yz-method">
        <div className="yz-section-index"><span>THE APPROACH</span><span>01 — 03</span></div>
        <div className="yz-method__grid">
          <h2>{lang === 'en' ? <>A language for<br/><em>self-understanding.</em></> : copy.about.heading}</h2>
          <div className="yz-method__text">
            <p>{copy.about.p1}</p>
            <p>{copy.about.p2}</p>
            <button type="button" className="yz-inline-link" onClick={onBrowseTypes}>
              Explore the type archive <MoveUpRight size={14}/>
            </button>
          </div>
        </div>
      </section>

      <section className="yz-institute-cta">
        <div>
          <span className="yz-kicker">YOUR STUDY BEGINS HERE</span>
          <h2>{lang === 'en' ? <>The first step is<br/><em>paying attention.</em></> : copy.home.title}</h2>
        </div>
        <button type="button" className="yz-cta-circle" onClick={primaryAction} aria-label={primaryLabel}>
          <ArrowRight size={26} strokeWidth={1.2}/>
        </button>
      </section>

      <section className="yz-contact">
        <div className="yz-section-index"><span>ABOUT THE INSTITUTE</span><span>EST. / YZ</span></div>
        <div className="yz-contact__body">
          <div>
            <p className="yz-contact__eyebrow">{copy.about.igPrefix}</p>
            <a href="https://instagram.com/yuqazette" target="_blank" rel="noopener noreferrer">{copy.about.igLabel} <MoveUpRight size={13}/></a>
          </div>
          <div>
            <p className="yz-contact__eyebrow">CORRESPONDENCE</p>
            <a href={`mailto:${copy.about.email}`}>{copy.about.email}</a>
            <button type="button" onClick={handleCopyEmail} className="yz-copy-email">
              {emailCopied ? <Check size={13}/> : <Copy size={13}/>}
              {emailCopied ? copy.about.emailCopied : copy.about.copyEmail}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
