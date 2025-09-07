import WaveTop from './WaveTop'
import WaveBottom from './WaveBottom'


export default function BackgroundDecor(){
return (
<div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
{/* Soft bulbs */}
<div className="absolute inset-0 bg-radial-spot" />
<div className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full blur-3xl" style={{background:'radial-gradient(circle at 30% 30%, rgba(58,155,255,.22), transparent 60%)'}} />
<div className="absolute top-24 -right-24 h-[520px] w-[520px] rounded-full blur-3xl" style={{background:'radial-gradient(circle at 60% 40%, rgba(16,185,129,.18), transparent 60%)'}} />


{/* Waves at hero top/bottom */}
<div className="absolute top-0 left-0 right-0 opacity-70">
<WaveTop />
</div>
<div className="absolute top-[540px] left-0 right-0 opacity-70 rotate-180">
<WaveBottom />
</div>
</div>
)
}