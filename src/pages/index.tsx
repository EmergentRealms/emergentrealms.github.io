import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import GameCard from '@site/src/components/GameCard/GameCard';
import {games} from '@site/src/data/games';
import {DISCORD_URL, GITHUB_URL, ITCH_URL} from '@site/src/data/site';

import styles from './index.module.css';

type Post = {slug: string; title: string; date: string; description: string};

type Toolkit = {title: string; requires: string; description: string; image: string; to: string; itch: string};

const toolkits: Toolkit[] = [
  {
    title: 'Godot DataViz UI Kit',
    requires: 'GDExtension, Godot 4.x',
    description: 'Charts, tables and graph widgets for Godot, built on one theme engine.',
    image: '/img/DataVis-Toolkit.png',
    to: '/docs/toolkits/godot-dataviz',
    itch: 'https://emergent-realms.itch.io/godot-dataviz-ui',
  },
  {
    title: 'DataWizard SQLite Toolkit',
    requires: 'GDExtension, Godot 4.5+',
    description: 'A multi-threaded SQLite bridge for Godot with WAL mode, schema automation and typed records.',
    image: '/img/datawiz-toolkit.svg',
    to: '/docs/toolkits/godot-datawiz',
    itch: 'https://emergent-realms.itch.io/godot-datawiz',
  },
];

const community = [
  {label: 'Discord', href: DISCORD_URL, note: 'Questions, feedback and playtest talk for both games.'},
  {label: 'GitHub', href: GITHUB_URL, note: 'The studio organisation, including this site.'},
  {label: 'itch.io', href: ITCH_URL, note: 'EMCON Alpha and the Godot toolkits.'},
];

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function ToolkitRow({toolkit}: {toolkit: Toolkit}): ReactNode {
  const image = useBaseUrl(toolkit.image);
  return (
    <li className={styles.toolkit}>
      <img className={styles.toolkitImage} src={image} alt="" loading="lazy" />
      <div>
        <h3 className={styles.rowTitle}>
          <Link to={toolkit.to}>{toolkit.title}</Link>
        </h3>
        <p className={styles.rowMeta}>{toolkit.requires}</p>
        <p className={styles.rowText}>{toolkit.description}</p>
        <p className={styles.rowLinks}>
          <Link to={toolkit.to}>Documentation</Link>
          <Link to={toolkit.itch}>Get it on itch.io</Link>
        </p>
      </div>
    </li>
  );
}

export default function Home(): ReactNode {
  const {posts} = usePluginData('recent-posts') as {posts: Post[]};
  const heroJpg = useBaseUrl('/img/brand/hero-1920.jpg');
  const heroWide = useBaseUrl('/img/brand/hero-1920.webp');
  const heroSmall = useBaseUrl('/img/brand/hero-960.webp');
  return (
    <Layout
      title="Independent game studio"
      description="Emergent Realms Inc. is an independent game studio. Games: EMCON Alpha and Cobblestone Legacy. Also here: Godot toolkits, design docs and the studio devlog."
    >
      <header className={styles.hero}>
        <picture>
          <source type="image/webp" srcSet={`${heroSmall} 960w, ${heroWide} 1920w`} sizes="100vw" />
          <img className={styles.heroArt} src={heroJpg} alt="" width={1920} height={1080} />
        </picture>
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <Heading as="h1" className={styles.heroTitle}>
            Emergent Realms
          </Heading>
          <p className={styles.tagline}>Worlds forged of chaos.</p>
          <p className={styles.heroLead}>
            Emergent Realms Inc. is an independent game studio. We make systemic games, EMCON Alpha and Cobblestone
            Legacy, and publish the Godot toolkits, design docs and devlog that come out of building them.
          </p>
          <div className={styles.heroActions}>
            <Link className="button button--primary button--lg" to="/games">
              See the games
            </Link>
            <Link className={clsx('button button--lg', styles.heroOutline)} to="/blog">
              Read the devlog
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} aria-labelledby="games">
          <div className={styles.sectionHead}>
            <Heading as="h2" id="games" className={styles.sectionTitle}>
              Games
            </Heading>
            <Link to="/games">All games</Link>
          </div>
          <div className={styles.games}>
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="toolkits">
          <div className={styles.sectionHead}>
            <Heading as="h2" id="toolkits" className={styles.sectionTitle}>
              Godot toolkits
            </Heading>
            <Link to="/docs/toolkits">All toolkits</Link>
          </div>
          <p className={styles.sectionLead}>C++ GDExtensions with GDScript APIs, documented on this site.</p>
          <ul className={styles.toolkits}>
            {toolkits.map((toolkit) => (
              <ToolkitRow key={toolkit.to} toolkit={toolkit} />
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="devlog">
          <div className={styles.sectionHead}>
            <Heading as="h2" id="devlog" className={styles.sectionTitle}>
              Devlog
            </Heading>
            <Link to="/blog">All posts</Link>
          </div>
          <ul className={styles.posts}>
            {posts.map((post) => (
              <li key={post.slug} className={styles.post}>
                <time dateTime={post.date} className={styles.postDate}>
                  {formatDate(post.date)}
                </time>
                <div>
                  <h3 className={styles.rowTitle}>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  {post.description && <p className={styles.rowText}>{post.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="community">
          <div className={styles.sectionHead}>
            <Heading as="h2" id="community" className={styles.sectionTitle}>
              Community
            </Heading>
          </div>
          <ul className={styles.community}>
            {community.map((c) => (
              <li key={c.href}>
                <Link to={c.href} className={styles.communityLink}>
                  {c.label}
                </Link>
                <p className={styles.rowText}>{c.note}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}
