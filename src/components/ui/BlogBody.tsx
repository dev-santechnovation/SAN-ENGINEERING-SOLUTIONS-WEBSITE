/**
 * Article text from the admin editor. Blocks are separated by a blank line:
 * "## Heading", "- list item" lines, "![description](image address)", anything else is a paragraph.
 * Rendered as React elements only, so typed HTML is shown as plain text.
 */
export function BlogBody({ text }: { text: string }) {
  const blocks = text.replace(/\r/g, '').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className="grid gap-5 text-[17px] leading-relaxed text-steel">
      {blocks.map((b, i) => {
        const img = /^!\[([^\]]*)\]\(((?:\/|https:\/\/)[^\s)]+)\)$/.exec(b)
        if (img) return <img key={i} src={img[2]} alt={img[1]} loading="lazy" className="mx-auto w-full rounded-[10px]" />
        if (b.startsWith('## ')) return <h2 key={i} className="!mt-3 font-display !text-2xl font-bold text-ink">{b.slice(3)}</h2>
        const lines = b.split('\n')
        if (lines.every((l) => l.startsWith('- ')))
          return <ul key={i} className="grid list-disc gap-1.5 pl-6">{lines.map((l, j) => <li key={j}>{l.slice(2)}</li>)}</ul>
        return <p key={i} className="whitespace-pre-line break-words">{b}</p>
      })}
    </div>
  )
}
