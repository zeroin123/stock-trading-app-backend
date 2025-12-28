import fetch from 'node-fetch';
import {APIKey} from '../API.js'

export const loadStockHistory = async(symbol) => {
    const apiUrl = 'https://www.alphavantage.co/query?function=TIME_SERIES_DAILY'
    +`&symbol=${symbol}`
    +`&apikey=${APIKey}`
    const response = await fetch(apiUrl);
    const history = await response.json();
    return history;
}