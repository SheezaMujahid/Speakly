export default function Badge({ children, className='' }){
return (
<span className={`inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold shadow-soft ring-1 ring-white/60 ${className}`}>
{children}
</span>
)
}