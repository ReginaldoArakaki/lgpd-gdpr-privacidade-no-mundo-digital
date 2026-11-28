Instrucao T35 - LGPD Privacidade no Mundo Digital (90 min)

Encontro de instrução - Optativa de Cibersegurança
Proteção de Dados no Mundo Digital: consentimento, privacidade, confidencialidade e integridade, dos conceitos aos incidentes
Prof. Reginaldo Arakaki
Turma T35 - 5 equipes
Data: a confirmar - 90 minutos
Não ponderada
Obrigatória

**Descrição**

Quando a câmera do parque deixa de proteger o cidadão e passa a explorá-lo?
A mesma imagem pode ter uma base legal legítima (segurança) e um uso abusivo (marketing). O titular quase nunca percebe essa diferença. A arquitetura do sistema percebe, ou deveria perceber.

Objetivo: distinguir consentimento, privacidade, confidencialidade e integridade; reconhecer quando outra base legal substitui o termo de consentimento; avaliar impactos de um vazamento de dados de saúde (cidadãos e VIPs); e derivar requisitos arquiteturais preventivos e reativos que devolvam ao titular algum controle sobre seus dados espalhados no mundo digital.

Leitura prévia: Lei 13.709/2018 (titular, controlador, operador, dado pessoal sensível, anonimização, bases legais, direitos do titular, encarregado); ANPD - Resolução CD/ANPD nº 15/2024 (comunicação de incidente) e nº 18/2024 (encarregado). Autoestudos 1, 2 e 3 da semana.

Página das equipes (navegação, registro de reflexões e requisitos): link publicado junto com esta instrução.

---

## Roteiro geral (90 min)

| Tempo | Bloco | O que acontece | Entrega da equipe |
|---|---|---|---|
| 00-05 | Abertura | Provocação: o Smart Sampa tem 50 mil câmeras (20 mil com reconhecimento facial) e, em out/2026, a imprensa noticiou que câmeras da plataforma ficaram expostas por cerca de 11 meses. Segurança pública e vazamento no mesmo sistema. | - |
| 05-25 | Parte 1 - Conceitos | 4 conceitos x 5 min, com exemplos de saúde, banking, segurança pública, redes sociais e varejo/apps | 1 reflexão por equipe |
| 25-50 | Dinâmica 1 - Dois ambientes | A) Parque: câmeras de segurança e a base legal que substitui o consentimento (10 min). B) Vazamento de dados de saúde: cidadãos e VIPs (12 min). Socialização rápida (3 min). | Respostas A1-A3 e matriz de impactos B |
| 50-80 | Dinâmica 2 - Caso PassoCerto | Leitura (5), "Pode?" (5), desdobramento nas 6 redes (7), DPO (5), requisitos arquiteturais preventivos e reativos (8) | Veredito, rede, DPO, mínimo de 2 preventivos e 2 reativos |
| 80-90 | Plenária | Cada equipe apresenta 1 requisito preventivo e 1 reativo (1 min cada). O professor consolida: "o que o sistema faz pelo titular". | Quadro consolidado na página |

Organização: 1 relator por equipe digita na página; os demais pesquisam a lei. A equipe escolhe sua rede na Dinâmica 2 conforme a distribuição: E1 Instagram, E2 TikTok, E3 YouTube, E4 Facebook + WhatsApp (mesmo grupo econômico), E5 X.

---

## Parte 1 - Conceitos (20 min)

Mensagem central: **privacidade decide o direito de usar; segurança (confidencialidade e integridade) garante que a regra não seja burlada. O consentimento é só uma das 10 bases legais, e não é a mais forte.**

### 1. Termo de consentimento (5 min) - Art. 5º XII, Art. 8º, Art. 9º
Manifestação livre, informada e inequívoca para finalidade determinada. Termos genéricos são nulos (Art. 8º §4º); revogar deve ser tão fácil quanto aceitar (Art. 8º §5º). Para dados sensíveis, o consentimento deve ser específico e destacado (Art. 11 I).
- Saúde: termo de uso de app de telemedicina que inclui "compartilhar com parceiros" escondido. Nulo para dado sensível.
- Banking: Open Finance, onde o consentimento é granular, com prazo e revogável pelo app. É o bom exemplo.
- Segurança pública: não usa consentimento; o regime é outro (Art. 4º III). Pergunta: o cidadão pode recusar o Smart Sampa?
- Redes sociais: "aceito tudo" para publicidade comportamental, com caixas pré-marcadas.
- Pergunta-relâmpago: dar consentimento ao entrar no parque é possível?

