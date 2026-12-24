import type { Work } from '../../content/projects'

export function WorkCard({ work, details = true }: { work: Work; details?: boolean }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[14px] border border-rule bg-white shadow-[0_14px_30px_-24px_rgba(7,25,51,.4)] transition hover:-translate-y-1 hover:border-blue">
      {work.image && <img src={work.image.startsWith('/') || work.image.startsWith('https://') ? work.image : `/images/${work.image}`} alt="" loading="lazy" className="aspect-[2/1] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold uppercase tracking-wider text-blue">{[work.type, work.industry].filter(Boolean).join(' · ')}</p>
        <h3 className="mt-2 text-xl font-extrabold leading-snug text-ink">{work.name}</h3>
        <p className="mt-2 leading-relaxed text-steel">{work.summary}</p>
        {details && (work.done.length > 0 || work.tools.length > 0 || work.result) && (
          <details className="mt-auto pt-4">
            <summary className="cursor-pointer font-semibold text-blue">Full details</summary>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-steel">
              {work.done.map((d) => <li key={d}>{d}</li>)}
            </ul>
            {work.tools.length > 0 && <p className="mt-3 text-[15px] text-ink"><b>Tools:</b> {work.tools.join(', ')}</p>}
            {work.result && <p className="mt-3 text-[15px] text-ink">{work.result}</p>}
          </details>
        )}
        {work.link && <a href={work.link} target="_blank" rel="noopener noreferrer" className={`${details ? 'mt-4' : 'mt-auto pt-4'} inline-block font-bold text-blue hover:text-ink`}>{work.type === 'Product' ? 'Visit product page' : 'Visit website'} ↗</a>}
      </div>
    </article>
  )
}
