import { RealChart, ChartCard } from "../components/ChartComponents";
import { useChartData } from "../hooks/useChartData";

export default function MainPage() {
    const { data, mockedData } = useChartData();

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight">
                    Galería de Gráficos
                </h1>
                <p className="text-slate-500 mt-1">
                    Visualización de datos en tiempo real y mockeados
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((chart, index) => (
                    <ChartCard key={`real-${index}`} title={`Ventas Reales`}>
                        <RealChart data={chart} />
                    </ChartCard>
                ))}

                {mockedData.map((chart, index) => (
                    <ChartCard key={`mock-${index}`} title={`Mock ${index + 1}`}>
                        <RealChart data={chart} />
                    </ChartCard>
                ))}
            </div>
        </div>
    );
}
