const db = {};

const adapterMemory = {
  conecta: async (collection) => {
    if (!db[collection]) db[collection] = [];
    return true;
  },
  cria: async (collection, item) => {
    if (!db[collection]) db[collection] = [];
    item.id = Date.now().toString() + Math.floor(Math.random() * 1000);
    db[collection].push(item);
    return item;
  },
  le: async (collection, id) => {
    const data = db[collection] || [];
    if (id) return data.find(i => i.id == id) || null;
    return data;
  },
  atualiza: async (collection, id, newData) => {
    const data = db[collection] || [];
    const index = data.findIndex(i => i.id == id);
    if (index !== -1) {
      data[index] = { ...data[index], ...newData, id };
      return data[index];
    }
    return null;
  },
  deleta: async (collection, id) => {
    const data = db[collection] || [];
    const index = data.findIndex(i => i.id == id);
    if (index !== -1) {
      const removed = data.splice(index, 1);
      return removed[0];
    }
    return null;
  }
};

module.exports = adapterMemory;
