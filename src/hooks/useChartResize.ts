import { useEffect } from 'react';

export const useChartResize = (
    containerRef: React.RefObject<HTMLDivElement | null>,
    chart: any
) => {
    useEffect(() => {
        if (!containerRef.current || !chart) return;

        const resizeObserver = new ResizeObserver((entries) => {
            if (entries.length === 0 || entries[0].target !== containerRef.current) {
                return;
            }

            const { width, height } = entries[0].contentRect;
            chart.applyOptions({ width, height });
        });

        resizeObserver.observe(containerRef.current);

        return () => resizeObserver.disconnect();
    }, [containerRef, chart]);
};
