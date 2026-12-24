import { skillGroups, TIERS } from '../../content/skills'

const TIER_STYLE = { core: { dot: 'bg-blue', head: 'bg-blue/10 text-blue' }, niche: { dot: 'bg-teal', head: 'bg-teal/10 text-teal' }, superNiche: { dot: 'bg-orange', head: 'bg-orange/10 text-orange' } }

/** Every skill as one card-style table per discipline: Core, Niche and Super Niche side by side (stacked on small screens). */
export function SkillWall() {
  return (
    <div className="mx-auto mt-12 max-w-6xl space-y-8">
      {skillGroups.map((g) => {
        const rows = Math.max(...TIERS.map((t) => g[t.key].length))
        return (
          <section key={g.id} aria-label={`${g.label} skills`} className="card-lift overflow-hidden rounded-[16px] border border-rule bg-white">
            <h3 className="px-5 pb-3 pt-5 text-center text-2xl font-extrabold text-ink">{g.label}</h3>
            <div className="space-y-4 px-3 pb-4 md:hidden">
              {TIERS.map((t) => (
                <div key={t.key}>
                  <h4 className={`flex items-center gap-2 rounded-[10px] px-4 py-2.5 text-[15px] font-bold ${TIER_STYLE[t.key].head}`}>
                    <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${TIER_STYLE[t.key].dot}`} />{t.label}
                  </h4>
                  <ul className="px-4">
                    {g[t.key].map(([name]) => <li key={name} className="border-b border-rule py-2.5 text-[15px] text-ink last:border-0">{name}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="hidden px-3 pb-3 md:block">
              <table className="w-full table-fixed border-separate border-spacing-x-2 border-spacing-y-0 text-left text-[15px]">
                <thead>
                  <tr>
                    {TIERS.map((t) => (
                      <th key={t.key} scope="col" className={`rounded-[10px] px-4 py-2.5 font-bold ${TIER_STYLE[t.key].head}`}>
                        <span className="flex items-center gap-2"><span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${TIER_STYLE[t.key].dot}`} />{t.label}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: rows }, (_, i) => (
                    <tr key={i}>
                      {TIERS.map((t) => {
                        const name = g[t.key][i]?.[0]
                        return <td key={t.key} className={`px-4 py-2.5 align-top text-ink ${name ? 'border-b border-rule' : ''}`}>{name}</td>
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      })}
    </div>
  )
}
