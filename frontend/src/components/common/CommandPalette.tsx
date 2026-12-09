import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Eye,
  Layers,
  Network,
  Search,
  X,
} from 'lucide-react';
import { useAtlas } from '../../context/AtlasContext';
import { ALL_NODES } from '../../data/knowledgeGraph';
import { ATLAS_CATALOG, BOARD_CATALOG } from '../../data/boards';
import { ATLAS_STORIES } from '../../data/stories';
import { CATEGORY_CONFIG } from '../../data/metadata';
import { UiThemeId } from '../../types/knowledge';

interface PaletteItem {
  id: string;
  group: 'Stories' | 'Atlases' | 'Boards' | 'Concepts' | 'Eye-Comfort Themes';
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: string;
  action: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<Props> = ({ open, onClose }) => {
  const {
    switchAtlas,
    openBoard,
    selectNode,
    setActiveNav,
    setUiTheme,
    showToast,
  } = useAtlas();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const results: PaletteItem[] = [];

    // 1. Stories (6 Atlas Narratives)
    for (const atlas of ATLAS_CATALOG) {
      const story = ATLAS_STORIES[atlas.id];
      if (!story) continue;
      const hay = `story ${story.title} ${story.subtitle} ${atlas.name}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          id: `story-${atlas.id}`,
          group: 'Stories',
          title: `Story: ${story.title}`,
          subtitle: `${atlas.shortName} · ${story.chapters.length} chapters (~${story.estimatedMinutes} min)`,
          badge: 'Story Mode',
          action: () => {
            switchAtlas(atlas.id);
            setActiveNav('learn');
            onClose();
          },
        });
      }
    }

    // 2. Eye-Comfort Themes
    const themes: { id: UiThemeId; title: string; subtitle: string }[] = [
      { id: 'sepia', title: 'Warm Paper (Sepia) Theme', subtitle: 'Low blue-light archival parchment for eye relief' },
      { id: 'sage', title: 'Sage Calm Theme', subtitle: 'Soft botanical eucalyptus green background' },
      { id: 'twilight', title: 'Warm Twilight Theme', subtitle: 'Low-glare warm charcoal dark mode' },
      { id: 'midnight', title: 'Obsidian Midnight Theme', subtitle: 'Original NeuraAtlas signature dark theme' },
    ];
    for (const t of themes) {
      const hay = `theme color eye ${t.title} ${t.subtitle}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          id: `theme-${t.id}`,
          group: 'Eye-Comfort Themes',
          title: t.title,
          subtitle: t.subtitle,
          badge: 'Theme',
          action: () => {
            setUiTheme(t.id);
            showToast(`Theme: ${t.title.replace(' Theme', '')}`, t.subtitle, 'accent');
            onClose();
          },
        });
      }
    }

    // 3. Atlases
    for (const atlas of ATLAS_CATALOG) {
      const hay = `atlas ${atlas.name} ${atlas.shortName} ${atlas.tagline}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          id: `atlas-${atlas.id}`,
          group: 'Atlases',
          title: atlas.name,
          subtitle: atlas.tagline,
          badge: 'Atlas',
          action: () => {
            switchAtlas(atlas.id);
            setActiveNav('explore');
            onClose();
          },
        });
      }
    }

    // 4. Dedicated Boards (when searching)
    if (q) {
      for (const board of BOARD_CATALOG) {
        const hay = `board ${board.name} ${board.shortName} ${board.description}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({
            id: `board-${board.id}`,
            group: 'Boards',
            title: board.shortName,
            subtitle: board.description,
            badge: board.level,
            action: () => {
              openBoard(board.id);
              setActiveNav('explore');
              onClose();
            },
          });
        }
      }
    }

    // 5. Concepts, Papers, Researchers & Models (up to 14 matching results)
    const matchingNodes = ALL_NODES.filter((n) => {
      if (!q) {
        return ['transformer', 'ip-2d-convolution', 'gpu-im2col-conv', 'aud-mel-spectrogram', 'xr-visual-slam', 'agentic-ai'].includes(n.id);
      }
      return `${n.label} ${n.shortLabel ?? ''} ${n.tagline} ${n.category} ${n.year}`.toLowerCase().includes(q);
    }).slice(0, q ? 14 : 6);

    for (const n of matchingNodes) {
      const cat = CATEGORY_CONFIG[n.category];
      results.push({
        id: `node-${n.id}`,
        group: 'Concepts',
        title: n.label,
        subtitle: `${n.year} · ${n.tagline}`,
        badge: cat.label,
        badgeColor: cat.color,
        action: () => {
          selectNode(n.id, true);
          onClose();
        },
      });
    }

    return results.slice(0, 22);
  }, [query, switchAtlas, openBoard, selectNode, setActiveNav, setUiTheme, showToast, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
    } else if (e.key === 'Enter' && items[activeIndex]) {
      e.preventDefault();
      items[activeIndex].action();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const groupIcon = (group: PaletteItem['group']) => {
    switch (group) {
      case 'Stories':
        return <BookOpen className="h-3.5 w-3.5 text-emerald-300" />;
      case 'Atlases':
        return <Layers className="h-3.5 w-3.5 text-amber-300" />;
      case 'Boards':
        return <Compass className="h-3.5 w-3.5 text-cyan-300" />;
      case 'Eye-Comfort Themes':
        return <Eye className="h-3.5 w-3.5 text-violet-300" />;
      default:
        return <Network className="h-3.5 w-3.5 text-rose-300" />;
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-3 pt-[10vh] backdrop-blur-sm sm:px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#121622] shadow-2xl"
      >
        {/* Search Input */}
        <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-amber-300" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to any concept, Atlas, Story, Board, or Eye-Comfort Theme..."
            className="min-w-0 flex-1 bg-transparent text-sm text-[#F5F1EA] placeholder-slate-400 outline-none"
          />
          <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close quick jump"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Ranked Results */}
        <div className="max-h-[60dvh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-slate-400">
              No matching concepts, stories, or themes found for "{query}".
            </div>
          ) : (
            <div className="space-y-1">
              {items.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'bg-amber-400/15 ring-1 ring-amber-400/40'
                        : 'hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5">
                        {groupIcon(item.group)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#F5F1EA]">{item.title}</div>
                        <div className="truncate text-[11px] text-slate-400">{item.subtitle}</div>
                      </div>
                    </div>
                    {item.badge && (
                      <span
                        className="shrink-0 rounded px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase"
                        style={
                          item.badgeColor
                            ? { backgroundColor: `${item.badgeColor}20`, color: item.badgeColor }
                            : undefined
                        }
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#0C1018] px-4 py-2 text-[10.5px] text-slate-400">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span className="font-mono text-[10px]">NeuraAtlas Quick Jump</span>
        </div>
      </div>
    </div>
  );
};
