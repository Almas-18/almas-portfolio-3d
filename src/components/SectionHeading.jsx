export default function SectionHeading({ title, sub }) {
  return (
    <div className="reveal mb-14 max-w-2xl">
      <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {title}
        <span className="text-grad">.</span>
      </h2>
      {sub && <p className="mt-4 text-lg text-slate-400">{sub}</p>}
    </div>
  )
}
