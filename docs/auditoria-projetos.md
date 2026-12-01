# Auditoria dos projetos do portfólio

Data: 01/12/2026. Escopo: 68 repositórios públicos próprios, dois compartilhados e um cadastro externo. A triagem considerou estrutura, documentação e fontes disponíveis; os selecionados tiveram implementação e dependências relevantes inspecionadas. Não foram executados os aplicativos externos. Não equivale a uma revisão completa de cada linha de todos os repositórios.

## Diagnóstico

- HTML e JavaScript divergiam nos IDs e categorias; origens acadêmica/profissional eram usadas como categorias.
- Faltavam tags visíveis, paginação e limite inicial por categoria. Âncoras de seções vazias continuavam disponíveis.
- Havia fallback inexistente (`github-projeto.png`) e metadados desatualizados.
- O estado inicial tinha alterações locais em HTML/JavaScript e o banner de IoT não rastreado. O patch inicial foi guardado localmente em `.audit/alteracoes-iniciais.patch`; as mudanças relacionadas à tarefa foram incorporadas.

## Inventário

As tags abaixo são Topics finais ou tecnologias declaradas para os cadastros manuais. Um traço na categoria significa fora da seleção. A origem não é inferida apenas do nome do repositório. A categoria anterior registra os Topics usados no modelo anterior, mesmo quando havia conflito.