### 2. Privacidade (5 min) - Art. 2º, Art. 6º (finalidade, adequação, necessidade, transparência, não discriminação)
Autodeterminação informativa: quem coleta, para quê, com quem compartilha e por quanto tempo.
- Saúde: histórico de farmácia usado para precificar plano de saúde.
- Banking: dados de transação usados para inferir gravidez ou doença, ou seja, inferência sensível (Art. 12 §2º, perfil comportamental).
- Segurança pública: câmera instalada para segurança reaproveitada para outra finalidade. É desvio de finalidade.
- Redes sociais: perfis sombra de não usuários via pixels.
- Pergunta-relâmpago: um dado criptografado pode violar a privacidade? (Sim, se a finalidade for ilegítima.)

### 3. Confidencialidade (5 min) - Art. 46, Art. 47
Só quem é autorizado acessa. Controles: autenticação forte, RBAC/ABAC, criptografia em trânsito e repouso, segregação.
- Saúde: funcionário que "espia" o prontuário de celebridade, o snooping. É acesso legítimo ao sistema, mas ilegítimo ao dado.
- Banking: vazamento de chaves Pix e dados cadastrais por falha de API de parceiro.
- Segurança pública: câmeras do Smart Sampa expostas; depois a prefeitura passou a exigir reconhecimento facial dos operadores.
- Redes sociais: API que devolve mais campos do que a tela precisa (excessive data exposure, OWASP API3).
- Pergunta-relâmpago: senha em repositório público quebra qual propriedade?

### 4. Integridade (5 min) - Art. 6º V (qualidade dos dados), Art. 46
Dado exato, completo e não adulterado; trilha de auditoria confiável.
- Saúde: alergia apagada ou alterada no prontuário pode matar.
- Banking: alteração de chave Pix ou de beneficiário (fraude).
- Segurança pública: falso positivo de reconhecimento facial gera abordagem indevida. Integridade do dado de referência (base de foragidos desatualizada).
- Redes sociais: perfil falso e deepfake, com integridade da identidade.
- Pergunta-relâmpago: log que pode ser editado por quem administra o sistema serve como prova?

Fechamento da Parte 1 (30 s): tríade CID mais finalidade. Um sistema pode ser confidencial, íntegro e disponível e ainda assim ilegal.

---

## Dinâmica 1 - Dois ambientes (25 min)

### Ambiente A - Parque público (inspirado no Villa-Lobos, SP): câmeras e sensores de segurança (10 min)

Cenário: o parque tem 120 câmeras, contadores de fluxo nos portões, botões de pânico e sensores de lotação. Placas na entrada dizem "Área monitorada". As imagens ficam 30 dias e são compartilhadas com a GCM quando há ocorrência. Uma parte das câmeras está integrada ao Smart Sampa (com reconhecimento facial contra a base de foragidos e desaparecidos).

Ponto didático: aqui **não se pede termo de consentimento, e isso é correto**. Consentimento pressupõe a possibilidade de recusar, e o frequentador não pode recusar a câmera. A legitimidade vem de outra base:
- Segurança pública exclusiva (GCM/Polícia, integração Smart Sampa): fora da LGPD pelo Art. 4º III "a", mas sujeita a legislação específica, proporcionalidade, necessidade e aos princípios gerais (Art. 4º §1º). Não pode ser operada por empresa privada sem tutela pública e controle (Art. 4º §2º).
- Gestão do parque pelo poder público: execução de políticas públicas (Art. 7º III e Art. 23).
- Administração por concessionária privada (segurança patrimonial): legítimo interesse (Art. 7º IX e Art. 10) para vídeo simples, com teste de balanceamento, transparência e retenção mínima. Atenção: se houver identificação biométrica, o dado vira sensível (Art. 5º II), e legítimo interesse deixa de valer (Art. 11).

Perguntas para as equipes:
- A1. Qual base legal sustenta as câmeras de segurança se o gestor for (a) a Prefeitura/GCM, (b) uma concessionária privada? Por que o consentimento não é a base adequada?
- A2. Imagem de vídeo é dado sensível? Em que momento passa a ser?
- A3. Que limites o sistema precisa ter mesmo com base legal válida (finalidade, retenção, acesso, compartilhamento, aviso)?

### Ambiente B - Vazamento de dados de saúde: cidadãos e cidadãos VIPs (12 min)

