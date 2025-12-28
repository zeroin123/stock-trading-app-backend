import {createRefreshStockPricesTask} from './createRefreshStockPricesTask.js'

const Symbol = 'TSLA'

export {scheduleTask} from './scheduleTask.js'

export const tasks = [
    createRefreshStockPricesTask(Symbol)
]