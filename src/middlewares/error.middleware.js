function errorMiddleware (err,req,res){
    res.status(500).json({message: 'Internal Server Error'});
   
}
module.exports = errorMiddleware;
