import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export function ChartCard({ title, children }) {
    return (
        <div className="bg-white rounded-xl shadow p-4">
            {title && (
                <h3 className="text-md font-medium mb-2">
                    {title}
                </h3>
            )}
            <div className="h-64">
                {children || <div className="text-gray-400">Mock gráfico</div>}
            </div>
        </div>
    );
}

export function RealChart({ data }) {
    return (
        <div className="h-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#3b82f6"
                        strokeWidth={2}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
