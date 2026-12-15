import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Lang, UI_COPY } from '../data/mbtiData';
import { EditorialIcon } from './shared/EditorialIcon';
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
          <span>A STUDY OF HOW WE THINK</span>
        </div>
        <div className="yz-cover__body">
          <div className="yz-cover__copy min-w-0">
            <p className="yz-kicker"><span className="yz-kicker__dot" /> {copy.home.eyebrow}</p>
            <h1 tabIndex={-1}>
              {lang === 'en' ? <>Understand<br /><em>how you think.</em></> : copy.home.title}
            </h1>
            <p className="yz-cover__lead">{copy.home.lead}</p>
            <div className="yz-cover__actions">
              <Button variant="primary" className="yz-primary-action" onClick={primaryAction}>
                <span>{primaryLabel}</span><EditorialIcon name="external" size={16} />
              </Button>
              <button type="button" className="yz-text-action" onClick={onBrowseTypes}>
                {copy.home.browse}<EditorialIcon name="external" size={16} />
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
            <div className="yz-specimen__core"><span>16</span><small>WAYS TO<br/>EXPLORE MIND</small></div>
            <span className="yz-specimen__label yz-specimen__label--top">01 / PERCEPTION</span>
            <span className="yz-specimen__label yz-specimen__label--right">02 / JUDGEMENT</span>
            <span className="yz-specimen__label yz-specimen__label--bottom">03 / ATTITUDE</span>
            <span className="yz-specimen__coordinate">FIG. 001 — A STUDY OF THE MIND</span>
          </div>
        </div>
        <div className="yz-cover__foot">
          <span>A PERSONAL EXPLORATION OF COGNITIVE PREFERENCES</span>
          <EditorialIcon name="axis" size={14} />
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
              Explore the type archive <EditorialIcon name="external" size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="yz-institute-cta">
        <div className="min-w-0">
          <span className="yz-kicker">YOUR STUDY BEGINS HERE</span>
          <h2>{lang === 'en' ? <>The first step is<br/><em>paying attention.</em></> : copy.home.title}</h2>
        </div>
        <button type="button" className="yz-cta-circle" onClick={primaryAction} aria-label={primaryLabel}>
          <EditorialIcon name="external" size={16} />
        </button>
      </section>

      <section className="yz-contact">
        <div className="yz-section-index"><span>ABOUT YZ SCHOOL OF MBTI</span><span>EST. / YZ</span></div>
        <div className="yz-contact__body">
          <div className="min-w-0">
            <p className="yz-contact__eyebrow">{copy.about.igPrefix}</p>
            <a href="https://instagram.com/yuqazette" target="_blank" rel="noopener noreferrer" className="break-words">{copy.about.igLabel} <EditorialIcon name="external" size={16} /></a>
          </div>
          <div className="min-w-0">
            <p className="yz-contact__eyebrow">CORRESPONDENCE</p>
            <a href={`mailto:${copy.about.email}`} className="break-all">{copy.about.email}</a>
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
