export const scheduleTask = async(func,freq,app)=>{
    await func(app);
    setTimeout(()=> scheduleTask(func,freq,app),freq)
}