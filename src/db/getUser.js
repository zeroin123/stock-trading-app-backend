import User from '../models/User.js'

export const getUser = async()=>{
    const user = await User.findOne({});
    return user
}