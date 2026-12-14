import React, {type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {Game} from '@site/src/data/games';
import styles from './GamePage.module.css';

type Props = {
  game: Game;
  /** Page description for search engines and link previews. */
  description: string;
  children: ReactNode;
};

export default function GamePage({game, description, children}: Props): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const hero = useBaseUrl(game.hero);
  const absoluteHero = siteConfig.url + hero;
  const vars = {'--game-accent': game.accent, '--game-surface': game.surface} as CSSProperties;
  return (
    <Layout title={game.title} description={description}>
      <Head>
        <meta property="og:image" content={absoluteHero} />
        <meta name="twitter:image" content={absoluteHero} />
      </Head>
      <main>
        <header className={styles.hero} style={vars}>
          <div className={styles.heroInner}>
            <div className={styles.heroText}>
              <p className={styles.crumb}>
                <Link to="/games">Games</Link>
              </p>
              <h1 className={clsx(styles.title, game.titleFace === 'display' && styles.titleDisplay)}>{game.title}</h1>
              <p className={styles.kind}>{game.kind}</p>
              <p className={styles.status}>{game.status}</p>
              <div className={styles.actions}>
                {game.links.map((l, i) => (
                  <Link key={l.href} className={i === 0 ? styles.primary : styles.secondary} to={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <img className={styles.art} src={hero} alt={game.heroAlt} width={1920} height={1080} />
          </div>
        </header>
        <div className={styles.prose}>{children}</div>
      </main>
    </Layout>
  );
}
