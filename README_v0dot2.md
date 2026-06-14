# Fodase++ - Documentação Oficial

Fodase++ é uma linguagem criada ao fim de um semestre na SPTECH, muito café e pouco sono.

## 1. Matemática (mathTurbo)
Tá ai:
```fodase
daneSe val = raizQuadrada(144)
gritaNaTela(val) // 12

// Outras funcões disponíveis:
// senoRad(radiano)
// cossenoRad(radiano)
// tangenteRad(radiano)
// potencia(base, expoente)
// exp(x)
// logNatural(x)
// randomSeguro()
```

## 2. Vetores e Matrizes
Vetores contam com construtor nativo e métodos acoplados sintaticamente. Matrizes trazem métodos puros que não poluem o Node.
```fodase
daneSe array = vetorNovo()
array.vetorPush(10)
array.vetorPush(20)
gritaNaTela(array.somaElementos()) // 30
gritaNaTela(array.mediaElementos()) // 15

// Matriz
daneSe mat = matrizCriar(2, 2, 5) // matriz 2x2 preenchida com 5
daneSe transposta = matrizTransposta(mat)
```

## 3. CRUD Básico (Adapter Pattern)
Fodase++ suporta CRUD transparente. Dependendo de onde você rodar (Browser ou Node), os dados irão para memória, arquivos `.fodase/db/` ou via Web Fetch.

```fodase
tentaAi {
  crudConecta('meuBancoTeste')
  daneSe usuarioCriado = crudCria('usuarios', { "nome": "Yuzlkk" })
  fodase.aguentaAi(usuarioCriado)
  gritaNaTela('Usuário Salvo no DB')
} seDerMerdaFodaSe(e) {
  gritaNaTela(e.message)
}
// Metodos: crudConecta(target), crudCria(col, obj), crudLe(col, id), crudAtualiza(col, id, obj), crudDeleta(col, id)
```

## 4. Manipulação de DOM Caótico
Permite manipular a tela. Caso rode no Node, lançará `ambienteNaoWeb` .
```fodase
tentaAi {
  trocaTexto('tituloPrincipal', 'Fodase++ DOM Injetado!')
  escutaEvento('meuBotao', 'click', vamoNessa() {
    gritaNaTela('Clicou!')
  })
} seDerMerdaFodaSe(erro) {
  gritaNaTela('Isto aqui é terminal meu consagrado.')
}
```

## 5. JSON Parsing com Tratamento Circular
Parsers nativos estendidos. 
```fodase
daneSe obj = parseJson('{"nome": "Fulano"}')
obj.loop = obj
gritaNaTela(geraJson(obj)) // {"nome":"Fulano","loop":"[Circular]"}
```
