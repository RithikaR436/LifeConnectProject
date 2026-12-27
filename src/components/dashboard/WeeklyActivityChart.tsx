import { useState } from 'react';

interface WeeklyActivityChartProps {
  title: string;
  unit: string;
  values: number[];
  accentHex: string;
  onAdjustToday: (delta: number) => void;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function WeeklyActivityChart({
  title,
  unit,
  values,
  accentHex,
  onAdjustToday,
}: WeeklyActivityChartProps) {
  const safeValues = values.length === 7 ? values : [0, 0, 0, 0, 0, 0, 0];
  const [selectedDay, setSelectedDay] = useState<number>(4);

  const maxVal = Math.max(...safeValues, unit === '$' ? 100 : 4);
  const total = safeValues.reduce((sum, v) => sum + v, 0);
  const formatValue = (v: number) =>
    unit === '$' ? `$${v.toFixed(0)}` : `${v % 1 === 0 ? v : v.toFixed(1)} ${unit}`;

  return (
    <div className="rounded-2xl border border-[#DFD8F2] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#1B1633]">{title}</h2>
          <p className="mt-0.5 text-xs text-[#70688B]">
            Weekly total:{' '}
            <span className="font-mono font-medium text-[#1B1633] tabular-nums">
              {formatValue(total)}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#70688B]">
            {DAYS[selectedDay]}:{' '}
            <span className="font-mono font-semibold text-[#1B1633] tabular-nums">
              {formatValue(safeValues[selectedDay])}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onAdjustToday(unit === '$' ? 25 : unit === 'hrs' ? 0.5 : 1)}
            className="rounded-md border border-[#DFD8F2] bg-[#F9F7FE] px-2.5 py-1 text-xs font-medium text-[#5B3CE6] hover:bg-[#EEE9FD] transition-colors cursor-pointer whitespace-nowrap"
          >
            + Log {unit === '$' ? '$25' : unit === 'hrs' ? '0.5h' : '1'}
          </button>
        </div>
      </div>

      {/* Bar chart rendered with accessible SVG-free flex geometry for crisp responsiveness */}
      <div
        role="group"
        aria-label={`${title} bar chart`}
        className="mt-6 grid grid-cols-7 gap-2 sm:gap-3 items-end h-[168px] pt-4 border-b border-[#ECE6FA]"
      >
        {safeValues.map((val, idx) => {
          const pct = Math.max(val > 0 ? 10 : 3, Math.round((val / maxVal) * 100));
          const isSelected = idx === selectedDay;
          return (
            <button
              key={DAYS[idx]}
              type="button"
              onClick={() => setSelectedDay(idx)}
              aria-label={`${DAYS[idx]}: ${formatValue(val)}`}
              className="group flex h-full flex-col items-center justify-end gap-2 cursor-pointer focus-visible:outline-offset-4"
            >
              <span className="text-[11px] font-mono text-[#70688B] group-hover:text-[#1B1633] tabular-nums">
                {val > 0 ? (unit === '$' ? `$${val}` : val) : '—'}
              </span>
              <span className="relative flex w-full max-w-[44px] flex-1 items-end">
                <span
                  className="w-full rounded-t-lg transition-all duration-200"
                  style={{
                    height: `${pct}%`,
                    backgroundColor: isSelected ? accentHex : '#E5DEF8',
                    opacity: val === 0 ? 0.55 : 1,
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 grid grid-cols-7 gap-2 sm:gap-3 text-center">
        {DAYS.map((day, idx) => (
          <span
            key={day}
            className={`text-xs ${
              idx === selectedDay ? 'font-semibold text-[#1B1633]' : 'text-[#70688B]'
            }`}
          >
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}
