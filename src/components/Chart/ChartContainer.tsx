import React, { useEffect, useRef, useState } from 'react';
import { createChart, CandlestickSeries, HistogramSeries, type IChartApi, type ISeriesApi, type UTCTimestamp } from 'lightweight-charts';
import { generateData } from '../../utils/mockData';
import { useChartResize } from '../../hooks/useChartResize';
import { OverlayLayer } from '../Overlay/OverlayLayer';

export const ChartContainer: React.FC = () => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const [chart, setChart] = useState<IChartApi | null>(null);
    const [series, setSeries] = useState<ISeriesApi<"Candlestick"> | null>(null);

    useEffect(() => {
        if (!chartContainerRef.current) return;

        // Create Chart
        const chartInstance = createChart(chartContainerRef.current, {
            layout: {
                background: { color: '#131722' },
                textColor: '#d1d4dc',
            },
            grid: {
                vertLines: { color: '#2a2e39' },
                horzLines: { color: '#2a2e39' },
            },
            width: chartContainerRef.current.clientWidth,
            height: chartContainerRef.current.clientHeight,
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
            },
        });

        // Add Candlestick Series
        // Add Candlestick Series
        const candleSeries = chartInstance.addSeries(CandlestickSeries, {
            upColor: '#089981',
            downColor: '#f23645',
            borderVisible: false,
            wickUpColor: '#089981',
            wickDownColor: '#f23645',
        });

        // Add Volume Series
        // Add Volume Series
        const volumeSeries = chartInstance.addSeries(HistogramSeries, {
            priceFormat: {
                type: 'volume',
            },
            priceScaleId: '', // Overlay on the main chart? Or separate? Let's use separate for clarity usually, but overlay is common too. Let's stick to overlay on bottom for now with margin.
        });

        volumeSeries.priceScale().applyOptions({
            scaleMargins: {
                top: 0.8,
                bottom: 0,
            },
        });

        // Generate and Set Data
        const data = generateData(1000);

        // Map data for candlesticks
        const candleData = data.map(d => ({
            time: d.time as UTCTimestamp,
            open: d.open,
            high: d.high,
            low: d.low,
            close: d.close
        }));

        // Map data for volume
        const volumeData = data.map(d => ({
            time: d.time as UTCTimestamp,
            value: d.volume,
            color: d.close > d.open ? '#089981' : '#f23645',
        }));

        candleSeries.setData(candleData);
        volumeSeries.setData(volumeData);

        setChart(chartInstance);
        setSeries(candleSeries);

        return () => {
            chartInstance.remove();
        };
    }, []);

    useChartResize(chartContainerRef, chart);

    return (
        <div ref={chartContainerRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
            {chart && series && <OverlayLayer chart={chart} series={series} containerRef={chartContainerRef} />}
        </div>
    );
};
