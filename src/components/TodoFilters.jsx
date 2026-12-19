
const filters = [
    { value: "all", label: "Все" },
    { value: "active", label: "Активные" },
    { value: "completed", label: "Выполненные" },
];

export default function TodoFilters({ filter, onChange }) {
    return (
        <div className="filters">
            {filters.map((item) => (
                <button
                    key={item.value}
                    className={filter === item.value ? "active" : ""}
                    onClick={() => onChange(item.value)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
}
