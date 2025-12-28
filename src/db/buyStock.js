import User from '../models/User.js'

export const buyStock = async(numberOfShares,currentSharePrice)=>{
    const cost = numberOfShares * currentSharePrice
    const updatedUserInfo = await User.updateOne({},
        {$inc:{
            numberOfSharesOwned : numberOfShares,
            cashValue: -cost
        }  
         }
    ) 
    return updatedUserInfo;
} 