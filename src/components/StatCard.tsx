interface StatCardProps {
    title: string;
    value: number;
    color: 'blue' | 'amber' | 'emerald';
}

const colorStyles = {
    blue: 'text-blue-600 bg-blue-50 border-blue-200 hover:border-blue-400 focus-within:ring-blue-500',
    amber: 'text-amber-600 bg-amber-50 border-amber-200 hover:border-amber-400 focus-within:ring-amber-500',
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-200 hover:border-emerald-400 focus-within:ring-emerald-500',
};

export function StatCard({ title, value, color }: StatCardProps) {
    return (
        <div 
          tabIndex={0}
          className={`rounded-xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-within:ring-2 ${colorStyles[color]}`}>
            <p className="text-sm font-medium opacity-80">{title}</p>
            <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
    );
}

export default StatCard;