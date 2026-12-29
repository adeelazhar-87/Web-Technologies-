function requestLogger(req,res,next){const started=Date.now();res.on('finish',()=>console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now()-started}ms`));next();}
function pageLocals(req,res,next){const cart=req.session.cart||[];res.locals.cartCount=cart.reduce((sum,item)=>sum+item.qty,0);res.locals.flash={success:req.flash('success'),error:req.flash('error')};res.locals.money=value=>Number(value||0).toFixed(2);next();}
module.exports={requestLogger,pageLocals};
