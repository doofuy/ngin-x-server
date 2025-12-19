const http = require('http'); // this is a commonJS module and it is being asked to be converted to an ES module
const fs = require('fs');
const path = require('path');

const port = 4000;
// browser url: http://localhost:4000


const server = http.createServer((req, res)=>{
    // if the request url is just a "/" then we would like to serve index.html

    const filePath = path.join(__dirname,req.url === '/' ? "index.html" : req.url)// so the whole idea behind method join is it gives the absolute path of wherever the files are. Here __dirname gives the current directory.
    // if the user types in browser "http://localhost:3000/about" req.url gives /about.

    // console.log(filePath);


    const extName = String(path.extname(filePath)).toLowerCase();

    const mimeTypes = {
        '.html' : 'text/html',
        '.css' : 'text/css',
        '.js' : 'text/javascript',
        '.png' : 'image/png',
    }   // it tells the browser what type of data am i sending you

    const contentType = mimeTypes[extName] || 'application/octet-stream'  //This code maps file extensions to MIME types and safely selects the correct Content-Type for HTTP responses, defaulting to application/octet-stream when the type is unknown, it means unknown binary data.

    // ---upto this point we have grabbed every thing that is required but we have not served anything yet.Now it is the role of this 'fs' to read something from this file and serve it.




    fs.readFile(filePath, (err,content)=>{
        if(err){
            if(err.code === "ENOENT"){
                res.writeHead(404, {'content-type': "text/html"})
                res.end("404: file is not fucking found Bitch")
            } // this is the status code of file not found type of error.


        }else{
            res.writeHead(200,{'content-Type' : contentType} ) // head part: tells the browser how to interpret the data.
            res.end(content, "utf-8"); //body part: sends response body and closes request-response cycle.
        }
    })


}) // creates a server and binds a port and always and always listening untill and unless this file is running, listening to this port. The callback with the arg req and res runs for every incoming request.



server.listen(port, ()=>{
    console.log(`Server is listening on port ${port}`)
}) //there are two argumenst, on what port number should i be listening and once i listen, what should be the callback.

/*Bind server to port 4000
Start listening for requests
Callback runs once server is ready
Without this line:
❌ Server exists but is not accessible*/