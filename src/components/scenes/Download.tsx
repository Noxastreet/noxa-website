import Image from 'next/image';
import { AppleLogo } from '@phosphor-icons/react/dist/csr/AppleLogo';
import { AndroidLogo } from '@phosphor-icons/react/dist/csr/AndroidLogo';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import type { Locale } from '@/i18n/landing-copy';
import { APP_STORE_URL, playLinks } from '@/lib/appDistribution';
import { copy } from './content';

type Props = { locale: Locale };

export function StoreLink({ locale, className = 'cta', compact = false }: Props & {
  className?: string;
  compact?: boolean;
}) {
  const label = copy[locale].download;
  return (
    <a className={'store-link ' + className} href={APP_STORE_URL} rel="noreferrer" aria-label={label}>
      <AppleLogo weight="fill" aria-hidden="true"/>
      {compact ? 'App Store' : label}
      {!compact && <ArrowUpRight weight="bold" aria-hidden="true"/>}
    </a>
  );
}

export function AndroidSteps({ locale }: Props) {
  const t = copy[locale];
  return (
    <>
      <div className="kicker android-label"><AndroidLogo weight="fill" aria-hidden="true"/>{t.android}</div>
      <h2>{t.betaTitle}</h2>
      <div className="steps">
        <p>{t.androidHint}</p>
        <ol>
          {playLinks.map((href, i) =>
            <li key={href}>
              <a className="link" href={href} target="_blank" rel="noopener noreferrer">
                <span>{t.androidSteps[i]}</span><ArrowUpRight weight="bold" aria-hidden="true"/>
              </a>
            </li>
          )}
        </ol>
      </div>
    </>
  );
}

// Preserve older /app#beta links while exposing both platforms without a device picker.
export function Downloads({ locale }: Props) {
  const t = copy[locale];
  return (
    <section className="nx-download" aria-label="NOXA · iPhone & Android" id="beta">
      <div className="ios-download" id="download">
        <div className="app-identity">
          <Image unoptimized src="/icon.png" alt="" width={64} height={64}/>
          <div><strong>NOXA</strong><p>{t.free}</p></div>
        </div>
        <h2>{t.installTitle}</h2>
        <p>{t.installText}</p>
        <StoreLink locale={locale}/>
        <div className="scan-app">
          <a href={APP_STORE_URL} aria-label={t.download} rel="noreferrer">
            <Image unoptimized src="/brand/noxa-app-store.svg" alt="" width={111} height={111}/>
          </a>
          <p>{t.scan}</p>
        </div>
      </div>
      <div className="android-download" id="android"><AndroidSteps locale={locale}/></div>
    </section>
  );
}
