const dgram = require('dgram');
const server = dgram.createSocket('udp4');
const PORT = 41234;

server.on('message', (msg, rinfo) => {
    console.log(`Got message from ${rinfo.address}:${rinfo.port} -> ${msg}`);
});

server.bind(PORT, () => {
    console.log('UDP server listening on port 41234');
});