import { MongoClient } from "mongodb"
import "dotenv/config"

const client = new MongoClient(process.env.MONGO_URL)

let db

const connectDB = async () => {
  if (!db) {
    await client.connect()
    db = client.db(process.env.MONGO_DB_NAME);
  }
  return db
}

const logonUsers = new Map()





const findUser = async (username) => {
  const database = await connectDB()
  return database.collection("users").findOne({ username })
}

const getAllData = async () => {
  const database = await connectDB()
  return database.collection("data").find().toArray()
}

const getDataById = async (id) => {
  const database = await connectDB()
  return database.collection("data").findOne({ id })
}

const addData = async (dataObj) => {
  const database = await connectDB()
  return database.collection("data").insertOne(dataObj)
}

const updateData = async (id, obj) => {
  const database = await connectDB()
  return database.collection("data").updateOne(
    { id },
    { $set: obj }
  )
}

const deleteDataById = async (id) => {
  const database = await connectDB()
  return database.collection("data").deleteOne({ id })
}

const getUsersRecords = async () => {
  const database = await connectDB()

  return database.collection("users").aggregate([
    {
      $lookup: {
        from: "data",
        localField: "username",
        foreignField: "userid",
        as: "records"
      }
    },
    {
      $project: {
        username: 1,
        recordsCount: { $size: "$records" }
      }
    }
  ]).toArray()
}

export {
  addData,
  findUser,
  getAllData,
  getDataById,
  updateData,
  deleteDataById,
  logonUsers,
  getUsersRecords
}



/*
const data = [
    {
      "id": 1,
      "Firstname": "Jyri",
      "Surname": "Kemppainen"
    },
    {
      "id": 2,
      "Firtsname": "Petri",
      "Surname": "Laitinen"
    }
  ]

export function getAllData () {
    // replace with actual database query
    return data
}

export function getDataById ( id ) {
  // replace with actual database query
  return data.find(item => item.id === Number(id))
}

export function addData( newData ) {
    // "insert" to simulated database
    data.push( newData )
  
    // return the new user (like an INSERT returning its row)
    return newData
  }

export function updateData(id, data) {
  const existing = getUserById(id);

  if (existing  === undefined) {
    Object.assign(existing, data); // simpler way to copy fields
    return true;
  } else {
    const newData = { id, ...data };
    data.push(newData);
    return false;
  }
}

export function deleteDataById(id) {
  const initialLength = users.length;
  users = users.filter(user => user.id !== id);
  return  users.length < initialLength; // true if a user was removed
}
*/