| Projeto | Categoria anterior | Nova categoria | Origem | Tags removidas | Tags adicionadas | Tags técnicas finais | Destaque | Situação |
|---|---|---|---|---|---|---|---|---|
| alugames | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| alura-books | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| alura-midi | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| api-redes-sociais | — | — | Não atribuída | — | — | api, json | Não | Fora da seleção |
| arvore-multiway | database | — | Não atribuída | — | — | algorithms, b-plus-tree, data-structures, database, java | Não | Fora da seleção |
| barbearia | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| big-data-mapreduce-hadoop3-student | — | — | Não atribuída | — | — | apache-hadoop, big-data, java, mapreduce | Não | Fora da seleção |
| big-data-mapreduce-pjbl1 | dados | Dados e IA | academic | dados | data-ai, academic, distributed-computing, data-processing | java, hadoop, mapreduce, hdfs, big-data, distributed-computing, data-processing | Não | Selecionado |
| big-data-pyspark | data-science | Dados e IA | academic | data-science | data-ai, academic, destaque, spark-sql, data-processing | python, apache-spark, pyspark, spark-sql, big-data, data-processing | Sim | Selecionado |
| brasileirao-analytics | academic | Dados e IA | academic | university-project | data-ai, destaque, functional-programming, data-analysis, sports-analytics | haskell, functional-programming, data-analysis, sports-analytics | Sim | Selecionado |
| calculadora-web | web-development | — | Não atribuída | portfolio | — | css3, html5, javascript, web-development | Não | Fora da seleção |
| certificard | — | — | Não atribuída | — | — | html-css-javascript, portfolio-website | Não | Fora da seleção |
| conversor-de-moedas-america-latina | web-development | Software | Não atribuída | html-css-javascript, web-development | software-development, javascript, html, css, rest-api | javascript, html, css, json, rest-api | Não | Selecionado |
| conversor-temperatura-java | — | — | Não atribuída | — | — | java, poo | Não | Fora da seleção |
| curriculum-advisor | academic | Dados e IA | academic | prolog-application, prolog-implementation, university-project | data-ai, destaque, prolog, swi-prolog, symbolic-ai, logic-programming, expert-system, knowledge-base | prolog, swi-prolog, symbolic-ai, logic-programming, expert-system, knowledge-base | Sim | Selecionado |
| dashboard-analise-de-dados-js | — | — | Não atribuída | — | — | api, data-visualization, html-css-javascript | Não | Fora da seleção |
| dashboard-area-de-dados | data-analysis | Dados e IA | Não atribuída | — | data-ai, destaque, data-visualization | python, streamlit, pandas, plotly, data-analysis, data-visualization | Sim | Selecionado |
| data-food-management-system | academic | Software | academic | language-c | software-development, c, data-structures, binary-search-tree, linked-list, file-handling | c, data-structures, binary-search-tree, linked-list, file-handling, structured-data | Não | Selecionado |
| db-academic-system | database | Software | Não atribuída | database | software-development, database-design, stored-procedures | sql, mysql, database-design, stored-procedures | Não | Selecionado |
| escola-gpt | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| esp32-iot-mqtt | academic, internet-of-things | IoT | academic | internet-of-things | iot, destaque, sensors, paho-mqtt | micropython, python, esp32, mqtt, sensors, embedded-systems, paho-mqtt | Sim | Selecionado |
| Estrutura-Dados | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| exercicios-java | — | — | Não atribuída | — | — | java | Não | Fora da seleção |
| exercism-solutions | — | — | Não atribuída | — | — | coding-exercises, julia-language, programming | Não | Fora da seleção |
| flashcards-front-end | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| flashcards-javascript | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| frontend-challenge | web-development | — | Não atribuída | portfolio | — | front-end, typescript, web-development | Não | Fora da seleção |
| fundamentos-java | — | — | Não atribuída | — | — | java | Não | Fora da seleção |
| gerador-senha | web-development | — | Não atribuída | portfolio | — | html-css-javascript, web-development | Não | Fora da seleção |
| Gunga-16 | — | — | Não atribuída | — | — | config, github-config | Não | Fora da seleção |
| intro-javascript | — | — | Não atribuída | — | — | javascript | Não | Fora da seleção |
| jogo-tabela-verdade | academic | — | Não atribuída | — | — | game, html-css-javascript, university-project | Não | Fora da seleção |
| jornal-pomposo | — | — | Não atribuída | — | — | ecology, html-css-javascript, sustainability, university-project | Não | Fora da seleção |
| js-consumindo-dados-api | — | — | Não atribuída | — | — | api, html-css-javascript | Não | Fora da seleção |
| linkedin-autoconnect-bot | automation | Automação | Não atribuída | pyautogui-automation | pyautogui, keyboard, rpa, process-automation | python, pyautogui, keyboard, rpa, process-automation | Não | Selecionado |
| logica-js | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| mini-projeto-analise-dados | data-analysis | — | Não atribuída | — | — | data-analysis, jupyter-notebook, matplotlib, pandas, python | Não | Fora da seleção |
| mochila-viagem | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| multi-client-server-esp32 | academic, internet-of-things | IoT | academic | internet-of-things | iot, destaque, tcp, udp, socket-programming | c-plus-plus, python, esp32, tcp, udp, socket-programming, client-server | Sim | Selecionado |
| pbl-0-trends-ia | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| Performance-Sistemas-Ciberfisicos | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| plantinha-pomposa | — | — | Não atribuída | — | — | java, json, processing, university-project | Não | Fora da seleção |
| Portfolio | — | — | Não atribuída | — | — | html-css-javascript, json, portfolio-website | Não | Fora da seleção |
| portfolio-python-fundamentals | — | — | Não atribuída | portfolio | — | fundamentals-python | Não | Fora da seleção |
| portfolio-v2 | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| primeiro-repositorio | — | — | Não atribuída | — | — | curso-alura-github, html | Não | Fora da seleção |
| Programacao-Funcional | — | — | Não atribuída | — | — | haskell | Não | Fora da seleção |
| Programacao-Imperativa | — | — | Não atribuída | — | — | c, fundamentals, university-project | Não | Fora da seleção |
| Programacao-Web | web-development | — | Não atribuída | — | — | css, html, javascript, json, mysql, php, sql, university-project, web-development | Não | Fora da seleção |
| python-data-science-numpy | data-science | — | Não atribuída | portfolio | — | data-science, jupyter-notebook, numpy, python | Não | Fora da seleção |
| python-data-science-pandas | data-science | — | Não atribuída | portfolio | — | data-science, jupyter-notebook, pandas-python, python | Não | Fora da seleção |
| python-ia | data-science | Dados e IA | Não atribuída | data-science | data-ai, pandas | python, pandas, scikit-learn, machine-learning | Não | Selecionado |
| python-web-automation | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| Raciocinio-Algoritmico | — | — | Não atribuída | — | — | python, university-project | Não | Fora da seleção |
| react-app-organo | — | — | Não atribuída | — | — | alura, html-css-javascript, reactjs | Não | Fora da seleção |
| Redes-Convergentes | academic | — | Não atribuída | — | — | redes-de-computadores | Não | Fora da seleção |
| Robotica | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| robotron-2000 | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| Seguranca-da-Informacao | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| sergiocalazans | — | — | Não atribuída | — | — | config, github-config | Não | Fora da seleção |
| Sistema-X | academic | Software | academic | bootstrap, css3, html5, railway-app | software-development, destaque, mysql, html, css, reportlab, pymysql, gunicorn | python, flask, mysql, sqlalchemy, docker, javascript, html, css, pandas, plotly, openpyxl, reportlab, pymysql, gunicorn | Sim | Selecionado |
| Sistemas-Operacionais-Ciberfisicos | internet-of-things | — | Não atribuída | portfolio | — | contiki, freertos, internet-of-things, operating-system, rtos | Não | Fora da seleção |
| site-escola | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| sorteador-numeros | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| spotify | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| tabela-periodica | web-development | Software | Não atribuída | apis, css3, html5, web-development | portfolio, software-development, html, css, json, rest-api | javascript, html, css, json, css-grid, rest-api | Não | Selecionado |
| tech-sales-analytics | data-analysis | Dados e IA | Não atribuída | — | data-ai | python, pandas, numpy, etl, data-analysis | Não | Selecionado |
| voce-decide | — | — | Não atribuída | — | — | — | Não | Fora da seleção |
| Jogo de Damas | academic | Software | academic | POO por extenso (normalização) | game-development, object-persistence | java, swing, oop, game-development, object-persistence | Sim | Manual; terceiros preservados |
| Karaoke Letter | academic | Software | academic | p5.js/p5.sound (normalização) | game-development, creative-coding | javascript, p5js, p5-sound, game-development, creative-coding | Não | Manual; terceiros preservados |
| Portfólio de Projetos do Estágio | profissional | Automação | professional | Nenhuma tecnologia removida | Nenhuma | power-automate, office-scripts, excel, data-analysis | Sim | Manual; conteúdo institucional não acessado |

