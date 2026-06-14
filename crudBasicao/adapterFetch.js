let baseUrl = '';

const adapterFetch = {
  conecta: async (urlBase) => {
    baseUrl = urlBase.endsWith('/') ? urlBase.slice(0, -1) : urlBase;
    return true;
  },
  cria: async (collection, item) => {
    const res = await fetch(`${baseUrl}/${collection}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return res.json();
  },
  le: async (collection, id) => {
    const url = id ? `${baseUrl}/${collection}/${id}` : `${baseUrl}/${collection}`;
    const res = await fetch(url);
    return res.json();
  },
  atualiza: async (collection, id, newData) => {
    const res = await fetch(`${baseUrl}/${collection}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newData)
    });
    return res.json();
  },
  deleta: async (collection, id) => {
    const res = await fetch(`${baseUrl}/${collection}/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  }
};

module.exports = adapterFetch;
