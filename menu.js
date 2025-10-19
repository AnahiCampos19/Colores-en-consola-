const http=requiere('http');
const server = http.createServer((req, rest)=>{
    res.end('¡Bienvenido al servidor de Node.js!');
})
    server.list(3000,() =>{
        console.log('El servicio está escuchando en http://localhost:3000');
    })
//no funciona por el type  module del packge.json


 