## Evidências e decisões

### sergiocalazans/alugames

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, index.html, js/app.js

Topics remotos: sem alterações.

### sergiocalazans/alura-books

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, img/test.md, index.html, styles/test.md

Topics remotos: sem alterações.

### sergiocalazans/alura-midi

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, index.html

Topics remotos: sem alterações.

### sergiocalazans/api-redes-sociais

Fonte estática de JSON para outro projeto; não é uma API back-end implementada.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/arvore-multiway

Implementação didática isolada de árvore B+; estruturas de dados já demonstradas no sistema de alimentos.

Estrutura e documentação: README.md, src/ArvoreBMais.java

Topics remotos: sem alterações.

### sergiocalazans/barbearia

Somente arquivos ZIP de aulas, sem README ou demonstração documentada.

Estrutura e documentação: 

Topics remotos: sem alterações.

### sergiocalazans/big-data-mapreduce-hadoop3-student

Fork de curso; não elegível para carregamento automático.

Estrutura e documentação: README.md, src/advanced/customwritable/AverageCombinerWind.java, src/advanced/customwritable/AverageTemperature.java, src/advanced/customwritable/FireAvgCombinerWindWritable.java, src/advanced/customwritable/FireAvgTempWritable.java, src/advanced/customwritable/ForestFire.java, src/advanced/customwritable/ForestFireWritable.java, src/advanced/entropy/BaseQtdWritable.java, src/advanced/entropy/EntropyFASTA.java, src/advanced/entropy/entropy.py, src/basic/CountMonth.java, src/basic/MonthSum.java, src/basic/Teste.java, src/basic/WordCount.java, src/org/apache/hadoop/fs/FileUtil.java

Topics remotos: sem alterações.

### sergiocalazans/big-data-mapreduce-pjbl1

Selecionado: aplicação concreta, implementação e documentação verificadas.

src/basic/BrazilCount.java; src/basic/MinMaxCountryYear.java; output/: Mapper, Reducer e resultados de transações.

Topics remotos: verificado.

### sergiocalazans/big-data-pyspark

Selecionado: aplicação concreta, implementação e documentação verificadas.

PJBL2_Spark_Big_Data.ipynb: SparkSession, pyspark.sql.functions, agregações de jogadores e clima; README: disciplina Big Data.

Topics remotos: verificado.

### sergiocalazans/brasileirao-analytics

Selecionado: aplicação concreta, implementação e documentação verificadas.

src/Classificacao.hs; src/Leitura.hs; tests/Testes.hs: cálculo funcional e leitura CSV; README: PjBL PUCPR, somente base.

Topics remotos: verificado.

### sergiocalazans/calculadora-web

Aplicação introdutória isolada; seleção prioriza sistemas e integrações mais completos.

Estrutura e documentação: README.md, index.html, script.js

Topics remotos: verificado.

### sergiocalazans/certificard

Portfólio anterior introdutório, sobreposição de finalidade.

Estrutura e documentação: index.html, script.js

Topics remotos: sem alterações.

### sergiocalazans/conversor-de-moedas-america-latina

Selecionado: aplicação concreta, implementação e documentação verificadas.

script.js; index.html: fetch de câmbio, conversão e seleção de países; interface completa documentada.

Topics remotos: verificado.

### sergiocalazans/conversor-temperatura-java

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: Conversor de Temperatura Java/src/conversor/Conversao.java, Conversor de Temperatura Java/src/conversor/ConversaoTemperatura.java, Conversor de Temperatura Java/src/conversor/Temperatura.java, README.md

Topics remotos: sem alterações.

### sergiocalazans/curriculum-advisor

Selecionado: aplicação concreta, implementação e documentação verificadas.

src/elegibilidade.pl; src/trilhas.pl; tests/consultas_teste.pl: fatos, regras e testes plunit, sem aprendizado.

Topics remotos: verificado.

### sergiocalazans/dashboard-analise-de-dados-js

Fork de curso; não elegível para carregamento automático.

Estrutura e documentação: README.md, graficos/RedesFavoritasMundo.js, graficos/common.js, graficos/informacoesGlobais.js, graficos/quantidadeUsuarios.js, graficos/redesSociaisMinhaEscola.js, index.html, minha-escola.html

Topics remotos: sem alterações.

### sergiocalazans/dashboard-area-de-dados

Selecionado: aplicação concreta, implementação e documentação verificadas.

app.py; requirements.txt: filtros Streamlit, groupby Pandas, gráficos Plotly e dados salariais.

