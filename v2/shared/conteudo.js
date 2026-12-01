/* Conteúdo da aula T35 · LGPD e privacidade no mundo digital (v2).
   Compartilhado pelas versões A, B e C. Edite aqui para mudar textos, tempos e perguntas.
   MIRO_URL: cole o link do board da turma para aparecer nos botões "Abrir o Miro". */
window.T35 = {
  MIRO_URL: "",
  REDE: {1: "Instagram", 2: "TikTok", 3: "YouTube", 4: "Facebook + WhatsApp", 5: "X"},
  ETAPAS: [
    {
      id: "abertura", curto: "Abertura", titulo: "Abertura · a câmera que protege e expõe", min: 5,
      texto: `<p>O Smart Sampa reúne 50 mil câmeras em São Paulo, 20 mil delas com reconhecimento facial. Em outubro de 2026, a imprensa noticiou que câmeras da plataforma ficaram expostas por cerca de 11 meses.</p><p class="destaque">Segurança pública e vazamento no mesmo sistema.</p>`,
      campos: [{k: "ab", l: "Em uma frase: a câmera do Smart Sampa protege ou expõe o cidadão? Por quê?", card: "Protege ou expõe"}],
      miro: {frame: "00 · Abertura", postits: [["amarelo", "1 frase da equipe: protege ou expõe? Por quê?"]]}
    },
    {
      id: "conceitos", curto: "Conceitos", titulo: "Parte 1 · Quatro conceitos", min: 20,
      texto: `<p class="destaque">Privacidade decide o direito de usar. Confidencialidade e integridade garantem que a regra não seja burlada. O consentimento é só uma das 10 bases legais do Art. 7º.</p>`,
      conceitos: [
        {t: "Termo de consentimento", law: "Art. 5º XII · Art. 8º · Art. 11 I", d: "Livre, informado e inequívoco, para finalidade determinada. Termo genérico é nulo; revogar deve ser tão fácil quanto aceitar.", ex: "Saúde: app de telemedicina com “compartilhar com parceiros” escondido. Banking: Open Finance, com consentimento granular e revogável.", q: "Entrar no parque equivale a consentir?"},
        {t: "Privacidade", law: "Art. 2º · Art. 6º", d: "Autodeterminação informativa: quem coleta, para quê, com quem compartilha, por quanto tempo.", ex: "Saúde: histórico de farmácia precificando plano. Redes: perfis sombra de não usuários montados por pixels.", q: "Um dado criptografado pode violar a privacidade?"},
        {t: "Confidencialidade", law: "Art. 46 · Art. 47", d: "Só quem é autorizado acessa: autenticação forte, controle de acesso, criptografia, segregação.", ex: "Saúde: funcionário que espia prontuário de celebridade. Segurança pública: câmeras do Smart Sampa expostas.", q: "Senha em repositório público quebra qual propriedade?"},
        {t: "Integridade", law: "Art. 6º V · Art. 46", d: "Dado exato, completo e não adulterado, com trilha de auditoria confiável.", ex: "Saúde: alergia apagada no prontuário. Segurança pública: base de foragidos desatualizada gera falso positivo.", q: "Log editável pelo administrador serve como prova?"}
      ],
      campos: [{k: "p1", l: "Qual dos quatro conceitos um sistema do seu dia a dia (banco, app de saúde, rede social) mais desrespeita? Dê o exemplo concreto.", card: "Conceito + exemplo"}],
      miro: {frame: "01 · Conceitos", postits: [["amarelo", "Conceito mais desrespeitado"], ["amarelo", "Exemplo concreto (sistema + o que acontece)"]]}
    },
    {
      id: "d1a", curto: "Dinâmica 1-A", titulo: "Dinâmica 1 · A · Parque com câmeras de segurança", min: 10,
      texto: `<p>Parque inspirado no Villa-Lobos: 120 câmeras, contadores de fluxo nos portões, botões de pânico e sensores de lotação. Placas dizem “Área monitorada”. As imagens ficam 30 dias e vão para a GCM quando há ocorrência. Parte das câmeras está integrada ao Smart Sampa, com reconhecimento facial contra bases de foragidos e desaparecidos.</p><p class="destaque">Ninguém assina termo para entrar no parque. Isso é um problema ou é correto?</p>`,
      campos: [
        {k: "a1", l: "A1 · Qual base legal sustenta as câmeras se o gestor for (a) Prefeitura/GCM e (b) uma concessionária privada? Por que o consentimento não serve?", h: "Art. 4º III · Art. 7º III e IX · Art. 10 · Art. 23", card: "Base legal"},
        {k: "a2", l: "A2 · Imagem de vídeo é dado sensível? Em que momento passa a ser?", h: "Art. 5º II · Art. 11", card: "Dado sensível?"},
        {k: "a3", l: "A3 · Mesmo com base válida, que limites o sistema precisa impor?", h: "Finalidade, retenção, acesso, compartilhamento, aviso, RIPD", card: "Limites"}
      ],
      miro: {frame: "02 · Dinâmica 1-A · Parque", postits: [["azul", "A1 · Base legal (a) Prefeitura e (b) concessionária"], ["azul", "A2 · Quando vira dado sensível"], ["azul", "A3 · Limites do sistema"]]}
    },
    {
      id: "d1b", curto: "Dinâmica 1-B", titulo: "Dinâmica 1 · B · Vazamento de dados de saúde: cidadãos e VIPs", min: 15,
      texto: `<p>A Rede Clínica Horizonte (caso fictício, inspirado no vazamento de 2020 de dados de 16 milhões de pacientes de covid-19) descobre que um desenvolvedor publicou em repositório público um <code>.env</code> com as credenciais do prontuário eletrônico. O arquivo ficou exposto por 23 dias, e 2,3 milhões de registros foram acessados: nome, CPF, convênio, exames de HIV, oncologia, gravidez e psiquiatria.</p><p>Entre eles há cerca de 40 VIPs: um governador, uma cantora, um jogador de seleção e o CEO de um banco de capital aberto. A auditoria mostra ainda que 11 funcionários abriram o prontuário da cantora sem participar do atendimento.</p><p class="nota">12 min de trabalho + 3 min de socialização.</p>`,
      campos: [
        {k: "b1c", l: "B1 · Impactos para o cidadão comum", card: "Cidadão"},
        {k: "b1v", l: "B1 · Impactos para o VIP", card: "VIP"},
        {k: "b1i", l: "B1 · Impactos para a instituição", h: "Art. 42 · Art. 48 · Art. 52", card: "Instituição"},
        {k: "b2", l: "B2 · O VIP merece tratamento diferente? Direitos e medidas são a mesma coisa?", card: "VIP diferente?"},
        {k: "b3", l: "B3 · Quem comunica o quê, a quem e em quanto tempo? O acesso dos 11 funcionários é incidente?", h: "Res. CD/ANPD nº 15/2024", card: "Comunicação"}
      ],
      miro: {frame: "03 · Dinâmica 1-B · Saúde", postits: [["rosa", "B1 · Cidadão"], ["rosa", "B1 · VIP"], ["rosa", "B1 · Instituição"], ["rosa", "B2 · VIP é diferente?"], ["rosa", "B3 · Quem comunica, a quem, em quanto tempo"]]}
    },
    {
      id: "caso", curto: "Caso + Pode?", titulo: "Dinâmica 2 · Caso “Operação Passada Certa” · Pode?", min: 10,
      texto: `<p>A concessionária do parque contratou a <b>PassoCerto Insights</b> para “contagem de fluxo e segurança”. O contrato previa apenas contagem agregada por horário. Em quatro meses, sem aviso nem consentimento, a empresa:</p><ol class="historia"><li>gravou a pista de cooper em alta resolução e classificou marca e modelo do tênis, desgaste do solado, pisada, roupa, biotipo, idade estimada e ritmo de cada corredor;</li><li>criou o <b>Índice de Obsolescência Atlética</b> (idade do tênis + idade da pessoa + ritmo) e rotulou parte dos corredores como “obsoletos”;</li><li>reidentificou as pessoas cruzando sinais Wi-Fi/Bluetooth dos celulares, uma base comprada de data broker e reconhecimento facial contra fotos públicas;</li><li>vendeu as audiências para uma marca de tênis, academias e uma corretora de seguro saúde;</li><li>disparou campanhas nas 6 redes.</li></ol><div class="celular"><div class="bolha">Vimos você no parque domingo às 7h12. Hora de aposentar esse tênis?<small>WhatsApp Business</small></div><div class="bolha anuncio">Seu tênis já tem 14 meses. E você também não é mais o mesmo. Corredores da sua idade se lesionam com tênis velho.<small>Patrocinado · Instagram</small></div></div><p>Uma corredora de 62 anos publicou o print no X. Um adolescente da equipe de atletismo também foi alvo.</p><p class="nota">5 min de leitura + 5 min para o veredito.</p>`,
      veredito: true,
      campos: [{k: "fund", l: "Fundamentação do veredito (artigos e princípios)", h: "Art. 6º I, II, III e IX · Art. 11 · Art. 12 §2º · Art. 14 · Art. 42 · CDC Art. 37 §2º", card: "Fundamentação"}],
      miro: {frame: "04 · Dinâmica 2 · Pode?", postits: [["laranja", "Veredito: Pode / Não pode / Depende"], ["laranja", "3 artigos que fundamentam"]]}
    },
    {
      id: "redes", curto: "6 redes", titulo: "Dinâmica 2 · O escândalo nas 6 redes", min: 7,
      redes: [
        {eq: 1, n: "Instagram", w: "Stories com recorte da própria imagem do corredor gravada no parque, mais geofencing no perímetro.", q: "Quem é controlador: marca, PassoCerto, plataforma? Há controladoria conjunta? Qual o primeiro direito que o titular exerce?"},
        {eq: 2, n: "TikTok", w: "Influenciador faz vídeos “tênis de tiozão” com rostos borrados, mas reconhecíveis por roupa, local e horário. Menores aparecem.", q: "Borrar o rosto é anonimizar (Art. 12)? E o Art. 14?"},
        {eq: 3, n: "YouTube", w: "Pre-roll “corredores acima de 55 com tênis gasto se machucam 3x mais”, segmentado pelo Índice.", q: "Inferir risco de lesão e idade cria dado de saúde e discriminação (Art. 6º IX, Art. 11, Art. 20)?"},
        {eq: 4, n: "Facebook + WhatsApp", w: "Lookalike dos “obsoletos” vendida a academias e a uma corretora de seguro saúde; mensagem ativa no WhatsApp com o horário exato da corrida, usando telefone de data broker.", q: "Seguro saúde pode usar esse dado (Art. 11 §5º)? Qual o dever de informar a origem (Art. 9º, Art. 18)?"},
        {eq: 5, n: "X", w: "A denúncia viraliza; o perfil da marca responde expondo o ritmo da própria titular (“4 km em 38 min”).", q: "A resposta de crise é um segundo incidente? Qual o papel do DPO na comunicação?"}
      ],
      campos: [{k: "rede", l: "Análise da equipe para a sua rede", card: "Rede"}],
      miro: {frame: "05 · Dinâmica 2 · 6 redes", postits: [["verde-claro", "Nome da rede + a violação principal"], ["verde-claro", "Artigo + o que o titular pode exigir"]]}
    },
    {
      id: "dpo", curto: "DPO", titulo: "Dinâmica 2 · Quais são as principais responsabilidades do DPO?", min: 5,
      texto: `<p>Art. 41 §2º da LGPD e Resolução CD/ANPD nº 18/2024.</p><p class="destaque">No caso PassoCerto há vários controladores possíveis: a concessionária, a própria PassoCerto, a marca de tênis e as plataformas.</p>`,
      campos: [
        {k: "dpo", l: "Principais responsabilidades do DPO", card: "Responsabilidades"},
        {k: "dpo2", l: "De quem é o DPO neste caso? O DPO responde pelo erro?", card: "De quem é o DPO"}
      ],
      miro: {frame: "06 · Dinâmica 2 · DPO", postits: [["roxo", "3 responsabilidades do DPO"], ["roxo", "De quem é o DPO aqui + quem responde"]]}
    },
    {
      id: "req", curto: "Requisitos", titulo: "Dinâmica 2 · Como os sistemas podem ajudar os titulares?", min: 8,
      texto: `<p class="destaque">Que componente do sistema daria à corredora de 62 anos visibilidade, controle e reparação sobre dados espalhados em 6 redes?</p><p>Mínimo de 2 requisitos preventivos e 2 reativos. Para cada um: componente, requisito e critério de aceite com artigo.</p>`,
      requisitos: true,
      miro: {frame: "07 · Requisitos", postits: [["verde", "Preventivo: componente · requisito · critério de aceite"], ["verde", "Preventivo: componente · requisito · critério de aceite"], ["laranja", "Reativo: componente · requisito · critério de aceite"], ["laranja", "Reativo: componente · requisito · critério de aceite"]]}
    },
    {
      id: "plenaria", curto: "Plenária", titulo: "Plenária · o que o sistema faz pelo titular", min: 10,
      texto: `<p>Cada equipe apresenta 1 requisito preventivo e 1 reativo (1 minuto cada). O professor organiza os requisitos em três colunas: <b>Evitar</b>, <b>Detectar e conter</b> e <b>Devolver controle ao titular</b>.</p><p class="destaque">Um termo de consentimento não protege ninguém. Uma arquitetura que respeita a finalidade protege.</p>`,
      plenaria: true,
      miro: {frame: "08 · Plenária", postits: [["branco", "Mover 1 preventivo e 1 reativo da equipe para a coluna certa: Evitar · Detectar e conter · Devolver controle"]]}
    }
  ],
  COMPONENTES: ["Borda e câmeras (edge)", "Ingestão e dados", "Motor de inferência (IA)", "APIs e integração com redes", "Portal do titular", "Observabilidade e SOC", "Governança, DPO e contratos"],
  OBJETIVOS: ["Evitar", "Detectar e conter", "Devolver controle ao titular"]
};
