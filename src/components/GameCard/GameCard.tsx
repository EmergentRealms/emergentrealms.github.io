import React, {type CSSProperties, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type {Game} from '@site/src/data/games';
import styles from './GameCard.module.css';

export default function GameCard({game}: {game: Game}): ReactNode {
  const hero = useBaseUrl(game.hero);
  const vars = {'--game-accent': game.accent, '--game-surface': game.surface} as CSSProperties;
  return (
    <article className={styles.card} style={vars}>
      <Link to={game.to} className={styles.art} aria-label={`${game.title}: game page`}>
        <img src={hero} alt={game.heroAlt} width={1920} height={1080} loading="lazy" />
      </Link>
      <div className={styles.body}>
        <h3 className={clsx(styles.title, game.titleFace === 'display' && styles.titleDisplay)}>
          <Link to={game.to}>{game.title}</Link>
        </h3>
        <p className={styles.kind}>{game.kind}</p>
        <p className={styles.status}>{game.status}</p>
        <p className={styles.summary}>{game.summary}</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to={game.to}>
            About {game.title}
          </Link>
          {game.links.slice(0, 1).map((l) => (
            <Link key={l.href} className={styles.secondary} to={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
