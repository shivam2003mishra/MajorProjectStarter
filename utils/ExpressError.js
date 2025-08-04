// class ExpressError extends Error{
//     constructor(statusCode,message){
//         super();
//         this.statusCode=statusCode;
//         this.message=this.message;
//     }
// }
// module.exports=ExpressError;    
class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message);              
        this.status = statusCode;    
    }
}

module.exports = ExpressError;
