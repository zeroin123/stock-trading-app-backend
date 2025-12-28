import {getUserInfoRoute} from './getUserInfoRoute.js';
import {getStockHistoryRoute} from './getStockHistoryRoute.js'
import { buyStockRoute } from './buyStockRoute.js';
import { sellStockRoute} from './sellStockRoute.js';

export const routes = [
    getUserInfoRoute,
    getStockHistoryRoute,
    buyStockRoute,
    sellStockRoute
];
