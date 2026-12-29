import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar.jsx';
import { AutoDmPreview } from './components/AutoDmPreview.jsx';
import { CampaignApplyModal } from './components/CampaignApplyModal.jsx';
import { CampaignsSection } from './components/CampaignsSection.jsx';
import { FaqSection } from './components/FaqSection.jsx';
import { FooterInquirySection } from './components/FooterInquirySection.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { LiveActivitySection } from './components/LiveActivitySection.jsx';
import { MetaSafetySection } from './components/MetaSafetySection.jsx';
import { Navbar } from './components/Navbar.jsx';
import { PlatformPillars } from './components/PlatformPillars.jsx';
import { PricingSection } from './components/PricingSection.jsx';
import { RoleGateways } from './components/RoleGateways.jsx';
import { StatsStrip } from './components/StatsStrip.jsx';
import { SuccessStories } from './components/SuccessStories.jsx';
import { TrustedBrands } from './components/TrustedBrands.jsx';
import {
  fallbackCampaigns,
  fallbackCreators,
  fallbackFaqs,
  fallbackStats,
} from './data/fallbackData.js';
import {
  fetchCampaigns,
  fetchCreators,
  fetchFaqs,
  fetchHealth,
  fetchStats,
} from './services/api.js';

export default function App() {
  const [campaigns, setCampaigns] = useState(fallbackCampaigns);
  const [creators, setCreators] = useState(fallbackCreators);
  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [stats, setStats] = useState(fallbackStats);
  const [loadingCampaigns, setLoadingCampaigns] = useState(true);
  const [apiStatus, setApiStatus] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [selectedRole, setSelectedRole] = useState('Creator');

  async function hydrateData() {
    const [healthRes, campRes, creatorRes, faqRes, statsRes] = await Promise.allSettled([
      fetchHealth(),
      fetchCampaigns(),
      fetchCreators(),
      fetchFaqs(),
      fetchStats(),
    ]);

    if (healthRes.status === 'fulfilled' && healthRes.value?.database) {
      setApiStatus(healthRes.value.database);
    }
    if (campRes.status === 'fulfilled' && Array.isArray(campRes.value?.campaigns)) {
      setCampaigns(campRes.value.campaigns);
    }
    if (creatorRes.status === 'fulfilled' && Array.isArray(creatorRes.value?.creators)) {
      setCreators(creatorRes.value.creators);
    }
    if (faqRes.status === 'fulfilled' && Array.isArray(faqRes.value?.faqs)) {
      setFaqs(faqRes.value.faqs);
    }
    if (statsRes.status === 'fulfilled' && statsRes.value?.metrics) {
      setStats(statsRes.value);
    }
    setLoadingCampaigns(false);
  }

  useEffect(() => {
    hydrateData();
  }, []);

  function handleApplicationSuccess(slug) {
    setCampaigns((prev) =>
      prev.map((c) => (c.slug === slug ? { ...c, applicantsCount: c.applicantsCount + 1 } : c))
    );
    fetchStats()
      .then((fresh) => {
        if (fresh?.metrics) setStats(fresh);
      })
      .catch(() => {});
  }

  return (
    <div className="min-h-screen bg-white text-[#0D0A1A]">
      <AnnouncementBar />
      <Navbar apiStatus={apiStatus} />
      <main>
        <HeroSection metrics={stats.metrics} />
        <TrustedBrands businessesTrusted={stats.metrics.businessesTrusted} />
        <RoleGateways onSelectRole={setSelectedRole} />
        <PlatformPillars onSelectRole={setSelectedRole} />
        <CampaignsSection
          campaigns={campaigns}
          loading={loadingCampaigns}
          onApply={setSelectedCampaign}
        />
        <AutoDmPreview />
        <MetaSafetySection />
        <StatsStrip metrics={stats.metrics} />
        <LiveActivitySection metrics={stats.metrics} activityFeed={stats.activityFeed} />
        <SuccessStories creators={creators} />
        <PricingSection onSelectRole={setSelectedRole} />
        <FaqSection faqs={faqs} />
      </main>
      <FooterInquirySection
        selectedRole={selectedRole}
        onLeadSubmitted={() => {
          fetchStats()
            .then((fresh) => {
              if (fresh?.metrics) setStats(fresh);
            })
            .catch(() => {});
        }}
      />
      <CampaignApplyModal
        campaign={selectedCampaign}
        onClose={() => setSelectedCampaign(null)}
        onSuccess={handleApplicationSuccess}
      />
    </div>
  );
}
