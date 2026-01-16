const {kafka} = require ("./client");


async function init(){
    const admin = kafka.admin();
    console.log("admin connecting..");
    await admin.connect();
    console.log("admin connected");
console.log("creating topic.. [test-topic]");
   await admin.createTopics({
        topics: [
            {
                topic: 'test-topic',
                numPartitions: 2,
               
            }
        ]
    });
    console.log("topic created");
    console.log("disconnecting admin..");
    await admin.disconnect();
}
init();