Topics remotos: verificado.

### sergiocalazans/data-food-management-system

Selecionado: aplicação concreta, implementação e documentação verificadas.

alimentos.c; alimentos.h; P1.c; P2.c: CRUD, listas, árvores e persistência binária de alimentos.

Topics remotos: atualizado e verificado.

### sergiocalazans/db-academic-system

Selecionado: aplicação concreta, implementação e documentação verificadas.

Preparando_Ambiente.sql; RF06_07.sql: esquema relacional, triggers, procedures, views e dados de exemplo.

Topics remotos: verificado.

### sergiocalazans/escola-gpt

Protótipo de notebook Gemini e site informativo; integração e execução atuais não demonstradas.

Estrutura e documentação: EscolaGPT.ipynb, README.md, artigo.html, chat.html, colaboradores.html, contato.html, index.html, noticias.html

Topics remotos: sem alterações.

### sergiocalazans/esp32-iot-mqtt

Selecionado: aplicação concreta, implementação e documentação verificadas.

esp32/esp32_mqtt.py: machine, dht, umqtt; pc/pc_mqtt.py: Paho; README e relatório: reservatório, sensores e atuadores.

Topics remotos: verificado.

### sergiocalazans/Estrutura-Dados

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, src/aula1/CriarMatriz.java, src/aula1/Pilha.java, src/aula2/Fila.java, src/aula3/ListaCircular.java, src/aula3/ListaDuplaEncadeada.java, src/aula3/ListaDuplaEncadeadaCircular.java, src/aula3/ListaEncadeada.java, src/aula7/ArvoreBinaria.java, src/aula8/ArvoreAVL.java, src/projeto_codigo_morse/CodigoMorse.java, src/projeto_codigo_morse/README.md, src/tabelaHash/TabelaHash.java, src/tabelaHash/TabelaHashRehash.java

Topics remotos: sem alterações.

### sergiocalazans/exercicios-java

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: Exercicios Java/src/exercicios/AlcoolGasolina.java, Exercicios Java/src/exercicios/IMC.java, Exercicios Java/src/exercicios/JoKenPo.java, Exercicios Java/src/exercicios/JogoDado.java, Exercicios Java/src/exercicios/PDV.java, Exercicios Java/src/exercicios/Regra3.java, Exercicios Java/src/exercicios/Tabuada.java, Exercicios Java/src/exercicios/ValorServico.java

Topics remotos: sem alterações.

### sergiocalazans/exercism-solutions

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/flashcards-front-end

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, app.js, index.html, perguntas.js

Topics remotos: sem alterações.

### sergiocalazans/flashcards-javascript

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, app.js, index.html

Topics remotos: sem alterações.

### sergiocalazans/frontend-challenge

Fork; não elegível para carregamento automático. Mantidos Topics técnicos, sem alterar código.

Estrutura e documentação: .github/pull_request_template.md, AGENTS.md, ARCHITECTURE.md, CHALLENGE.md, DELIVERY_REPORT.md, README.md, design/DESIGN_SPEC.md, design/FRAME_MAP.md, docs/AUTHENTICATION.md, docs/AUTHENTICATION_INTEGRATION.md, docs/AUTHENTICATION_SESSION_FIX.md, docs/AUTHENTICATION_VALIDATION.md, docs/CART_CHECKOUT.md, docs/CART_CHECKOUT_VALIDATION.md, docs/CATALOG.md, docs/CATALOG_VALIDATION.md, docs/DEPLOYMENT.md, docs/DESIGN_SYSTEM.md, docs/DESIGN_SYSTEM_VALIDATION.md, docs/E2E_AUDIT.md, docs/NFT_DETAILS.md, docs/NFT_DETAILS_VALIDATION.md, docs/PROFILE.md, docs/PR_AUTHENTICATION_INTEGRATION.md, docs/PR_CART_CHECKOUT.md, docs/PR_COLLECTOR_PROFILE.md, docs/

Topics remotos: verificado.

### sergiocalazans/fundamentos-java

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: Curso de Java/src/array/Array.java, Curso de Java/src/array/ArrayL.java, Curso de Java/src/array/ArrayM.java, Curso de Java/src/array/Baralho.java, Curso de Java/src/fundamentos/Fundamentos.java, Curso de Java/src/fundamentos/Hello.java, Curso de Java/src/poo/Camaro.java, Curso de Java/src/poo/Carro.java, Curso de Java/src/poo/Moto.java, Curso de Java/src/poo/Mustang.java, Curso de Java/src/poo/Ninja.java

Topics remotos: sem alterações.

### sergiocalazans/gerador-senha

Aplicação isolada de geração de senhas; menor alinhamento e complexidade frente aos sistemas selecionados.

Estrutura e documentação: README.md, index.html, main.js

Topics remotos: verificado.

### sergiocalazans/Gunga-16

Configuração/apresentação de perfil.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/intro-javascript

Fork de curso; não elegível para carregamento automático.

