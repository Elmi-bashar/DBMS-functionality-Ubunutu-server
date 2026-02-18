import * as db from "./db/mongodb.js"

async function run() {
  const data = await db.getAllData()
  console.log(data)
}

run()