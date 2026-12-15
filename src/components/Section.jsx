/** Frosted card; tracks the pointer so its spotlight follows the cursor. */
export function Glass({ as: Tag = 'div', className = '', style, children, ...rest }) {
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag onPointerMove={onPointerMove} className={`glass ${className}`} style={style} {...rest}>
      {children}
    </Tag>
  )
}

export function Section({ id, title, right, intro, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-28 pt-24 sm:pt-32 ${className}`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 className="font-display text-[clamp(34px,4.6vw,52px)] font-[700] leading-[0.98] tracking-[-0.03em] text-ink">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-[68ch] text-[16.5px] leading-[1.65] text-ink-soft">{intro}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  )
}

export function CardLabel({ children }) {
  return <p className="mb-4 font-mono text-[11.5px] text-muted">{children}</p>
}
