import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import GamePage from '@site/src/components/GamePage/GamePage';
import {getGame} from '@site/src/data/games';

const game = getGame('cobblestone-legacy');

export default function CobblestoneLegacy(): ReactNode {
  return (
    <GamePage
      game={game}
      description="Cobblestone Legacy is a rogue-lite sandbox RPG set in a procedurally generated Victorian city. In development, with design docs published here."
    >
      <blockquote>
        <p>From the streets, a legacy rises.</p>
      </blockquote>
      <p>
        Cobblestone Legacy is a sandbox RPG with rogue-lite structure, set in a procedurally generated Victorian city.
        You begin as a young orphan struggling to survive among strangers, and every decision, alliance and betrayal
        writes your story into the city's memory.
      </p>
      <p>
        Every NPC, faction and business follows its own logic and history. NPCs follow daily routines and remember
        your interactions. The narrative is not scripted: it emerges from what you do.
      </p>

      <h2>What is in it</h2>
      <ul>
        <li>
          <strong>Survival.</strong> Hunger, thirst and exhaustion are managed day to day in the city of Grimborough.
        </li>
        <li>
          <strong>Heists and stealth.</strong> Security measures and guard patrols respond to how a robbery is carried
          out.
        </li>
        <li>
          <strong>Factions.</strong> Factions contest the city's neighbourhoods, and helping one can make enemies
          of the others.
        </li>
        <li>
          <strong>A simulated city.</strong> Procedural districts, a dynamic economy, and citizens with memory,
          personality and relationships.
        </li>
      </ul>

      <h2>State of the game</h2>
      <p>
        In development. The designs, mechanics and technical systems in the docs are living documents and change as
        the project matures. The game runs on Godot 4 with custom C++ GDExtensions and a SQLite backend.
      </p>
      <ul>
        <li>
          <Link to="/status">Status board</Link>: feature progress, milestones and recent updates.
        </li>
        <li>
          <Link to="/features">Feature library</Link>: one page per tracked system.
        </li>
        <li>
          <Link to="/docs/cobblestone/roadmap">Roadmap</Link>
        </li>
        <li>
          <Link to="/blog">Devlog</Link>: the posts that follow the build.
        </li>
      </ul>

      <h2>Design docs</h2>
      <ul>
        <li>
          <Link to="/docs/cobblestone/overview">Overview</Link>
        </li>
        <li>
          <Link to="/docs/cobblestone/concept-framework">Concept framework</Link>
        </li>
        <li>
          Systems: <Link to="/docs/cobblestone/systems/dynamic-dialog">dialog</Link>,{' '}
          <Link to="/docs/cobblestone/systems/dynamic-health-vitality">health and vitality</Link>,{' '}
          <Link to="/docs/cobblestone/systems/dynamic-quest-goal-system">quests and goals</Link>,{' '}
          <Link to="/docs/cobblestone/systems/dynamic-rumors">rumors</Link>,{' '}
          <Link to="/docs/cobblestone/systems/economy-manager">economy</Link>,{' '}
          <Link to="/docs/cobblestone/systems/personality-relationships">personality and relationships</Link>,{' '}
          <Link to="/docs/cobblestone/systems/professions">professions</Link>
        </li>
        <li>
          World: <Link to="/docs/cobblestone/world/city-map">city map</Link>
        </li>
        <li>
          Narrative: <Link to="/docs/cobblestone/narrative/grimborough-prologue">Grimborough prologue</Link>
        </li>
      </ul>
    </GamePage>
  );
}
