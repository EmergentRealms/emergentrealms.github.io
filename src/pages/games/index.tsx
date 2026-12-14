import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import GameCard from '@site/src/components/GameCard/GameCard';
import {games} from '@site/src/data/games';
import styles from './index.module.css';

export default function GamesIndex(): ReactNode {
  return (
    <Layout title="Games" description="Games by Emergent Realms: EMCON Alpha and Cobblestone Legacy.">
      <main className={styles.page}>
        <Heading as="h1" className={styles.title}>
          Games
        </Heading>
        <p className={styles.lead}>
          Two games. EMCON Alpha is in Early Access and plays in the browser. Cobblestone Legacy is in development,
          with its design docs published here.
        </p>
        <div className={styles.grid}>
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </main>
    </Layout>
  );
}
