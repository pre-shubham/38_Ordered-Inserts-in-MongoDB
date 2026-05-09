import { MongoClient, ObjectId } from 'mongodb'

const client = new MongoClient('mongodb://localhost:27017')
await client.connect()
const db = client.db()
const collection = db.collection("users")

                          //  THIS IS INSERT IN DATABASE
// await collection.insertMany([
//     {name: "shubham"},
//     {name: "Rahul"},
//     {name: "versa"},
//     {name: "Gautam"},
//     {name: "Aryan"}
// ])
                           // HERE AGAIN INSERTED BUT ONE OF ID OF ABOVE DATA PUT IN BELOW DATA SET ONE OF DATA SET ID OF VALUE GIVE ERROR WHERE GIVE SAME ID VALUE
await collection.insertMany([
    {name: "kavya"},
    {name: "lavanya"},
    {_id: new ObjectId('69ff6b0a797d9b2ac6641b2d'), name: "RAM"},
    {name: "sachin"},
    {name: "messi"}
], { ordered: false})    // By default ( Order value is true) which is when any error occure then next data is not save in data base
// {  when ( Ordered is false ) then any error happen during inserted error data not goes in database remaine is goes}

// const data = await collection.find().toArray();
// console.log(data);

client.close()