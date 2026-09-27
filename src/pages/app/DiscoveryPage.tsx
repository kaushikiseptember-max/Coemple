import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { DiscoveryOpportunity } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import {
  Compass,
  Search,
  Filter,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Building2,
  MapPin,
  TrendingUp,
  Zap,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const DiscoveryPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    discoveryOpportunities,
    runDiscoveryQuery,
    toggleSaveDiscovery,
    addLeadFromDiscovery,
    creditBalance,
  } = useAppStore();

  const [query, setQuery] = useState('Delhi businesses needing e-commerce services');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('Delhi');
  const [isRunning, setIsRunning] = useState(false);
  const [lastScanResult, setLastScanResult] = useState<{
    query: string;
    totalFound: number;
    highIntent: number;
    strongMatches: number;
  }>({
    query: 'Delhi businesses needing e-commerce services',
    totalFound: 284,
    highIntent: 37,
    strongMatches: 19,
  });

  const handleRunDiscovery = async () => {
    setIsRunning(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    await runDiscoveryQuery(query);
    setIsRunning(false);
    setLastScanResult({
      query,
      totalFound: 284 + Math.floor(Math.random() * 10),
      highIntent: 37,
      strongMatches: 19,
    });
  };

  const handleAddLead = (opp: DiscoveryOpportunity) => {
    // If it's ABC Retail, we can jump to lead-01 or create a lead
    if (opp.companyName === 'ABC Retail') {
      navigate('/app/leads/lead-01');
    } else {
      const newLeadId = addLeadFromDiscovery(opp.id);
      navigate(`/app/leads/${newLeadId}`);
    }
  };

  const filteredOpportunities = discoveryOpportunities.filter((opp) => {
    if (selectedIndustry !== 'all' && !opp.industry.toLowerCase().includes(selectedIndustry.toLowerCase())) {
      return false;
    }
    if (selectedLocation !== 'all' && !opp.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Opportunity Discovery Engine
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              AI Signals
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Find businesses and prospects that match your growth criteria across public activity, search signals and domain registrations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#71717A] dark:text-[#A1A1AA] mono-num">
            Credits: <strong>{creditBalance.remaining.toLocaleString()}</strong> remaining
          </span>
        </div>
      </div>

      {/* 2. DISCOVERY RUNNER TOOLBAR */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#71717A] dark:text-[#A1A1AA]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter discovery prompt e.g. 'Delhi businesses needing e-commerce services'..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] text-xs sm:text-sm text-[#0B0B0D] dark:text-[#F7F7F9] focus-ring"
            />
          </div>

          <Button
            size="md"
            variant="lavender"
            onClick={handleRunDiscovery}
            isLoading={isRunning}
            leftIcon={<Compass className="w-4 h-4" />}
          >
            Run Discovery (20 Credits)
          </Button>
        </div>

        {/* Filter Matrix */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E7E7EB] dark:border-[#27272F] text-xs">
          <div className="flex items-center gap-1.5 text-[#71717A] dark:text-[#A1A1AA]">
            <Filter className="w-3.5 h-3.5" />
            <span className="font-semibold uppercase text-[10px]">Filter By:</span>
          </div>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-2.5 py-1 text-xs text-[#0B0B0D] dark:text-[#F7F7F9]"
          >
            <option value="all">All Locations</option>
            <option value="Delhi">Delhi NCR</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
          </select>

          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-2.5 py-1 text-xs text-[#0B0B0D] dark:text-[#F7F7F9]"
          >
            <option value="all">All Industries</option>
            <option value="Retail">Retail & E-commerce</option>
            <option value="Logistics">Logistics & Supply Chain</option>
            <option value="Healthcare">Healthcare & Pharma</option>
            <option value="Artisanal">Artisanal & D2C</option>
            <option value="Luxury">Luxury & Horology</option>
          </select>

          <span className="ml-auto text-[11px] text-[#8B8B95] dark:text-[#71717A]">
            Showing <strong>{filteredOpportunities.length}</strong> ranked opportunities
          </span>
        </div>
      </Card>

      {/* 3. DISCOVERY EXECUTION TELEMETRY PANEL */}
      {lastScanResult && (
        <div className="rounded-lg border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#EEEAFE]/40 dark:bg-[rgba(143,124,255,0.06)] p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F5CE7] dark:text-[#C9C1FF]">
                Active Discovery Scan
              </span>
              <span className="text-[10px] text-[#71717A] dark:text-[#A1A1AA]">
                Sources: Google Search, Web Signals, Public Activity
              </span>
            </div>
            <div className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
              Query: "{lastScanResult.query}"
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-[#71717A] dark:text-[#A1A1AA] text-[11px]">Potential Found:</span>{' '}
              <strong className="mono-num text-[#0B0B0D] dark:text-[#F7F7F9]">{lastScanResult.totalFound}</strong>
            </div>
            <div>
              <span className="text-[#71717A] dark:text-[#A1A1AA] text-[11px]">High-Intent:</span>{' '}
              <strong className="mono-num text-[#8F7CFF]">{lastScanResult.highIntent}</strong>
            </div>
            <div>
              <span className="text-[#71717A] dark:text-[#A1A1AA] text-[11px]">Strong Matches:</span>{' '}
              <strong className="mono-num text-[#2D9B68]">{lastScanResult.strongMatches}</strong>
            </div>
          </div>
        </div>
      )}

      {/* 4. RANKED OPPORTUNITIES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredOpportunities.map((opp) => (
          <Card
            key={opp.id}
            className="p-5 flex flex-col justify-between hover:shadow-card transition-shadow border-[#E7E7EB] dark:border-[#27272F]"
          >
            <div className="space-y-3.5">
              {/* Top Row: Company & Match Score */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {opp.companyName}
                    </h3>
                    {opp.status === 'added_to_leads' && (
                      <span className="rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-1.5 py-0.2 text-[10px] font-semibold">
                        In Leads
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                    <MapPin className="w-3 h-3 text-[#8F7CFF]" />
                    <span>{opp.location}</span>
                    <span>•</span>
                    <span>{opp.industry}</span>
                  </div>
                </div>

                <ScoreBadge score={opp.matchScore} label="Match" size="lg" />
              </div>

              {/* Why Relevant Section */}
              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1.5 border border-[#E7E7EB]/60 dark:border-[#27272F]/60">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8F7CFF]">
                  Why This Is Relevant
                </div>
                <ul className="space-y-1 text-xs text-[#52525B] dark:text-[#D4D4D8]">
                  {opp.whyRelevant.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-[#8F7CFF] font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Signals */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-semibold text-[#8B8B95] dark:text-[#71717A] uppercase mr-1">
                  Signals:
                </span>
                {opp.signals.map((sig, sIdx) => (
                  <span
                    key={sIdx}
                    className="rounded bg-[#F0F0F4] dark:bg-[#22222A] px-2 py-0.5 text-[10px] text-[#3F3F46] dark:text-[#A1A1AA]"
                  >
                    {sig}
                  </span>
                ))}
              </div>

              {/* Suggested Service & Estimated Budget */}
              <div className="pt-2 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">Suggested Service:</span>
                  <div className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] mt-0.5">
                    {opp.suggestedService}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">Est. Opportunity:</span>
                  <div className="font-bold text-[#8F7CFF] mono-num mt-0.5">
                    {opp.estimatedOpportunity}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="mt-5 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between gap-2">
              <Button
                size="xs"
                variant="ghost"
                onClick={() => toggleSaveDiscovery(opp.id)}
                leftIcon={
                  opp.status === 'saved' ? (
                    <BookmarkCheck className="w-3.5 h-3.5 text-[#8F7CFF]" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" />
                  )
                }
              >
                {opp.status === 'saved' ? 'Saved' : 'Save'}
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  size="xs"
                  variant={opp.companyName === 'ABC Retail' ? 'lavender' : 'outline'}
                  onClick={() => handleAddLead(opp)}
                  rightIcon={<ArrowRight className="w-3 h-3" />}
                >
                  {opp.companyName === 'ABC Retail' ? 'View & Open Lead' : 'Add to Leads & Outreach'}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
