const {kafka} = require('./client');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function init(){
    const producer =kafka.producer();
    console.log("Connecting Producer...");
    await producer.connect();
    console.log("Producer connected");
    rl.setPrompt('>');
    rl.prompt();
    rl.on('line', async function (line){
     const [riderName, location]= line.split(' ');
     await producer.send({
        partitions: 0,
        topic: 'test-topic',
        messages: [
            { partition: location.toLowerCase()==="north" ? 0 : 1, key: "location-update", value: JSON.stringify({name: riderName, location}) },

        ],
    });
    }).on('close', async function (){
        console.log('Exiting...');
        await producer.disconnect();
        process.exit(0);
    });
}
init();