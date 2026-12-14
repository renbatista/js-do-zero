// ============================================================================
// PARTE 1 DADOS — Conteúdo original (baseado em MDN e javascript.info)
// 6 módulos (A–F), 12 aulas profundas, 48 perguntas de quiz (4 por aula),
// 4 exercícios "Complete o código" (nas aulas), 18 comandos, 18 práticas no PC.
// ============================================================================

const MODULOS = [
  { id: 'A', titulo: 'Módulo A — Fundamentos e Tipos', descricao: 'Variáveis modernas, tipos primitivos, operadores e coerção sem surpresas.' },
  { id: 'B', titulo: 'Módulo B — Controle de Fluxo e Laços', descricao: 'Decisões limpas, truthy/falsy e repetição eficiente.' },
  { id: 'C', titulo: 'Módulo C — Funções e Escopo Profundo', descricao: 'Arrow functions, parâmetros modernos, escopo léxico e closures.' },
  { id: 'D', titulo: 'Módulo D — Estruturas de Dados Modernas', descricao: 'Arrays funcionais, objetos, desestruturação e imutabilidade.' },
  { id: 'E', titulo: 'Módulo E — DOM, Eventos e Navegador', descricao: 'Interatividade real, delegação de eventos e formulários seguros.' },
  { id: 'F', titulo: 'Módulo F — Assincronicidade e Persistência', descricao: 'Promises, async/await, fetch, JSON e armazenamento local.' }
];

