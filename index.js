const http=require('http');
http.createServer((req,res)=>{res.writeHead(200);res.end('Hello from kolek nodejs wizard test')}).listen(process.env.PORT||3000);