Estrutura e documentação: 1-meuPrimeiroPrograma.js, README.md

Topics remotos: sem alterações.

### sergiocalazans/jogo-tabela-verdade

Jogo didático isolado de lógica; seleção de jogos prioriza Damas e Karaoke.

Estrutura e documentação: README.md, index.html, script.js

Topics remotos: sem alterações.

### sergiocalazans/jornal-pomposo

Site educativo introdutório; não acrescenta complexidade técnica aos projetos escolhidos.

Estrutura e documentação: README.md, html/redacao.html, html/sobre.html, includes/footer.html, includes/header.html, index.html, scripts/main.js, scripts/redacao-slider.js

Topics remotos: sem alterações.

### sergiocalazans/js-consumindo-dados-api

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, cadastro-finalizado.html, index.html

Topics remotos: sem alterações.

### sergiocalazans/linkedin-autoconnect-bot

Selecionado: aplicação concreta, implementação e documentação verificadas.

app.py; capturar-posicao.py; requirements.txt: automação por imagens, teclado e interrupção; código apenas inspecionado, não executado.

Topics remotos: verificado.

### sergiocalazans/logica-js

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, app.js, img/JS Game.html, img/JS Game_files/app.js, index.html

Topics remotos: sem alterações.

### sergiocalazans/mini-projeto-analise-dados

Análise financeira em Pandas/Matplotlib válida, mas sobreposta ao pipeline Tech Sales selecionado; mantido fora da seleção.

Estrutura e documentação: Mini Projeto de Análise de Dados.ipynb, README.md

Topics remotos: sem alterações.

### sergiocalazans/mochila-viagem

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, index.html

Topics remotos: sem alterações.

### sergiocalazans/multi-client-server-esp32

Selecionado: aplicação concreta, implementação e documentação verificadas.

esp32/esp32_client/esp32_client.ino: WiFi e display; tcp/ e udp/: sockets Python. Firmware C++, não MicroPython.

Topics remotos: verificado.

### sergiocalazans/pbl-0-trends-ia

CLI introdutório Gemini com generate_content, sem README ou resultados documentados; não selecionado pela documentação insuficiente.

Estrutura e documentação: main.py

Topics remotos: sem alterações.

### sergiocalazans/Performance-Sistemas-Ciberfisicos

Exercícios de concorrência e simulação de cache, sem aplicação embarcada integrada selecionada.

Estrutura e documentação: README.md, formativas/aprox_pi.py, formativas/arquitetura_basica.py, formativas/condicao_corrida.py, formativas/contador.py, formativas/contador_sem.py, formativas/contpid-proc.py, formativas/coverter_decimal.py, formativas/criacao_processos.py, formativas/localidade.py, formativas/memoria_compartilhada.py, formativas/mutex.py, formativas/pratica_imprimir_x.py, formativas/rendezvous.py, formativas/sinalizacao_basica.py, formativas/vn-basic-singlefile.py, trabalhos/cache.py, trabalhos/precedencia.py

Topics remotos: sem alterações.

### sergiocalazans/plantinha-pomposa

Quiz Java/Processing acadêmico; seleção de jogos prioriza Damas e Karaoke com implementação e documentação mais completas.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/Portfolio

O próprio site; não duplicar como card de projeto.

Estrutura e documentação: README.md, index.html, script.js

Topics remotos: sem alterações.

### sergiocalazans/portfolio-python-fundamentals

Coleção de exercícios e fundamentos, sem um produto selecionado.

Estrutura e documentação: Exercícios Extras/exercicios (1).ipynb, Exercícios Extras/exercicios revisão.ipynb, Exercícios Extras/exercicios_gabarito (1).ipynb, Exercícios Extras/exercicios_gabarito.ipynb, Módulo 10/Exercício de While.ipynb, Módulo 10/While 01.ipynb, Módulo 10/While 02.ipynb, Módulo 11/Exercícios de Tupla - Gabarito.ipynb, Módulo 11/Exercícios de Tupla.ipynb, Módulo 11/Tupla 03-04.ipynb, Módulo 11/Tuplas 01-02.ipynb, Módulo 12/Cartilha - Métodos de Dicionários.ipynb, Módulo 12/Dicionario 01.ipynb, Módulo 12/Dicionario 02.ipynb, Módulo 12/Dicionario 03.ipynb, Módulo 12/Dicionario 04.ipynb, Módulo 12/Dicionario 06-07.ipynb, Módulo 12/Dicionario 08.ipynb, 

Topics remotos: verificado.

### sergiocalazans/portfolio-v2

Outro portfólio, sobreposição de finalidade ao site atual.

Estrutura e documentação: index.html

Topics remotos: sem alterações.

### sergiocalazans/primeiro-repositorio

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: LICENSE.md, README.md, index.html

Topics remotos: sem alterações.

### sergiocalazans/Programacao-Funcional

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, aula1/aula1.hs, aula1/exercicios.hs, aula2/aula2.hs, aula3/sistema-bancario.hs

Topics remotos: sem alterações.

