const fs = require('fs/promises');
const fsSync = require('fs');
const path = require('path');
const os = require('os');

const dbPath = path.join(os.homedir(), '.fodase', 'db');

if (!fsSync.existsSync(dbPath)) {
  fsSync.mkdirSync(dbPath, { recursive: true });
}

async function getCollectionPath(collection) {
  return path.join(dbPath, `${collection}.json`);
}

async function readDb(collection) {
  const file = await getCollectionPath(collection);
  try {
    const data = await fs.readFile(file, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeDb(collection, data) {
  const file = await getCollectionPath(collection);
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

const adapterFs = {
  conecta: async (collection) => {
    await readDb(collection);
    return true;
  },
  cria: async (collection, item) => {
    const data = await readDb(collection);
    item.id = Date.now().toString() + Math.floor(Math.random() * 1000);
    data.push(item);
    await writeDb(collection, data);
    return item;
  },
  le: async (collection, id) => {
    const data = await readDb(collection);
    if (id) {
      return data.find(i => i.id == id) || null;
    }
    return data;
  },
  atualiza: async (collection, id, newData) => {
    const data = await readDb(collection);
    const index = data.findIndex(i => i.id == id);
    if (index !== -1) {
      data[index] = { ...data[index], ...newData, id };
      await writeDb(collection, data);
      return data[index];
    }
    return null;
  },
  deleta: async (collection, id) => {
    const data = await readDb(collection);
    const index = data.findIndex(i => i.id == id);
    if (index !== -1) {
      const removed = data.splice(index, 1);
      await writeDb(collection, data);
      return removed[0];
    }
    return null;
  }
};

module.exports = adapterFs;
