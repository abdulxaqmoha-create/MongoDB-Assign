const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');

async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('university');
        const NewStudents = db.collection('NewStudents');

        // ===== INSERT ONE =====
        const insertOneResult = await NewStudents.insertOne({
            name: "Ali",
            age: 25,
            department: "Networking"
        });
        console.log('Inserted one document with _id:', insertOneResult.insertedId);

        // ===== INSERT MANY =====
        const insertManyResult = await NewStudents.insertMany([
            { name: "jaamac", age: 21, department: "Software" },
            { name: "nuur", age: 25, department: "Networking" },
            { name: "qadar", age: 19, department: "Engneerin" }
        ]);
        console.log('Inserted many documents:', insertManyResult.insertedCount);

        // ===== FIND (ALL) =====
        const allStudents = await NewStudents.find({}).toArray();
        console.log('\nAll Students:', allStudents);

        // ===== FIND ONE =====
        const oneStudent = await NewStudents.findOne({ name: "farax" });
        console.log('\nFind One:', oneStudent);

        // ===== FIND MANY =====
        const manyStudents = await NewStudents.find({ department: "Software" }).toArray();
        console.log('\nFind Many:', manyStudents);

        // ===== UPDATE ONE =====
        const updateOneResult = await NewStudents.updateOne(
            { name: "tasliim" },
            { $set: { age: 21 } }
        );
        console.log('\nUpdated One:', updateOneResult.modifiedCount);

        // ===== UPDATE MANY =====
        const updateManyResult = await NewStudents.updateMany(
            { department: "Networking" },
            { $set: { department: "Network Engineering" } }
        );
        console.log('Updated Many:', updateManyResult.modifiedCount);

        // ===== DELETE ONE =====
        const deleteOneResult = await NewStudents.deleteOne({ name: "saki" });
        console.log('\nDeleted One:', deleteOneResult.deletedCount);

        // ===== DELETE MANY =====
        const deleteManyResult = await NewStudents.deleteMany({ age: { $gt: 22 } });
        console.log('Deleted Many:', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.close();
        console.log('\nConnection Closed');
    }
}

run();