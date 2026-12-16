 const catchAsyncError = (theFunction) => {
    return (req, res, next) => {
        Promise.resolve(theFunction(req, res, next))
        .catch((error)=>{
            next(error)
        });
    }
} 

export default catchAsyncError;