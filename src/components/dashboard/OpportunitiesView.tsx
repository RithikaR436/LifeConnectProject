import { useState } from 'react';
import { Bookmark, Check, Search, X } from 'lucide-react';
import type {
  OpportunityItem,
  RoleDefinition,
  UserAccount,
} from '../../types/lifeconnect';
import { ROLES } from '../../data/roles';

interface OpportunitiesViewProps {
  account: UserAccount;
  activeRole: RoleDefinition;
  onToggleSave: (oppId: string) => void;
  onApply: (opp: OpportunityItem) => void;
}

export function OpportunitiesView({
  account,
  activeRole,
  onToggleSave,
  onApply,
}: OpportunitiesViewProps) {
  const [scope, setScope] = useState<'role' | 'all' | 'saved'>('role');
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [selectedOpp, setSelectedOpp] = useState<OpportunityItem | null>(null);

  const allListings = ROLES.flatMap((r) => r.opportunities);
  const baseListings =
    scope === 'role'
      ? activeRole.opportunities
      : scope === 'saved'
      ? allListings.filter((o) => account.savedOpportunityIds.includes(o.id))
      : allListings;

  const categories = ['All', ...Array.from(new Set(baseListings.map((o) => o.category)))];

  const filtered = baseListings.filter((opp) => {
    const matchesCat = category === 'All' || opp.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.organization.toLowerCase().includes(q) ||
      opp.location.toLowerCase().includes(q) ||
      opp.summary.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1633]">
            Opportunities
          </h1>
          <p className="mt-1 text-sm text-[#514A6B]">
            Transparent pay, clear scope, and instant saving across every LifeConnect path.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Opportunity scope"
          className="inline-flex rounded-lg bg-[#ECE6FA] p-1 self-start sm:self-auto"
        >
          {[
            { id: 'role', label: `For ${activeRole.shortName}` },
            { id: 'all', label: 'Explore all' },
            { id: 'saved', label: `Saved (${account.savedOpportunityIds.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={scope === tab.id}
              onClick={() => {
                setScope(tab.id as 'role' | 'all' | 'saved');
                setCategory('All');
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                scope === tab.id
                  ? 'bg-white text-[#1B1633] shadow-sm'
                  : 'text-[#514A6B] hover:text-[#1B1633]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Category Controls */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E86A8]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by role, organization, or location"
            className="h-10 w-full rounded-lg border border-[#DFD8F2] bg-white pl-9 pr-3 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'bg-[#5B3CE6] text-white'
                  : 'bg-white border border-[#DFD8F2] text-[#514A6B] hover:border-[#5B3CE6] hover:text-[#1B1633]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DFD8F2] bg-white px-6 py-14 text-center">
          <p className="font-display text-lg font-semibold text-[#1B1633]">
            No opportunities match your filter
          </p>
          <p className="mt-1 text-sm text-[#70688B]">
            {scope === 'saved'
              ? 'Save any listing from Explore all to keep it ready here.'
              : 'Try broadening your search or switching categories.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setScope('all');
              setCategory('All');
              setQuery('');
            }}
            className="mt-5 rounded-lg bg-[#5B3CE6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4A2CD0] cursor-pointer"
          >
            Browse all opportunities
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((opp) => {
            const isSaved = account.savedOpportunityIds.includes(opp.id);
            const isApplied = account.appliedOpportunityIds.includes(opp.id);

            return (
              <article
                key={opp.id}
                className="flex flex-col rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6 transition-colors hover:border-[#C5B7EE]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs text-[#70688B]">
                      <span>{opp.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{opp.mode}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{opp.postedLabel}</span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-semibold text-[#1B1633] leading-snug">
                      {opp.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#514A6B]">
                      {opp.organization}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      {opp.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(opp.id)}
                    aria-label={isSaved ? `Remove ${opp.title} from saved` : `Save ${opp.title}`}
                    className={`p-2 rounded-lg transition-colors cursor-pointer shrink-0 ${
                      isSaved
                        ? 'bg-[#EEE9FD] text-[#5B3CE6]'
                        : 'text-[#8E86A8] hover:bg-[#F4F1FC] hover:text-[#1B1633]'
                    }`}
                  >
                    <Bookmark
                      className="h-4 w-4"
                      fill={isSaved ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#514A6B] flex-1">
                  {opp.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECFA] pt-4">
                  <span className="font-mono text-sm font-semibold text-[#1B1633] tabular-nums">
                    {opp.compensation}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedOpp(opp)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-[#514A6B] hover:bg-[#F4F1FC] hover:text-[#1B1633] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      disabled={isApplied}
                      onClick={() => onApply(opp)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isApplied
                          ? 'bg-[#E0F2FE] text-[#0369A1] cursor-default'
                          : 'bg-[#5B3CE6] text-white hover:bg-[#4A2CD0] cursor-pointer'
                      }`}
                    >
                      {isApplied ? opp.appliedLabel : opp.actionLabel}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Opportunity Detail Drawer */}
      {selectedOpp && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="opp-detail-title"
        >
          <div
            className="fixed inset-0 bg-[#1B1633]/40 backdrop-blur-[1px]"
            onClick={() => setSelectedOpp(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#ECE6FA] px-6 py-4">
              <span className="text-xs font-medium text-[#70688B]">
                {selectedOpp.category} · {selectedOpp.mode}
              </span>
              <button
                type="button"
                onClick={() => setSelectedOpp(null)}
                aria-label="Close details panel"
                className="rounded-lg p-1.5 text-[#514A6B] hover:bg-[#F4F1FC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <h2
                id="opp-detail-title"
                className="font-display text-2xl font-bold leading-tight text-[#1B1633]"
              >
                {selectedOpp.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#514A6B]">
                {selectedOpp.organization}
                <span aria-hidden="true" className="mx-1.5">·</span>
                {selectedOpp.location}
              </p>

              <div className="mt-5 rounded-xl bg-[#F9F7FE] border border-[#E4DCF5] p-4 flex items-center justify-between">
                <span className="text-xs text-[#70688B]">Compensation</span>
                <span className="font-mono text-base font-semibold text-[#1B1633] tabular-nums">
                  {selectedOpp.compensation}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#1B1633]">Overview</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#514A6B]">
                  {selectedOpp.summary}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#1B1633]">Requirements</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#514A6B]">
                  {selectedOpp.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 text-[#0369A1] shrink-0" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-[#ECE6FA] px-6 py-4">
              <button
                type="button"
                onClick={() => onToggleSave(selectedOpp.id)}
                className="rounded-lg border border-[#DFD8F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#1B1633] hover:bg-[#F4F1FC] cursor-pointer whitespace-nowrap"
              >
                {account.savedOpportunityIds.includes(selectedOpp.id) ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                disabled={account.appliedOpportunityIds.includes(selectedOpp.id)}
                onClick={() => {
                  onApply(selectedOpp);
                  setSelectedOpp(null);
                }}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  account.appliedOpportunityIds.includes(selectedOpp.id)
                    ? 'bg-[#E0F2FE] text-[#0369A1] cursor-default'
                    : 'bg-[#5B3CE6] text-white hover:bg-[#4A2CD0] cursor-pointer'
                }`}
              >
                {account.appliedOpportunityIds.includes(selectedOpp.id)
                  ? selectedOpp.appliedLabel
                  : selectedOpp.actionLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
