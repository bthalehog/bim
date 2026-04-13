/**
 * Connect to the database and search using a criteria.
 */
"use strict";

const { ObjectId } = require("mongodb");

const mongo = require("mongodb").MongoClient;
// const dsn =  process.env.DBWEBB_DSN || "mongodb://localhost:27017/mumin";
const dsn =  process.env.DBWEBB_DSN || "mongodb+srv://alhf24:858885@jsramverk-editor-alhf24.k8s0pbp.mongodb.net/?retryWrites=true&w=majority&appName=jsramverk-editor-alhf24";

async function main() {
    console.log(await getAll(dsn, "mumin"));
    console.log(await insertOne(dsn, "mumin", { namn: "Testing from databaseOperations main()" }));
    console.log(await getAll(dsn, "mumin"));
    // console.log(await deleteOne(dsn, "mumin", { _id: new ObjectId("68dff42f07ab441460dc104b") }));
    // console.log(await getAll(dsn, "mumin"));
    // console.log(await deleteMany(dsn, "mumin", { _id: { $in: [ 
    //      new ObjectId("68dff48f4be171e7d6ac94c3"), 
    //      new ObjectId("68dff4b07db49a8cdf396f58"),
    //      new ObjectId("68dff4e22cf7f0516dd30334")
    //  ]
    // }
    // }));

    /** console.log(await deleteMany(dsn, "mumin", { 
        namn: "Testing from databaseOperations main()"
    })); */

    // console.log(await getAll(dsn, "mumin"));
}

/** 
// Do it within an Immediately Invoked Async Arrow Function.
// This is to enable usage of await within the function scope.
(async () => {
    // Find using .then()
    findInCollection(dsn, "crowd", criteria1, projection1, limit1)
        .then(res => console.log(res))
        .catch(err => console.log(err));

    // Find using await
    try {
        let res = await findInCollection(
            dsn, "crowd", criteria2, projection2, limit2
        );

        console.log(res);
    } catch (err) {
        console.log(err);
    }
})();
*/

/**
 * Find documents in an collection by matching search criteria.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {string} colName    Name of collection.
 * @param {object} criteria   Search criteria.
 * @param {object} projection What to project in results.
 * @param {number} limit      Limit the number of documents to retrieve.
 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function findInCollection(dsn, colName, criteria, projection, limit) {
    const client  = await mongo.connect(dsn);
    const db = await client.db();
    const col = await db.collection(colName);
    const res = await col.find(criteria, projection).limit(limit).toArray();

    await client.close();

    return res;
}

/**
 * Get all docs in collection.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {string} colName    Collection name.

 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function getAll(dsn, colName) {
    let client;

    try {
        client = await mongo.connect(dsn)
        const db = client.db();
        const col = db.collection(colName);
        const res = await col.find().toArray();
        return res;
    } catch (error) {
        throw new Error(`Database operation 'getAll/find()' failed: ${error.message}`);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

/**
 * Add document to a collection through user input.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {array} doc         Document.
 * @param {string} colName    Collection name.

 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function insertOne(dsn, colName, doc) {
    let client;
    try {
        client = await mongo.connect(dsn)
        const db = client.db();
        const col = db.collection(colName);
        const res = await col.insertOne(doc);
        return res;
    } catch (error) {
        throw new Error(`Database operation failed: ${error.message}`);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

/**
 * Add several documents to a collection through user input.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {string} colName    Collection name.
 * @param {array} docs        Documents.

 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function insertMany(dsn, colName, docs) {
    let client;

    try {
        client = await mongo.connect(dsn)
        const db = client.db();
        const col = db.collection(colName);
        const res = await col.insertMany(docs);
        return res;
    } catch (error) {
        throw new Error(`Database operation failed: ${error.message}`);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

/**
 * Delete singular document from a collection through document id.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {string} colName    Column name to target.
 * @param {object} docId      Document id.

 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function deleteOne(dsn, colName, docId) {
    let client;
    try {
        client = await mongo.connect(dsn)
        const db = client.db();
        const col = db.collection(colName);
        const res = await col.deleteOne(docId);
        return res;
    } catch (error) {
        throw new Error(`Database operation "deleteOne" failed: ${error.message}`);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

/**
 * Delete several documents from a collection through user document id.
 *
 * @async
 *
 * @param {string} dsn        DSN to connect to database.
 * @param {string} colName    Column name to target.
 * @param {array} filter      Array of $in holding id objects or object as filter
 *
 * @throws Error when database operation fails.
 *
 * @return {Promise<array>} The resultset as an array.
 */
async function deleteMany(dsn, colName, filter) {
    let client;
    
    try {
        client = await mongo.connect(dsn)
        const db = client.db();
        const col = db.collection(colName);
        const res = await col.deleteMany(filter);
        return res;
    } catch (error) {
        throw new Error(`Database operation "deleteMany" by $in-array failed: ${error.message}`);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

/**
 * Tester for insert one and insert Many
 */
async function tester() {
    const doc = {
        namn: "Alexander Hårdrocksson"
    }

    const docs = {
        namn: "Alexander Hårdrocksson",
        namn: "Bertil Syntpopsson",
        namn: "Tord Bleckblåsare"
    }

    let res = await insertOne(dsn, "mumin", doc);
    let res2 = await insertMany(dsn, "mumin", docs);

    console.log(res);
    console.log(res2);
}

// main(); // Run to test database conn and func
