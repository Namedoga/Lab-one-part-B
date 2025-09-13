const http = require('http'); 
const fs = require('fs'); 


const server = http.createServer((req, res) => {
  console.log("Request:", req.url);
    

if (req.url === "/index.html") {
    fs.readFile('./index.html', (err, data) => {

   if (err) { 
        res.statusCode= 500; 
        res.end('Error loading page'); 
    }else { 
    res.setHeader('Content-Type', 'text/html');
     res.end(data);
    }
}); 

}else if (req.url === "/about.html"){
    fs.readFile('./index.html', (err, data) => {

   if (err) { 
        res.statusCode= 500; 
        res.end('Error loading page'); 
    }else { 
    res.setHeader('Content-Type', 'text/html');
     res.end(data);
    }
}); 

}else if (req.url === "/contact.html"){
    fs.readFile('./index.html', (err, data) => {

   if (err) { 
        res.statusCode= 500; 
        res.end('Error loading page'); 
    }else { 
    res.setHeader('Content-Type', 'text/html');
     res.end(data);
    }
}); 
 }
}); 
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});







