const { interpretar } = require('./interpretador.js');
const fs = require('fs');

const codigoTestes = fs.readFileSync('suite_testes.fodase', 'utf8');

console.log('--- Iniciando Testes Automatizados ---');
interpretar(codigoTestes);
console.log('--- Suíte de Testes Finalizada ---');