Cenário (fictício, inspirado em caso real de 2020, quando credenciais de sistemas do Ministério da Saúde publicadas no GitHub por um funcionário de hospital expuseram dados de cerca de 16 milhões de pacientes de covid-19, incluindo o presidente da República e ministros):
A Rede Clínica Horizonte (5 hospitais, 3 laboratórios) descobre que um desenvolvedor publicou em repositório público um arquivo .env com credenciais do banco do prontuário eletrônico. O arquivo ficou exposto por 23 dias. Foram acessados 2,3 milhões de registros: nome, CPF, telefone, convênio, resultados de exames (HIV, oncologia, gravidez, psiquiatria). Entre eles, cerca de 40 VIPs: um governador, uma cantora, um jogador de seleção, o CEO de um banco de capital aberto. A auditoria também mostra que, antes do vazamento, 11 funcionários consultaram o prontuário da cantora sem estar envolvidos no atendimento.

Perguntas para as equipes:
- B1. Matriz de impactos: para o cidadão comum, para o VIP e para a instituição (discriminação, golpes e phishing, emprego, plano de saúde, extorsão, segurança física, mercado de capitais, reputação, sanções).
- B2. O VIP merece tratamento diferente? (Os direitos são iguais; o risco e as medidas não são.)
- B3. Quem comunica o quê, a quem e em quanto tempo? (ANPD e titulares: 3 dias úteis, Res. 15/2024; Art. 48.)
- B4. O snooping dos 11 funcionários é incidente de segurança? Qual controle teria evitado?

Socialização (3 min): uma equipe responde A1 e outra B2; as demais complementam.

---

## Dinâmica 2 - Estudo de caso: "Operação Passada Certa" (30 min)

### O caso (leitura 5 min)

A concessionária que administra o parque contratou a PassoCerto Insights Ltda. para um projeto declarado de "contagem de fluxo e segurança". O contrato previa apenas contagem agregada por horário.

Em quatro meses, sem nenhum aviso adicional nem consentimento, a PassoCerto:
1. Gravou em alta resolução a pista de cooper. Um modelo de visão computacional classificou marca e modelo do tênis, desgaste do solado, tipo de pisada, roupa, biotipo, faixa etária estimada e ritmo de cada corredor.
2. Criou o "Índice de Obsolescência Atlética": idade estimada do tênis (em meses), somada à idade estimada da pessoa e ao ritmo. Quem tinha tênis "velho", idade "alta" e ritmo "lento" recebia o rótulo de "obsoleto".
3. Reidentificou as pessoas cruzando sondas Wi-Fi/Bluetooth dos celulares (MAC), uma base comprada de data broker (telefone e e-mail ligados a device ID) e reconhecimento facial contra fotos públicas de perfis.
4. Vendeu audiências para uma marca de tênis esportivo, academias e uma corretora de seguros de saúde.
5. Disparou campanhas nas 6 redes. Exemplo real de anúncio: "Seu tênis já tem 14 meses. E você também não é mais o mesmo. Corredores da sua idade se lesionam com tênis velho."

O escândalo começa quando uma corredora de 62 anos recebe no WhatsApp "Vimos você no parque domingo às 7h12. Hora de aposentar esse tênis?" e publica o print no X. Um adolescente da equipe de atletismo da escola também recebeu anúncios. A reportagem descobre o restante.

### "Pode?" (5 min)
Veredito da equipe: pode, não pode ou depende, com fundamentação em artigos.

### Desdobramento nas 6 redes (7 min, cada equipe na sua rede)

| Rede | O que aconteceu | Pergunta para a equipe |
|---|---|---|
| Instagram (E1) | Stories com o recorte da própria imagem do corredor gravada no parque e geofencing no perímetro | Quem é controlador: a marca, a PassoCerto, a plataforma? Há controladoria conjunta? Qual o primeiro direito que o titular exerce? |
| TikTok (E2) | Influenciador contratado faz vídeos "tênis de tiozão" com rostos borrados, mas reconhecíveis por roupa, local e horário; menores aparecem | Borrar o rosto é anonimizar (Art. 12)? Como fica o Art. 14 (crianças e adolescentes)? |
| YouTube (E3) | Pre-roll "corredores acima de 55 com tênis gasto se machucam 3x mais", segmentado pelo Índice | Inferir risco de lesão e idade gera dado de saúde e discriminação (Art. 6º IX, Art. 11, Art. 20)? |
| Facebook + WhatsApp (E4) | Lookalike dos "obsoletos" vendida a academias e corretora de seguro saúde; mensagem ativa no WhatsApp Business com o horário exato da corrida | Compartilhar com seguro de saúde pode (Art. 11 §5º)? Qual a origem do telefone e o dever de informar (Art. 9º, Art. 18 VII)? |
| X (E5) | A denúncia viraliza; o perfil da marca responde com dado da própria titular ("ela correu 4 km em 38 min, precisa mesmo de tênis novo") | A resposta de crise é um segundo incidente? Qual o papel do DPO na comunicação? |