const AULAS = [
  // --------------------------------------------------------------------------
  // MÓDULO A
  // --------------------------------------------------------------------------
  {
    id: 'A1',
    modulo: 'A',
    numero: 1,
    titulo: 'Variáveis, Escopo e Tipos de Dados',
    tempo: '18 min',
    resumo: 'Domine const e let, os 7 tipos primitivos, typeof, null vs undefined e coerção de tipos.',
    secoes: [
      {
        subtitulo: 'const por padrão, let quando precisar reatribuir',
        texto: 'No JavaScript moderno (ES6+), declaramos variáveis com const ou let. Use const como padrão: ela impede que o identificador aponte para outro valor, deixando o código mais previsível. Use let apenas quando o valor realmente precisa mudar (como um contador ou acumulador). Atenção: const protege a referência, não o conteúdo interno de objetos e arrays.',
        codigo: `const nomeApp = 'JS do Zero';
let pontuacao = 0;
pontuacao = pontuacao + 10; // permitido com let

const usuario = { nome: 'Ana', nivel: 1 };
usuario.nivel = 2; // permitido: mutação interna do objeto
// usuario = {};   // TypeError: Assignment to constant variable.`
      },
      {
        subtitulo: 'Os tipos primitivos e o operador typeof',
        texto: 'JavaScript possui tipagem dinâmica: o tipo pertence ao valor, não à variável. Os 7 primitivos são: string, number, boolean, undefined, null, symbol e bigint. Tudo que não é primitivo (objetos, arrays, funções, datas) é do tipo Object. O operador typeof retorna uma string descrevendo o tipo do operando.',
        codigo: `console.log(typeof 'Olá');       // "string"
console.log(typeof 42);          // "number"
console.log(typeof 3.14);        // "number" (inteiros e decimais são number)
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof 9007199254n); // "bigint"
console.log(typeof Symbol('id'));// "symbol"
console.log(typeof {});          // "object"
console.log(typeof []);          // "object" (use Array.isArray([]))
console.log(typeof (() => {}));  // "function"`
      },
      {
        subtitulo: 'null vs undefined e a pegadinha clássica do typeof null',
        texto: 'undefined significa "ausência acidental ou ainda não atribuída": uma variável declarada sem valor, uma função sem return ou uma propriedade inexistente. Já null representa "ausência intencional de valor", definida explicitamente por quem programa. Por um bug histórico da primeira versão do JS (1995), typeof null retorna "object" — nunca confie em typeof para testar null; use valor === null.',
        codigo: `let email;
console.log(email); // undefined (não inicializada)

const respostaApi = null; // ausência intencional
console.log(typeof null);        // "object" (pegadinha histórica!)
console.log(respostaApi === null); // true (forma correta)`
      },
      {
        subtitulo: 'Coerção de tipos: implícita vs explícita',
        texto: 'Coerção é a conversão de um tipo em outro. Na coerção implícita, o motor do JS converte automaticamente — o operador + com qualquer string vira concatenação, enquanto -, * e / tentam converter para número. Em código de portfólio, prefira coerção explícita com Number(), String() e Boolean() para evitar bugs silenciosos.',
        codigo: `// Implícita (evite depender disso)
console.log('5' + 2);   // "52" (concatenou!)
console.log('5' - 2);   // 3    (converteu para número)
console.log('abc' * 2); // NaN  (Not-a-Number, mas typeof NaN === "number")

// Explícita (clara e segura)
const entrada = '42';
const numero = Number(entrada);
console.log(Number.isNaN(numero)); // false
console.log(String(100));          // "100"`
      }
    ],
    pegadinhas: [
      'typeof null retorna "object", e não "null". Sempre teste com valor === null.',
      'NaN não é igual a si mesmo: NaN === NaN é false! Use Number.isNaN(valor).',
      'typeof [] retorna "object". Para verificar arrays, use Array.isArray(lista).',
      'Somar string com número ("10" + 5) resulta em "105", não em 15.'
    ],
    errosComuns: [
      'Usar let para tudo quando a variável nunca é reatribuída.',
      'Esquecer de converter valores vindos de inputs HTML (que são sempre string) antes de somar.',
      'Confundir "const impede mutação" com "const impede reatribuição".'
    ],
    completeCodigo: {
      enunciado: 'Complete o código para converter a string "150" em número de forma explícita e verificar se o resultado é um número válido (não NaN).',
      codigoAntes: `const precoTexto = '150';\nconst precoNumero = `,
      lacunaPlaceholder: 'Number(precoTexto)',
      codigoDepois: `;\nconst ehValido = !Number.isNaN(precoNumero);\nconsole.log(precoNumero, ehValido);`,
      respostasAceitas: ['Number(precoTexto)', 'parseInt(precoTexto, 10)', 'parseFloat(precoTexto)', '+precoTexto'],
      dica: 'Use a função construtora Number(...) passando precoTexto.'
    }
  },
  {
    id: 'A2',
    modulo: 'A',
    numero: 2,
    titulo: 'Operadores, Igualdade Estrita, Coerção Segura e Entrada de Dados',
    tempo: '20 min',
    resumo: 'Entenda === vs ==, curto-circuito lógico, Nullish Coalescing (??), Optional Chaining (?.) e como receber dados digitados (o input do JavaScript).',
    secoes: [
      {
        subtitulo: 'Igualdade estrita (===) vs abstrata (==)',
        texto: 'O operador === compara valor E tipo sem fazer coerção. Já == tenta converter os operandos antes de comparar, gerando regras difíceis de memorizar (como 0 == "" ser true). Regra de ouro em projetos profissionais: use sempre === e !==.',
        codigo: `console.log(5 === '5');   // false (tipos diferentes)
console.log(5 == '5');    // true  (coerção implícita perigosa)
console.log(0 === false); // false
console.log(0 == false);  // true
console.log(null === undefined); // false
console.log(null == undefined);  // true`
      },
      {
        subtitulo: 'Curto-circuito (&& e ||) e Nullish Coalescing (??)',
        texto: 'Os operadores lógicos && e || não retornam apenas true/false: eles retornam o valor de um dos operandos. O || devolve o primeiro valor truthy, o que gera bug quando 0 ou "" são valores válidos. Para valores padrão seguros, use ?? (Nullish Coalescing), que só ativa o fallback quando o lado esquerdo é null ou undefined.',
        codigo: `const itensNoCarrinho = 0;

// Bug com || : 0 é falsy, então cai no padrão 10
const errado = itensNoCarrinho || 10; // 10

// Correto com ?? : 0 não é null nem undefined
const correto = itensNoCarrinho ?? 10; // 0

const nomeUsuario = null;
const exibicao = nomeUsuario ?? 'Visitante'; // "Visitante"`
      },
      {
        subtitulo: 'Optional Chaining (?.) para acessar dados aninhados',
        texto: 'Ao ler propriedades de objetos vindos de APIs, um campo intermediário pode não existir e lançar TypeError. O operador ?. interrompe a cadeia e retorna undefined com segurança em vez de quebrar a aplicação.',
        codigo: `const perfil = {
  nome: 'Lucas',
  endereco: null
};

// Sem ?. -> TypeError: Cannot read properties of null
// console.log(perfil.endereco.cidade);

// Com ?. -> retorna undefined com segurança
const cidade = perfil.endereco?.cidade ?? 'Não informada';
console.log(cidade); // "Não informada"`
      },
      {
        subtitulo: 'Operadores aritméticos e resto (%)',
        texto: 'Além de +, -, *, /, o operador ** faz exponenciação e % retorna o resto da divisão inteira — muito útil para testar números pares/ímpares, paginação e ciclos.',
        codigo: `const numero = 14;
const ehPar = numero % 2 === 0; // true
const quadrado = 5 ** 2;        // 25

let tentativas = 3;
tentativas -= 1; // 2 (atribuição composta)`
      },
      {
        subtitulo: 'Entrada de dados: o input do JavaScript',
        texto: 'JavaScript não tem um input() igual ao do Python: o jeito de receber o que a pessoa digita depende de onde o código roda. No seu uso no PC, rodando o arquivo .js pelo Code Runner, o código roda no Node e prompt() não existe: use o módulo readline, que lê do terminal. Para conseguir digitar, ative a opção de rodar no terminal nas configurações do Code Runner (Run in Terminal); no painel de saída comum não dá para digitar. Se o código estiver numa página HTML aberta no navegador, aí sim use prompt(), que abre uma caixinha e devolve o texto digitado. Nos dois casos, a entrada sempre chega como texto (string), igual ao input() do Python: para fazer conta, converta com Number(), e lembre que nota com vírgula (7,5) precisa trocar a vírgula por ponto antes, senão vira NaN. A estrutura com async/await do exemplo do Node é uma receita pronta por enquanto: você vai entender o porquê dela na aula de Promises.',
        codigo: `// Use só o bloco do ambiente onde você está rodando.

// NO CODE RUNNER (arquivo .js no Node): readline é o input
// Ative "Run in Terminal" no Code Runner para poder digitar.
const readline = require('node:readline/promises');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function main() {
  const nomeAluno = await rl.question('Nome do aluno: ');
  const notaAluno = Number(
    (await rl.question('Nota: ')).replace(',', '.')
  );
  console.log(nomeAluno, notaAluno);
  rl.close();
}

main();

// NO NAVEGADOR (página HTML): prompt() é o input
const nome = prompt('Nome do aluno:');
const nota = Number(prompt('Nota:').replace(',', '.'));
console.log(nome, nota);`
      }
    ],
    pegadinhas: [
      'Usar || para definir valor padrão quando 0, false ou "" são valores legítimos.',
      'Precedência: && tem precedência maior que ||. Use parênteses para deixar a intenção óbvia.',
      'Não dá para misturar ?? com && ou || sem parênteses — o JS lança SyntaxError.',
      'Entrada digitada sempre chega como texto: sem Number(), "7" + "8" vira "78", não 15. E prompt() não existe no Node/Code Runner — lá é readline no terminal.'
    ],
    errosComuns: [
      'Usar = (atribuição) dentro de um if em vez de === (comparação).',
      'Encadear ?. em excesso para esconder bugs estruturais onde o dado deveria existir.'
    ]
  },

  // --------------------------------------------------------------------------
  // MÓDULO B
  // --------------------------------------------------------------------------
  {
    id: 'B1',
    modulo: 'B',
    numero: 3,
    titulo: 'Condicionais, Truthy/Falsy e Guard Clauses',
    tempo: '17 min',
    resumo: 'Escreva fluxos de decisão limpos sem pirâmides de if, dominando truthy/falsy, ternário e switch.',
    secoes: [
      {
        subtitulo: 'Os 6 valores Falsy (todo o resto é Truthy)',
        texto: 'Em contextos booleanos (if, while, !), qualquer valor é avaliado como verdadeiro ou falso. Só existem 6 valores falsy principais em JS: false, 0 (e -0, 0n), "" (string vazia), null, undefined e NaN. Atenção: [] (array vazio), {} (objeto vazio) e "0" (string com zero) são TODOS truthy!',
        codigo: `if ([]) console.log('Array vazio é truthy!');
if ({}) console.log('Objeto vazio é truthy!');
if ('0') console.log('String "0" é truthy!');

// Para checar se um array está vazio, teste .length
const tarefas = [];
if (tarefas.length === 0) {
  console.log('Nenhuma tarefa cadastrada.');
}`
      },
      {
        subtitulo: 'Guard Clauses (retorno antecipado) contra código aninhado',
        texto: 'Em vez de aninhar vários if/else formando uma "pirâmide da morte", valide os casos inválidos no início da função e retorne cedo. Isso reduz indentação e torna o caminho feliz evidente.',
        codigo: `function calcularDesconto(usuario, valor) {
  if (!usuario) return 0;
  if (valor <= 0) return 0;
  if (!usuario.ehAssinante) return valor;

  return valor * 0.85; // caminho feliz limpo
}`
      },
      {
        subtitulo: 'Operador ternário e switch',
        texto: 'O ternário (condicao ? a : b) é ótimo para expressões curtas e atribuições simples, mas nunca deve ser aninhado em vários níveis. O switch funciona bem quando você compara uma mesma variável contra vários valores exatos (com ===), lembrando sempre do break ou return.',
        codigo: `const status = pontuacao >= 70 ? 'Aprovado' : 'Em estudo';

function rotuloNivel(nivel) {
  switch (nivel) {
    case 'iniciante':
      return 'Nível 1 — Base';
    case 'intermediario':
      return 'Nível 2 — Prática';
    case 'avancado':
      return 'Nível 3 — Portfólio';
    default:
      return 'Nível desconhecido';
  }
}`
      }
    ],
    pegadinhas: [
      'Esquecer break em um case do switch causa "fall-through" e executa os casos seguintes.',
      'Testar if (lista) achando que verifica se o array tem itens — [] é truthy!'
    ],
    errosComuns: [
      'Aninhar 3 ou 4 ternários na mesma linha, destruindo a legibilidade.',
      'Escrever if (ehAtivo === true) em vez de if (ehAtivo).'
    ],
    completeCodigo: {
      enunciado: 'Complete a condição para verificar corretamente se o array "itens" está vazio.',
      codigoAntes: `const itens = [];\nif (`,
      lacunaPlaceholder: 'itens.length === 0',
      codigoDepois: `) {\n  console.log('Carrinho vazio');\n}`,
      respostasAceitas: ['itens.length === 0', '!itens.length', 'itens.length == 0'],
      dica: 'Arrays vazios são truthy. Verifique a propriedade length.'
    }
  },
  {
    id: 'B2',
    modulo: 'B',
    numero: 4,
    titulo: 'Estruturas de Repetição e Iteração Moderna',
    tempo: '16 min',
    resumo: 'Escolha o laço certo entre for, while, for...of e for...in, controlando o fluxo com break e continue.',
    secoes: [
      {
        subtitulo: 'for clássico e while',
        texto: 'O for clássico (inicialização; condição; incremento) é ideal quando você precisa do índice numérico ou de passos customizados. O while brilha quando não sabemos de antemão quantas repetições serão necessárias, apenas a condição de parada.',
        codigo: `// Contagem regressiva
for (let i = 3; i > 0; i -= 1) {
  console.log(\`Iniciando em \${i}...\`);
}

// Enquanto houver tentativas
let saldo = 100;
let meses = 0;
while (saldo < 130) {
  saldo += 10;
  meses += 1;
}
console.log(\`Levou \${meses} meses.\`);`
      },
      {
        subtitulo: 'for...of vs for...in',
        texto: 'Use for...of para percorrer VALORES de iteráveis (arrays, strings, Sets, Maps). Use for...in apenas para percorrer CHAVES enumeráveis de objetos simples — nunca use for...in em arrays, pois ele itera índices como strings e pode incluir propriedades herdadas.',
        codigo: `const linguagens = ['JS', 'HTML', 'CSS'];
for (const lang of linguagens) {
  console.log(lang); // "JS", "HTML", "CSS"
}

const config = { tema: 'escuro', offline: true };
for (const chave in config) {
  console.log(chave, config[chave]);
}`
      },
      {
        subtitulo: 'break e continue',
        texto: 'continue pula apenas a iteração atual e vai para a próxima. break encerra o laço imediatamente — útil quando você já encontrou o item procurado e não quer desperdiçar processamento.',
        codigo: `const numeros = [4, -1, 8, 0, 12];
for (const n of numeros) {
  if (n < 0) continue; // ignora negativos
  if (n === 0) break;  // para ao encontrar zero
  console.log(n);      // imprime 4 e 8
}`
      }
    ],
    pegadinhas: [
      'Loop infinito: esquecer de atualizar a variável de controle dentro de um while trava a aba do navegador.',
      'Usar for...in em arrays retorna índices como string ("0", "1") e não os valores.'
    ],
    errosComuns: [
      'Usar i <= array.length no for clássico, acessando um índice undefined na última volta (o correto é i < array.length).',
      'Modificar o tamanho de um array (com splice) enquanto o percorre para frente, pulando elementos.'
    ]
  },

  // --------------------------------------------------------------------------
  // MÓDULO C
  // --------------------------------------------------------------------------
  {
    id: 'C1',
    modulo: 'C',
    numero: 5,
    titulo: 'Funções, Parâmetros Modernos e Arrow Functions',
    tempo: '18 min',
    resumo: 'Domine declarações, expressões, arrow functions, parâmetros padrão, rest (...args) e funções puras.',
    secoes: [
      {
        subtitulo: 'Declaração, Expressão e Arrow Function',
        texto: 'Funções são cidadãs de primeira classe em JS: podem ser guardadas em variáveis, passadas como argumento e retornadas por outras funções. Arrow functions (=>) oferecem sintaxe concisa e não criam seu próprio this, sendo excelentes para callbacks.',
        codigo: `// Function declaration
function somar(a, b) {
  return a + b;
}

// Arrow function com retorno implícito
const dobrar = (n) => n * 2;

// Retornando objeto literal em arrow function: envolva em parênteses!
const criarTag = (texto) => ({ texto, ativa: true });`
      },
      {
        subtitulo: 'Parâmetros padrão e Rest (...args)',
        texto: 'Parâmetros padrão só entram em ação quando o argumento é undefined (não quando é null ou 0). O parâmetro rest (...numeros) coleta argumentos extras em um array real, substituindo o antigo objeto arguments.',
        codigo: `const saudar = (nome = 'Estudante') => \`Olá, \${nome}!\`;
console.log(saudar());          // "Olá, Estudante!"
console.log(saudar('Marina'));  // "Olá, Marina!"

const somarTodos = (...valores) => {
  let total = 0;
  for (const v of valores) total += v;
  return total;
};
console.log(somarTodos(10, 20, 30)); // 60`
      },
      {
        subtitulo: 'Funções puras e responsabilidade única',
        texto: 'Uma função pura sempre retorna a mesma saída para as mesmas entradas e não altera variáveis externas (sem efeitos colaterais). Manter funções pequenas e puras facilita testes, depuração e reaproveitamento.',
        codigo: `// Pura: não depende nem altera estado externo
const calcularMedia = (notas) => {
  if (notas.length === 0) return 0;
  const soma = notas.reduce((acc, n) => acc + n, 0);
  return Number((soma / notas.length).toFixed(2));
};`
      }
    ],
    pegadinhas: [
      'Arrow function com chaves {} exige return explícito. Sem return, devolve undefined.',
      'Para retornar um objeto diretamente em arrow function, use ({ chave: valor }), senão as chaves são lidas como bloco de código.'
    ],
    errosComuns: [
      'Criar funções gigantes que buscam dados, calculam regras e atualizam o DOM tudo junto.',
      'Esquecer que o parâmetro rest (...args) deve ser sempre o último parâmetro da função.'
    ]
  },
  {
    id: 'C2',
    modulo: 'C',
    numero: 6,
    titulo: 'Escopo Léxico, TDZ e Closures na Prática',
    tempo: '19 min',
    resumo: 'Entenda como o JS resolve variáveis, o que é Temporal Dead Zone e como usar closures para encapsular estado.',
    secoes: [
      {
        subtitulo: 'Escopo de bloco e Temporal Dead Zone (TDZ)',
        texto: 'const e let têm escopo de bloco ({ ... }): só existem dentro das chaves onde foram declaradas. Embora sejam registradas no início do bloco, acessá-las antes da linha de declaração lança ReferenceError — esse intervalo é a Temporal Dead Zone (TDZ).',
        codigo: `{
  // console.log(mensagem); // ReferenceError (TDZ)
  const mensagem = 'Visível apenas neste bloco';
  console.log(mensagem);
}
// console.log(mensagem); // ReferenceError (fora do bloco)`
      },
      {
        subtitulo: 'Escopo léxico e Closures',
        texto: 'Escopo léxico significa que uma função interna enxerga as variáveis do local onde foi ESCRITA, mesmo quando executada depois em outro lugar. Quando uma função interna "lembra" das variáveis da função externa após esta já ter terminado, temos uma closure.',
        codigo: `function criarContador(inicial = 0) {
  let atual = inicial; // estado privado via closure

  return {
    incrementar() {
      atual += 1;
      return atual;
    },
    valor() {
      return atual;
    }
  };
}

const contador = criarContador(5);
console.log(contador.incrementar()); // 6
console.log(contador.incrementar()); // 7
console.log(contador.valor());       // 7`
      },
      {
        subtitulo: 'Onde closures aparecem no dia a dia',
        texto: 'Você usa closures o tempo todo: em listeners de eventos que lembram o ID de um botão, em fábricas de funções configuráveis (como criarFormatadorMoeda) e em debounce/throttle de campos de busca.',
        codigo: `const criarMultiplicador = (fator) => (numero) => numero * fator;

const triplicar = criarMultiplicador(3);
console.log(triplicar(7)); // 21`
      }
    ],
    pegadinhas: [
      'Achar que closure copia o valor da variável: na verdade ela mantém uma referência viva à variável do escopo externo.',
      'Funções declaradas com function sofrem hoisting completo, mas expressões const fn = () => {} ficam na TDZ até a linha de atribuição.'
    ],
    errosComuns: [
      'Declarar variáveis globais sem necessidade, poluindo o escopo e causando colisões de nomes.',
      'Sombrear (shadowing) uma variável externa com o mesmo nome dentro de um bloco, confundindo quem lê o código.'
    ]
  },

  // --------------------------------------------------------------------------
  // MÓDULO D
  // --------------------------------------------------------------------------
  {
    id: 'D1',
    modulo: 'D',
    numero: 7,
    titulo: 'Arrays Modernos e Programação Funcional',
    tempo: '20 min',
    resumo: 'Transforme, filtre e agregue listas com map, filter, reduce, find, some e every sem mutar dados.',
    secoes: [
      {
        subtitulo: 'map, filter e reduce: o trio essencial',
        texto: 'map cria um novo array do mesmo tamanho transformando cada item. filter cria um novo array apenas com os itens que passam no teste booleano. reduce condensa o array inteiro em um único valor (número, string, objeto ou outro array). Nenhum dos três altera o array original.',
        codigo: `const produtos = [
  { nome: 'Teclado', preco: 180, emEstoque: true },
  { nome: 'Mouse', preco: 90, emEstoque: false },
  { nome: 'Monitor', preco: 950, emEstoque: true }
];

const nomesDisponiveis = produtos
  .filter((p) => p.emEstoque)
  .map((p) => p.nome);
// ['Teclado', 'Monitor']

const totalDisponivel = produtos
  .filter((p) => p.emEstoque)
  .reduce((acc, p) => acc + p.preco, 0);
// 1130`
      },
      {
        subtitulo: 'find, some, every e includes',
        texto: 'find retorna o primeiro elemento que satisfaz a condição (ou undefined). some verifica se pelo menos um item passa; every verifica se todos passam. Ambos param assim que a resposta já está garantida.',
        codigo: `const temCaro = produtos.some((p) => p.preco > 500);     // true
const todosEmEstoque = produtos.every((p) => p.emEstoque); // false
const monitor = produtos.find((p) => p.nome === 'Monitor');`
      },
      {
        subtitulo: 'Imutabilidade: slice vs splice e toSorted',
        texto: 'Métodos como push, pop, splice, reverse e sort MUTAM o array original. Já slice, concat, map, filter e o moderno toSorted() retornam um novo array, evitando efeitos colaterais difíceis de rastrear.',
        codigo: `const notas = [7, 10, 5, 9];
// Ordenação numérica sem mutar o original:
const ordenadas = [...notas].sort((a, b) => a - b);
console.log(notas);     // [7, 10, 5, 9]
console.log(ordenadas); // [5, 7, 9, 10]`
      }
    ],
    pegadinhas: [
      '[10, 2, 1].sort() sem função de comparação ordena como texto: [1, 10, 2]!',
      'Esquecer o valor inicial no reduce() com array vazio lança TypeError.'
    ],
    errosComuns: [
      'Usar map() apenas para executar efeitos colaterais (como console.log) ignorando o array retornado — para isso existe forEach ou for...of.',
      'Esquecer o return dentro da callback do map/filter quando usa chaves {}.'
    ],
    completeCodigo: {
      enunciado: 'Complete o método de array para obter apenas os números pares da lista.',
      codigoAntes: `const nums = [1, 2, 3, 4, 5, 6];\nconst pares = nums.`,
      lacunaPlaceholder: 'filter((n) => n % 2 === 0)',
      codigoDepois: `;\nconsole.log(pares); // [2, 4, 6]`,
      respostasAceitas: [
        'filter((n) => n % 2 === 0)',
        'filter(n => n % 2 === 0)',
        'filter((n) => !(n % 2))',
        'filter(n => !(n % 2))'
      ],
      dica: 'Use filter com uma arrow function testando n % 2 === 0.'
    }
  },
  {
    id: 'D2',
    modulo: 'D',
    numero: 8,
    titulo: 'Objetos, Desestruturação e Spread/Rest',
    tempo: '18 min',
    resumo: 'Manipule objetos com elegância usando desestruturação, spread, Object.entries e cópias seguras.',
    secoes: [
      {
        subtitulo: 'Desestruturação de objetos e arrays',
        texto: 'Desestruturação extrai propriedades ou elementos diretamente em variáveis, podendo renomear chaves e definir valores padrão em uma única linha.',
        codigo: `const aula = { id: 'D2', titulo: 'Objetos', concluintes: 120 };
const { titulo, nivel = 'Intermediário', id: codigo } = aula;
console.log(codigo, titulo, nivel); // "D2" "Objetos" "Intermediário"

const coordenadas = [-23.55, -46.63];
const [latitude, longitude] = coordenadas;`
      },
      {
        subtitulo: 'Spread (...) e atualização imutável',
        texto: 'O operador spread espalha propriedades de um objeto ou itens de um array em outro. É a forma padrão de criar uma cópia atualizada de um estado sem alterar o objeto anterior.',
        codigo: `const estadoAtual = { tema: 'escuro', fonte: 16 };
const novoEstado = { ...estadoAtual, fonte: 18 };
// estadoAtual.fonte continua 16; novoEstado.fonte é 18`
      },
      {
        subtitulo: 'Object.keys, Object.values, Object.entries e cópia profunda',
        texto: 'Para iterar sobre objetos usando métodos de array, converta-os com Object.entries(). Atenção: spread ({ ...obj }) faz apenas cópia RASA (objetos internos continuam compartilhando referência). Para cópia profunda nativa, use structuredClone().',
        codigo: `const pontosPorModulo = { A: 40, B: 35, C: 50 };
for (const [modulo, pontos] of Object.entries(pontosPorModulo)) {
  console.log(\`Módulo \${modulo}: \${pontos} pts\`);
}

const original = { usuario: { nome: 'Bia' } };
const copiaProfunda = structuredClone(original);
copiaProfunda.usuario.nome = 'Carlos';
console.log(original.usuario.nome); // "Bia" (intacto!)`
      }
    ],
    pegadinhas: [
      'Spread faz cópia rasa: alterar um sub-objeto na cópia altera o original.',
      'Na desestruturação de objetos, a ordem não importa, mas o nome da chave precisa bater exatamente.'
    ],
    errosComuns: [
      'Desestruturar um valor que pode ser null ou undefined sem fallback (const { nome } = usuario || {}).',
      'Acessar chave dinâmica com ponto (obj.chave) em vez de colchetes (obj[chave]).'
    ]
  },

  // --------------------------------------------------------------------------
  // MÓDULO E
  // --------------------------------------------------------------------------
  {
    id: 'E1',
    modulo: 'E',
    numero: 9,
    titulo: 'DOM, Seleção e Renderização Segura',
    tempo: '18 min',
    resumo: 'Leia e modifique a árvore do documento com querySelector, classList, dataset e proteção contra XSS.',
    secoes: [
      {
        subtitulo: 'Seletores modernos e NodeList',
        texto: 'document.querySelector() retorna o primeiro elemento que casa com um seletor CSS (ou null). document.querySelectorAll() retorna uma NodeList estática, que aceita forEach e pode ser convertida em array com Array.from() ou [...lista].',
        codigo: `const titulo = document.querySelector('h1');
const botoes = document.querySelectorAll('.btn-acao');

botoes.forEach((btn) => {
  console.log(btn.dataset.acao); // lê atributo data-acao
});`
      },
      {
        subtitulo: 'textContent vs innerHTML (Segurança XSS)',
        texto: 'Sempre prefira textContent ao inserir texto vindo do usuário ou de APIs: ele trata tudo como texto puro. innerHTML interpreta HTML e pode abrir brechas de Cross-Site Scripting (XSS) se receber conteúdo não confiável.',
        codigo: `const entradaUsuario = '<img src=x onerror="alert(1)">';
const paragrafo = document.createElement('p');

// Seguro: renderiza literalmente como texto
paragrafo.textContent = entradaUsuario;`
      },
      {
        subtitulo: 'classList e DocumentFragment',
        texto: 'Use classList.add, remove e toggle em vez de manipular style inline. Quando precisar inserir muitos elementos de uma vez, monte-os em um DocumentFragment e anexe tudo em uma única operação no DOM.',
        codigo: `const lista = document.querySelector('#lista');
const fragmento = document.createDocumentFragment();

['A', 'B', 'C'].forEach((item) => {
  const li = document.createElement('li');
  li.textContent = \`Módulo \${item}\`;
  li.classList.add('item-lista');
  fragmento.appendChild(li);
});

lista.appendChild(fragmento);`
      }
    ],
    pegadinhas: [
      'querySelector retorna null se o seletor não existir — tentar acessar .textContent em null quebra o script.',
      'Usar innerHTML += "..." dentro de um loop destrói e recria todos os nós filhos a cada volta, perdendo event listeners.'
    ],
    errosComuns: [
      'Colocar o <script> no <head> sem defer, rodando antes do HTML existir.',
      'Misturar estilos inline com classes CSS, dificultando a manutenção.'
    ]
  },
  {
    id: 'E2',
    modulo: 'E',
    numero: 10,
    titulo: 'Eventos, Delegação e Formulários',
    tempo: '17 min',
    resumo: 'Domine addEventListener, bubbling, delegação de eventos com closest() e validação de formulários.',
    secoes: [
      {
        subtitulo: 'addEventListener e o objeto event',
        texto: 'addEventListener permite registrar múltiplos ouvintes sem sobrescrever os anteriores. O callback recebe o objeto event, com informações como event.target (elemento clicado) e event.currentTarget (elemento onde o listener foi registrado).',
        codigo: `const form = document.querySelector('#form-busca');
form.addEventListener('submit', (event) => {
  event.preventDefault(); // evita recarregar a página
  const termo = form.elements.termo.value.trim();
  console.log('Buscando:', termo);
});`
      },
      {
        subtitulo: 'Event Bubbling e Delegação de Eventos',
        texto: 'Quando você clica em um botão dentro de uma lista, o evento "sobe" (borbulha) pelos elementos pais. Com delegação, você coloca UM único listener no contêiner pai e usa event.target.closest() para identificar o botão clicado — funciona até para itens criados dinamicamente depois!',
        codigo: `const container = document.querySelector('#lista-tarefas');

container.addEventListener('click', (event) => {
  const botao = event.target.closest('button[data-id]');
  if (!botao) return;

  const id = botao.dataset.id;
  console.log('Clicou na tarefa:', id);
});`
      }
    ],
    pegadinhas: [
      'event.target pode ser um <span> ou ícone dentro do <button>, por isso closest("button") é muito mais seguro que checar target.tagName.',
      'Esquecer event.preventDefault() em formulários faz a página recarregar e apagar o estado em memória.'
    ],
    errosComuns: [
      'Registrar um novo addEventListener dentro de uma função de renderização repetida, duplicando cliques.',
      'Usar onclick="..." no HTML misturando marcação com lógica JavaScript.'
    ]
  },

  // --------------------------------------------------------------------------
  // MÓDULO F
  // --------------------------------------------------------------------------
  {
    id: 'F1',
    modulo: 'F',
    numero: 11,
    titulo: 'Promises, async/await e Fetch API',
    tempo: '20 min',
    resumo: 'Consuma APIs com segurança entendendo estados de Promises, try/catch, response.ok e Promise.all.',
    secoes: [
      {
        subtitulo: 'Estados de uma Promise e async/await',
        texto: 'Uma Promise representa um valor futuro e possui 3 estados: pending (pendente), fulfilled (resolvida) ou rejected (rejeitada). Funções marcadas com async sempre retornam uma Promise, e await pausa a execução daquela função até a Promise resolver, deixando o código assíncrono legível como se fosse síncrono.',
        codigo: `async function buscarUsuario(username) {
  try {
    const resposta = await fetch(\`https://api.github.com/users/\${username}\`);
    if (!resposta.ok) {
      throw new Error(\`Erro HTTP: \${resposta.status}\`);
    }
    const dados = await resposta.json();
    return dados;
  } catch (erro) {
    console.error('Falha na requisição:', erro.message);
    return null;
  }
}`
      },
      {
        subtitulo: 'A pegadinha do fetch() com erros HTTP',
        texto: 'fetch() só rejeita a Promise em falhas de rede (ex: sem internet ou CORS). Respostas 404 ou 500 são consideradas "resolvidas"! Por isso, SEMPRE verifique resposta.ok antes de chamar resposta.json().',
        codigo: `const res = await fetch('/api/item/999');
if (!res.ok) {
  throw new Error(\`Recurso não encontrado (\${res.status})\`);
}`
      },
      {
        subtitulo: 'Paralelismo com Promise.all',
        texto: 'Se duas requisições não dependem uma da outra, não faça dois awaits em sequência esperando uma acabar para começar a outra. Dispare ambas juntas com Promise.all() para ganhar velocidade.',
        codigo: `const [perfil, repos] = await Promise.all([
  fetch('/api/perfil').then((r) => r.json()),
  fetch('/api/repos').then((r) => r.json())
]);`
      }
    ],
    pegadinhas: [
      'fetch() NÃO rejeita em status 404 ou 500 — sempre cheque response.ok.',
      'Esquecer await faz você trabalhar com uma Promise pendente em vez do dado resolvido.'
    ],
    errosComuns: [
      'Usar await dentro de forEach (forEach não espera Promises; use for...of ou Promise.all com map).',
      'Engolir erros em um catch vazio sem registrar nem informar o usuário.'
    ],
    completeCodigo: {
      enunciado: 'Complete a verificação essencial após o fetch para garantir que a resposta HTTP foi bem-sucedida (status 200–299).',
      codigoAntes: `const resposta = await fetch(url);\nif (`,
      lacunaPlaceholder: '!resposta.ok',
      codigoDepois: `) {\n  throw new Error('Falha HTTP');\n}`,
      respostasAceitas: ['!resposta.ok', 'resposta.ok === false', 'resposta.status >= 400'],
      dica: 'Use a propriedade booleana .ok do objeto resposta.'
    }
  },
  {
    id: 'F2',
    modulo: 'F',
    numero: 12,
    titulo: 'JSON, localStorage e Arquitetura Limpa',
    tempo: '17 min',
    resumo: 'Salve progresso offline com segurança usando JSON, localStorage, tratamento de erros e organização modular.',
    secoes: [
      {
        subtitulo: 'Serialização com JSON.stringify e JSON.parse',
        texto: 'O localStorage armazena apenas strings. Para salvar objetos e arrays, converta-os em texto JSON com JSON.stringify() e reconstrua com JSON.parse(). Atenção: funções e undefined não existem no formato JSON.',
        codigo: `const progresso = { concluidas: ['A1', 'A2'], pontos: 80 };
localStorage.setItem('js_zero_progresso', JSON.stringify(progresso));

const bruto = localStorage.getItem('js_zero_progresso');
const recuperado = bruto ? JSON.parse(bruto) : { concluidas: [], pontos: 0 };`
      },
      {
        subtitulo: 'Leitura defensiva com try/catch',
        texto: 'Em apps reais, o dado salvo pode estar corrompido ou o armazenamento pode estar bloqueado/cheio (QuotaExceededError). Envolva operações de storage em funções pequenas com try/catch para o app nunca travar na inicialização.',
        codigo: `function carregarSeguro(chave, padrao) {
  try {
    const salvo = localStorage.getItem(chave);
    return salvo ? JSON.parse(salvo) : padrao;
  } catch {
    return padrao;
  }
}`
      },
      {
        subtitulo: 'Organização de código nível portfólio',
        texto: 'Separe claramente: (1) Dados, (2) Estado da aplicação, (3) Renderização de telas, (4) Regras de negócio (como o Quiz) e (5) Persistência. Nomes claros em português ou inglês consistente, const por padrão e funções curtas tornam seu projeto fácil de evoluir.',
        codigo: `// Exemplo de separação limpa
const ESTADO_INICIAL = { abaAtiva: 'trilha', aulaAtualId: 'A1' };
// Renderização lê o estado; eventos atualizam o estado e chamam render.`
      }
    ],
    pegadinhas: [
      'Salvar um objeto direto no localStorage sem JSON.stringify grava a string "[object Object]".',
      'JSON.parse(null) retorna null, mas JSON.parse(undefined) lança SyntaxError.'
    ],
    errosComuns: [
      'Salvar senhas ou tokens sensíveis em localStorage (ele é acessível por qualquer script na página).',
      'Espalhar chamadas diretas a localStorage por todo o código em vez de centralizar em 2 funções (salvar/carregar).'
    ]
  }
];

