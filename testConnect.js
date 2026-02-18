import { MongoClient } from "mongodb";
import "dotenv/config";

const client = new MongoClient(process.env.MONGO_URL);

async function test() {
  try {
    await client.connect();
    console.log("Connected successfully!");
    const db = client.db(process.env.MONGO_DB_NAME);
    console.log("Database:", db.databaseName);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

test();