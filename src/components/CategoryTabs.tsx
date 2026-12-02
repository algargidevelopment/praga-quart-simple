import type { Category } from '../data/menu'

type Props = { categories: Category[]; activeId: string; onSelect: (id: string) => void }

function CategoryIcon({ id }: { id: string }) {
  const icon = (() => {
    switch (id) {
      case 'comida': return <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.4"/><path d="M3 5v5M5 5v5M7 5v5M5 10v9M20 5v14M18 5v5h2"/></>
      case 'cervezas': return <><path d="M5 8h11v11H5zM16 10h2.2a2.8 2.8 0 0 1 0 5.6H16"/><path d="M6 8c0-1.6 1.2-2.6 2.6-2.6.7-1.7 3.2-1.8 4-.1 1.7-.5 3.1.7 3.1 2.7M8 11v5M11 11v5"/></>
      case 'destilados': return <><path d="M9 4h6v3l2 2v9.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 18.5V9l2-2z"/><path d="M9 7h6M8 13h8M10 4V2.8h4V4"/></>
      case 'cocteles': return <><path d="M4 5h16l-7 7v5h4v2H7v-2h4v-5z"/><path d="m15 5 3-2M17 3l2 1M9 8h6"/></>
      case 'vinos': return <><path d="M7 3h10v5a5 5 0 0 1-10 0zM12 13v7M8.5 20h7"/><path d="M7.5 8h9"/></>
      case 'sin-alcohol': return <><path d="M7 8h10l-1 11H8zM10 8l5-5M9 12h6"/><path d="M11 13.5h.01M14 16h.01"/></>
      case 'sidras': return <><path d="M12 7c-1.8-2.1-5.3-1.3-6 1.7-.8 3.6 2.3 8.3 5.2 9.8.6.3 1 .3 1.6 0 2.9-1.5 6-6.2 5.2-9.8C17.3 5.7 13.8 4.9 12 7z"/><path d="M12 7c-.1-2.2 1.4-3.8 4.2-4M12 7c.5-1.7 1.7-2.5 3.1-2.8"/></>
      default: return <><path d="M12 3.5 14.4 9l6 .6-4.5 4 1.3 6-5.2-3.1-5.2 3.1 1.3-6-4.5-4 6-.6z"/></>
    }
  })()
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icon}</svg>
}

export function CategoryTabs({ categories, activeId, onSelect }: Props) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Secciones de la carta">
      {categories.map((category) => (
        <button className={`category-tab${activeId === category.id ? ' active' : ''}${category.id === 'comida' ? ' category-tab-feature' : ''}`} key={category.id}
          role="tab" aria-selected={activeId === category.id} onClick={() => onSelect(category.id)}>
          <span className={`category-tab-icon category-tab-icon-${category.id}`}><CategoryIcon id={category.id} /></span>
          {category.id === 'comida'
            ? <span className="category-tab-label"><strong>{category.name}</strong><small>{category.note}</small></span>
            : category.name}
        </button>
      ))}
    </div>
  )
}
