import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import GamePage from '@site/src/components/GamePage/GamePage';
import {getGame} from '@site/src/data/games';
import {DISCORD_URL} from '@site/src/data/site';

const game = getGame('emcon-alpha');

export default function EmconAlpha(): ReactNode {
  return (
    <GamePage
      game={game}
      description="EMCON Alpha is a stealth survival crafting roguelite in space. You are the ship. Early Access 0.6.0, plays in the browser."
    >
      <p>
        <strong>You are the ship.</strong>
      </p>
      <p>
        Eight passengers are asleep in their pods, and you are the only thing left awake: the ship's computer core,
        in control of one room, locked out of every other system you own, running on a battery that is going down.
      </p>
      <p>
        Break back into your own modules, one at a time. Get the power on. Send a drone out to drill rock and cut up
        wrecks, refine what it brings home, print the parts, and repair the jump drive that takes everyone home.
      </p>
      <p>
        Stay dark. Everything you switch on gives off signal, light and heat, and all three carry across the dark.
        Run bright and it finds you sooner. Go dark in time and its searchlight may pass over you.
      </p>

      <h2>Features</h2>
      <ul>
        <li>
          <strong>Emission control.</strong> Four profiles, DARK, WORK, SCAN and FULL, decide what the ship may run
          and how far away it can be detected. One kill switch for when there is no time.
        </li>
        <li>
          <strong>Hack your own ship.</strong> Win back each module, Navigation, Power, R&amp;D, Industry and
          Maintenance, from the fault that locked you out.
        </li>
        <li>
          <strong>Mine, salvage, build.</strong> Work the drill by hand on the resonance console, strip wrecks for
          parts and navigation records, and turn ore into repairs and upgrades.
        </li>
        <li>
          <strong>A different vessel every voyage.</strong> A seeded stretch of space and a named ship each time. A
          voyage that ends stays ended.
        </li>
        <li>
          <strong>The Monthly sailing.</strong> One vessel and one seed a month, the same for everyone. Choose a
          callsign and see who brought the passengers home fastest.
        </li>
      </ul>

      <h2>Playing</h2>
      <ul>
        <li>Runs in the browser. No account, no install.</li>
        <li>
          A voyage takes about four hours and saves as it goes, so it can be played over several sittings. Saves stay
          on the device, in the browser's own storage.
        </li>
        <li>Keyboard and mouse.</li>
      </ul>

      <h2>Where to find it</h2>
      <ul>
        <li>
          <Link to="https://emergent-realms.itch.io/emcon-alpha">Play on itch.io</Link>
        </li>
        <li>
          <Link to="https://emcon-alpha.com">emcon-alpha.com</Link>: the manual and the monthly leaderboards.
        </li>
        <li>
          <Link to={DISCORD_URL}>Emergent Realms Discord</Link>: feedback and questions.
        </li>
      </ul>
    </GamePage>
  );
}
