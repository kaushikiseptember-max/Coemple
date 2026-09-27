import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { JobRequirement, Candidate } from '../../types';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { Dialog } from '../../components/ui/Dialog';
import { formatINR } from '../../lib/utils';
import {
  UserPlus,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  MapPin,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  Check,
  Columns,
  Search,
  ExternalLink,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const RecruitmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { jobRequirements, createJobRequirement } = useAppStore();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newJobTitle, setNewJobTitle] = useState('Senior Python Backend Engineer');
  const [newDepartment, setNewDepartment] = useState('Engineering');
  const [newExp, setNewExp] = useState('2–5 years');
  const [newLocation, setNewLocation] = useState('Bangalore / Hybrid');
  const [newSalaryMin, setNewSalaryMin] = useState(900000);
  const [newSalaryMax, setNewSalaryMax] = useState(1500000);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    createJobRequirement({
      title: newJobTitle,
      department: newDepartment,
      experienceRequired: newExp,
      location: newLocation,
      salaryRange: [newSalaryMin, newSalaryMax],
      skills: ['Python', 'PostgreSQL', 'FastAPI', 'Docker', 'AWS'],
      education: 'B.Tech / B.E. in CS or equivalent experience',
      employmentType: 'Full-time',
      priority: 'High',
      status: 'Active',
    });
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              Recruitment Intelligence
            </h1>
            <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] px-2.5 py-0.5 text-[10px] font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
              AI Screening Active
            </span>
          </div>
          <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Find candidates who actually match your role with transparent skill scoring and side-by-side candidate comparison.
          </p>
        </div>

        <Button
          size="sm"
          variant="lavender"
          onClick={() => setIsCreateModalOpen(true)}
          leftIcon={<UserPlus className="w-3.5 h-3.5" />}
        >
          Create Hiring Requirement
        </Button>
      </div>

      {/* Active Job Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobRequirements.map((job) => (
          <Card
            key={job.id}
            hoverable
            onClick={() => navigate(`/app/recruitment/${job.id}`)}
            className="p-5 flex flex-col justify-between space-y-4 border-[#E7E7EB] dark:border-[#27272F]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] px-2 py-0.5 text-[10px] font-bold uppercase">
                  {job.department}
                </span>
                <span className="rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-2 py-0.5 text-[10px] font-semibold">
                  {job.status}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
                  <MapPin className="w-3 h-3 text-[#8F7CFF]" />
                  <span>{job.location}</span>
                </div>
              </div>

              <div className="text-xs text-[#71717A] dark:text-[#A1A1AA] space-y-1">
                <div>Exp: <strong>{job.experienceRequired}</strong></div>
                <div>Budget: <strong className="mono-num text-[#8F7CFF]">₹{job.salaryRange[0] / 100000}L–₹{job.salaryRange[1] / 100000}L PA</strong></div>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {job.skills.slice(0, 4).map((sk, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-[#F0F0F4] dark:bg-[#22222A] px-1.5 py-0.5 text-[10px] text-[#3F3F46] dark:text-[#A1A1AA]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#8F7CFF]">
                {job.applicantsCount || 42} candidates screened
              </span>
              <Button size="xs" variant="outline" rightIcon={<ArrowRight className="w-3 h-3" />}>
                View Matches
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Create Job Requirement Modal */}
      <Dialog
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create Hiring Requirement"
        description="Define role parameters to initiate AI candidate matching and screening."
      >
        <form onSubmit={handleCreateJob} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Role Title</label>
            <input
              type="text"
              required
              value={newJobTitle}
              onChange={(e) => setNewJobTitle(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Department</label>
              <input
                type="text"
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Experience Required</label>
              <input
                type="text"
                value={newExp}
                onChange={(e) => setNewExp(e.target.value)}
                className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">Location Preference</label>
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-xs focus-ring"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F]">
            <Button size="sm" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="lavender" type="submit">
              Publish & Screen Candidates
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export const RecruitmentDetailPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { jobRequirements, candidates, updateCandidateStatus } = useAppStore();

  const job = jobRequirements.find((j) => j.id === jobId) || jobRequirements[0];
  const jobCandidates = candidates.filter((c) => c.jobId === job.id || c.jobId === 'job-01');

  const [isComparing, setIsComparing] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const handleShortlist = (candId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    updateCandidateStatus(candId, 'shortlisted');
  };

  const handleReject = (candId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    updateCandidateStatus(candId, 'rejected');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E7E7EB] dark:border-[#27272F] pb-4">
        <div className="flex items-center gap-3">
          <Link to="/app/recruitment">
            <Button size="xs" variant="ghost" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
              All Jobs
            </Button>
          </Link>
          <div className="h-4 w-px bg-[#E7E7EB] dark:bg-[#27272F]" />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
              {job.title}
            </h1>
            <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
              {job.experienceRequired} • {job.location} • {jobCandidates.length} AI Ranked Candidates
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={isComparing ? 'lavender' : 'outline'}
            onClick={() => setIsComparing(!isComparing)}
            leftIcon={<Columns className="w-3.5 h-3.5" />}
          >
            {isComparing ? 'Hide Comparison Matrix' : 'Side-by-Side Comparison'}
          </Button>
        </div>
      </div>

      {/* 1. CANDIDATE COMPARISON MATRIX (When toggled) */}
      {isComparing && (
        <Card className="p-6 space-y-4 border-l-4 border-l-[#8F7CFF] animate-in fade-in">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                Side-by-Side Candidate Evaluation Matrix
              </h3>
              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Multi-dimensional qualification index across core skills, experience, and salary fit
              </p>
            </div>
            <span className="rounded bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.15)] text-[#6F5CE7] dark:text-[#C9C1FF] px-2 py-0.5 text-xs font-bold">
              3 Candidates Evaluated
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-[#E7E7EB] dark:border-[#27272F] rounded-lg">
              <thead className="bg-[#F7F7F9] dark:bg-[#1A1A1F] text-[#8B8B95] dark:text-[#71717A] uppercase text-[10px]">
                <tr>
                  <th className="p-3 font-semibold">Evaluation Metric</th>
                  {jobCandidates.map((c) => (
                    <th key={c.id} className="p-3 font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E7EB] dark:divide-[#27272F]">
                <tr>
                  <td className="p-3 font-medium text-[#71717A] dark:text-[#A1A1AA]">Skill Match</td>
                  {jobCandidates.map((c) => (
                    <td key={c.id} className="p-3 font-bold text-[#8F7CFF] mono-num">
                      {c.matchScore} / 100
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717A] dark:text-[#A1A1AA]">Experience Alignment</td>
                  {jobCandidates.map((c) => (
                    <td key={c.id} className="p-3 mono-num font-semibold">
                      {c.experienceScore} ({c.experienceYears} yrs)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717A] dark:text-[#A1A1AA]">Location Fit</td>
                  {jobCandidates.map((c) => (
                    <td key={c.id} className="p-3 font-semibold">
                      {c.locationScore}% ({c.location})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-medium text-[#71717A] dark:text-[#A1A1AA]">Salary Fit</td>
                  {jobCandidates.map((c) => (
                    <td key={c.id} className="p-3 font-semibold text-[#2D9B68]">
                      {c.salaryFit} ({c.salaryFitScore}%)
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#F7F7F9]/50 dark:bg-[#1A1A1F]/50 font-bold">
                  <td className="p-3 text-[#0B0B0D] dark:text-[#F7F7F9]">Overall Match Index</td>
                  {jobCandidates.map((c) => (
                    <td key={c.id} className="p-3 text-sm text-[#8F7CFF] mono-num">
                      {c.overallScore}%
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* 2. RANKED CANDIDATE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobCandidates.map((cand) => (
          <Card
            key={cand.id}
            className="p-5 flex flex-col justify-between space-y-4 hover:shadow-card transition-shadow"
          >
            <div className="space-y-3.5">
              {/* Top info */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={cand.avatar}
                    alt={cand.name}
                    className="h-10 w-10 rounded-full object-cover border border-[#E7E7EB] dark:border-[#27272F]"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                      {cand.name}
                    </h3>
                    <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                      {cand.experienceYears} years • {cand.location}
                    </p>
                  </div>
                </div>

                <ScoreBadge score={cand.matchScore} label="Match" size="lg" />
              </div>

              {/* Skills Breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="text-[10px] font-semibold uppercase text-[#8B8B95] dark:text-[#71717A]">
                  Skill Overlap
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cand.skillMatches.map((sm, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        'rounded px-2 py-0.5 text-[10px] font-medium',
                        sm.level === 'Strong'
                          ? 'bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF]'
                          : 'bg-[#F0F0F4] text-[#52525B] dark:bg-[#22222A] dark:text-[#A1A1AA]'
                      )}
                    >
                      {sm.skill} • {sm.level}
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Why Candidate Card */}
              <div className="rounded-lg bg-[#F7F7F9] dark:bg-[#1A1A1F] p-3 space-y-1 border border-[#E7E7EB]/60 dark:border-[#27272F]/60 text-xs">
                <div className="text-[10px] font-bold uppercase text-[#8F7CFF] flex items-center gap-1">
                  <span>Why This Candidate</span>
                </div>
                <p className="text-[#52525B] dark:text-[#D4D4D8] leading-relaxed">
                  "{cand.whyCandidate}"
                </p>
              </div>

              {/* Salary & Status */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-[#71717A] dark:text-[#A1A1AA]">Salary Fit:</span>
                <span className="font-semibold text-[#2D9B68] dark:text-[#4ADE80]">
                  {cand.salaryFit} (~₹{cand.salaryExpectation / 100000}L PA)
                </span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between gap-2">
              <Button
                size="xs"
                variant="outline"
                onClick={() => setSelectedCandidate(cand)}
              >
                View Dossier
              </Button>

              <div className="flex items-center gap-1.5">
                {cand.status === 'shortlisted' ? (
                  <span className="rounded bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.15)] dark:text-[#4ADE80] px-2 py-1 text-xs font-semibold">
                    ✓ Shortlisted
                  </span>
                ) : (
                  <Button
                    size="xs"
                    variant="lavender"
                    onClick={(e) => handleShortlist(cand.id, e)}
                  >
                    Shortlist
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Candidate Dossier Dialog */}
      {selectedCandidate && (
        <Dialog
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          title={`Candidate Profile: ${selectedCandidate.name}`}
          description={`${selectedCandidate.role} • ${selectedCandidate.experienceYears} Years Experience`}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.1)]">
              <div>
                <span className="font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                  AI Match Score: {selectedCandidate.matchScore}%
                </span>
                <p className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                  Location: {selectedCandidate.location} • Portfolio: {selectedCandidate.portfolioUrl}
                </p>
              </div>
              <ScoreBadge score={selectedCandidate.matchScore} size="md" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-[#0B0B0D] dark:text-[#F7F7F9] uppercase text-[10px]">
                Resume Snippet
              </h4>
              <p className="p-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] text-[#52525B] dark:text-[#D4D4D8] leading-relaxed">
                {selectedCandidate.resumeSnippet}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#E7E7EB] dark:border-[#27272F]">
              <Button size="sm" variant="outline" onClick={() => setSelectedCandidate(null)}>
                Close
              </Button>
              <Button
                size="sm"
                variant="lavender"
                onClick={() => {
                  handleShortlist(selectedCandidate.id);
                  setSelectedCandidate(null);
                }}
              >
                Shortlist Candidate
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
};
