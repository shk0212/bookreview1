'use client';

import { Search, X } from 'lucide-react';
import { SortOption } from '@/lib/types';
import { cn } from '@/lib/utils';

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
  filteredCount: number;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'latest', label: '최신순' },
  { value: 'rating-desc', label: '별점 높은순' },
  { value: 'rating-asc', label: '별점 낮은순' },
  { value: 'title', label: '제목순' },
];

export function SearchFilter({
  search,
  onSearchChange,
  sort,
  onSortChange,
  totalCount,
  filteredCount,
}: SearchFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search */}
      <div className="relative flex-1 w-full sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="제목 또는 저자 검색..."
          aria-label="책 검색"
          className="w-full border border-input bg-background rounded pl-8 pr-8 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
        />
        {search && (
          <button
            onClick={() => onSearchChange('')}
            aria-label="검색어 지우기"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Sort tabs */}
      <div
        className="flex items-center bg-secondary rounded overflow-hidden border border-border"
        role="group"
        aria-label="정렬 기준"
      >
        {SORT_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onSortChange(value)}
            aria-pressed={sort === value}
            className={cn(
              'px-3 py-1.5 text-xs font-medium transition-colors',
              sort === value
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Count */}
      <span className="text-xs text-muted-foreground ml-auto sm:ml-0 whitespace-nowrap">
        {search
          ? `${filteredCount} / ${totalCount}권`
          : `${totalCount}권`}
      </span>
    </div>
  );
}
