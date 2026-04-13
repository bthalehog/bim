require('dotenv').config();

const mongo = require("mongodb").MongoClient;
const config = require("./config.json");
const colName = "docs";

const database = {
    getDb: async function getDb() {
        let dsn = `mongodb+srv://alhf24:858885@jsramverk-editor-alhf24.k8s0pbp.mongodb.net/?retryWrites=true&w=majority&appName=jsramverk-editor-alhf24`;

        if (process.env.NODE_ENV === 'test') {
            dsn = "mongodb://localhost:27017/test";
        }

        const client = await mongo.connect(dsn, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        const db = await client.db();
        const col = await db.collection(colName);

        return {
            collection: col,
            client: client,
        };
    }
};

module.exports = database;
