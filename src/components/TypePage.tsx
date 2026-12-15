import { useState } from 'react';
import { Check, HeartHandshake, Link2, Share2 } from 'lucide-react';
import {
  FunctionCode,
  getRankedMatches,
  Lang,
  MbtiCode,
  Temperament,
  UI_COPY,
} from '../data/mbtiData';
import { TypeTab } from '../hooks/useHashRoute';
import { shareOrDownloadTypeCard } from '../utils/exportCard';
import { TypeHeader } from './shared/TypeHeader';
import { Button, TabOption, Tabs } from './ui';
import { TypeOverviewTab } from './TypeOverviewTab';
import { TypeFunctionsTab } from './TypeFunctionsTab';
import { TypeCompatTab } from './TypeCompatTab';

interface TypePageProps {
  lang: Lang;
  code: MbtiCode;
  tab: TypeTab;
  partner?: MbtiCode;
  userResultCode?: MbtiCode | null;
  onChangeTab: (tab: TypeTab, partner?: MbtiCode) => void;
  onSelectType: (code: MbtiCode) => void;
  onSelectTemperamentGroup: (group: Temperament) => void;
  onCheckCompatibility: (code: MbtiCode) => void;
  onOpenFunction: (fnCode: FunctionCode) => void;
  onOpenLearnFn: (fnCode: FunctionCode) => void;
  onReturnToResult: () => void;
}

export function TypePage({
  lang,
  code,
  tab,
  partner,
  userResultCode,
  onChangeTab,
  onSelectType,
  onSelectTemperamentGroup,
  onCheckCompatibility,
  onOpenFunction,
  onOpenLearnFn,
  onReturnToResult,
}: TypePageProps) {
  const copy = UI_COPY[lang];
  const [statusMsg, setStatusMsg] = useState<string>('');

  const defaultPartner: MbtiCode =
    userResultCode && userResultCode !== code
      ? userResultCode
      : (getRankedMatches(code)[0]?.code ?? (code === 'INTJ' ? 'ENFP' : 'INTJ'));

  const resolvedPartner = partner ?? defaultPartner;

  const tabs: readonly TabOption<TypeTab>[] = [
    { id: 'overview', label: copy.profile.tabOverview },
    { id: 'functions', label: copy.profile.tabFunctions },
    { id: 'compat', label: copy.profile.tabCompat },
  ];

  const handleCopyLink = async () => {
    const suffix =
      tab === 'functions'
        ? '-functions'
        : tab === 'compat'
        ? `-compat${partner ? `-${partner.toLowerCase()}` : ''}`
        : '';
    const url = `${window.location.origin}${window.location.pathname}#type-${code.toLowerCase()}${suffix}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg(copy.profile.linkCopied);
    } catch {
      setStatusMsg(url);
    }
  };

  const handleShareCard = async () => {
    const outcome = await shareOrDownloadTypeCard(code, lang);
    setStatusMsg(outcome === 'shared' ? copy.profile.cardShared : copy.profile.cardDownloaded);
  };

  return (
    <article className="space-y-10">
      <TypeHeader
        lang={lang}
        code={code}
        onSelectTemperamentGroup={onSelectTemperamentGroup}
      />

      <div className="space-y-6">
        <Tabs
          tabs={tabs}
          activeId={tab}
          onChange={(nextTab) =>
            onChangeTab(nextTab, nextTab === 'compat' ? partner : undefined)
          }
          ariaLabel={copy.profile.tabsAria}
          panelId={`type-panel-${tab}`}
        />

        <div
          id={`type-panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
        >
          {tab === 'overview' && <TypeOverviewTab lang={lang} code={code} />}

          {tab === 'functions' && (
            <TypeFunctionsTab
              lang={lang}
              code={code}
              onOpenFunction={onOpenFunction}
              onOpenLearnFn={onOpenLearnFn}
            />
          )}

          {tab === 'compat' && (
            <TypeCompatTab
              lang={lang}
              code={code}
              partnerCode={resolvedPartner}
              userResultCode={userResultCode}
              onChangePartner={(nextPartner) => onChangeTab('compat', nextPartner)}
              onSelectType={onSelectType}
              onOpenFunction={onOpenFunction}
            />
          )}
        </div>
      </div>

      {/* Type Page Footer: Share card, Copy link, Check compatibility (#matrix), and Back to my result */}
      <footer className="no-print pt-6 border-t border-ivory/12 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" onClick={handleShareCard}>
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.shareCard}</span>
          </Button>

          <Button variant="secondary" onClick={handleCopyLink}>
            <Link2 className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.copyLink}</span>
          </Button>

          <Button variant="secondary" onClick={() => onCheckCompatibility(code)}>
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>{copy.profile.checkCompatibility}</span>
          </Button>

          {userResultCode && (
            <Button variant="quiet" onClick={onReturnToResult}>
              {copy.profile.backResult} ({userResultCode})
            </Button>
          )}
        </div>

        <p aria-live="polite" className="text-[13px] text-ivory/90 min-h-[1.25rem]">
          {statusMsg && (
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{statusMsg}</span>
            </span>
          )}
        </p>
      </footer>
    </article>
  );
}
