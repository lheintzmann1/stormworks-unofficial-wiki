import React from 'react';
import Giscus from '@giscus/react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useColorMode } from '@docusaurus/theme-common';

type GiscusConfig = {
  repo?: string;
  repoId?: string;
  category?: string;
  categoryId?: string;
  mapping?: 'pathname' | 'url' | 'title' | 'og:title' | 'specific' | 'number';
  strict?: '0' | '1';
  reactionsEnabled?: '0' | '1';
  inputPosition?: 'top' | 'bottom';
  lang?: string;
  lightTheme?: string;
  darkTheme?: string;
};

export default function GiscusComments(): React.JSX.Element | null {
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useColorMode();

  const giscus = (siteConfig.customFields?.giscus ?? {}) as GiscusConfig;

  if (!giscus.repo || !giscus.repoId || !giscus.category || !giscus.categoryId) {
    return null;
  }

  if (!giscus.repo.includes('/')) {
    return null;
  }

  const repo = giscus.repo as `${string}/${string}`;

  return (
    <div className="margin-top--xl">
      <Giscus
        repo={repo}
        repoId={giscus.repoId}
        category={giscus.category}
        categoryId={giscus.categoryId}
        mapping={giscus.mapping ?? 'pathname'}
        strict={giscus.strict ?? '0'}
        reactionsEnabled={giscus.reactionsEnabled ?? '1'}
        emitMetadata="0"
        inputPosition={giscus.inputPosition ?? 'top'}
        theme={colorMode === 'dark' ? giscus.darkTheme ?? 'dark' : giscus.lightTheme ?? 'light'}
        lang={giscus.lang ?? 'en'}
        loading="lazy"
      />
    </div>
  );
}