### sergiocalazans/Programacao-Imperativa

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: aula-1/hello.c, aula-13/Exercicios/exercicio_13_2_lista_simples_ordenada.c, aula-13/Exercicios/exercicio_13_2_lista_simples_ordenada_V2.c, aula-13/aplicativo/app.c, aula-14/aplicativo-a/aplicativo_A.c, aula-14/aplicativo-a/matematica_A.c, aula-14/aplicativo-b/aplicativo_B.c, aula-14/aplicativo-b/matematica_B.c, aula-2/bool/tipo_bool.c, aula-2/char/alfabeto.c, aula-2/char/tipo_char.c, aula-2/double/tipo_double.c, aula-2/double/tipo_long_double.c, aula-2/exercicios/ex_bool.c, aula-2/exercicios/ex_char.c, aula-2/exercicios/ex_int.c, aula-2/exercicios/ex_limites.c, aula-2/exercicios/ex_pointer.c, aula-2/exercicios/ex_var.c, aula-2/float/tipo_floa

Topics remotos: sem alterações.

### sergiocalazans/Programacao-Web

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, aula-01/README.md, aula-01/index.html, aula-02-1/README.md, aula-02-1/index.html, aula-02-2/README.md, aula-02-2/index.html, aula-03/README.md, aula-03/index.html, aula-03/paginas/cadastro.html, aula-03/paginas/principal.html, aula-04-1/README.md, aula-04-1/index.html, aula-04-2/README.md, aula-04-2/index.html, aula-05-1/README.md, aula-05-1/index.html, aula-05-1/js/script.js, aula-05-2/README.md, aula-05-2/index.html, aula-05-2/js/script.js, aula-05-3/README.md, aula-05-3/index.html, aula-05-3/js/script.js, aula-06/README.md, aula-06/index.html, aula-06/js/index.js, aula-07/README.md, aula-07/index.html, aula-07/js/index.js, aula-

Topics remotos: sem alterações.

### sergiocalazans/python-data-science-numpy

Caderno de curso e exercícios de NumPy; preservar tags técnicas, retirar seleção.

Estrutura e documentação: Exercícios/numpy_03_exercicios.ipynb, Exercícios/numpy_03_exercicios_solucao.ipynb, Exercícios/numpy_06_exercicios_parte_01.ipynb, Exercícios/numpy_06_exercicios_parte_01_solucao.ipynb, Exercícios/numpy_07_exercicios_parte_02.ipynb, Exercícios/numpy_07_exercicios_parte_02_solucao.ipynb, Exercícios/numpy_10_exercicios_parte_01.ipynb, Exercícios/numpy_10_exercicios_parte_01_solucao.ipynb, Exercícios/numpy_11_exercicios_parte_02.ipynb, Exercícios/numpy_11_exercicios_parte_02_solucao.ipynb, Python_Data_Science_Numpy.ipynb, README.md, numpy_00_arrays_vs_listas.ipynb, numpy_01_arrays.ipynb, numpy_02_funcoes_basicas.ipynb, numpy_04_random_estatistic

Topics remotos: verificado.

### sergiocalazans/python-data-science-pandas

Coleção de aulas de Pandas; análises consolidadas já representadas por Tech Sales Analytics.

Estrutura e documentação: Pandas 01-02-03.ipynb, Pandas 04.ipynb, Pandas 05.ipynb, Pandas 06 (Analises e visualizacoes de dados no pandas partes 1 e 2).ipynb, Pandas 07.ipynb, Pandas 08.ipynb, Pandas 09.ipynb, Pandas 10.ipynb, Pandas 11.ipynb, README.md

Topics remotos: verificado.

### sergiocalazans/python-ia

Selecionado: aplicação concreta, implementação e documentação verificadas.

projeto.ipynb: train_test_split, RandomForestClassifier, KNeighborsClassifier e avaliação de previsões.

Topics remotos: verificado.

### sergiocalazans/python-web-automation

Notebook introdutório Selenium dependente de página local ausente; README sem instruções.

Estrutura e documentação: README.md, aulas/Selecionando Elementos Selenium.ipynb, projeto.ipynb

Topics remotos: sem alterações.

### sergiocalazans/Raciocinio-Algoritmico

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: Aulas/1 e 2/Exercícios/Cálculo Fahrenheit.py, Aulas/1 e 2/Exercícios/Cálculo Idade Meses.py, Aulas/1 e 2/Exercícios/Cálculo Preço por Kg.py, Aulas/1 e 2/Exercícios/IMC.py, Aulas/1 e 2/Exercícios/Locadora de Carros.py, Aulas/1 e 2/Exercícios/Médias de Notas.py, Aulas/1 e 2/aula-1.ipynb, Aulas/1 e 2/hello.py, Aulas/3/Exercícios/aprovacao.py, Aulas/3/Exercícios/horario-funcionamento.py, Aulas/3/Exercícios/media-notas.py, Aulas/3/Exercícios/numeros-ordenados.py, Aulas/3/Exercícios/peso-boxeador.py, Aulas/3/aula-3.ipynb, Aulas/4/Exercícios/boxeador.py, Aulas/4/Exercícios/lacoRepeticao.py, Aulas/4/Exercícios/mediaRepeticao.py, Aulas/4/aula-4.ipynb,

