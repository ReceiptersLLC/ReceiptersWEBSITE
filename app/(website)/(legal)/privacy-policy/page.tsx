'use client';

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import LegalLayout, { Section, P, List } from '@/components/legal/LegalLayout';
import type { PolicyDoc } from './types';
import { en } from './content.en';
import { sw } from './content.sw';
import { fr } from './content.fr';
import { es } from './content.es';
import { de } from './content.de';

const DOCS: Record<string, PolicyDoc> = { en, sw, fr, es, de };

const linkClass = 'font-semibold text-primary underline underline-offset-4';

/** Turns email addresses and the ODPC web address in policy text into links. */
function linkify(text: string): ReactNode[] {
  return text.split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+|www\.odpc\.go\.ke)/g).map((part, i) => {
    if (/@/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className={linkClass}>
          {part}
        </a>
      );
    }
    if (part === 'www.odpc.go.ke') {
      return (
        <a key={i} href="https://www.odpc.go.ke" target="_blank" rel="noopener noreferrer" className={linkClass}>
          {part}
        </a>
      );
    }
    return part;
  });
}

export default function Page() {
  const { t, i18n } = useTranslation('common');
  const lang = (i18n.resolvedLanguage || i18n.language || 'en').slice(0, 2);
  const doc = DOCS[lang] ?? en;

  return (
    <LegalLayout
      title={doc.title}
      meta={doc.effective}
      subtitle={doc.intro}
      sections={doc.sections.map(({ id, title }) => ({ id, title }))}
    >
      {doc.sections.map((section) => (
        <Section key={section.id} id={section.id} title={section.title}>
          {section.blocks.map((block, i) =>
            'p' in block ? <P key={i}>{linkify(block.p)}</P> : <List key={i} items={block.list.map((item) => linkify(item))} />,
          )}
          {section.id === 'rights' && (
            <P>
              <a href="/delete-account" className={linkClass}>
                {t('legal.nav.delete')}
              </a>
            </P>
          )}
        </Section>
      ))}
    </LegalLayout>
  );
}
