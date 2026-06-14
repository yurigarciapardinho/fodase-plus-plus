#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const vm = require('vm')
const crypto = require('crypto')

let tabela = [];
try {
  const tokensPath = path.join(__dirname, 'tokens.json');
  const tokensRaw = fs.readFileSync(tokensPath, 'utf8');
  tabela = JSON.parse(tokensRaw);
  
  const lexemas = new Set();
  for (const t of tabela) {
    if (lexemas.has(t.lexema)) {
      throw new Error(`Token duplicado detectado: ${t.lexema}`);
    }
    lexemas.add(t.lexema);
  }
} catch (err) {
  console.error('ERRO FATAL: Falha ao carregar tokens.json - ' + err.message);
  process.exit(1);
}

function traduzir(codigo) {
  let traduzido = codigo;
  const mascaras = [];
  
  const maskRegex = /(".*?"|'.*?'|\/\/.*|\/\*[\s\S]*?\*\/)/g;
  
  traduzido = traduzido.replace(maskRegex, (match) => {
    const id = `__FODASE_MASK_${mascaras.length}__`;
    mascaras.push(match);
    return id;
  });

  for (const token of tabela) {
    const regex = new RegExp(`\\b${token.lexema}\\b`, 'g');
    traduzido = traduzido.replace(regex, token.js);
  }

  for (let i = 0; i < mascaras.length; i++) {
    traduzido = traduzido.replace(`__FODASE_MASK_${i}__`, mascaras[i]);
  }

  return traduzido;
}

function mediaPonderada(valores, pesos) {
  let somaValores = 0;
  let somaPesos = 0;
  for (let i = 0; i < valores.length; i++) {
    somaValores += valores[i] * pesos[i];
    somaPesos += pesos[i];
  }
  return somaValores / somaPesos;
}

function jsonStringifyCircular(obj) {
  const cache = new Set();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (cache.has(value)) return '[Circular]';
      cache.add(value);
    }
    return value;
  });
}

function interpretar(codigo) {
  if (/;/.test(codigo)) {
    console.error('PONTO E VIRGULA DETECTADO NA PORRA DO CODIGO')
    return null
  }
  
  const js = traduzir(codigo)
  
  const contexto = {
    mathTurbo: {
      raizQuadrada: Math.sqrt,
      senoRad: Math.sin,
      cossenoRad: Math.cos,
      tangenteRad: Math.tan,
      potencia: Math.pow,
      exp: Math.exp,
      logNatural: Math.log,
      randomSeguro: () => {
        try { return crypto.randomInt(0, 1000000000) / 1000000000; } 
        catch (e) { return Math.random(); } 
      },
      matrizCriar: (linhas, colunas, val = 0) => Array(linhas).fill().map(() => Array(colunas).fill(val)),
      matrizMultiplica: (a, b) => {
        const aNumRows = a.length, aNumCols = a[0].length;
        const bNumRows = b.length, bNumCols = b[0].length;
        const m = new Array(aNumRows);
        for (let r = 0; r < aNumRows; ++r) {
          m[r] = new Array(bNumCols);
          for (let c = 0; c < bNumCols; ++c) {
            m[r][c] = 0;
            for (let i = 0; i < aNumCols; ++i) {
              m[r][c] += a[r][i] * b[i][c];
            }
          }
        }
        return m;
      },
      matrizTransposta: (m) => m[0].map((x, i) => m.map(x => x[i]))
    },
    crudBasicao: require('./crudBasicao/index.js'),
    domCaotico: typeof document !== 'undefined' ? {
      buscaElemento: (id) => document.getElementById(id),
      trocaTexto: (id, txt) => { document.getElementById(id).innerText = txt; },
      injetaHtml: (id, html) => { document.getElementById(id).innerHTML = html; },
      escutaEvento: (id, event, cb) => { document.getElementById(id).addEventListener(event, cb); }
    } : {
      buscaElemento: () => { throw new Error('ambienteNaoWeb'); },
      trocaTexto: () => { throw new Error('ambienteNaoWeb'); },
      injetaHtml: () => { throw new Error('ambienteNaoWeb'); },
      escutaEvento: () => { throw new Error('ambienteNaoWeb'); }
    },
    fodase: {
      invocaModulo: (caminho) => require(caminho),
      aguentaAi: async (promessa) => await promessa,
      naoEsperaNao: (promessa) => { promessa.then(() => {}).catch(() => {}) }
    },
    mediaPonderada: mediaPonderada,
    jsonStringifyCircular: jsonStringifyCircular,
    console: console,
    JSON: JSON,
    Array: Array
  }
  
  const script = new vm.Script(js, { filename: 'fodase++' })
  const contextoVm = vm.createContext(contexto)
  
  vm.runInContext(`
    Object.defineProperty(Array.prototype, 'somaElementos', {
      value: function() { return this.reduce((a, b) => a + b, 0); },
      enumerable: false
    });
    Object.defineProperty(Array.prototype, 'mediaElementos', {
      value: function() { return this.length === 0 ? 0 : this.somaElementos() / this.length; },
      enumerable: false
    });
  `, contextoVm);

  return script.runInContext(contextoVm)
}

if (require.main === module) {
  const caminho = process.argv[2]
  if (!caminho) {
    console.error('Informe o arquivo FodaSe++ para executar')
    process.exit(1)
  }
  const conteudo = fs.readFileSync(caminho, 'utf8')
  interpretar(conteudo)
}

module.exports = { interpretar, traduzir }