import { useEffect, useState } from "react";

// *** Helper function to format chart data ***
function formatChartData(chart) {
    if (!chart?.labels || !chart?.values) return [];

    return chart.labels.map((label, index) => ({
        name: label,
        value: chart.values[index],
    }));
}

// *** Custom hook to fetch and manage chart data ***
export function useChartData() {
    // We separate real and mocked data for clarity.
    const [data, setData] = useState([]);
    const [mockedData, setMockedData] = useState([]);

    useEffect(() => {
        async function fetchData({ url, setter }) {
            try {
                const response = await fetch(url);
                const result = await response.json();

                const formatted = Object.values(result).map(chart =>
                    formatChartData(chart)
                );

                setter(formatted);
            } catch (error) {
                console.error("Error fetching chart data:", error);
            }
        }

        // The urls can be traslated to a .env variable if needed.
        fetchData({ url: "http://localhost:8000/api/chart-data", setter: setData });
        fetchData({ url: "/mock.json", setter: setMockedData });
    }, []);

    return {
        mockedData,
        data,
    }
}

