import { useState } from 'react';
import { useLenisSmoothScroll } from '../design-system';
import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { IntelligenceLayersSection } from '../components/landing/IntelligenceLayersSection';
import { DependencyGraphSection } from '../components/landing/DependencyGraphSection';
import { AbsenceSimulatorSection } from '../components/landing/AbsenceSimulatorSection';
import { InsuranceIntelligenceSection } from '../components/landing/InsuranceIntelligenceSection';
import { SuccessorAuthSection } from '../components/landing/SuccessorAuthSection';
import { AgenticRecoverySection } from '../components/landing/AgenticRecoverySection';
import { PrivacyTrustSection } from '../components/landing/PrivacyTrustSection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { CreateTwinPreviewModal } from '../components/landing/CreateTwinPreviewModal';

export function LandingPage() {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  useLenisSmoothScroll(true);

  return (
    <div className="min-h-screen bg-[#18171B] text-[#F4F1EB]">
      <Navigation onOpenCreateTwin={() => setCreateModalOpen(true)} />

      <main>
        <HeroSection onOpenCreateTwin={() => setCreateModalOpen(true)} />
        <ProblemSection />
        <IntelligenceLayersSection />
        <DependencyGraphSection />
        <AbsenceSimulatorSection />
        <InsuranceIntelligenceSection />
        <SuccessorAuthSection />
        <AgenticRecoverySection />
        <PrivacyTrustSection />
        <FinalCtaSection onOpenCreateTwin={() => setCreateModalOpen(true)} />
      </main>

      <Footer />

      <CreateTwinPreviewModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </div>
  );
}