Topics remotos: sem alterações.

### sergiocalazans/react-app-organo

Fork de curso; não elegível para carregamento automático.

Estrutura e documentação: README.md, public/index.html, src/App.js, src/componentes/Banner/Banner.js, src/componentes/Banner/index.js, src/componentes/Botao/index.js, src/componentes/CampoTexto/index.js, src/componentes/Colaborador/index.js, src/componentes/Formulario/index.js, src/componentes/ListaSuspensa/index.js, src/componentes/Time/index.js, src/index.js

Topics remotos: sem alterações.

### sergiocalazans/Redes-Convergentes

Laboratórios e arquivos Packet Tracer de redes, fora do foco solicitado.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/Robotica

Coleção de atividades e sketches escolares; faltam documentação e resultados de uma aplicação consolidada.

Estrutura e documentação: Arco_Iris/Arco_Iris.ino, Carrinho_Codigo_Aleatorio/Carrinho_Codigo_Aleatorio.ino, Carrinho_Codigo_Constante/Carrinho_Codigo_Constante.ino, Chassi_2wd/Chassi_2wd.ino, Fechadura_Eletronica/Fechadura_Eletronica.ino, LED_RGB/LED_RGB.ino, Matriz_LED_8x8/Matriz_LED_8x8.ino, README.md, Robo_Seguidor_de_Linha_Ponte_H/Aula_33_-_Robo_Seguidor_de_Linha_Ponte_H.ino, Robo_Sumo_Ponte_H/Robo_Sumo_Ponte_H.ino, Semaforo_Inteligente_com_IR/Semaforo_Inteligente_com_IR.ino, Sensor_Umidade_Solo/Sensor_Umidade_Solo.ino, Sensor_de_Chuva/Sensor_de_Chuva.ino, Sensor_de_Distancia/Aula_34_-_Sensor_de_Distancia.ino, Sensor_de_Estacionamento/Aula_35_-_Sensor_de_Estaciona

Topics remotos: sem alterações.

### sergiocalazans/robotron-2000

Fork de curso; não elegível para carregamento automático.

Estrutura e documentação: README.md, index.html, robotron-img/readme.md

Topics remotos: sem alterações.

### sergiocalazans/Seguranca-da-Informacao

Coleção de criptografia e redes. IDS usa regras e limiares em meuIDS.py, sem Machine Learning; não selecionado.

Estrutura e documentação: README.md, assinatura-digital-openssl/exercicio2/exercicio2.md, formativas/aes_chacha.py, formativas/avaliacao_tempo_ecc.py, formativas/avaliacao_tempo_rsa.py, formativas/base_64.py, formativas/bases_numericas.py, formativas/codecs.py, formativas/cripto.py, formativas/cripto_xor.py, formativas/rc4_stream_cipher.py, formativas/tamanho_palavra.py, formativas/tempo_chave.py, formativas/texto_binario.py, formativas/vulnerabilidades_xor.py, index.md, somativa1a/comparaRC4AES.py, somativa1a/somativa1A.py, somativa1b/Alice.py, somativa1b/Bob.py, somativa1b/ECCcripto.py, somativa1c/AESLib.py, somativa1c/Alice.py, somativa1c/Bob.py, somativa1c/RSALib.

Topics remotos: sem alterações.

### sergiocalazans/sergiocalazans

Configuração/apresentação de perfil.

Estrutura e documentação: README.md

Topics remotos: sem alterações.

### sergiocalazans/Sistema-X

Selecionado: aplicação concreta, implementação e documentação verificadas.

app/models.py; app/services/; config.py; docker-compose.yml; requirements.txt: aplicação Flask/MySQL e relatórios; Bootstrap ausente nos templates atuais.

Topics remotos: verificado.

### sergiocalazans/Sistemas-Operacionais-Ciberfisicos

Coleção de aulas C, FreeRTOS e exemplos hello-world Contiki; não há aplicação integrada selecionada que justifique ocupar IoT.

Estrutura e documentação: README.md, aula-1/calculadora.c, contiki-os/hello-world/hello-world.c, contiki-os/socps/README.md, contiki-os/socps/socps.c, contiki-os/socps1/README.md, contiki-os/socps1/socps.c, contiki-os/socps10/README.md, contiki-os/socps10/socps.c, contiki-os/socps11/README.md, contiki-os/socps11/socps.c, contiki-os/socps12/README.md, contiki-os/socps12/socps.c, contiki-os/socps13/README.md, contiki-os/socps13/socps.c, contiki-os/socps14/README.md, contiki-os/socps14/socps.c, contiki-os/socps15/README.md, contiki-os/socps15/socps.c, contiki-os/socps16/README.md, contiki-os/socps16/socps.c, contiki-os/socps2/README.md, contiki-os/socps2/socps.c, contiki

