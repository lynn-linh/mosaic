// Hand-drawn stickers from the "Earth, Work, Health & Life History" packs, cut out with transparent backgrounds.
// They are small (about 150–230px across), so show them at or below that size to keep them crisp.
const files = import.meta.glob('../assets/stickers/*.webp', { eager: true, import: 'default' }) as Record<string, string>
const STICKERS: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
)

export type StickerName =
  | 'cottage' | 'forest-hills' | 'memory-chest' | 'mountain-sunrise' | 'oak-tree' | 'pocket-watch'
  | 'farmer' | 'rooted-tree' | 'shopfront' | 'sprouting-path' | 'sunrise-hills'

/** Decorative only: hidden from screen readers. */
export function Sticker({ name, className = '' }: { name: StickerName; className?: string }) {
  return <img src={STICKERS[name]} alt="" aria-hidden="true" draggable={false} decoding="async" className={`select-none ${className}`} />
}

/** Life-stage intro cards: the sticker for each stage's icon. */
export const STAGE_STICKER: Record<string, StickerName> = {
  seed: 'rooted-tree', wrench: 'farmer', path: 'pocket-watch', sun: 'sunrise-hills',
}
