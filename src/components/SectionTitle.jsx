export default function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-white flex items-center gap-2.5">
        {Icon && <Icon className="w-6 h-6 text-cyan-400" />}
        {title}
      </h3>
      {subtitle && <p className="text-slate-400 text-sm mt-1">{subtitle}</p>}
    </div>
  );
}