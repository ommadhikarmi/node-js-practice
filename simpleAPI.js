const http  = require('http');

var userdata = [
    {
        name: 'user1',
        age: 20,
        email: 'user1@getMaxListeners.com'
    },

      {
        name: 'user2',
        age: 40,
        email: 'user2@getMaxListeners.com'
    },

    {
        name: 'user3',
        age: 70,
        email: 'user3@getMaxListeners.com'
    }
]

http.createServer((req, resp)=>{

    resp.setHeader('Content-Type','application/json');
    resp.write(JSON.stringify(userdata));
    resp.end();

    
  
}).listen(2000);