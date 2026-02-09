
export interface CandleData {
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}

export const generateData = (numberOfCandles: number = 500, initialPrice: number = 100): CandleData[] => {
    const data: CandleData[] = [];
    let currentPrice = initialPrice;
    const now = new Date();
    const dayInMillis = 24 * 60 * 60 * 1000;

    for (let i = 0; i < numberOfCandles; i++) {
        const time = new Date(now.getTime() - (numberOfCandles - i) * dayInMillis).getTime() / 1000;
        const volatility = 2; // Price movement range
        const change = (Math.random() - 0.5) * volatility;
        const open = currentPrice;
        const close = currentPrice + change;
        const high = Math.max(open, close) + Math.random() * volatility;
        const low = Math.min(open, close) - Math.random() * volatility;
        const volume = Math.floor(Math.random() * 10000) + 1000;

        data.push({
            time: time as any, // lightweight-charts accepts number (seconds)
            open,
            high,
            low,
            close,
            volume,
        });

        currentPrice = close;
    }
    return data;
};
