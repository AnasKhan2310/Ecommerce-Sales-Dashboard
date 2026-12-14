import React from 'react';
import { Upload, Download } from 'lucide-react';
import { CurrencyCode, PageId } from '../../types/analytics';
import { SUPPORTED_CURRENCIES } from '../../utils/formatters';
import { NAV_ITEMS } from './Sidebar';

interface TopBarProps {
  activePage: PageId;
  companyName: string;
  datasetName: string;
  cleanRowsCount: number;
  hasCostData: boolean;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onUploadClick: () => void;
  onExportClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  companyName,
  datasetName,
  cleanRowsCount,
  hasCostData,
  currency,
  onCurrencyChange,
  onUploadClick,
  onExportClick
}) => {
  const currentNav = NAV_ITEMS.find((n) => n.id === activePage);

  return (
    <header className="no-print mb-4 flex items-center justify-between gap-2 sm:gap-3 pb-3.5 border-b border-slate-200/80">
      {/* Left: Icon + Title */}
      <div className="flex items-center gap-2.5 min-w-0">
        <img
          src="/favicon.svg"
          alt="Sales Intelligence"
          className="w-8 h-8 rounded-lg shadow-xs shrink-0 md:hidden"
        />
        <div className="min-w-0">
          <div className="text-[11px] text-slate-500 font-medium truncate">
            {companyName} <span aria-hidden="true">/</span>{' '}
            <span className="text-[#008d97] font-semibold">{currentNav?.label ?? 'Dashboard'}</span>
          </div>
          <h1 className="text-base sm:text-xl font-bold tracking-tight text-slate-900 truncate">
            Sales Intelligence
          </h1>
        </div>
      </div>

      {/* Middle: Clean Unboxed Status (Desktop only) */}
      <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 font-medium whitespace-nowrap">
        <span className="text-slate-700 font-semibold truncate max-w-[200px]" title={datasetName}>
          {datasetName}
        </span>
        <span aria-hidden="true">·</span>
        <span className="font-mono-numbers">{cleanRowsCount.toLocaleString('en-US')} rows</span>
        <span aria-hidden="true">·</span>
        <span>{hasCostData ? 'Profit enabled' : 'Revenue only'}</span>
      </div>

      {/* Right: Currency + Primary Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <select
          aria-label="Active currency"
          title="Display currency"
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
          className="min-h-[38px] px-2 sm:px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#00bac7] cursor-pointer"
        >
          {SUPPORTED_CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} ({c.symbol.trim()})
            </option>
          ))}
        </select>

        <button
          onClick={onUploadClick}
          className="min-h-[38px] px-2.5 sm:px-4 py-1.5 rounded-xl bg-[#00bac7] hover:bg-[#00a3af] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer whitespace-nowrap"
        >
          <Upload className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden xs:inline sm:inline">Upload</span>
        </button>
        <button
          onClick={onExportClick}
          className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          title="Reports & Export"
        >
          <Download className="w-3.5 h-3.5 shrink-0 text-[#008d97]" />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>
    </header>
  );
};
