let activeAdapter = null;

function detectAdapter() {
  if (typeof window !== 'undefined') {
    return require('./adapterFetch.js');
  }
  
  let nodeVersion = process.versions ? parseInt(process.versions.node.split('.')[0]) : 0;
  
  if (nodeVersion >= 18) {
    return {
      conecta: async (target) => {
        if (target && target.startsWith('http')) {
          activeAdapter = require('./adapterFetch.js');
        } else {
          activeAdapter = require('./adapterFs.js');
        }
        return activeAdapter.conecta(target);
      },
      cria: async (...args) => activeAdapter.cria(...args),
      le: async (...args) => activeAdapter.le(...args),
      atualiza: async (...args) => activeAdapter.atualiza(...args),
      deleta: async (...args) => activeAdapter.deleta(...args)
    };
  }
  
  return require('./adapterFs.js');
}

activeAdapter = detectAdapter();
module.exports = activeAdapter;
