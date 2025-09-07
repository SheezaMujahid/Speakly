export default function Card({ children, className='' }){
return (
<div className={`card-hover rounded-2xl bg-white shadow-soft ring-1 ring-slate-100 ${className}`}>
{children}
</div>
)
}