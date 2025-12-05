require("dotenv").config();        
const axios = require("axios");

const HASURA_URL = process.env.HASURA_URL;

function logWithTime(label, data) {
  console.log(
    `\n[${new Date().toISOString()}]  ${label}:`,
    data
  );
}

async function insertTask() {
  const query = `
    mutation {
      insert_tasks_one(object: {
        title: "Task from Node.js",
        description: "Called through Node script",
        status: "pending"
      }) {
        id
        title
        status
      }
    }
  `;

  const res = await axios.post(HASURA_URL, { query });
  logWithTime("Inserted", res.data.data.insert_tasks_one);
  return res.data.data.insert_tasks_one.id;  
}

async function getTasks() {
  const query = `
    query {
      tasks {
        id
        title
        status
        created_at
      }
    }
  `;

  const res = await axios.post(HASURA_URL, { query });
  logWithTime("All Tasks", res.data.data.tasks);
}

async function updateTask(id) {
  const query = `
    mutation {
      update_tasks_by_pk(
        pk_columns: { id: ${id} },
        _set: { status: "completed" }
      ) {
        id
        title
        status
      }
    }
  `;

  const res = await axios.post(HASURA_URL, { query });
  logWithTime("Updated", res.data.data.update_tasks_by_pk);
}

async function deleteTask(id) {
  const query = `
    mutation {
      delete_tasks_by_pk(id: ${id}) {
        id
      }
    }
  `;

  const res = await axios.post(HASURA_URL, { query });
  logWithTime("Deleted", res.data.data.delete_tasks_by_pk);
}

async function run() {
  console.log("\n Running Node.js — Hasura CRUD Example...\n");

  const newId = await insertTask(); 
  await getTasks();
  await updateTask(newId);
  await deleteTask(newId);

  console.log("\n All operations completed successfully!\n");
}

run();
