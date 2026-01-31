const http =require('http');
http.createServer((req, resp)=>{
    
    resp.setHeader('Content-Type','text/html');
    resp.write(`hello world`)
    resp.write(`
        <html>
        <head>
            <title>my first server</title>
        <body>
            <h1> this is my first server</h1>
            <h2> this is my first server</h2>
        </body>

        </head>
        </html>
        `)
   

    // resp.write('<h2>my first server</h2>'+
    //     '<h1> '+new Date()+' </h1>'
    //)
    resp.end();                                      
}).listen(4800);