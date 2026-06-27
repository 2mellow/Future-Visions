import { FaPlus } from "react-icons/fa";

import { Doughnut, Line } from "react-chartjs-2";
import {
    Chart as ChartJS, CategoryScale, LinearScale,
    PointElement, LineElement, Title,
    Tooltip, Legend, Filler, ArcElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement,
    Title, Tooltip, Legend, Filler, ArcElement,
);

const DEF_OPTIONS = {
    interaction: {
        mode: 'nearest' as 'nearest', // or 'index'
        intersect: false, // allows tapping near data points
        axis: 'x' as 'x',
    }
}

export const ScoreCard = () => {
    const bars = [30, 50, 80, 100, 80, 60, 40]; // Sample heights

    return (
        <div className="flex-shrink-0 w-[35vw] h-40 rounded-xl bg-chart1 p-3 flex flex-col justify-between  shadow-lg ">
            <div className="flex justify-between items-start">
                <span className="text-sm font-semibold">Score</span>
                <FaPlus className="bg-chart1 opacity-70" />
            </div>

            {/* Bar chart */}
            <div className="flex justify-between items-end h-20">
                {bars.map((height, index) => (
                    <div
                        key={index}
                        className="w-1.5 rounded-full bg-white bg-opacity-60"
                        style={{ height: `${height}%` }}
                    />
                ))}
            </div>

            <div className="text-lg font-bold">88%</div>
        </div>
    );
};

export const HydrationCard = () => {
    const data = {
        labels: ["", "", "", "", "", ""],
        datasets: [
            {
                data: [35, 30, 25, 30, 20, 25],
                borderColor: "#fff",
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
            },
        ],
    };

    const options = {
        ...DEF_OPTIONS,
        plugins: { legend: { display: false } },
        scales: { x: { display: false }, y: { display: false } },
        responsive: true,
        maintainAspectRatio: false,
    };

    return (
        <div className="flex-shrink-0 w-[35vw] h-40 rounded-xl bg-blue-600 p-3 text-white flex flex-col justify-between">
            <div className="flex justify-between text-sm font-semibold">
                <span>Hydration</span>
                <span>💧</span>
            </div>

            <div className="h-14">
                <Line data={data} options={options} />
            </div>

            <div className="text-lg font-bold">
                781<span className="text-sm font-light">ml</span>
            </div>
        </div>
    );
}

export const StepsCaloriesCard = ({ ver }: { ver: 'steps' | 'calories' }) => {
    const vals = ver === 'steps' ?
        {
            label: 'Steps 🚶',
            data: [5000, 7200, 6800, 8000, 9000, 10000, 9500],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            tension: 0.4,
            fill: true,
        } :
        {
            label: 'Calories Burnt 🔥',
            data: [250, 300, 270, 340, 400, 420, 390],
            borderColor: '#f97316',
            backgroundColor: 'rgba(249, 115, 22, 0.2)',
            tension: 0.4,
            fill: true,
        }
    const title = `Weekly ${vals.label}`
    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            vals
        ],
    };

    const options = {
        ...DEF_OPTIONS,
        responsive: true,
        plugins: {
            legend: {
                display: false,
                // position: 'top' as const,
            },
            title: {
                display: true,
                text: title,
            },
        },
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Line data={data} options={options} />
        </div>
    );
};

interface ILegendData { title: string, color: string }
export const LegendItems = ({ data, className }: { data: ILegendData[], className?: string }) => {
    return (
        <div className={`flex items-center justify-center ${className}`} >
            {data.map(d => {
                return (
                    <div key={d.title} className="flex items-center gap-2 " >
                        <div className="w-[8px] h-[8px] rounded-full " style={{ background: d.color }} ></div>
                        <p>{d.title}</p>
                    </div>
                )
            })}
        </div>
    )
}

export const WeeklyCaloriesCard = ({ showTitle }: { showTitle?: boolean }) => {
    const takenColor = '#3b82f680'
    const burntColor = '#ef444480'

    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Taken 🥗',
                data: [2200, 2100, 2300, 2000, 2500, 2600, 2400],
                borderColor: '#3b82f6',
                backgroundColor: takenColor,
                tension: 0.4,
                // fill: true,
                pointRadius: 1.8,
            },
            {
                label: 'Burned 🔥',
                data: [1800, 1900, 2000, 2100, 2200, 2300, 2200],
                borderColor: '#ef4444',
                backgroundColor: burntColor,
                tension: 0.4,
                // fill: true,
                pointRadius: 1.8,
            }
        ]
    };

    const options = {
        ...DEF_OPTIONS,
        responsive: true,
        plugins: {
            legend: {
                display: false,
                position: 'top' as const
            },
            tooltip: {
                callbacks: {
                    label: (ctx: any) => `${ctx.dataset.label}: ${ctx.parsed.y} kcal`
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Calories (kcal)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Day of the Week'
                }
            }
        }
    };
    const legData = [{ title: 'Taken', color: takenColor }, { title: 'Burned', color: burntColor }]
    return (
        <div className="max-w-2xl mx-auto p-4">
            {showTitle && <h2 className="text-xl font-semibold text-center mb-4">Weekly Calorie Tracker</h2>}
            <LegendItems data={legData} className="text-xs gap-6 " />
            <Line data={data} options={options} />
        </div>
    );
};


export const CaloriesProgressDonut = ({ taken = 3200, goal = 5000 }) => {
    const remaining = goal - taken;
    const colors = ['#4ade80', '#f87171']
    const labels = [
        { title: 'Taken', color: colors[0] },
        { title: 'Remaining', color: colors[1] }
    ]
    const data = {
        labels: ['Taken', 'Remaining'],
        datasets: [
            {
                data: [taken, remaining > 0 ? remaining : 0],
                backgroundColor: colors, // green, red
                borderColor: ['#22c55e', '#ef4444'],
                borderWidth: 2,
            },
        ],
    };

    const options = {
        cutout: '70%',
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
                position: 'bottom' as 'bottom',
                labels: {
                    color: '#555',
                    font: {
                        size: 14,
                    },
                },
            },
        },
    };

    return (
        <div className="w-[80px] h-[80px] mx-auto ">
            {/* <LegendItems data={labels} className="flex-col gap-1 " /> */}
            <Doughnut data={data} options={options} />
        </div>
    );
};
