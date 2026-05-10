/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MachineConsciousness from './components/MachineConsciousness';
import Performance from './components/Performance';
import InteriorSanctuary from './components/InteriorSanctuary';
import EvolutionChamber from './components/EvolutionChamber';
import Lineup from './components/Lineup';
import Transcendence from './components/Transcendence';
import Footer from './components/Footer';

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative bg-black min-h-screen text-white">
        <Navbar />
        <main>
          <Hero />
          <MachineConsciousness />
          <Performance />
          <InteriorSanctuary />
          <EvolutionChamber />
          <Lineup />
          <Transcendence />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
