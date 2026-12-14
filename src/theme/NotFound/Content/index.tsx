import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Replaces the stock Docusaurus 404 body.
export default function NotFoundContent(): ReactNode {
  const crest = useBaseUrl('/img/brand/crest-512.png');
  return (
    <main className={styles.page}>
      <img className={styles.crest} src={crest} alt="" width={160} height={160} />
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>There is no page at this address. It may have moved, or the link may be wrong.</p>
      <div className={styles.actions}>
        <Link className="button button--primary" to="/">
          Go to the home page
        </Link>
        <Link className="button button--secondary" to="/games">
          Games
        </Link>
        <Link className="button button--secondary" to="/docs">
          Docs
        </Link>
        <Link className="button button--secondary" to="/blog">
          Devlog
        </Link>
      </div>
    </main>
  );
}
