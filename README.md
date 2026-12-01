# Portfólio — Sérgio Calazans

Portfólio profissional em HTML, CSS e JavaScript, voltado a dados e inteligência artificial, desenvolvimento de software, automação de processos e Internet das Coisas. Mantém a apresentação pessoal, experiências, formação, contato pelo WhatsApp e identidade visual existente.

[Acessar o portfólio no GitHub Pages](https://sergiocalazans.github.io/Portfolio/)

## Categorias

| Ordem | Categoria | Topic | Âncora |
|---|---|---|---|
| 1 | Dados e Inteligência Artificial | `data-ai` | `#projetos-dados-ia` |
| 2 | Desenvolvimento de Software | `software-development` | `#projetos-desenvolvimento-software` |
| 3 | Automação de Processos | `automation` | `#projetos-automacao-processos` |
| 4 | Internet das Coisas | `iot` | `#projetos-internet-das-coisas` |

A categoria representa a finalidade tecnológica. A origem acadêmica ou profissional é informação complementar, sem seção própria. Cada categoria mostra até seis projetos inicialmente; o botão **Ver todos os projetos** permite expandir e recolher os excedentes. Seções vazias e seus links ficam ocultos.

## API e GitHub Topics

O JavaScript consulta `GET /users/sergiocalazans/repos`, em páginas de 100 itens até receber uma página incompleta. Nenhum token é usado no navegador. São aceitos apenas repositórios públicos, ativos, não arquivados, não desabilitados e que não sejam forks, com `portfolio` e exatamente uma categoria válida.

| Grupo | Regras |
|---|---|
| Controle | `portfolio` seleciona; `destaque` prioriza. |
| Categoria | Exatamente um entre `data-ai`, `software-development`, `automation` e `iot`. |
| Origem | `academic`, `personal`, `professional`, `freelance` ou `research`, somente quando comprovada. |
| Técnico | Linguagens, bibliotecas, frameworks, plataformas, protocolos e conceitos usados no código. |

Respeitar até 20 Topics por repositório, com letras minúsculas, números e hífens, até 50 caracteres. Não inferir tecnologias pela linguagem detectada pelo GitHub ou por simples menção no README. Conferir implementação, dependências e configurações; preservar Topics técnicos válidos mesmo quando não aparecem nos cards.

Os cards mostram até seis tags, normalizadas pelo dicionário de `script.js`. Linguagens de implementação e ferramentas representativas têm prioridade sobre conceitos secundários e HTML/CSS. Controle, categoria e origem não entram nessa lista. `data-analysis` continua sendo um conceito técnico válido.

Os títulos dos cards vêm do título principal do README de cada repositório, inclusive dos projetos compartilhados cadastrados no JSON. O carregamento lê `README.md` na branch padrão pelo endereço `raw.githubusercontent.com/{proprietário}/{repositório}/HEAD/README.md`, sem consumir a cota da API REST, e reconhece títulos Markdown e HTML. Os títulos ficam em cache local por um dia. Se o arquivo não existir nesse caminho, não tiver título ou a consulta falhar, mantém o título cadastrado ou o nome do repositório. Projetos externos sem repositório, como o material do TJPR, usam o título do JSON.

A lista de repositórios fica em cache local por 15 minutos. Em caso de falha, incluindo HTTP 403 por limite de requisições, o site pode reutilizar a última lista salva há menos de um dia. Sem cache disponível, os projetos manuais continuam funcionando. O cache é opcional e não exige cookies ou credenciais; quando o navegador bloqueia o armazenamento, o carregamento continua pela rede. A API pública sem autenticação limita as consultas por IP, portanto não coloque tokens no JavaScript para contornar esse limite.

Exemplo real auditado: **Curriculum Advisor**, implementado com fatos e regras em SWI-Prolog:

```text
portfolio data-ai academic destaque prolog swi-prolog symbolic-ai
logic-programming expert-system knowledge-base
```

Esse projeto utiliza IA simbólica, sem Machine Learning ou Deep Learning. Brasileirão Analytics utiliza Haskell e a biblioteca padrão, sem Python/Pandas. Multi-Client Server utiliza C++ no ESP32 e sockets Python com TCP/UDP, sem MicroPython no firmware.

### Seleção e ordenação

Priorizar aplicação prática, alinhamento profissional, complexidade, documentação e resultados demonstráveis. Coleções de aulas, exercícios isolados, duplicações, projetos incompletos e infraestrutura de redes sem relação com as quatro áreas ficam fora da seleção. Isso não exclui seus repositórios.

Destaques aparecem primeiro, seguidos pela data de atualização e pelo título. As fontes GitHub e JSON são independentes: se uma falhar, a outra continua disponível. Requisições têm prazo de 15 segundos por página; falhas geram mensagem discreta sem interromper o restante do site.

### Migração

`categoriasLegadas` mantém correspondências diretas para `dados`, `data-science`, `data-analysis`, `web-development` e `internet-of-things`, somente na ausência de categoria nova. Categorias novas conflitantes são rejeitadas. `academic`, `profissional` e `database` não têm correspondência genérica: `classificacoesLegadas` contém apenas projetos individualmente auditados. Os mapas não recriam seções antigas e poderão ser removidos após o encerramento da migração.

## Projetos externos e compartilhados

`projetos.json` contém um array de projetos e também permite personalizar projetos próprios. O registro manual prevalece quando aponta para o mesmo repositório, conciliando caixa, barra final e `.git`. Sem repositório, a comparação usa o título.

Exemplo real:

```json
{
  "id": "jogo-damas",
  "categoria": "software-development",
  "titulo": "Jogo de Damas",
  "descricao": "Jogo de Damas feito em Java com persistência de objetos, interface gráfica e conceitos avançados de Programação Orientada a Objetos.",
  "linkRepositorio": "https://github.com/Glaucia05/JogoDamasPOO",
  "linkAplicacao": "",
  "arquivo": "./img/banners/jogo-damas.png",
  "tecnologias": ["java", "swing", "oop", "game-development", "object-persistence"],
  "repositorio": "Glaucia05/JogoDamasPOO",
  "origem": "json",
  "tipoProjeto": "academic",
  "destaque": true
}
```

`origem` indica a fonte (`json` ou `github` no modelo interno); `tipoProjeto` indica o contexto acadêmico, pessoal, profissional, freelancer ou científico. Categoria e título são obrigatórios. Links, tecnologias, banner e `atualizadoEm` são opcionais. Links vazios não geram botões; somente HTTP/HTTPS são aceitos. Textos são inseridos com `textContent`.

Projetos compartilhados são classificados no JSON, sem modificar repositórios de terceiros. O TJPR mantém apenas informações já públicas: não incluir documentos ou dados institucionais confidenciais. Suas tecnologias vêm do cadastro existente; não houve acesso ao código institucional para verificação independente.

## Apresentação visual

Os cards de projetos e tecnologias usam linhas flexíveis centralizadas, inclusive quando a última linha tem poucos itens. A seção de tecnologias utiliza SVGs do [Devicon](https://github.com/devicons/devicon) e do [Simple Icons](https://github.com/simple-icons/simple-icons), carregados pelo jsDelivr. Power Automate, Office Scripts e Excel usam siglas locais; os nomes permanecem visíveis independentemente dos ícones. A foto usa a animação original `flutuar`, com ciclo de cinco segundos, desativada quando o visitante prefere movimento reduzido.

## Banners

Projetos automáticos buscam `img/banner.png` na branch padrão, por `raw.githubusercontent.com`. Se a imagem falhar, o card troca uma única vez pelo banner local da categoria. Cadastros manuais preservam seus banners personalizados. Caminhos diferenciam maiúsculas e minúsculas no GitHub Pages.

## Estrutura

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Conteúdo, navegação, quatro categorias e contato. |
| `script.js` | API, paginação, normalização, validação, cards, limites e menu. |
| `projetos.json` | Projetos externos, compartilhados e personalizações. |
| `styles.css`, `css/` | Paleta, layout, componentes, animações e responsividade. |
| `img/` | Imagens pessoais, banners e ícones. |
| `docs/auditoria-projetos.json` | Inventário, evidências, Topics anteriores/finais e confirmação remota. |
| `docs/auditoria-projetos.md` | Decisões e limitações da auditoria. |
| `scripts/atualizar-topics.py` | Atualização verificável dos Topics com credencial Git local. |
| `tests/projetos.test.cjs` | Testes de lógica, DOM simulado, arquivos e inventário. |

## Adicionar um projeto

1. Verificar código, dependências, documentação e resultados.
2. Definir uma categoria e, havendo evidências, a origem.
3. Em repositório próprio elegível, adicionar `portfolio`, categoria e tags técnicas comprovadas. Usar `destaque` para projetos prioritários.
4. Preencher descrição e Website no GitHub e disponibilizar `img/banner.png`, se houver banner personalizado.
5. Para projetos externos, adicionar um objeto ao JSON.
6. Ampliar o dicionário técnico em `script.js` quando necessário e executar os testes.

Para reaplicar alterações remotas pendentes, após autenticar o Git para `github.com`:

```bash
python scripts/atualizar-topics.py
```

O script lê a lista completa imediatamente antes da substituição. Se os Topics diferirem da auditoria, deixa o item pendente, sem sobrescrever alterações posteriores. Após o PUT, verifica por GET. Tokens não são exibidos nem gravados. A operação limita-se aos Topics de `sergiocalazans`.

## Execução e verificação

Requisitos: Python 3 para servidor local; Node.js 18 ou superior para testes. Sem dependências de instalação e sem build.

```bash
python -m http.server 8000 --bind 127.0.0.1
node --check script.js
node --test tests/projetos.test.cjs
git diff --check
```

Abra [localhost:8000](http://localhost:8000). `file://` pode impedir o carregamento do JSON. Os arquivos estáticos e caminhos relativos são compatíveis com GitHub Pages em `/Portfolio/`.

Os testes usam DOM simulado, não comprovam layout visual. Antes de publicar na branch de produção, conferir desktop, tablet e smartphone, foco, console, banners, menu e formulário. O teste de contato verifica somente a URL, sem enviar mensagens.
