import Link from 'next/link'

export type BreadcrumbItem = {
  name: string
  path: string
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <li key={item.path}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {current ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