// ============================================================================
// QUIZZES — 4 perguntas por aula = 48 perguntas no total, filtradas por aula
// ============================================================================
const QUIZZES = [
  // A1 (4)
  {
    id: 'Q-A1-1', aulaId: 'A1',
    pergunta: 'Qual é o resultado de typeof null em JavaScript?',
    opcoes: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correta: 2,
    explicacaoAcerto: 'Exato! Por um bug histórico da primeira versão do JS, typeof null retorna "object". Use valor === null para testar.',
    explicacaoErro: 'Cuidado com a pegadinha clássica: typeof null retorna "object", não "null". Sempre compare com valor === null.'
  },
  {
    id: 'Q-A1-2', aulaId: 'A1',
    pergunta: 'O que acontece ao alterar uma propriedade interna de um objeto declarado com const?',
    opcoes: [
      'Lança TypeError imediatamente.',
      'Funciona normalmente, pois const impede reatribuição da variável, não mutação interna.',
      'O objeto vira undefined.',
      'Cria uma cópia automática do objeto.'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! const trava a referência da variável, mas propriedades internas de objetos e itens de arrays podem ser alterados.',
    explicacaoErro: 'const impede reatribuir a variável (obj = {}), mas permite alterar propriedades internas (obj.nome = "Ana").'
  },
  {
    id: 'Q-A1-3', aulaId: 'A1',
    pergunta: 'Qual é a forma correta e confiável de verificar se um valor é NaN?',
    opcoes: ['valor === NaN', 'typeof valor === "NaN"', 'Number.isNaN(valor)', 'valor == null'],
    correta: 2,
    explicacaoAcerto: 'Perfeito! Como NaN === NaN é false, Number.isNaN(valor) é a verificação exata e segura.',
    explicacaoErro: 'NaN é o único valor em JS que não é igual a si mesmo (NaN === NaN dá false). Use Number.isNaN(valor).'
  },
  {
    id: 'Q-A1-4', aulaId: 'A1',
    pergunta: 'Qual é o resultado da expressão "10" + 5 em JavaScript?',
    opcoes: ['15', '"105"', 'NaN', 'TypeError'],
    correta: 1,
    explicacaoAcerto: 'Isso mesmo! Quando um dos lados do operador + é string, o JS faz concatenação e gera "105".',
    explicacaoErro: 'O operador + com string concatena em vez de somar: "10" + 5 resulta em "105". Use Number("10") + 5 para somar.'
  },

  // A2 (4)
  {
    id: 'Q-A2-1', aulaId: 'A2',
    pergunta: 'Qual é a diferença principal entre === e ==?',
    opcoes: [
      '=== compara apenas tipos; == compara apenas valores.',
      '=== compara valor e tipo sem coerção; == faz coerção implícita.',
      'Não há diferença em números.',
      '== é mais rápido e recomendado pela MDN.'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! === (igualdade estrita) evita surpresas de coerção implícita e deve ser o padrão.',
    explicacaoErro: '=== compara valor e tipo sem converter nada. == faz coerção implícita, podendo gerar resultados inesperados.'
  },
  {
    id: 'Q-A2-2', aulaId: 'A2',
    pergunta: 'Dado const qtd = 0;, qual o resultado de qtd ?? 10?',
    opcoes: ['10', '0', 'undefined', 'false'],
    correta: 1,
    explicacaoAcerto: 'Muito bem! O operador ?? (Nullish Coalescing) só usa o fallback quando o valor é null ou undefined. Como 0 é válido, retorna 0.',
    explicacaoErro: 'Diferente do ||, o operador ?? NÃO trata 0 como ausente — ele só cai no padrão para null ou undefined. Resultado: 0.'
  },
  {
    id: 'Q-A2-3', aulaId: 'A2',
    pergunta: 'Para que serve o operador Optional Chaining (?.)?',
    opcoes: [
      'Converter strings em números.',
      'Acessar propriedades aninhadas retornando undefined se um nível intermediário for null ou undefined.',
      'Criar um operador ternário curto.',
      'Executar código assíncrono.'
    ],
    correta: 1,
    explicacaoAcerto: 'Exato! ?. evita TypeError ao navegar em objetos onde uma propriedade intermediária pode não existir.',
    explicacaoErro: '?. interrompe a leitura e retorna undefined quando encontra null ou undefined no caminho, evitando quebrar o app.'
  },
  {
    id: 'Q-A2-4', aulaId: 'A2',
    pergunta: 'Qual expressão verifica corretamente se um número n é par?',
    opcoes: ['n / 2 === 0', 'n % 2 === 0', 'n ** 2 === 0', 'n % 2 === 1'],
    correta: 1,
    explicacaoAcerto: 'Correto! O operador % retorna o resto da divisão inteira; se o resto por 2 for 0, o número é par.',
    explicacaoErro: 'Use o operador de resto %: se n % 2 === 0, não há sobra na divisão por 2, logo n é par.'
  },

  // B1 (4)
  {
    id: 'Q-B1-1', aulaId: 'B1',
    pergunta: 'Qual dos valores abaixo é TRUTHY em JavaScript?',
    opcoes: ['0', '""', '[]', 'NaN'],
    correta: 2,
    explicacaoAcerto: 'Acertou! Arrays vazios [] e objetos vazios {} são sempre truthy em JS.',
    explicacaoErro: '0, "" e NaN são falsy. Já [] (array vazio) é truthy! Para checar se está vazio, use array.length === 0.'
  },
  {
    id: 'Q-B1-2', aulaId: 'B1',
    pergunta: 'O que é uma Guard Clause (cláusula de guarda)?',
    opcoes: [
      'Um comentário de segurança no topo do arquivo.',
      'Um retorno antecipado no início da função para casos inválidos, evitando ifs aninhados.',
      'Um tipo especial de loop.',
      'Uma regra do CSS.'
    ],
    correta: 1,
    explicacaoAcerto: 'Perfeito! Guard clauses eliminam a "pirâmide de ifs" e deixam a lógica principal mais limpa.',
    explicacaoErro: 'Guard clause é validar erros ou exceções no começo da função e retornar cedo, evitando vários else aninhados.'
  },
  {
    id: 'Q-B1-3', aulaId: 'B1',
    pergunta: 'O que acontece se você esquecer o break em um case do switch (sem return)?',
    opcoes: [
      'O JS lança SyntaxError.',
      'O código continua executando os próximos cases (fall-through).',
      'O switch para automaticamente.',
      'O valor vira null.'
    ],
    correta: 1,
    explicacaoAcerto: 'Exato! Sem break ou return, ocorre fall-through e os blocos seguintes também são executados.',
    explicacaoErro: 'Sem break (ou return), o switch continua executando os cases abaixo dele — comportamento chamado fall-through.'
  },
  {
    id: 'Q-B1-4', aulaId: 'B1',
    pergunta: 'Qual é o resultado de Boolean("0")?',
    opcoes: ['false', 'true', '0', 'NaN'],
    correta: 1,
    explicacaoAcerto: 'Correto! Qualquer string não vazia (mesmo "0" ou "false") é truthy.',
    explicacaoErro: 'Apenas a string vazia "" é falsy. A string "0" tem 1 caractere, portanto Boolean("0") é true.'
  },

  // B2 (4)
  {
    id: 'Q-B2-1', aulaId: 'B2',
    pergunta: 'Qual laço é mais indicado para percorrer os VALORES de um array?',
    opcoes: ['for...in', 'for...of', 'switch', 'if...else'],
    correta: 1,
    explicacaoAcerto: 'Isso mesmo! for...of itera diretamente sobre os valores de iteráveis como arrays e strings.',
    explicacaoErro: 'for...in percorre chaves (índices como string). Para percorrer valores de arrays, use for...of.'
  },
  {
    id: 'Q-B2-2', aulaId: 'B2',
    pergunta: 'Qual é a diferença entre break e continue dentro de um laço?',
    opcoes: [
      'break encerra o laço todo; continue pula apenas a iteração atual.',
      'continue encerra o laço todo; break pula apenas uma volta.',
      'Ambos fazem a mesma coisa.',
      'continue só funciona em switch.'
    ],
    correta: 0,
    explicacaoAcerto: 'Correto! break sai imediatamente do loop; continue avança para a próxima iteração.',
    explicacaoErro: 'Lembre: break "quebra" o loop inteiro; continue pula o restante da volta atual e segue para a próxima.'
  },
  {
    id: 'Q-B2-3', aulaId: 'B2',
    pergunta: 'Qual condição no for clássico percorre corretamente todos os índices de um array arr?',
    opcoes: ['i <= arr.length', 'i < arr.length', 'i === arr.length', 'i > arr.length'],
    correta: 1,
    explicacaoAcerto: 'Exato! Como índices começam em 0, o último índice válido é arr.length - 1, logo i < arr.length.',
    explicacaoErro: 'Usar i <= arr.length tenta acessar uma posição além do fim do array (undefined). O correto é i < arr.length.'
  },
  {
    id: 'Q-B2-4', aulaId: 'B2',
    pergunta: 'Quando o laço while é preferível ao for clássico?',
    opcoes: [
      'Quando precisamos sempre do índice numérico.',
      'Quando não sabemos de antemão quantas repetições ocorrerão, apenas a condição de parada.',
      'Apenas para percorrer objetos.',
      'Nunca, while está obsoleto.'
    ],
    correta: 1,
    explicacaoAcerto: 'Muito bem! while é ideal para repetições guiadas por condição (ex: até atingir um saldo ou resposta).',
    explicacaoErro: 'while é excelente quando o número de voltas depende de uma condição dinâmica em vez de uma contagem fixa.'
  },

  // C1 (4)
  {
    id: 'Q-C1-1', aulaId: 'C1',
    pergunta: 'O que retorna a arrow function const fn = (x) => { x * 2 }; ao chamar fn(5)?',
    opcoes: ['10', 'undefined', '5', 'SyntaxError'],
    correta: 1,
    explicacaoAcerto: 'Boa! Com chaves {}, o retorno não é implícito — faltou a palavra return, então devolve undefined.',
    explicacaoErro: 'Quando uma arrow function usa chaves {}, você precisa escrever return explicitamente. Sem ele, retorna undefined.'
  },
  {
    id: 'Q-C1-2', aulaId: 'C1',
    pergunta: 'Como retornar um objeto literal diretamente em uma arrow function de uma linha?',
    opcoes: [
      'const f = () => { a: 1 };',
      'const f = () => ({ a: 1 });',
      'const f = () => [ a: 1 ];',
      'Não é possível.'
    ],
    correta: 1,
    explicacaoAcerto: 'Exato! Os parênteses em volta das chaves informam ao JS que aquilo é um objeto, não um bloco de função.',
    explicacaoErro: 'Sem parênteses, as chaves são interpretadas como corpo da função. Envolva o objeto: () => ({ a: 1 }).'
  },
  {
    id: 'Q-C1-3', aulaId: 'C1',
    pergunta: 'Quando um parâmetro padrão (ex: nome = "Ana") é utilizado?',
    opcoes: [
      'Quando o argumento passado é null ou undefined.',
      'Apenas quando o argumento é undefined (ou omitido).',
      'Quando o argumento é "" ou 0.',
      'Sempre, ignorando o argumento.'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! Parâmetros padrão só entram em cena para undefined; null, 0 e "" são mantidos.',
    explicacaoErro: 'Parâmetros padrão só substituem undefined (ou ausência de argumento). Se passar null, o valor será null.'
  },
  {
    id: 'Q-C1-4', aulaId: 'C1',
    pergunta: 'O que caracteriza uma função pura?',
    opcoes: [
      'Não recebe parâmetros.',
      'Sempre retorna a mesma saída para as mesmas entradas e não causa efeitos colaterais.',
      'Altera variáveis globais diretamente.',
      'Só usa console.log.'
    ],
    correta: 1,
    explicacaoAcerto: 'Perfeito! Funções puras são previsíveis, fáceis de testar e não mutam estado externo.',
    explicacaoErro: 'Função pura = determinística (mesma entrada -> mesma saída) e sem efeitos colaterais (não altera nada fora dela).'
  },

  // C2 (4)
  {
    id: 'Q-C2-1', aulaId: 'C2',
    pergunta: 'O que acontece ao acessar uma variável let ou const antes da sua linha de declaração no mesmo bloco?',
    opcoes: [
      'Retorna undefined.',
      'Lança ReferenceError por causa da Temporal Dead Zone (TDZ).',
      'Retorna null.',
      'Cria uma variável global.'
    ],
    correta: 1,
    explicacaoAcerto: 'Exato! Entre o início do bloco e a linha de declaração, let e const ficam na TDZ e lançam ReferenceError.',
    explicacaoErro: 'Diferente de variáveis antigas, let e const entram na Temporal Dead Zone (TDZ) e lançam ReferenceError se usadas antes.'
  },
  {
    id: 'Q-C2-2', aulaId: 'C2',
    pergunta: 'O que é uma closure em JavaScript?',
    opcoes: [
      'Um erro ao fechar chaves.',
      'Uma função que lembra e acessa variáveis do seu escopo léxico externo mesmo após a função externa terminar.',
      'Um método exclusivo de arrays.',
      'O ato de encerrar um loop.'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! Closures permitem encapsular estado privado e criar fábricas de funções.',
    explicacaoErro: 'Closure ocorre quando uma função interna mantém acesso às variáveis do escopo onde foi criada, mesmo executada depois.'
  },
  {
    id: 'Q-C2-3', aulaId: 'C2',
    pergunta: 'Uma variável const declarada dentro de um bloco if { ... } pode ser acessada fora dele?',
    opcoes: ['Sim, em todo o arquivo.', 'Não, const tem escopo de bloco.', 'Sim, se for número.', 'Apenas dentro de um loop.'],
    correta: 1,
    explicacaoAcerto: 'Isso mesmo! const e let existem apenas dentro do bloco {} onde foram declaradas.',
    explicacaoErro: 'const e let respeitam escopo de bloco: fora das chaves do if, a variável não existe.'
  },
  {
    id: 'Q-C2-4', aulaId: 'C2',
    pergunta: 'Na closure, a função interna guarda uma cópia congelada ou uma referência viva da variável externa?',
    opcoes: [
      'Uma cópia congelada que nunca muda.',
      'Uma referência viva, acompanhando atualizações daquela variável.',
      'Apenas strings são guardadas.',
      'Nenhuma das anteriores.'
    ],
    correta: 1,
    explicacaoAcerto: 'Muito bem! É por guardar a referência viva que um contador com closure consegue incrementar o estado a cada chamada.',
    explicacaoErro: 'A closure mantém uma referência viva ao ambiente léxico externo, permitindo ler e atualizar o estado ao longo do tempo.'
  },

  // D1 (4)
  {
    id: 'Q-D1-1', aulaId: 'D1',
    pergunta: 'Qual método retorna um NOVO array do mesmo tamanho transformando cada elemento?',
    opcoes: ['filter()', 'map()', 'forEach()', 'find()'],
    correta: 1,
    explicacaoAcerto: 'Correto! map() aplica uma função de transformação em cada item e devolve um novo array.',
    explicacaoErro: 'forEach não retorna novo array, filter seleciona subconjuntos e find retorna 1 item. Transformar 1-para-1 é com map().'
  },
  {
    id: 'Q-D1-2', aulaId: 'D1',
    pergunta: 'O que [10, 2, 1].sort() retorna sem função de comparação?',
    opcoes: ['[1, 2, 10]', '[1, 10, 2]', '[10, 2, 1]', 'TypeError'],
    correta: 1,
    explicacaoAcerto: 'Acertou a pegadinha! Sem comparador, sort() ordena como strings (UTF-16), colocando "10" antes de "2".',
    explicacaoErro: 'Por padrão, sort() converte itens para string: "1", "10", "2". Para números, use sort((a, b) => a - b).'
  },
  {
    id: 'Q-D1-3', aulaId: 'D1',
    pergunta: 'Qual método verifica se PELO MENOS UM elemento do array satisfaz uma condição?',
    opcoes: ['every()', 'some()', 'reduce()', 'slice()'],
    correta: 1,
    explicacaoAcerto: 'Exato! some() retorna true assim que encontra o primeiro item que passa no teste.',
    explicacaoErro: 'every() exige que TODOS passem. Para testar se pelo menos um passa, use some().'
  },
  {
    id: 'Q-D1-4', aulaId: 'D1',
    pergunta: 'Qual par de métodos NÃO muta o array original?',
    opcoes: ['push e splice', 'slice e filter', 'sort e reverse', 'pop e shift'],
    correta: 1,
    explicacaoAcerto: 'Perfeito! slice() e filter() sempre criam novos arrays, preservando o original intacto.',
    explicacaoErro: 'push, pop, shift, splice, sort e reverse alteram o array original. slice e filter são imutáveis.'
  },

  // D2 (4)
  {
    id: 'Q-D2-1', aulaId: 'D2',
    pergunta: 'Qual método nativo moderno faz uma cópia PROFUNDA (deep clone) de objetos aninhados?',
    opcoes: ['Object.assign()', '{ ...obj }', 'structuredClone(obj)', 'Array.from(obj)'],
    correta: 2,
    explicacaoAcerto: 'Correto! structuredClone() clona objetos e arrays em todos os níveis sem compartilhar referências.',
    explicacaoErro: 'Spread ({ ...obj }) e Object.assign() fazem apenas cópia rasa. Para cópia profunda nativa, use structuredClone().'
  },
  {
    id: 'Q-D2-2', aulaId: 'D2',
    pergunta: 'O que Object.entries({ a: 1, b: 2 }) retorna?',
    opcoes: [
      '["a", "b"]',
      '[1, 2]',
      '[["a", 1], ["b", 2]]',
      '{ a: 1, b: 2 }'
    ],
    correta: 2,
    explicacaoAcerto: 'Isso mesmo! Retorna um array de pares [chave, valor], ótimo para usar com for...of e desestruturação.',
    explicacaoErro: 'Object.keys retorna chaves, Object.values retorna valores e Object.entries retorna pares [chave, valor].'
  },
  {
    id: 'Q-D2-3', aulaId: 'D2',
    pergunta: 'Como acessar a propriedade cujo nome está guardado na variável const campo = "email"; no objeto user?',
    opcoes: ['user.campo', 'user[campo]', 'user->campo', 'user(campo)'],
    correta: 1,
    explicacaoAcerto: 'Correto! Notação de colchetes user[campo] avalia a variável; user.campo procuraria literalmente a chave "campo".',
    explicacaoErro: 'user.campo busca uma chave chamada "campo". Para chaves dinâmicas em variáveis, use colchetes: user[campo].'
  },
  {
    id: 'Q-D2-4', aulaId: 'D2',
    pergunta: 'Na desestruturação const { nome: autor } = livro;, qual variável é criada?',
    opcoes: ['nome', 'autor', 'livro', 'Ambas nome e autor'],
    correta: 1,
    explicacaoAcerto: 'Exato! A sintaxe chave: novoNome extrai a propriedade "nome" e cria a variável "autor".',
    explicacaoErro: 'Em { nome: autor }, "nome" é a chave original no objeto e "autor" é o nome da nova variável criada.'
  },

  // E1 (4)
  {
    id: 'Q-E1-1', aulaId: 'E1',
    pergunta: 'Por que devemos preferir textContent a innerHTML ao exibir texto digitado pelo usuário?',
    opcoes: [
      'textContent é mais colorido.',
      'textContent trata tudo como texto puro, evitando ataques XSS.',
      'innerHTML não funciona em celulares.',
      'textContent cria tags HTML automaticamente.'
    ],
    correta: 1,
    explicacaoAcerto: 'Perfeito! textContent nunca interpreta tags ou scripts, protegendo a aplicação contra XSS.',
    explicacaoErro: 'innerHTML interpreta HTML e pode executar scripts maliciosos (XSS). Use textContent para texto puro.'
  },
  {
    id: 'Q-E1-2', aulaId: 'E1',
    pergunta: 'O que document.querySelector(".inexistente") retorna?',
    opcoes: ['undefined', 'null', '[]', 'Lança erro'],
    correta: 1,
    explicacaoAcerto: 'Correto! Quando nenhum elemento casa com o seletor, querySelector retorna null.',
    explicacaoErro: 'querySelector retorna null quando não encontra o elemento (já querySelectorAll retorna uma NodeList vazia).'
  },
  {
    id: 'Q-E1-3', aulaId: 'E1',
    pergunta: 'Como ler o atributo HTML data-aula-id="A1" via JavaScript no elemento el?',
    opcoes: ['el.data.aulaId', 'el.dataset.aulaId', 'el.dataset["aula-id"]', 'el.getData("aulaId")'],
    correta: 1,
    explicacaoAcerto: 'Exato! Atributos data-* são convertidos para camelCase na propriedade el.dataset.',
    explicacaoErro: 'A API dataset converte hifens para camelCase: data-aula-id vira el.dataset.aulaId.'
  },
  {
    id: 'Q-E1-4', aulaId: 'E1',
    pergunta: 'Qual é a vantagem de usar DocumentFragment ao inserir muitos elementos no DOM?',
    opcoes: [
      'Agrupa os nós em memória e faz uma única inserção no DOM, melhorando performance.',
      'Salva os elementos no localStorage.',
      'Adiciona estilos CSS automaticamente.',
      'Substitui o HTML inteiro da página.'
    ],
    correta: 0,
    explicacaoAcerto: 'Muito bem! Montar tudo no DocumentFragment reduz reflows e repaints no navegador.',
    explicacaoErro: 'DocumentFragment funciona como um contêiner leve fora da árvore visível, permitindo anexar vários nós de uma só vez.'
  },

  // E2 (4)
  {
    id: 'Q-E2-1', aulaId: 'E2',
    pergunta: 'Para que serve event.preventDefault() no evento submit de um formulário?',
    opcoes: [
      'Apagar os campos do formulário.',
      'Impedir o comportamento padrão de recarregar a página ao enviar o formulário.',
      'Desabilitar todos os botões.',
      'Fechar a aba do navegador.'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! Assim o JavaScript assume o controle da validação e do envio sem perder o estado da tela.',
    explicacaoErro: 'Por padrão, submit recarrega a página. event.preventDefault() cancela esse recarregamento.'
  },
  {
    id: 'Q-E2-2', aulaId: 'E2',
    pergunta: 'O que é delegação de eventos (event delegation)?',
    opcoes: [
      'Colocar um único listener em um elemento pai para tratar cliques de vários filhos via bubbling.',
      'Criar um listener diferente para cada botão.',
      'Enviar eventos para outro site.',
      'Usar onclick direto no HTML.'
    ],
    correta: 0,
    explicacaoAcerto: 'Exato! Economiza memória e funciona automaticamente para elementos adicionados dinamicamente.',
    explicacaoErro: 'Delegação aproveita o bubbling: 1 listener no pai captura eventos dos filhos, usando event.target.closest().'
  },
  {
    id: 'Q-E2-3', aulaId: 'E2',
    pergunta: 'Por que event.target.closest("button") é mais seguro que checar event.target.tagName === "BUTTON"?',
    opcoes: [
      'Porque closest() funciona mesmo se o usuário clicar em um ícone ou <span> dentro do botão.',
      'Porque tagName não existe.',
      'Porque closest() previne recarregamento.',
      'Não há diferença.'
    ],
    correta: 0,
    explicacaoAcerto: 'Perfeito! Se o clique acertar um elemento filho do botão, closest("button") sobe até encontrar o botão.',
    explicacaoErro: 'event.target é o elemento mais interno clicado (ex: um ícone). closest("button") garante encontrar o botão pai.'
  },
  {
    id: 'Q-E2-4', aulaId: 'E2',
    pergunta: 'Qual a diferença entre event.target e event.currentTarget?',
    opcoes: [
      'target é onde o clique realmente ocorreu; currentTarget é o elemento onde o addEventListener foi registrado.',
      'São sempre idênticos.',
      'currentTarget é sempre document.',
      'target só existe em formulários.'
    ],
    correta: 0,
    explicacaoAcerto: 'Correto! Saber essa diferença é fundamental para delegação de eventos sem bugs.',
    explicacaoErro: 'event.target aponta para o elemento clicado; event.currentTarget aponta para o elemento dono do listener.'
  },

  // F1 (4)
  {
    id: 'Q-F1-1', aulaId: 'F1',
    pergunta: 'O que acontece quando fetch() recebe uma resposta HTTP 404 (Not Found)?',
    opcoes: [
      'A Promise é rejeitada automaticamente e cai no catch.',
      'A Promise é RESOLVIDA normalmente, mas response.ok será false.',
      'O navegador trava.',
      'Retorna null.'
    ],
    correta: 1,
    explicacaoAcerto: 'Acertou! fetch() só rejeita em erro de rede. Para erros HTTP (404, 500), você precisa checar response.ok.',
    explicacaoErro: 'Pegadinha clássica do fetch: status 404 ou 500 NÃO cai no catch automaticamente. Sempre verifique if (!response.ok).'
  },
  {
    id: 'Q-F1-2', aulaId: 'F1',
    pergunta: 'O que uma função marcada com async sempre retorna?',
    opcoes: ['Um número.', 'Uma Promise.', 'undefined.', 'Um objeto JSON.'],
    correta: 1,
    explicacaoAcerto: 'Exato! Mesmo retornando um valor simples (return 42), funções async embrulham o retorno em uma Promise.',
    explicacaoErro: 'Toda função async retorna uma Promise automaticamente.'
  },
  {
    id: 'Q-F1-3', aulaId: 'F1',
    pergunta: 'Como disparar duas requisições independentes em paralelo e aguardar ambas terminarem?',
    opcoes: [
      'Usar dois awaits em sequência.',
      'Usar Promise.all([req1, req2]).',
      'Usar forEach com await.',
      'Usar JSON.parse.'
    ],
    correta: 1,
    explicacaoAcerto: 'Perfeito! Promise.all executa as Promises em paralelo e resolve quando todas terminam.',
    explicacaoErro: 'Dois awaits em sequência rodam um depois do outro. Para rodar em paralelo, use Promise.all([...]).'
  },
  {
    id: 'Q-F1-4', aulaId: 'F1',
    pergunta: 'Quais são os três estados possíveis de uma Promise?',
    opcoes: [
      'start, middle, end',
      'pending, fulfilled, rejected',
      'loading, ok, error',
      'open, closed, paused'
    ],
    correta: 1,
    explicacaoAcerto: 'Correto! Toda Promise começa pending e transita uma única vez para fulfilled ou rejected.',
    explicacaoErro: 'Os estados oficiais na especificação são: pending (pendente), fulfilled (resolvida) e rejected (rejeitada).'
  },

  // F2 (4)
  {
    id: 'Q-F2-1', aulaId: 'F2',
    pergunta: 'O que acontece se você passar um objeto diretamente para localStorage.setItem("dados", obj) sem JSON.stringify?',
    opcoes: [
      'Salva o objeto perfeitamente.',
      'Grava a string "[object Object]", perdendo os dados.',
      'Converte automaticamente para JSON.',
      'Apaga o localStorage.'
    ],
    correta: 1,
    explicacaoAcerto: 'Exato! localStorage só armazena strings, então o objeto é convertido via toString() para "[object Object]".',
    explicacaoErro: 'localStorage aceita apenas texto. Sempre use JSON.stringify(obj) ao salvar e JSON.parse(str) ao ler.'
  },
  {
    id: 'Q-F2-2', aulaId: 'F2',
    pergunta: 'Por que devemos envolver JSON.parse(localStorage.getItem(...)) em um bloco try/catch?',
    opcoes: [
      'Porque JSON.parse é assíncrono.',
      'Porque se o dado salvo estiver corrompido ou inválido, JSON.parse lança SyntaxError e quebraria o app.',
      'Porque localStorage exige try/catch por sintaxe.',
      'Para deixar o JSON menor.'
    ],
    correta: 1,
    explicacaoAcerto: 'Muito bem! Leitura defensiva garante que o app continue funcionando com estado padrão mesmo se o storage falhar.',
    explicacaoErro: 'Um JSON malformado faz JSON.parse lançar SyntaxError. O try/catch permite recuperar com um valor padrão seguro.'
  },
  {
    id: 'Q-F2-3', aulaId: 'F2',
    pergunta: 'Qual tipo de dado NÃO é preservado ao converter um objeto com JSON.stringify()?',
    opcoes: ['Strings', 'Números', 'Funções e propriedades com valor undefined', 'Arrays'],
    correta: 2,
    explicacaoAcerto: 'Correto! JSON é um formato de intercâmbio de dados, não de código — funções e undefined são omitidos.',
    explicacaoErro: 'JSON suporta strings, números, booleanos, null, arrays e objetos simples; funções e undefined são descartados.'
  },
  {
    id: 'Q-F2-4', aulaId: 'F2',
    pergunta: 'Qual dado NUNCA deve ser armazenado em localStorage?',
    opcoes: [
      'Preferência de tema (claro/escuro).',
      'Progresso de aulas de um app de estudos.',
      'Senhas em texto puro ou segredos sensíveis.',
      'Última aba visitada.'
    ],
    correta: 2,
    explicacaoAcerto: 'Exato! Qualquer script rodando na página consegue ler o localStorage, portanto nunca guarde senhas nele.',
    explicacaoErro: 'localStorage não é criptografado e é acessível via JS na página. Nunca salve senhas ou dados sensíveis ali.'
  }
];

// ============================================================================
// DICIONÁRIO DE COMANDOS — 18 comandos buscáveis
// ============================================================================
const COMANDOS = [
  {
    nome: 'const',
    categoria: 'Fundamentos',
    sintaxe: 'const nome = valor;',
    descricao: 'Declara uma variável de escopo de bloco cuja referência não pode ser reatribuída. Use por padrão.',
    exemplo: "const taxa = 0.1;\nconst usuario = { nome: 'Ana' };"
  },
  {
    nome: 'let',
    categoria: 'Fundamentos',
    sintaxe: 'let contador = 0;',
    descricao: 'Declara uma variável de escopo de bloco que pode ser reatribuída depois.',
    exemplo: 'let tentativas = 3;\ntentativas -= 1;'
  },
  {
    nome: 'typeof',
    categoria: 'Tipos',
    sintaxe: 'typeof valor',
    descricao: 'Retorna uma string indicando o tipo primitivo do operando (atenção: typeof null === "object").',
    exemplo: 'typeof 42; // "number"\ntypeof "JS"; // "string"'
  },
  {
    nome: '=== (Igualdade estrita)',
    categoria: 'Operadores',
    sintaxe: 'a === b',
    descricao: 'Compara valor e tipo sem fazer coerção implícita. Padrão recomendado em todo código JS.',
    exemplo: '5 === 5;   // true\n5 === "5"; // false'
  },
  {
    nome: '?? (Nullish Coalescing)',
    categoria: 'Operadores',
    sintaxe: 'valor ?? padrao',
    descricao: 'Retorna o lado direito apenas quando o lado esquerdo é null ou undefined (preserva 0 e "").',
    exemplo: 'const qtd = 0;\nconst total = qtd ?? 10; // 0'
  },
  {
    nome: '?. (Optional Chaining)',
    categoria: 'Operadores',
    sintaxe: 'obj?.prop?.subprop',
    descricao: 'Acessa propriedades aninhadas com segurança, retornando undefined se algum nível for null/undefined.',
    exemplo: 'const cidade = user?.endereco?.cidade;'
  },
  {
    nome: 'for...of',
    categoria: 'Laços',
    sintaxe: 'for (const item of iteravel) { ... }',
    descricao: 'Percorre diretamente os valores de arrays, strings, Sets e Maps.',
    exemplo: "for (const nota of [8, 9, 10]) {\n  console.log(nota);\n}"
  },
  {
    nome: 'Array.prototype.map()',
    categoria: 'Arrays',
    sintaxe: 'array.map((item, i) => novoItem)',
    descricao: 'Cria um novo array do mesmo tamanho aplicando uma transformação em cada elemento.',
    exemplo: 'const dobros = [1, 2, 3].map((n) => n * 2); // [2, 4, 6]'
  },
  {
    nome: 'Array.prototype.filter()',
    categoria: 'Arrays',
    sintaxe: 'array.filter((item) => condicao)',
    descricao: 'Retorna um novo array contendo apenas os itens para os quais a callback retorna true.',
    exemplo: 'const pares = [1, 2, 3, 4].filter((n) => n % 2 === 0);'
  },
  {
    nome: 'Array.prototype.reduce()',
    categoria: 'Arrays',
    sintaxe: 'array.reduce((acc, item) => novoAcc, inicial)',
    descricao: 'Reduz todos os elementos do array a um único valor acumulado.',
    exemplo: 'const soma = [10, 20, 30].reduce((acc, n) => acc + n, 0); // 60'
  },
  {
    nome: 'Array.prototype.find()',
    categoria: 'Arrays',
    sintaxe: 'array.find((item) => condicao)',
    descricao: 'Retorna o primeiro elemento que satisfaz a condição ou undefined se nenhum passar.',
    exemplo: 'const aula = aulas.find((a) => a.id === "A1");'
  },
  {
    nome: 'Object.entries()',
    categoria: 'Objetos',
    sintaxe: 'Object.entries(obj)',
    descricao: 'Converte um objeto em um array de pares [chave, valor] para fácil iteração.',
    exemplo: 'Object.entries({ a: 1, b: 2 }); // [["a", 1], ["b", 2]]'
  },
  {
    nome: 'structuredClone()',
    categoria: 'Objetos',
    sintaxe: 'const copia = structuredClone(obj);',
    descricao: 'Cria uma cópia profunda nativa de objetos e arrays aninhados sem compartilhar referências.',
    exemplo: 'const clone = structuredClone(estadoAtual);'
  },
  {
    nome: 'document.querySelector()',
    categoria: 'DOM',
    sintaxe: 'document.querySelector("seletor")',
    descricao: 'Retorna o primeiro elemento do DOM que corresponde ao seletor CSS informado, ou null.',
    exemplo: 'const btn = document.querySelector("#btn-salvar");'
  },
  {
    nome: 'element.addEventListener()',
    categoria: 'DOM',
    sintaxe: 'el.addEventListener("evento", callback)',
    descricao: 'Registra uma função ouvinte para reagir a eventos como click, input e submit.',
    exemplo: 'btn.addEventListener("click", () => console.log("Clicou"));'
  },
  {
    nome: 'fetch()',
    categoria: 'Assíncrono',
    sintaxe: 'const res = await fetch(url);',
    descricao: 'Faz requisições HTTP assíncronas retornando uma Promise de Response. Sempre cheque res.ok.',
    exemplo: 'const res = await fetch("/dados.json");\nif (res.ok) const data = await res.json();'
  },
  {
    nome: 'Promise.all()',
    categoria: 'Assíncrono',
    sintaxe: 'const [a, b] = await Promise.all([p1, p2]);',
    descricao: 'Executa múltiplas Promises em paralelo e resolve quando todas forem concluídas.',
    exemplo: 'const resultados = await Promise.all([fetch(u1), fetch(u2)]);'
  },
  {
    nome: 'localStorage + JSON',
    categoria: 'Persistência',
    sintaxe: 'localStorage.setItem(chave, JSON.stringify(dado))',
    descricao: 'Salva dados persistentes no navegador em formato string JSON (disponível offline).',
    exemplo: 'localStorage.setItem("progresso", JSON.stringify({ pontos: 10 }));'
  }
];

// ============================================================================
// PRÁTICA NO PC — 18 exercícios (6 iniciante, 6 intermediário, 6 avançado)
// Apenas enunciado: sem complete o código e sem solução pronta.
// ============================================================================
const PRATICAS_PC = [
  // INICIANTE (6)
  {
    id: 'PC-I1', nivel: 'iniciante', modulo: 'Módulo A',
    titulo: 'Conversor de Temperatura com Validação',
    enunciado: 'Crie uma função que receba uma temperatura em Celsius (como string ou número), converta explicitamente para número, valide com Number.isNaN e retorne o equivalente em Fahrenheit com 1 casa decimal. Se a entrada for inválida, retorne uma mensagem de erro clara.'
  },
  {
    id: 'PC-I2', nivel: 'iniciante', modulo: 'Módulo A',
    titulo: 'Perfil com Valores Padrão Seguros',
    enunciado: 'Escreva uma função que receba um objeto de perfil parcialmente preenchido (onde idade pode ser 0 e endereco pode ser null) e retorne um resumo formatado usando Optional Chaining (?.) e Nullish Coalescing (??), garantindo que 0 não seja substituído pelo valor padrão.'
  },
  {
    id: 'PC-I3', nivel: 'iniciante', modulo: 'Módulo B',
    titulo: 'Classificador de IMC com Guard Clauses',
    enunciado: 'Implemente uma função calcularIMC(peso, altura) que valide peso e altura inválidos (menores ou iguais a zero) no início usando guard clauses e retorne a faixa correspondente (Abaixo do peso, Normal, Sobrepeso, Obesidade) sem aninhar blocos else.'
  },
  {
    id: 'PC-I4', nivel: 'iniciante', modulo: 'Módulo B',
    titulo: 'Gerador de Tabuada Filtrada',
    enunciado: 'Crie um script que receba um número de 1 a 10 e imprima sua tabuada usando for, pulando múltiplos de 4 com continue e interrompendo o laço com break caso o resultado ultrapasse 50.'
  },
  {
    id: 'PC-I5', nivel: 'iniciante', modulo: 'Módulo C',
    titulo: 'Calculadora de Média com Rest Parameters',
    enunciado: 'Escreva uma arrow function pura calcularMedia(...notas) que aceite qualquer quantidade de notas, ignore caso nenhuma nota seja passada (retornando 0) e devolva a média arredondada para 2 casas decimais.'
  },
  {
    id: 'PC-I6', nivel: 'iniciante', modulo: 'Módulo D',
    titulo: 'Lista de Compras Imutável',
    enunciado: 'Dado um array de itens com nome e preco, crie funções separadas para: (1) listar apenas os nomes em maiúsculas com map, (2) filtrar itens acima de R$ 20 com filter e (3) somar o total com reduce, sem modificar o array original.'
  },

  // INTERMEDIÁRIO (6)
  {
    id: 'PC-M1', nivel: 'intermediario', modulo: 'Módulo C',
    titulo: 'Fábrica de Contadores Independentes (Closure)',
    enunciado: 'Construa uma função criarContador(passo = 1) que encapsule o valor atual via closure e retorne um objeto com os métodos incrementar(), decrementar(), resetar() e valor(). Teste criando dois contadores com passos diferentes no mesmo script.'
  },
  {
    id: 'PC-M2', nivel: 'intermediario', modulo: 'Módulo D',
    titulo: 'Agrupador de Gastos por Categoria',
    enunciado: 'A partir de um array de transações { descricao, categoria, valor }, escreva uma função usando reduce que retorne um objeto resumindo o total gasto em cada categoria e outro método que ordene as categorias da mais cara para a mais barata sem mutar a lista original.'
  },
  {
    id: 'PC-M3', nivel: 'intermediario', modulo: 'Módulo D',
    titulo: 'Atualizador de Configurações com Deep Clone',
    enunciado: 'Crie um objeto de configuração aninhado (tema, notificacoes: { som, email }) e uma função que produza uma nova configuração alterada usando structuredClone e desestruturação, provando com console.assert que o objeto original permaneceu intacto.'
  },
  {
    id: 'PC-M4', nivel: 'intermediario', modulo: 'Módulo E',
    titulo: 'Lista de Tarefas com Delegação de Eventos',
    enunciado: 'Monte uma página HTML simples onde o usuário adiciona e remove tarefas. Use apenas UM addEventListener no elemento <ul> pai (delegação de eventos) com event.target.closest() para concluir ou excluir itens, usando textContent para evitar XSS.'
  },
  {
    id: 'PC-M5', nivel: 'intermediario', modulo: 'Módulo E',
    titulo: 'Formulário de Cadastro com Validação em Tempo Real',
    enunciado: 'Crie um formulário com nome, e-mail e senha. Intercepte o submit com preventDefault(), valide cada campo exibindo mensagens de erro acessíveis no DOM e desabilite o botão de envio enquanto houver campos inválidos.'
  },
  {
    id: 'PC-M6', nivel: 'intermediario', modulo: 'Módulo F',
    titulo: 'Buscador de CEP com Tratamento de Erros',
    enunciado: 'Consuma a API pública ViaCEP usando async/await e fetch. Valide se o CEP tem 8 dígitos, verifique response.ok, trate o caso de CEP inexistente (erro: true no JSON) e exiba estados de carregamento, sucesso e erro na tela.'
  },

  // AVANÇADO (6)
  {
    id: 'PC-A1', nivel: 'avancado', modulo: 'Módulo C',
    titulo: 'Implementar Debounce do Zero',
    enunciado: 'Escreva uma função utilitária debounce(fn, atrasoMs) usando closures e setTimeout que atrase a execução de uma busca enquanto o usuário ainda estiver digitando. Conecte-a a um campo de pesquisa no DOM e confirme no console que a busca só dispara após a pausa.'
  },
  {
    id: 'PC-A2', nivel: 'avancado', modulo: 'Módulo D',
    titulo: 'Motor de Busca e Paginação em Memória',
    enunciado: 'Dado um catálogo com 50 itens simulados, construa uma função pura consultarCatalogo(itens, { termo, categoria, ordenarPor, pagina, porPagina }) que encadeie filtro, ordenação imutável e fatiamento com slice, retornando os itens da página e metadados (total, totalPaginas).'
  },
  {
    id: 'PC-A3', nivel: 'avancado', modulo: 'Módulo E',
    titulo: 'Tabela Interativa com Ordenação e DocumentFragment',
    enunciado: 'Renderize uma tabela de 100 registros no navegador usando DocumentFragment. Ao clicar no cabeçalho de qualquer coluna, alterne entre ordenação crescente e decrescente (tratando números e strings corretamente) e atualize o indicador visual com classList e dataset.'
  },
  {
    id: 'PC-A4', nivel: 'avancado', modulo: 'Módulo F',
    titulo: 'Painel Paralelo com Promise.allSettled',
    enunciado: 'Dispare simultaneamente 3 chamadas a endpoints diferentes (incluindo uma URL que falha propositalmente) usando Promise.allSettled. Exiba na interface os dados das requisições bem-sucedidas e um aviso amigável apenas para a que falhou, sem derrubar o painel inteiro.'
  },
  {
    id: 'PC-A5', nivel: 'avancado', modulo: 'Módulo F',
    titulo: 'Gerenciador de Estado com Persistência Defensiva',
    enunciado: 'Crie um mini gerenciador de estado (getState, setState, subscribe) que notifique ouvintes a cada mudança e persista automaticamente em localStorage com JSON.stringify/parse protegidos por try/catch e versionamento de schema.'
  },
  {
    id: 'PC-A6', nivel: 'avancado', modulo: 'Módulo F',
    titulo: 'Mini App Offline-First de Flashcards (Portfólio)',
    enunciado: 'Reúna todos os módulos em um projeto próprio no PC: um app de flashcards de JavaScript com criação de cartas, modo revisão com embaralhamento imutável, filtro por dificuldade, estatísticas salvas em localStorage e manifest + service worker para funcionar offline.'
  }
];