### Quais são as principais responsabilidades do DPO? (5 min)
Pergunta adicional: de quem é o DPO aqui (concessionária, PassoCerto, marca)? O DPO responde pelo erro?

### Como os sistemas podem ajudar os titulares? (8 min)
Cada equipe registra, no mínimo, 2 requisitos preventivos e 2 reativos, indicando componente, critério de aceite e artigo. Pergunta-guia: que componente do sistema daria à corredora de 62 anos **visibilidade, controle e reparação** sobre seus dados espalhados em 6 redes?

---

## Plenária (10 min)
- Cada equipe: 1 requisito preventivo e 1 reativo (1 min).
- O professor consolida em 3 colunas: **evitar** (na borda, na coleta), **detectar e conter** (SOC, circuit breaker, revogação), **devolver controle ao titular** (portal, exclusão em cascata até as redes, transparência de inferências).
- Frase de saída: "Um termo de consentimento não protege ninguém; uma arquitetura que respeita a finalidade, sim."

---

## Gabarito do professor (não distribuir)

**Dinâmica 1 - A**
- A1: (a) Art. 4º III, regime de segurança pública, com proporcionalidade e lei específica; ou Art. 7º III com Art. 23, para gestão pública do parque. (b) Art. 7º IX com Art. 10 (legítimo interesse) para vídeo simples, com aviso, teste de balanceamento e retenção curta. O consentimento não é adequado porque não é livre: não há alternativa real de recusa.
- A2: imagem é dado pessoal. Torna-se sensível (biométrico, Art. 5º II) quando é tratada para identificar alguém de forma única (template facial, marcha).
- A3: finalidade documentada, retenção definida (ex.: 30 dias), acesso por perfil com log, compartilhamento só por ocorrência formal, placas visíveis, RIPD (Art. 38), proibição de reuso comercial.

**Dinâmica 1 - B**
- B1: cidadão: discriminação (emprego, plano), golpes com dados reais, estigma (HIV, psiquiatria). VIP: extorsão, risco físico, exploração midiática, impacto em mercado (CEO), uso político. Instituição: Art. 52 (até 2% do faturamento, limitado a R$ 50 milhões por infração, publicização, bloqueio ou eliminação), responsabilidade civil (Art. 42), ações coletivas.
- B2: os direitos são os mesmos (Art. 18). A avaliação de risco considera a gravidade, então o VIP pode exigir medidas adicionais (monitoramento de acesso, alertas, comunicação reservada), sem privilégio de direitos.
- B3: controlador comunica à ANPD e aos titulares em 3 dias úteis (Res. 15/2024), com natureza dos dados, titulares afetados, medidas e riscos; o encarregado conduz.
- B4: snooping é acesso não autorizado, portanto incidente de confidencialidade. Controles: need-to-know, break-the-glass com justificativa, alerta de acesso a registros marcados como sensíveis e VIP, revisão periódica.
- Causa raiz técnica: segredo no repositório. Controles: secret scanning em pre-commit e CI, vault, rotação automática, credenciais de curta duração.

**Dinâmica 2 - Pode?** Não pode. Fundamentos:
- Desvio de finalidade e quebra de necessidade (Art. 6º I, II e III): contrato de contagem agregada, uso comercial individualizado.
- Biometria facial e marcha para identificação: dado sensível sem base do Art. 11; consentimento impossível de colher no parque; legítimo interesse vedado.
- Perfil comportamental e inferências (idade, "obsolescência", risco de lesão) são dados pessoais (Art. 12 §2º), com potencial de dado de saúde.
- Discriminação etária (Art. 6º IX) e publicidade abusiva (CDC Art. 37 §2º); uso de imagem sem autorização (Código Civil Art. 20).
- Crianças e adolescentes (Art. 14).
- Compartilhamento com seguro saúde: Art. 11 §5º veda às operadoras usar dados de saúde para seleção de riscos.
- Reidentificação: pseudonimização e "rosto borrado" não são anonimização (Art. 12, Art. 13 §4º).
- Responsabilidade solidária de controladores e operador que descumpre instruções (Art. 42 §1º); a PassoCerto agiu fora do contrato e passa a ser equiparada a controladora.
- Na resposta no X, a marca expôs de novo o dado da titular: segundo incidente e agravante.

