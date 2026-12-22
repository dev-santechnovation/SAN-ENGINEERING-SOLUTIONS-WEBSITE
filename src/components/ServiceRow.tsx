interface Props {
  title: string
  items: readonly string[]
}

export function ServiceRow({ title, items }: Props) {
  return (
    <div className="grid gap-4 border-t border-rule py-8 lg:grid-cols-12 lg:gap-6">
      <h3 className="text-2xl font-semibold text-navy lg:col-span-5 lg:text-3xl">{title}</h3>
      <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:col-span-7">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
