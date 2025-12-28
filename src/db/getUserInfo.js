import {getUser} from './getUser.js'
import {getCurrentSharePrice} from './getCurrentSharePrice.js'

export const getUserInfo = async(stockHistory)=>{
    const currentSharePrice = await getCurrentSharePrice(stockHistory);
    const {cashValue,numberOfSharesOwned} = await getUser();
    const sharesValue = currentSharePrice * numberOfSharesOwned;
    return {
        cashValue,
        numberOfSharesOwned,
        sharesValue
    }
}