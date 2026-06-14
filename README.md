<div align="center">
  <img src="fodase-vscode/icon.png" alt="Fodase++ Logo" width="150" />
  <h1>Fodase++</h1>
  <p><i>A linguagem de programação criada ao fim de um semestre na SPTECH, baseada em muito café e pouco sono.</i></p>
</div>

---

Fodase++ é uma linguagem imperativa, interpretada e dinamicamente tipada projetada para expressar de forma visceral a angústia de prazos apertados. Focada em sintaxe expressiva (e agressiva), ela entrega módulos robustos nativos de persistência (CRUD), renderização e operações matemáticas.

## Índice
- [Instalação e Ferramentas](#instalação-e-ferramentas)
- [O Básico (Hello World)](#o-básico-hello-world)
- [Variáveis e Tipos Primitivos](#variáveis-e-tipos-primitivos)
- [Estruturas de Controle e Funções](#estruturas-de-controle-e-funções)
- [Matemática Avançada (mathTurbo)](#matemática-avançada-mathturbo)
- [Vetores e Matrizes](#vetores-e-matrizes)
- [Persistência (CRUD Básico)](#persistência-crud-básico)
- [Manipulação de Interface (DOM Caótico)](#manipulação-de-interface-dom-caótico)
- [Manipulação de Dados (JSON)](#manipulação-de-dados-json)
- [Assincronicidade](#assincronicidade)

---

## Instalação e Ferramentas

Instale o compilador globalmente em seu sistema operacional usando o gerenciador de pacotes do ecossistema:

```bash
npm install -g fodase-plus-plus
```

Execute arquivos usando a extensão `.fodase`:
```bash
fodase meu_script.fodase
```

### VS Code Extension & Debugger
Fodase++ conta com uma extensão oficial de produtividade. Ela provê colorização de sintaxe e Suporte Nativo a Debugging por meio de **Source Maps**. Você pode adicionar Breakpoints no VS Code rodando:
```bash
fodase meu_script.fodase --debug
```

---

## O Básico (Hello World)

A saída no console dispensa cerimônias. Apenas emita a mensagem:

```fodase
gritaNaTela("Alô mundo cruel!")
```

## Variáveis e Tipos Primitivos

O ecossistema divide declarações entre o que pode e o que não pode ser modificado. O ponto-e-vírgula (`;`) é estritamente proibido por design, causando erro sintático fatal caso incluído.

```fodase
daneSe estamina = 100         // Variável mutável
imutavelSqn curso = "SPTECH"  // Constante
daneSe dormiu = ko            // Booleano Falso
daneSe entregouTCC = vdd      // Booleano Verdadeiro
daneSe vontade = nulo         // Ausência de valor
```

## Estruturas de Controle e Funções

A linguagem utiliza estruturas declarativas expressivas.

### Condicionais e Loops
```fodase
sePa (estamina > 50) {
  gritaNaTela("Dá pra programar mais um pouco.")
} senaoFodaSe {
  gritaNaTela("Burnout iminente.")
}

daneSe bugs = 5
giraEssaMerdaEnquanto (bugs > 0) {
  gritaNaTela("Resolvendo bug...")
  bugs = bugs - 1
}
```

### Try/Catch
Exceções são capturadas de forma robusta.
```fodase
tentaAi {
  daneSe perigo = 10 / 0
} seDerMerdaFodaSe (erro) {
  gritaNaTela("Quebrou a máquina de estados: " + erro)
}
```

### Funções
O escopo de blocos é isolado e suporta retornos diretos.
```fodase
vamoNessa calcularNota(a, b) {
  sePa (a < 0) {
    retornaSaporra 0
  }
  retornaSaporra a + b
}
```

---

## Matemática Avançada (mathTurbo)

O módulo nativo `mathTurbo` engloba operações pesadas de cálculo numérico, isentando você de escrever algoritmos de matriz trigonométrica ou funções estocásticas do zero.

```fodase
daneSe hipotenusa = raizQuadrada(144)
gritaNaTela(hipotenusa) // 12

daneSe sorteio = randomSeguro() // Retorna numero de 0 a 1 em alta precisão criptográfica.

// Outras funcões de precisão:
// senoRad(radiano)
// cossenoRad(radiano)
// tangenteRad(radiano)
// potencia(base, expoente)
// exp(x)
// logNatural(x)
```

---

## Vetores e Matrizes

Vetores e matrizes em Fodase++ possuem construtores encapsulados, impedindo vazamentos de escopo em arrays da engine. As matrizes são computadas através de algoritmos matriciais internos.

```fodase
daneSe array = vetorNovo()
array.vetorPush(10)
array.vetorPush(20)

gritaNaTela(array.somaElementos()) // Retorna 30
gritaNaTela(array.mediaElementos()) // Retorna 15

array.vetorPop() // Retira o último elemento

// Álgebra Linear (Matrizes)
daneSe mat = matrizCriar(2, 2, 5) // Matriz 2x2 inicializada com valor 5
daneSe transposta = matrizTransposta(mat)
```

---

## Persistência (CRUD Básico)

A biblioteca padrão injeta o pacote `crudBasicao` usando o **Adapter Pattern**. O compilador escolhe o melhor adaptador (Filesystem, Memória, Web) baseado no ambiente em runtime. Totalmente assíncrono e thread-safe.

```fodase
tentaAi {
  crudConecta('meuBancoTeste')
  daneSe usuarioCriado = crudCria('usuarios', { "nome": "Yuzlkk", "cargo": "Calouro" })
  fodase.aguentaAi(usuarioCriado)
  gritaNaTela('Usuário Salvo na Persistência.')
} seDerMerdaFodaSe (e) {
  gritaNaTela(e.message)
}

// Assinaturas Disponíveis:
// crudConecta(target)
// crudCria(coluna, objeto)
// crudLe(coluna, id)
// crudAtualiza(coluna, id, objetoNovo)
// crudDeleta(coluna, id)
```

---

## Manipulação de Interface (DOM Caótico)

Se o código for executado em um ambiente Web (interpretador client-side via Extensão Web), os comandos do DOM controlam o layout sem esforço. Caso você rode em terminal, o interpretador lançará um bloqueio de thread amigável garantindo que falhe rápido.

```fodase
tentaAi {
  trocaTexto('tituloPrincipal', 'Fodase++ Renderizando UI!')
  
  escutaEvento('meuBotao', 'click', vamoNessa() {
    gritaNaTela('Botão pressionado na View!')
    injetaHtml('container', '<b>Caos Injetado</b>')
  })
} seDerMerdaFodaSe (erro) {
  gritaNaTela('Erro crítico de Ambiente UI: ' + erro)
}
```

---

## Manipulação de Dados (JSON)

Os utilitários para parsing são imunes a referências cíclicas graças ao `geraJson` modificado, prevenindo o congelamento da engine principal e estouro de pilha.

```fodase
daneSe obj = parseJson('{"nome": "Fulano"}')
obj.loop = obj // Criando referência cíclica maliciosa
gritaNaTela(geraJson(obj)) // Output seguro: {"nome":"Fulano","loop":"[Circular]"}
```

---

## Assincronicidade

Promises e Callbacks são empacotados por baixo dos panos na engine. O namespace global `fodase` abstrai o fluxo assíncrono.

```fodase
// Paralisa a execução da thread aguardando uma promessa:
fodase.aguentaAi(operacaoPesada)

// Executa em plano de fundo de forma caótica (Fire-and-forget):
fodase.naoEsperaNao(operacaoDeBaixaPrioridade)
```

---

*Projetado por **Yuri**. Desenvolvido na base do ódio em 2026.*
