//create a server
//request and response is a callback function ie.req and resp
const http = require('http');
http.createServer((req,resp)=>{
   resp.write('hello world');
   resp.end();
}).listen(1000);     //-->port number 