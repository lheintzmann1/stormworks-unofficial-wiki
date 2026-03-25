import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Reading
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/contributing">
            Contribute
          </Link>
        </div>
      </div>
    </header>
  );
}

function QuickStart(): ReactNode {
  return (
    <section className={styles.quickStart}>
      <div className="container">
        <div className="row">
          <div className="col col--4">
            <article className={styles.card}>
              <Heading as="h3">Read by Topic</Heading>
              <p>Start from practical guides for power systems and logic basics.</p>
              <Link to="/docs/systems/power-and-electrics">Browse game systems →</Link>
            </article>
          </div>
          <div className="col col--4">
            <article className={styles.card}>
              <Heading as="h3">Use Search</Heading>
              <p>Use built-in local search in the navbar to quickly find mechanics and troubleshooting tips.</p>
            </article>
          </div>
          <div className="col col--4">
            <article className={styles.card}>
              <Heading as="h3">Write with MDX</Heading>
              <p>Create rich wiki pages with Markdown + React components.</p>
              <Link to="/docs/writing-with-mdx">MDX guide →</Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Community-maintained knowledge base for Stormworks: Build and Rescue.">
      <HomepageHeader />
      <main>
        <QuickStart />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