Topics remotos: verificado.

### sergiocalazans/site-escola

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, index.html

Topics remotos: sem alterações.

### sergiocalazans/sorteador-numeros

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, app.js, index.html

Topics remotos: sem alterações.

### sergiocalazans/spotify

Clone visual HTML/CSS/JavaScript e JSON, sem PHP/MySQL, sem README; não selecionado pela documentação insuficiente.

Estrutura e documentação: html/signup-page.html, index.html, script.js

Topics remotos: sem alterações.

### sergiocalazans/tabela-periodica

Selecionado: aplicação concreta, implementação e documentação verificadas.

script.js; styles.css: fetch de elementos, painel de detalhes e posicionamento por CSS Grid.

Topics remotos: verificado.

### sergiocalazans/tech-sales-analytics

Selecionado: aplicação concreta, implementação e documentação verificadas.

analise.ipynb: leitura CSV/Excel, merges, groupby e metas por loja. Não é Deep Learning.

Topics remotos: verificado.

### sergiocalazans/voce-decide

Atividades, exercícios ou página introdutória; menor relevância que os projetos selecionados.

Estrutura e documentação: README.md, index.html, script.js

Topics remotos: sem alterações.

## Projetos externos e limites de acesso

- Jogo de Damas: `src/p1/Partida.java`, `Tabuleiro.java` e `src/p2/JanelaDamas.java` confirmam serialização, Swing e POO. README identifica projeto acadêmico.
- Karaoke Letter: `index.html`, `sketch.js` e `js/telaGameplay.js` confirmam p5.js, p5.sound, FFT e jogo de digitação. Origem acadêmica informada pelo solicitante.
- TJPR: mantidas somente as tecnologias e informações do cadastro já existente. Não adicionados SharePoint, RPA ou IA sem comprovação independente. O material Canva e o código institucional não foram auditados.
- Sistema de Gestão de Biblioteca e extração automatizada de documentos: não identificados como projetos públicos próprios ou cadastros manuais disponíveis. Não foram inventados links, tecnologias ou cards.
- Smart City ESP32: não localizado com esse nome. O projeto público `esp32-iot-mqtt` é de monitoramento de reservatório, não foi renomeado nem recebeu `smart-city` por suposição.
- Spotify público: somente front-end HTML/CSS/JavaScript e JSON; não há evidência de PHP/MySQL nessa implementação.

## Distribuição final

| Categoria | Total | Inicial | Destaques | Adicionais |
|---|---:|---:|---:|---:|
| Dados e Inteligência Artificial | 7 | 6 | 4 | 1 |
| Desenvolvimento de Software | 7 | 6 | 2 | 1 |
| Automação de Processos | 2 | 2 | 1 | 0 |
| Internet das Coisas | 2 | 2 | 2 | 0 |
| Total | 18 | 16 | 9 | 2 |

## Verificação

- Consulta real com as funções de `script.js`: API pública retornou 68 repositórios; combinação com JSON servido por HTTP confirmou 18 projetos e os totais/destaques da tabela.
- Servidor local respondeu HTTP 200; estrutura HTML balanceada e varredura de padrões de tokens conhecidos sem ocorrências nos arquivos de produção/manutenção.
- Verificação HTTP dos dez links de aplicações/material externo: oito responderam 200. Canva retornou 403 e Streamlit entrou em ciclo de redirecionamentos na consulta HEAD; links preservados, conteúdo e disponibilidade interativa não confirmados.
- 23 testes automatizados em Node.js: elegibilidade, categorias, migração, normalização, limite de tags, prioridade manual, ordenação, links, fallback, contagens 0/3/6/8, expandir/recolher, paginação, falhas GitHub/JSON/ambas, menu mobile e URL do contato.
- Testes usam DOM simulado: não são testes de renderização real.
- Verificação de sintaxe JavaScript, JSON, IDs, âncoras, caminhos locais e limite/formato dos Topics.
- 22 repositórios tiveram Topics alterados e conferidos por GET após PUT; 46 foram mantidos sem alterações. Nenhum repositório de terceiros foi alterado.
- A ferramenta de navegador integrado falhou na conexão. A alternativa Computer Use interrompeu o acesso ao Chrome por não conseguir determinar a URL com segurança. Não há validação visual desktop/tablet/smartphone nem confirmação de console real.
- Formulário: URL de WhatsApp verificada com janela simulada; nenhuma mensagem enviada.

## Avaliação

Nota ponderada: 88,5/100. Classificação 95/100 (peso 20), tags 90/100 (20), carregamento 95/100 (15), manutenção 90/100 (10), identidade/responsividade 75/100 (10), documentação 95/100 (10), segurança/erros 95/100 (5), testes 65/100 (10). A pontuação reconhece cobertura automatizada e Topics verificados, mas desconta a ausência de validação visual, a limitação do material institucional e os projetos citados não localizados.
