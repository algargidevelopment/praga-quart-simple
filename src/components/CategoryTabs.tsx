import type { Category } from '../data/menu'

type Props = { categories: Category[]; activeId: string; onSelect: (id: string) => void }

export function CategoryTabs({ categories, activeId, onSelect }: Props) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Secciones de la carta">
      {categories.map((category) => (
        <button className={`category-tab${activeId === category.id ? ' active' : ''}${category.id === 'comida' ? ' category-tab-feature' : ''}`} key={category.id}
          role="tab" aria-selected={activeId === category.id} onClick={() => onSelect(category.id)}>
          <span className="category-tab-icon">{category.icon}</span>
          {category.id === 'comida'
            ? <span className="category-tab-label"><strong>{category.name}</strong><small>{category.note}</small></span>
            : category.name}
        </button>
      ))}
    </div>
  )
}
