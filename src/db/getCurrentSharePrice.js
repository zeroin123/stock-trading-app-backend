export const getCurrentSharePrice = async (stockHistory) => {
    const timesSeries = stockHistory['Time Series (Daily)'];
    const Prices = Object.values(timesSeries);
    const recentPrices = Prices[0];
    const currentSharePrice = Number(recentPrices['4. close']);
    return currentSharePrice;
}