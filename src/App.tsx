/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutAndSolutions } from './components/AboutAndSolutions';
import { PartsAndMaintenance } from './components/PartsAndMaintenance';
import { ProcessGoiasFaq } from './components/ProcessGoiasFaq';
import { FooterAndFloating } from './components/FooterAndFloating';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#17191B]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutAndSolutions />
        <PartsAndMaintenance />
        <ProcessGoiasFaq />
      </main>
      <FooterAndFloating />
    </div>
  );
}
