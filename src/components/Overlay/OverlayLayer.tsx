import React, { useEffect, useRef, useState } from 'react';
import { type IChartApi, type ISeriesApi, type MouseEventParams } from 'lightweight-charts';

interface OverlayLayerProps {
    chart: IChartApi;
    series: ISeriesApi<"Candlestick">;
    containerRef: React.RefObject<HTMLDivElement | null>;
}

export const OverlayLayer: React.FC<OverlayLayerProps> = ({ chart, series, containerRef }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [drawings, setDrawings] = useState<Array<{ p1: { time: number, price: number }, p2: { time: number, price: number } }>>([]);
    const [currentDrawing, setCurrentDrawing] = useState<{ p1: { time: number, price: number }, p2: { time: number, price: number } | null } | null>(null);
    const isDrawing = useRef(false);

    // Sync canvas size with chart size
    useEffect(() => {
        if (!containerRef.current) return;
        const updateSize = () => {
            if (containerRef.current) {
                setSize({
                    width: containerRef.current.clientWidth,
                    height: containerRef.current.clientHeight,
                });
            }
        };

        updateSize();
        const resizeObserver = new ResizeObserver(updateSize);
        resizeObserver.observe(containerRef.current);
        return () => resizeObserver.disconnect();
    }, [containerRef]);

    // Main Draw Loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Handle high-DPI displays
        const dpr = window.devicePixelRatio || 1;
        canvas.width = size.width * dpr;
        canvas.height = size.height * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = `${size.width}px`;
        canvas.style.height = `${size.height}px`;

        const render = () => {
            ctx.clearRect(0, 0, size.width, size.height);

            // Draw saved drawings
            ctx.strokeStyle = '#2962ff';
            ctx.lineWidth = 2;

            const drawLine = (p1: { time: number, price: number }, p2: { time: number, price: number }) => {
                const x1 = chart.timeScale().timeToCoordinate(p1.time as any);
                const y1 = series.priceToCoordinate(p1.price);
                const x2 = chart.timeScale().timeToCoordinate(p2.time as any);
                const y2 = series.priceToCoordinate(p2.price);

                if (x1 === null || y1 === null || x2 === null || y2 === null) return;

                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
            };

            drawings.forEach(d => drawLine(d.p1, d.p2));

            // Draw current drawing
            if (currentDrawing && currentDrawing.p2) {
                drawLine(currentDrawing.p1, currentDrawing.p2);
            }
        };

        const handleVisibleTimeRangeChange = () => {
            requestAnimationFrame(render);
        };

        const handleCrosshairMove = (_param: MouseEventParams) => {
            requestAnimationFrame(render);
        };

        chart.timeScale().subscribeVisibleTimeRangeChange(handleVisibleTimeRangeChange);
        chart.subscribeCrosshairMove(handleCrosshairMove);

        requestAnimationFrame(render);

        return () => {
            chart.timeScale().unsubscribeVisibleTimeRangeChange(handleVisibleTimeRangeChange);
            chart.unsubscribeCrosshairMove(handleCrosshairMove);
        };
    }, [chart, series, size, drawings, currentDrawing]);

    // Mouse Interactions
    const handleMouseDown = (e: React.MouseEvent) => {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const time = chart.timeScale().coordinateToTime(x);
        const price = series.coordinateToPrice(y);

        if (time === null || price === null) return;

        isDrawing.current = true;
        setCurrentDrawing({ p1: { time: time as number, price }, p2: { time: time as number, price } });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing.current || !currentDrawing) return;

        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const time = chart.timeScale().coordinateToTime(x);
        const price = series.coordinateToPrice(y);

        if (time === null || price === null) return;

        setCurrentDrawing(prev => prev ? { ...prev, p2: { time: time as number, price } } : null);
    };

    const handleMouseUp = () => {
        if (isDrawing.current && currentDrawing && currentDrawing.p2) {
            setDrawings(prev => [...prev, { p1: currentDrawing.p1, p2: currentDrawing.p2! }]);
            setCurrentDrawing(null);
            isDrawing.current = false;
        }
    };

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                zIndex: 2,
                pointerEvents: 'auto',
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        />
    );
};
