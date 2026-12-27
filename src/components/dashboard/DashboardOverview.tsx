import { useState, type FormEvent } from 'react';
import {
  Plus,
  Check,
  Trash2,
  Bookmark,
  ArrowRight,
  Search,
} from 'lucide-react';
import type {
  DashboardTask,
  OpportunityItem,
  RoleDefinition,
  UserAccount,
} from '../../types/lifeconnect';
import { WeeklyActivityChart } from './WeeklyActivityChart';

interface DashboardOverviewProps {
  account: UserAccount;
  role: RoleDefinition;
  onAddTask: (task: Omit<DashboardTask, 'id' | 'completed'>) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleSaveOpportunity: (oppId: string) => void;
  onApplyOpportunity: (opp: OpportunityItem) => void;
  onLogWeeklyProgress: (delta: number) => void;
  onViewAllOpportunities: () => void;
  onOpenProfile: () => void;
}

export function DashboardOverview({
  account,
  role,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onToggleSaveOpportunity,
  onApplyOpportunity,
  onLogWeeklyProgress,
  onViewAllOpportunities,
  onOpenProfile,
}: DashboardOverviewProps) {
  const [taskFilter, setTaskFilter] = useState<'all' | 'active' | 'done'>('all');
  const [taskQuery, setTaskQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState(role.taskCategories[0] ?? 'General');
  const [newDue, setNewDue] = useState('This week');
  const [newPriority, setNewPriority] = useState<'High' | 'Normal'>('Normal');
  const [taskError, setTaskError] = useState('');

  const completedCount = account.tasks.filter((t) => t.completed).length;
  const openTasksCount = account.tasks.length - completedCount;
  const savedCount = account.savedOpportunityIds.length;
  const appliedCount = account.appliedOpportunityIds.length;

  const weeklySum = account.weeklyProgress.reduce((sum, v) => sum + v, 0);
  const weeklyFormatted =
    role.weeklyChartUnit === '$'
      ? `$${weeklySum.toFixed(0)}`
      : `${weeklySum % 1 === 0 ? weeklySum : weeklySum.toFixed(1)} ${role.weeklyChartUnit}`;

  const firstName = account.profile.fullName.trim().split(' ')[0] || 'there';

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  const filteredTasks = account.tasks.filter((task) => {
    const matchesStatus =
      taskFilter === 'all'
        ? true
        : taskFilter === 'active'
        ? !task.completed
        : task.completed;
    const q = taskQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      task.title.toLowerCase().includes(q) ||
      task.category.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleCreateTask = (e: FormEvent) => {
    e.preventDefault();
    if (newTitle.trim().length < 2) {
      setTaskError('Add a short description before saving.');
      return;
    }
    setTaskError('');
    onAddTask({
      title: newTitle.trim(),
      category: newCategory,
      dueLabel: newDue.trim() || 'This week',
      priority: newPriority,
    });
    setNewTitle('');
    setNewDue('This week');
    setNewPriority('Normal');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Contextual Greeting Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#70688B]">
            {todayFormatted}
            <span aria-hidden="true" className="mx-2">·</span>
            {role.name}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1B1633]">
            Good to see you, {firstName}
          </h1>
          <p className="mt-1 text-sm text-[#514A6B]">{role.dashboardSubtext}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5B3CE6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4A2CD0] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {role.primaryActionLabel}
          </button>
        </div>
      </div>

      {/* Clean 4-Column Metric Strip */}
      <section
        aria-label="Workspace summary"
        className="grid grid-cols-2 gap-4 rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#ECE6FA]"
      >
        <div className="md:pr-6">
          <div className="text-xs text-[#70688B]">{role.primaryMetricLabel}</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[#1B1633] tabular-nums">
            {weeklyFormatted}
          </div>
          <div className="mt-1 text-xs text-[#0369A1]">Logged this week</div>
        </div>
        <div className="md:px-6">
          <div className="text-xs text-[#70688B]">Open tasks</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[#1B1633] tabular-nums">
            {openTasksCount}
          </div>
          <div className="mt-1 text-xs text-[#514A6B] tabular-nums">
            {completedCount} completed
          </div>
        </div>
        <div className="md:px-6">
          <div className="text-xs text-[#70688B]">Saved listings</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[#1B1633] tabular-nums">
            {savedCount}
          </div>
          <div className="mt-1 text-xs text-[#514A6B]">Ready to review</div>
        </div>
        <div className="md:pl-6">
          <div className="text-xs text-[#70688B]">Actions submitted</div>
          <div className="mt-1.5 font-display text-2xl font-bold text-[#1B1633] tabular-nums">
            {appliedCount}
          </div>
          <div className="mt-1 text-xs text-[#C94534]">{account.profile.availability}</div>
        </div>
      </section>

      {/* Main Workspace Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Planner & Task List */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          <div className="rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#1B1633]">
                  Action plan
                </h2>
                <p className="mt-0.5 text-xs text-[#70688B]">
                  Track your {role.name.toLowerCase()} checklist and deadlines
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Filter tasks"
                className="flex items-center gap-1 rounded-lg bg-[#F4F1FC] p-1"
              >
                {[
                  { id: 'all', label: 'All' },
                  { id: 'active', label: 'Active' },
                  { id: 'done', label: 'Done' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={taskFilter === tab.id}
                    onClick={() => setTaskFilter(tab.id as 'all' | 'active' | 'done')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      taskFilter === tab.id
                        ? 'bg-white text-[#1B1633] shadow-sm'
                        : 'text-[#514A6B] hover:text-[#1B1633]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleCreateTask}
                className="mt-4 rounded-xl bg-[#F9F7FE] border border-[#E4DCF5] p-4 space-y-3 animate-fade-in"
              >
                <div>
                  <label htmlFor="new-task-title" className="block text-xs font-medium text-[#1B1633]">
                    Task or entry title
                  </label>
                  <input
                    id="new-task-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => {
                      setNewTitle(e.target.value);
                      if (taskError) setTaskError('');
                    }}
                    placeholder={`e.g., ${role.defaultTasks[0]?.title ?? 'Follow up on listing'}`}
                    className="mt-1 h-10 w-full rounded-lg border border-[#D8D0EC] bg-white px-3 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:outline-none"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="new-task-cat" className="block text-xs font-medium text-[#1B1633]">
                      Category
                    </label>
                    <select
                      id="new-task-cat"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-[#D8D0EC] bg-white px-2.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
                    >
                      {role.taskCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="new-task-due" className="block text-xs font-medium text-[#1B1633]">
                      When / note
                    </label>
                    <input
                      id="new-task-due"
                      type="text"
                      value={newDue}
                      onChange={(e) => setNewDue(e.target.value)}
                      placeholder="Tomorrow, 9 AM"
                      className="mt-1 h-10 w-full rounded-lg border border-[#D8D0EC] bg-white px-3 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-task-priority" className="block text-xs font-medium text-[#1B1633]">
                      Priority
                    </label>
                    <select
                      id="new-task-priority"
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as 'High' | 'Normal')}
                      className="mt-1 h-10 w-full rounded-lg border border-[#D8D0EC] bg-white px-2.5 text-sm text-[#1B1633] focus:border-[#5B3CE6] focus:outline-none"
                    >
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>
                {taskError && <p className="text-xs text-[#C94534]">{taskError}</p>}
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="rounded-lg px-3 py-2 text-xs font-medium text-[#514A6B] hover:text-[#1B1633] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#5B3CE6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4A2CD0] transition-colors cursor-pointer"
                  >
                    Save entry
                  </button>
                </div>
              </form>
            )}

            {/* Live Search */}
            <div className="relative mt-4">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E86A8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={taskQuery}
                onChange={(e) => setTaskQuery(e.target.value)}
                placeholder="Filter checklist by keyword or category"
                className="h-10 w-full rounded-lg border border-[#E4DCF5] bg-[#FAF8FE] pl-9 pr-3 text-sm text-[#1B1633] placeholder:text-[#8E86A8] focus:border-[#5B3CE6] focus:bg-white focus:outline-none"
              />
            </div>

            {filteredTasks.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm font-medium text-[#1B1633]">No matching items yet</p>
                <p className="mt-1 text-xs text-[#70688B]">
                  {taskQuery
                    ? 'Try clearing your search filter.'
                    : 'Add your first item to keep your week organized.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTaskQuery('');
                    setTaskFilter('all');
                    setShowAddForm(true);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#DFD8F2] bg-white px-4 py-2 text-xs font-semibold text-[#5B3CE6] hover:bg-[#F4F1FC] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  {role.primaryActionLabel}
                </button>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[#F0ECFA]">
                {filteredTasks.map((task) => (
                  <li key={task.id} className="group flex items-start gap-3 py-3.5">
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      aria-label={task.completed ? `Mark "${task.title}" incomplete` : `Complete "${task.title}"`}
                      aria-pressed={task.completed}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                        task.completed
                          ? 'border-[#5B3CE6] bg-[#5B3CE6] text-white'
                          : 'border-[#C9BFE5] bg-white hover:border-[#5B3CE6]'
                      }`}
                    >
                      {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-medium leading-snug ${
                          task.completed ? 'line-through text-[#8E86A8]' : 'text-[#1B1633]'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#70688B]">
                        <span>{task.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{task.dueLabel}</span>
                        {task.priority === 'High' && !task.completed && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#C94534]">High priority</span>
                          </>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label={`Delete "${task.title}"`}
                      className="p-1.5 text-[#9C94B5] opacity-70 hover:opacity-100 hover:text-[#C94534] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <WeeklyActivityChart
            title={role.weeklyChartTitle}
            unit={role.weeklyChartUnit}
            values={account.weeklyProgress}
            accentHex={role.accentHex}
            onAdjustToday={onLogWeeklyProgress}
          />
        </section>

        {/* Right: Matched Opportunities & Profile Snapshot */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-[#1B1633]">
                Recommended for you
              </h2>
              <button
                type="button"
                onClick={onViewAllOpportunities}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5B3CE6] hover:text-[#4A2CD0] cursor-pointer whitespace-nowrap"
              >
                View all
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-4 divide-y divide-[#F0ECFA]">
              {role.opportunities.slice(0, 3).map((opp) => {
                const isSaved = account.savedOpportunityIds.includes(opp.id);
                const isApplied = account.appliedOpportunityIds.includes(opp.id);
                return (
                  <li key={opp.id} className="py-4 first:pt-2 last:pb-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#1B1633] leading-snug">
                          {opp.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#70688B]">
                          {opp.organization}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          {opp.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSaveOpportunity(opp.id)}
                        aria-label={isSaved ? `Remove ${opp.title} from saved` : `Save ${opp.title}`}
                        className={`p-1.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                          isSaved
                            ? 'text-[#5B3CE6] bg-[#EEE9FD]'
                            : 'text-[#8E86A8] hover:text-[#1B1633] hover:bg-[#F4F1FC]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-[#1B1633] tabular-nums">
                        {opp.compensation}
                      </span>
                      <button
                        type="button"
                        disabled={isApplied}
                        onClick={() => onApplyOpportunity(opp)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          isApplied
                            ? 'bg-[#E0F2FE] text-[#0369A1] cursor-default'
                            : 'bg-[#F4F1FC] text-[#5B3CE6] hover:bg-[#5B3CE6] hover:text-white cursor-pointer'
                        }`}
                      >
                        {isApplied ? opp.appliedLabel : opp.actionLabel}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-[#1B1633]">
              Profile snapshot
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#514A6B]">
              {account.profile.headline}
            </p>
            <div className="mt-4 space-y-2 border-t border-[#F0ECFA] pt-4 text-xs text-[#514A6B]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#70688B]">Location</span>
                <span className="font-medium text-[#1B1633]">{account.profile.location || 'Not set'}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#70688B]">Preferred mode</span>
                <span className="font-medium text-[#1B1633]">{account.profile.workMode}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#70688B]">Rate / target</span>
                <span className="font-medium text-[#1B1633] text-right">{account.profile.expectedRate}</span>
              </div>
            </div>
            <div className="mt-4 border-t border-[#F0ECFA] pt-4">
              <div className="text-xs text-[#70688B]">Listed skills</div>
              <p className="mt-1 text-xs leading-relaxed text-[#1B1633]">
                {account.profile.skills.join(' · ') || 'No skills added yet'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenProfile}
              className="mt-5 w-full rounded-lg border border-[#DFD8F2] bg-[#F9F7FE] px-4 py-2.5 text-sm font-semibold text-[#1B1633] hover:border-[#5B3CE6] hover:text-[#5B3CE6] transition-colors cursor-pointer"
            >
              Edit profile & preferences
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