**DPO - principais responsabilidades** (Art. 41 §2º e Res. CD/ANPD 18/2024)
- Aceitar reclamações e comunicações dos titulares, prestar esclarecimentos e adotar providências.
- Receber comunicações da ANPD e adotar providências.
- Orientar funcionários e contratados sobre as práticas de proteção de dados.
- Apoiar o controlador no RIPD, no registro das operações (Art. 37), na avaliação e comunicação de incidentes e na revisão de contratos com operadores.
- Atuar com autonomia técnica e sem conflito de interesse (não pode ser o diretor de marketing que lucra com a campanha).
- Ponto-chave: quem responde é o controlador; o DPO orienta, registra e comunica. Neste caso há DPO da concessionária (que deveria ter barrado o escopo e fiscalizado o operador), da marca (compra de audiência sem verificar a origem) e das plataformas (atendimento de pedidos de exclusão de audiência).

**Requisitos esperados (exemplos)**
- Preventivos: inferência na borda com descarte do frame bruto e saída apenas agregada (k >= 10); bloqueio por política de qualquer atributo individual fora do contrato (finalidade como metadado em cada dado, validada no gateway); proibição técnica de join entre MAC/device ID e vídeo; DPIA como gate de deploy; watermark e contrato de operador com auditoria; filtro de idade para impedir segmentação de menores.
- Reativos: kill-switch remoto dos sensores; circuit breaker de exportação para APIs de anúncios; exclusão em cascata (Saga ou Outbox) até as custom audiences nas 6 redes; portal do titular (consulta de "onde estão meus dados", origem, inferências, revogação, protocolo); SIEM com alerta ao DPO e runbook de 3 dias úteis; trilha de auditoria imutável sem PII em claro.

---

## Notas de revisão dos materiais anexados (T35_-_LGPD_na_Optativa_Cyber e _Resposta)

O que manter: o fluxo em 4 elos (coleta, inferência, brokers, redes), o catálogo de padrões preventivos e reativos, a distribuição das 5 equipes por camada arquitetural e o gabarito com "erro fatal a evitar" estão muito bons.

Melhorias sugeridas (já incorporadas na nova página):
1. Persistência: os dois HTMLs salvam via `window.notebookAppApi`, que só existe no ambiente onde foram gerados. Abertos em outro lugar, nada é salvo e os botões de exportar não fazem nada. A nova página grava em base compartilhada e, sem acesso de escrita, cai em modo local com botão "Copiar registro".
2. Estrutura de tempo: as fases 15/25/20/30 não correspondem à nova estrutura (Conceitos 20, Dinâmica 1 25, Dinâmica 2 30, Plenária 10 e abertura 5).
3. Ancoragem: o índice de risco começa em 9/15 (3+3+3), o que induz a resposta. Melhor começar vazio.
4. Precisão conceitual: o elo 01 rotula toda imagem de câmera como "dado sensível". Imagem é dado pessoal; vira sensível quando há tratamento biométrico para identificação única. Essa nuance é exatamente o que a Dinâmica 1-A explora.
5. Falta o contraponto legítimo: o caso só mostra o abuso. A Dinâmica 1-A mostra a mesma câmera com base legal válida, o que torna o desvio de finalidade visível.
6. Falta o eixo saúde e VIP e a pergunta "o que o titular consegue fazer": incluídos na Dinâmica 1-B e na pergunta-guia da Dinâmica 2.
7. Redes: troquei LinkedIn por WhatsApp (mais aderente à realidade brasileira e ao escândalo do caso) e agrupei Facebook com WhatsApp para a Equipe 4, porque pertencem ao mesmo grupo econômico. Na plenária, isso permite discutir controladoria conjunta.
8. Gráfico de "redução de risco" (95 para 12) no gabarito: os números são ilustrativos; vale escrever isso na legenda para não parecer dado medido.
9. O arquivo _Resposta funciona como gabarito: manter só com o professor e liberar depois da plenária.

---

Links:

https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm

https://www.gov.br/anpd/pt-br

https://prefeitura.sp.gov.br/web/seguranca_urbana/w/smart-sampa-chega-a-50-mil-c%C3%A2meras-e-j%C3%A1-supera-em-25-o-previsto-no-programa-de-metas

https://www.baguete.com.br/noticias/smart-sampa-agora-exige-reconhecimento-facial-de-usuarios

https://www.welivesecurity.com/br/2020/11/27/senhas-do-ministerio-da-saude-vazam-e-dados-de-16-milhoes-de-pacientes-de-covid-19-sao-expostos/

**Assuntos relacionados**

* Segurança de Dados
* Privacidade e Proteção de Dados (LGPD/GDPR)
* Fatores Humanos em Segurança
* Arquitetura de Software e Privacy by Design
* Resposta a Incidentes
