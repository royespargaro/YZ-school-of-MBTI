import { useState } from 'react';
import { Check, HeartHandshake, Link2, Share2 } from 'lucide-react';
import {
  FunctionCode,
  Lang,
  MbtiCode,
  Temperament,
  UI_COPY,
} from '../data/mbtiData';
import { TypeTab } from '../hooks/useHashRoute';
import { ShareCardModal } from './ShareCardModal';
import { TypeHeader } from './shared/TypeHeader';
import { Button, TabOption, Tabs } from './ui';
import { TypeOverviewTab } from './TypeOverviewTab';
import { TypeFunctionsTab } from './TypeFunctionsTab';

interface TypePageProps {
  lang: Lang;
  code: MbtiCode;
  tab: TypeTab;
  onChangeTab: (tab: TypeTab) => void;
  userResultCode?: MbtiCode | null;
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
  onChangeTab,
  userResultCode,
  onSelectTemperamentGroup,
  onCheckCompatibility,
  onOpenFunction,
  onOpenLearnFn,
  onReturnToResult,
}: TypePageProps) {
  const copy = UI_COPY[lang];
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [shareOpen, setShareOpen] = useState<boolean>(false);

  const tabs: readonly TabOption<TypeTab>[] = [
    { id: 'overview', label: copy.profile.tabOverview },
    { id: 'functions', label: copy.profile.tabFunctions },
  ];

  const handleCopyLink = async () => {
    const suffix =
      tab === 'functions' ? '-functions' : '';
    const url = `${window.location.origin}${window.location.pathname}#type-${code.toLowerCase()}${suffix}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatusMsg(copy.profile.linkCopied);
    } catch {
      setStatusMsg(url);
    }
  };

  const handleShareCard = () => {
    setShareOpen(true);
  };

  return (
    <article className="space-y-7 sm:space-y-10">
      <TypeHeader
        lang={lang}
        code={code}
        onSelectTemperamentGroup={onSelectTemperamentGroup}
      />

      <div className="space-y-6">
        <Tabs
          tabs={tabs}
          activeId={tab}
          onChange={onChangeTab}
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

        </div>
      </div>

      {/* Type Page Footer: Share card, Copy link, Check compatibility (#matrix), and Back to my result */}
      <footer className="no-print pt-6 border-t border-ivory/12 space-y-3">
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2">
          <Button variant="primary" className="w-full sm:w-auto" onClick={handleShareCard}>
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.profile.shareCard}</span>
          </Button>

          <Button variant="secondary" className="w-full sm:w-auto" onClick={handleCopyLink}>
            <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.profile.copyLink}</span>
          </Button>

          <Button variant="secondary" className="w-full sm:w-auto" onClick={() => onCheckCompatibility(code)}>
            <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.profile.checkCompatibility}</span>
          </Button>

          {userResultCode && (
            <Button variant="quiet" className="w-full sm:w-auto" onClick={onReturnToResult}>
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

      <ShareCardModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        code={code}
        lang={lang}
      />
    </article>
  );
}
