export default function SectionTitle({ eyebrow, title, subtitle, align = 'center', className=''}){
const alignments = {
left: 'text-left',
center: 'text-center',
}
return (
<div className={`${alignments[align]} ${className}`}>
{eyebrow && <div className="inline-flex items-center rounded-full bg-brand-50 text-brand-700 px-3 py-1 text-xs font-semibold">
{eyebrow}
</div>}
<h2 className="mt-4 text-3xl md:text-4xl font-bold text-ink">{title}</h2>
{subtitle && <p className="mt-3 text-slate-600 max-w-2xl mx-auto md:mx-0">{subtitle}</p>}
</div>
)
}