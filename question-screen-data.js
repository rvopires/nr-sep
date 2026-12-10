/**
 * Conteúdo — NR 10 SEP · padrão TecnoCursos
 * Gerado a partir do roteiro HTML do curso (HTML/roteiro-nr10-sep.html). Somente o que está no roteiro.
 *
 * Tipos: cover | content | image | video | quiz-intro | question | match | order | fill | sort | finale
 *
 * Vídeos Panda: coloque o código (UUID) de cada vídeo em PANDA_IDS, logo abaixo.
 *   Sem o código, a tela do vídeo mostra o cartão "Vídeo a gravar" com a descrição da cena.
 * Fotos: assets/fotos/*.png. Sem o arquivo, o espaço fica reservado e mostra o nome da foto.
 *   pNN.k.png = telas de texto (as mesmas de SCENES/Mx/Vy/telas) · m1pK.png = perguntas do desafio 1
 *   capamoduloN.png = capas dos módulos · capa-fundo.png = capa do curso · capa-parabens.png = conclusão
 *
 * Desafios: M1 pares · M2 ordem · M3 perguntas com cartões · M4 EPI ou EPC · M5 duelo sim/não
 */
(function () {
  var F = 'assets/fotos/';
  var PANDA = 'https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=';

  /* Códigos dos vídeos no Panda (M1V1 … M5V21): o código do EMBED (botão Embed do vídeo, ?v=…),
     não o da barra de endereço do painel. Deixe '' enquanto o vídeo não estiver no Panda. */
  var PANDA_IDS = {
    M1V1: 'bfa1565e-6ef6-481a-94d0-5ddac65f59f3', M1V2: '058025c0-1255-4473-8f3e-5a7cda2582a4', M1V3: 'aec8415e-b2b9-4bdb-9150-eeff6ae85d1f', M1V4: '4db31d40-4fc5-4f79-a5b8-8a99b5151af8',
    M2V5: 'e65a9a35-aca8-443a-a1fb-e5801fe47a0a', M2V6: '07fcf3f6-0f0d-4ca1-98ac-ffcc8a8e148a', M2V7: 'f7cf046b-b7d5-4499-a3fb-ef32ab16744d', M2V8: 'ed5c1c3f-7b89-4ec2-ab75-d4a9ec0e659e',
    M3V9: 'acf80843-58dc-438c-9fe3-4e98210a77d5', M3V10: 'c4970bd7-e0f0-45dd-a2d7-f8251942d540', M3V11: '5c178cb4-436a-4163-95c8-beecfd73af40', M3V12: 'c3d35394-f20b-43ca-8b46-77e31dc7b765',
    M4V13: 'c5c14b5f-645f-4a0c-879f-3856d2b6e443', M4V14: '19ffb651-65ed-4db5-ad19-4ee90b6d2a17', M4V15: 'b531e62d-bc1d-452b-b4f7-e2317ca1c495', M4V16: '2053003e-e56d-4a11-a279-f43df5bcc935',
    M5V17: 'f8dfb037-100d-449b-99ff-13d158ff2a2b', M5V18: '733b3202-9403-454d-a1a0-b9088768e4df', M5V19: 'e4271671-9506-4d5d-a04a-f185bd27596e', M5V20: '930a1b83-bdd6-4904-8161-6f045e6a8c53', M5V21: 'c076a51d-9dc4-4adb-9f61-6b62af8790c8'
  };

  function cover(m, title, subtitle) {
    return { id: 'm' + m + '-cover', type: 'cover', title: 'Módulo ' + m + ' — ' + title, subtitle: subtitle,
      transcript: 'Módulo ' + m + ': ' + title + '. ' + (subtitle || ''), image: F + 'capamodulo' + m + '.png', imageAlt: 'Capa do Módulo ' + m + ': ' + title };
  }
  /* vídeos locais disponíveis (o código do Panda, quando preenchido, tem prioridade) */
  var VIDEOS_LOCAIS = []; /* ex.: ['M1V1'] → toca assets/videos/M1V1.mp4 */
  function video(id, cod, title, dur, scene, brief, body, transcript) {
    var out = { id: id, type: 'video', kicker: '🎥 Vídeo', title: title, duration: dur, scene: scene, brief: brief, body: body,
      transcript: transcript || ('Vídeo: ' + title + '.') };
    var pandaId = PANDA_IDS[cod];
    if (pandaId) { out.embed = PANDA + pandaId; out.playerId = 'panda-' + pandaId; }
    /* sem código do Panda: usa o vídeo local (cenas de SCENES/ juntas em assets/videos/MxVy.mp4) */
    else if (VIDEOS_LOCAIS.indexOf(cod) >= 0) { out.video = 'assets/videos/' + cod + '.mp4'; out.poster = 'assets/videos/' + cod + '.jpg'; }
    return out;
  }
  function intro(m, title, count, min, icon, body) {
    return { id: 'm' + m + '-quiz-intro', type: 'quiz-intro', title: 'Desafio — ' + title, count: count, minCorrect: min, icon: icon,
      body: body + ' Mínimo de <strong>' + min + (min === 1 ? ' acerto' : ' acertos') + '</strong> para avançar.',
      transcript: 'Desafio do módulo ' + m + ': ' + title + '. ' + body + ' Você precisa de pelo menos ' + min + (min === 1 ? ' acerto' : ' acertos') + ' para avançar.' };
  }
  /* pergunta de 3 cartões; ok = posição da resposta certa (0, 1 ou 2) */
  function q(id, mod, k, question, certa, erradas, ok, explanation, review, imageAlt) {
    var alts = erradas.slice(); alts.splice(ok, 0, certa);
    return { id: id, type: 'question', question: question,
      alternatives: alts.map(function (t, i) { return { id: 'abc'.charAt(i), text: t, correct: i === ok }; }),
      explanation: explanation, review: review, transcript: question,
      image: F + 'm' + mod + 'p' + k + '.png', imageAlt: imageAlt, variant: 'cartoes', confirm: true };
  }
  /* duelo: sim ou não, sem foto */
  /* galeria de fotos reais do material (PPTX do SEP); layout 'sensivel' = fotos de acidente borradas até o aluno tocar */
  function galeria(id, title, body, fotos, layout, transcript) {
    var lista = fotos.map(function (f) { return { src: F + 'pdf/' + f[0] + '.jpg', nome: f[1], sens: f[2] !== false }; });
    return { id: id, type: 'image', layout: layout || 'galeria', kicker: '📷 Fotos', title: title, body: body,
      image: lista[0].src, imageAlt: lista.map(function (f) { return f.nome; }).join(' · '), fotos: lista,
      transcript: transcript || (title + '. ' + body) };
  }
  function duelo(id, question, sim, explanation, review) {
    return { id: id, type: 'question', question: question, imageAlt: review,
      alternatives: [{ id: 'a', text: 'Sim', correct: sim }, { id: 'b', text: 'Não', correct: !sim }],
      explanation: explanation, review: review, transcript: question, variant: 'confirmar', confirm: true };
  }
  function fill(id, text, extra, review, body) {
    return { id: id, type: 'fill', title: 'Multímetro: complete a leitura', body: body || 'Toque numa posição do seletor para completar a frase.',
      text: text, extra: extra, review: review, transcript: 'Complete a frase: ' + review + '.' };
  }

  window.QUESTION_SCREEN_SESSION = {
    "meta": { "title": "NR 10 – SEP", "brand": "TecnoCursos", "musicSrc": "musica/musica_foco.mp3" },
    "modules": [
      /* ================= MÓDULO 1 ================= */
      {
        "id": 1, "title": "O Sistema Elétrico de Potência e o setor elétrico", "meta": "Vídeo + texto · desafio Quem Faz o Quê",
        "titleUnlock": { "title": "SETOR MAPEADO", "body": "Você conhece o SEP e quem organiza o setor elétrico.", "icon": "🗺️" },
        "screens": [
          cover(1, "O Sistema Elétrico de Potência e o setor elétrico", "O curso complementar no Anexo III, as instituições que organizam o Setor Elétrico Brasileiro, a geração de energia e as usinas hidroelétricas, e a transmissão e a distribuição, com os níveis de tensão e os componentes…"),
          video("m1-v1", "M1V1", "Abertura: o curso complementar SEP", "0:50",
            "O instrutor abre o curso; ao fundo, a ideia do Sistema Elétrico de Potência: usinas, linhas de transmissão e redes de distribuição.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Olá! Este é o curso complementar da NR 10: segurança no Sistema Elétrico de Potência, o SEP. Ele vale para quem trabalha no SEP e em suas proximidades.",
            "Olá! Este é o curso complementar da NR 10: segurança no Sistema Elétrico de Potência, o SEP. Ele vale para quem trabalha no SEP e em suas proximidades. Para fazer este curso, você precisa ter concluído o curso básico, com aproveitamento satisfatório. A carga horária mínima também é de 40 horas, conforme o Anexo III da NR 10. Aqui você não repete o curso básico: você vai além dele. Vai conhecer como o setor elétrico se organiza, da geração até a distribuição da energia, as técnicas de trabalho em linha viva, os EPIs, os EPCs e os dispositivos do SEP, e também os primeiros socorros e o combate ao fogo. Vamos começar?"),
          { "id": "m1-t1", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "O curso complementar (Anexo III)",
            "cards": [
              { "icon": "📌", "thumbs": [F + 'p2.1.png'], "lead": "", "title": "Pré-requisito", "body": "Curso básico concluído, com aproveitamento satisfatório." },
              { "icon": "✅", "thumbs": [F + 'p2.2.png'], "lead": "", "title": "Carga horária mínima", "body": "40 horas." }
            ],
            "items": [{ "icon": "⚠️", "title": "Faixa de regra: “Quem trabalha no SEP e em suas proximidades faz o curso básico e o complementar.", "text": "" }],
            "transcript": "Anexo III, treinamento: curso complementar, segurança no Sistema Elétrico de Potência (SEP) e em suas proximidades. É pré-requisito para frequentar este curso complementar ter participado, com aproveitamento satisfatório, do curso básico. Carga horária mínima: 40 h." },
          video("m1-v2", "M1V2", "Quem organiza o setor elétrico brasileiro", "1:40",
            "Sala de controle do sistema elétrico e as instituições que organizam o setor.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "O Setor Elétrico Brasileiro, o SEB, é organizado por instituições que atuam em sintonia. O Conselho Nacional de Política Energética, o CNPE, formula as políticas e as diretrizes do setor energético.",
            "O Setor Elétrico Brasileiro, o SEB, é organizado por instituições que atuam em sintonia. O Conselho Nacional de Política Energética, o CNPE, formula as políticas e as diretrizes do setor energético. Ele busca as soluções para suprir a demanda de energia elétrica e revisa, periodicamente, as matrizes energéticas das regiões do país. Ele também define as diretrizes para importar e exportar petróleo e gás natural. O Comitê de Monitoramento do Setor Elétrico, o CMSE, acompanha a continuidade e a segurança do suprimento de energia em todo o país, e propõe ações. O Ministério de Minas e Energia, o MME, planeja o setor e formula as políticas públicas de energia. A Empresa de Pesquisa Energética, a EPE, faz estudos e pesquisas que apoiam o planejamento da expansão da geração e da transmissão. O Operador Nacional do Sistema Elétrico, o ONS, opera, supervisiona e controla a geração de energia no Sistema Interligado Nacional, o SIN. Ele também define as condições de acesso à rede de transmissão em alta tensão e cuida da confiabilidade do sistema. A Câmara de Comercialização de Energia Elétrica, a CCEE, administra os contratos e viabiliza a comercialização da energia. E a Agência Nacional de Energia Elétrica, a ANEEL, regula e fiscaliza a produção, a transmissão, a distribuição e a comercialização de energia, e zela pela qualidade dos serviços."),
          { "id": "m1-t2", "type": "image", "kicker": "📄 Texto", "title": "As instituições do setor elétrico",
            "image": F + 'p4.1.png', "imageAlt": "Infográfico: AS INSTITUIÇÕES DO SETOR ELÉTRICO — CNPE · políticas e diretrizes · CMSE · monitora o suprimento · MME · planejamento e políticas públicas · EPE · estudos e pesquisas · ONS · opera o SIN · CCEE · contratos e comercialização · ANEEL · regula e fiscaliza",
            "body": "As principais instituições que atuam em sintonia com o setor elétrico, para organizar todo o SEB, são: CNPE, CMSE, MME, EPE, ONS, ANEEL e CCEE.",
            "transcript": "As principais instituições que atuam em sintonia com o setor elétrico, para organizar todo o SEB, são: CNPE, CMSE, MME, EPE, ONS, ANEEL e CCEE. CNPE: formular políticas e diretrizes para o setor energético e identificar as soluções mais adequadas para suprir a demanda de energia elétrica; revisar periodicamente as matrizes energéticas aplicadas às diversas regiões do país; estabelecer as diretrizes para a importação e a exportação de petróleo e gás natural. CMSE: acompanhar e avaliar constantemente a continuidade e a segurança do suprimento eletroenergético em todo o país, além de propor ações necessárias. MME: estabelecer o planejamento no setor energético do país, garantir a segurança do suprimento em casos de desequilíbrio entre oferta e demanda e formular e implementar políticas públicas para o setor energético. EPE: realizar estudos e pesquisas para expor com clareza a matriz energética e subsidiar o planejamento da expansão do setor elétrico (geração e transmissão); responsável pela liberação da licença ambiental prévia para aproveitamentos hidrelétricos e de transmissão de energia. ONS: operar, supervisionar e controlar a geração de energia elétrica no SIN; definir as condições de acesso à malha de transmissão em alta tensão; prever possíveis problemas de falta de energia; garantir o atendimento dos serviços de carga, a otimização de custos e a confiabilidade do sistema. CCEE: administração de contratos, liquidação do mercado de curto prazo e viabilização da comercialização de energia. ANEEL: regular e fiscalizar a produção, a transmissão, a distribuição e a comercialização de energia elétrica, buscando o equilíbrio de mercado; zelar pela qualidade dos serviços prestados." },
          video("m1-v3", "M1V3", "Geração de energia: das usinas ao consumo", "1:05",
            "Usinas, subestações elevadoras, linhas de transmissão e a chegada da energia às cidades.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Gerar energia elétrica é converter uma forma qualquer de energia em energia elétrica. Da usina, a energia passa por subestações elevadoras, que elevam a tensão a níveis de 69 até 440 quilovolts.",
            "Gerar energia elétrica é converter uma forma qualquer de energia em energia elétrica. Da usina, a energia passa por subestações elevadoras, que elevam a tensão a níveis de 69 até 440 quilovolts. Ela é transportada em corrente alternada, por cabos, até as subestações rebaixadoras, e então é distribuída para os centros de consumo. No Brasil, as matrizes energéticas são a hidráulica, o gás, o petróleo, a biomassa, o carvão mineral, a nuclear, a eólica e a fotovoltaica. Nas usinas hidroelétricas, a força das águas dos rios aciona os geradores, normalmente com quedas artificiais, criadas por grandes represas. A usina a fio d'água usa diretamente a vazão do rio, como ela se apresenta no local. Um exemplo é a usina de Belo Monte, no Pará. Já a usina com acumulação tem o seu próprio reservatório de regularização, como a usina de Itaipu, do Brasil e do Paraguai."),
          { "id": "m1-t3", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Matrizes energéticas e usinas hidroelétricas",
            "groups": [{ "icon": "📌", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Geração", "text": "Converter uma forma qualquer de energia em energia elétrica.", "image": F + 'p6.1.png', "imageAlt": "Geração" },
              { "icon": "✅", "tone": "teal", "title": "Matrizes energéticas", "text": "Hidráulica, gás, petróleo, biomassa, carvão mineral, nuclear, eólica e fotovoltaica.", "image": F + 'p6.2.png', "imageAlt": "Matrizes energéticas" },
              { "icon": "💧", "tone": "orange", "title": "Usina a fio d’água", "text": "Usa diretamente a vazão do rio. Ex.: Belo Monte (PA).", "image": F + 'p6.3.png', "imageAlt": "Usina a fio d’água" },
              { "icon": "🔧", "tone": "purple", "title": "Usina com acumulação", "text": "Tem reservatório próprio de regularização. Ex.: Itaipu.", "image": F + 'p6.4.png', "imageAlt": "Usina com acumulação" }
            ] }],
            "transcript": "Por geração ou produção de energia elétrica entende-se a conversão de uma forma qualquer de energia em energia elétrica. A partir das usinas de geração, a energia é transformada em subestações elétricas elevadoras, elevada a níveis de tensão de 69, 88, 138, 240 e 440 kV e transportada em corrente alternada através de cabos elétricos até as subestações rebaixadoras e, então, distribuída para os centros de consumo. No Brasil, são exemplos de matrizes energéticas: hidráulica; gás (natural, processo); petróleo (óleo diesel, óleo residual); biomassa (bagaço de cana, madeira, biogás, casca de arroz); carvão mineral; nuclear; eólica; fotovoltaica. Nas usinas hidroelétricas, os geradores são acionados pela força das águas dos rios, normalmente com quedas artificiais, através de grandes represas. Exemplos: Usina de Porto Colômbia (320 MW) e Usina de Marimbondo (1.440 MW). Usina hidroelétrica a fio d’água: utiliza diretamente a vazão do rio, tal como se apresenta no local (ex.: Belo Monte, no Pará). Usina hidroelétrica com acumulação: dispõe do seu próprio reservatório de regularização (ex.: Itaipu Binacional, Brasil e Paraguai)." },
          galeria('m1-g1', "Usinas reais e o caminho da energia", "Fotos do material: duas usinas hidroelétricas brasileiras e o caminho da energia, da produção à distribuição.",
            [['pdf-usina-porto-colombia', 'Usina de Porto Colômbia — 320 MW'], ['pdf-usina-marimbondo', 'Usina de Marimbondo — 1.440 MW'], ['pdf-caminho-energia', 'Produção, transmissão e distribuição']]),
          video("m1-v4", "M1V4", "Transmissão e distribuição: tensões e componentes", "0:55",
            "Subestação rebaixadora, alimentadores, postes com transformador e a rede que chega às casas.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "As linhas de transmissão e de subtransmissão chegam às estações de distribuição. A estação de distribuição é uma subestação rebaixadora, que alimenta um sistema de distribuição.",
            "As linhas de transmissão e de subtransmissão chegam às estações de distribuição. A estação de distribuição é uma subestação rebaixadora, que alimenta um sistema de distribuição. Nela, a tensão costuma ser abaixada para 13,8 quilovolts. Dessas subestações saem os alimentadores, que se ligam aos transformadores de distribuição da concessionária ou aos consumidores atendidos em tensão primária. Existem também outros níveis de tensão primária, como 23 e 34,5 quilovolts. Na rede secundária, as tensões mais comuns são 127 e 220 volts, ou 220 e 380 volts. Os principais componentes do sistema de distribuição são as redes primárias e as redes secundárias, os ramais de serviço e de entrada, os medidores, os transformadores de distribuição, e os capacitores e os reguladores de rede."),
          { "id": "m1-t4", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "Níveis de tensão da distribuição",
            "cards": [
              { "icon": "⚡", "thumbs": [F + 'p8.1.png'], "lead": "", "title": "Tensão primária", "body": "Usualmente 13,8 kV. Também 23 kV e 34,5 kV, entre outros." },
              { "icon": "⚡", "thumbs": [F + 'p8.2.png'], "lead": "", "title": "Tensão secundária", "body": "220/127 V e 380/220 V." }
            ],
            "items": [{ "icon": "⚠️", "title": "Faixa de regra: “Na estação de distribuição, a tensão costuma ser abaixada para 13,8 kV.", "text": "" }],
            "transcript": "As linhas de transmissão e de subtransmissão convergem para as estações de distribuição, que é uma subestação rebaixadora que alimenta um sistema de distribuição, onde a tensão é abaixada usualmente para o nível de 13,8 kV. Das subestações rebaixadoras originam-se alguns alimentadores que se interligam aos transformadores de distribuição da concessionária ou aos de consumidores em tensão primária. Dentre outros níveis de tensão primária de distribuição, podemos citar: 2.3 kV, 3.8 kV, 6.6 kV, 1.9 kV, 23 kV, 34.5 kV. Quanto aos níveis de tensão de distribuição dos sistemas secundários, os valores nominais mais frequentes são 220/127 volts e 380/220 volts." },
          { "id": "m1-t5", "type": "image", "kicker": "📄 Texto", "title": "Componentes do sistema de distribuição",
            "image": F + 'p9.1.png', "imageAlt": "Infográfico: COMPONENTES DA DISTRIBUIÇÃO — Redes primárias · Redes secundárias · Ramais de serviço e de entrada · Medidores · Transformadores de distribuição · Capacitores e reguladores de rede",
            "body": "Os principais componentes do sistema elétrico de distribuição: redes primárias; redes secundárias; ramais de serviço e entrada; medidores; transformadores de distribuição; capacitores e reguladores de rede.",
            "transcript": "Os principais componentes do sistema elétrico de distribuição: redes primárias; redes secundárias; ramais de serviço e entrada; medidores; transformadores de distribuição; capacitores e reguladores de rede. Slides 18 e 19: ilustrações do sistema elétrico de distribuição." },
          intro(1, "Quem Faz o Quê", 1, 1, '🛰️', "Centro de operação: ligue cada sigla do setor elétrico à sua função. Cada ligação certa energiza uma linha do mapa."),
          { "id": "m1-match", "type": "match", "jogo": "rede", "title": "Quem faz o quê",
            "body": "Toque em uma sigla e depois na função certa.",
            "leftTitle": "Sigla", "rightTitle": "O que faz",
            "pairs": [{"ex":"ONS","body":"Opera, supervisiona e controla a geração no SIN"},{"ex":"ANEEL","body":"Regula e fiscaliza o setor e zela pela qualidade dos serviços"},{"ex":"CCEE","body":"Administra os contratos e viabiliza a comercialização"},{"ex":"EPE","body":"Faz estudos e pesquisas para o planejamento da expansão"},{"ex":"CMSE","body":"Acompanha a continuidade e a segurança do suprimento"}],
            "review": "Instituições do setor elétrico",
            "transcript": "Ligue cada sigla do setor elétrico à sua função: arraste ou toque na sigla e depois na função certa. Cada ligação correta energiza uma linha do mapa do Sistema Interligado Nacional." }
        ]
      },
      /* ================= MÓDULO 2 ================= */
      {
        "id": 2, "title": "Organização do trabalho e linha viva", "meta": "Vídeo + texto · desafio Plano em Ordem",
        "titleUnlock": { "title": "TRABALHO PLANEJADO", "body": "Você sabe organizar o trabalho e o que pede a linha viva.", "icon": "📋" },
        "screens": [
          cover(2, "Organização do trabalho e linha viva", "As rotinas de trabalho junto à concessionária, o planejamento em seis passos, o trabalho em equipe, o RTI, o que é a linha viva, quem pode trabalhar nela, o teste das ferramentas isolantes e a linha morta."),
          video("m2-v5", "M2V5", "Rotinas de trabalho e planejamento", "0:40",
            "Equipe da concessionária organizando o serviço antes de começar.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No trabalho junto à concessionária de energia, as rotinas seguem procedimentos definidos. Eles tratam das instalações desenergizadas, da liberação para serviços, com a análise de risco e a permissão de trabalho,",
            "No trabalho junto à concessionária de energia, as rotinas seguem procedimentos definidos. Eles tratam das instalações desenergizadas, da liberação para serviços, com a análise de risco e a permissão de trabalho, da sinalização e das inspeções de áreas, serviços, ferramental e equipamentos. E todo serviço começa por um bom planejamento, em 6 passos. Trace o objetivo principal e crie metas realistas. Liste todas as tarefas necessárias e divida as tarefas complexas, individuais e coletivas, em partes menores. Torne o seu plano de ação visual e acompanhe o andamento de todo o processo."),
          { "id": "m2-t1", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Rotinas de trabalho na concessionária",
            "groups": [{ "icon": "📌", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Instalações desenergizadas", "text": "Trabalho com a instalação desenergizada.", "image": F + 'p12.1.png', "imageAlt": "Instalações desenergizadas" },
              { "icon": "✅", "tone": "teal", "title": "Liberação para serviços", "text": "Análise de risco (AR) e permissão de trabalho (PT).", "image": F + 'p12.2.png', "imageAlt": "Liberação para serviços" },
              { "icon": "🪧", "tone": "orange", "title": "Sinalização", "text": "Área e equipamentos sinalizados.", "image": F + 'p12.3.png', "imageAlt": "Sinalização" },
              { "icon": "⏚", "tone": "purple", "title": "Inspeções", "text": "Áreas, serviços, ferramental e equipamentos.", "image": F + 'p12.4.png', "imageAlt": "Inspeções" }
            ] }],
            "transcript": "Procedimento em recepção à concessionária de energia elétrica. Rotinas de trabalho, procedimentos: a) instalações desenergizadas; b) liberação para serviços (AR / PT); c) sinalização; d) inspeções de áreas, serviços, ferramental e equipamento." },
          { "id": "m2-t2", "type": "image", "kicker": "📄 Texto", "title": "Planejamento em 6 passos",
            "image": F + 'p13.1.png', "imageAlt": "Infográfico: PLANEJAMENTO EM 6 PASSOS — 1. Trace o objetivo principal · 2. Crie metas realistas · 3. Liste todas as tarefas · 4. Divida as tarefas complexas · 5. Torne o plano visual · 6. Acompanhe o andamento",
            "body": "Planejamento: 1 - Trace o objetivo principal; 2 - Crie metas realísticas; 3 - Liste todas as tarefas necessárias; 4 - Divida as tarefas complexas individuais e coletivas em partes menores; 5 - Torne seu plano de ação visual;",
            "transcript": "Planejamento: 1 - Trace o objetivo principal; 2 - Crie metas realísticas; 3 - Liste todas as tarefas necessárias; 4 - Divida as tarefas complexas individuais e coletivas em partes menores; 5 - Torne seu plano de ação visual; 6 - Acompanhe o andamento de todo processo." },
          video("m2-v6", "M2V6", "Trabalho em equipe e o RTI", "0:45",
            "Equipe diversa conversando antes do serviço e técnico inspecionando uma cabine primária.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Para o trabalho em equipe, siga 8 dicas. Seja paciente: nem sempre é fácil conciliar opiniões diferentes, afinal, cada cabeça, uma sentença.",
            "Para o trabalho em equipe, siga 8 dicas. Seja paciente: nem sempre é fácil conciliar opiniões diferentes, afinal, cada cabeça, uma sentença. Aceite as ideias dos outros, não critique os colegas e saiba dividir. Trabalhe, seja participativo e solidário, dialogue e planeje. Outro documento importante é o RTI, o Relatório Técnico das Instalações Elétricas. O RTI é um diagnóstico documental: ele levanta as não conformidades encontradas numa inspeção completa das instalações. Ele também verifica as documentações exigidas pela NR 10, junto com as medidas de controle do risco. O RTI é feito, por exemplo, em cabines primárias, subestações, painéis e instalações prediais."),
          { "id": "m2-t3", "type": "image", "kicker": "📄 Texto", "title": "Trabalho em equipe: 8 dicas",
            "image": F + 'p15.1.png', "imageAlt": "Infográfico: TRABALHO EM EQUIPE — Seja paciente · Aceite as ideias dos outros · Não critique os colegas · Saiba dividir · Trabalhe · Seja participativo e solidário · Dialogue · Planeje",
            "body": "Trabalho em equipe: 1 - Seja paciente. Nem sempre é fácil conciliar opiniões diversas, afinal “cada cabeça uma sentença”; 2 - Aceite as ideias dos outros; 3 - Não critique os colegas; 4 - Saiba dividir; 5 - Trabalhe;",
            "transcript": "Trabalho em equipe: 1 - Seja paciente. Nem sempre é fácil conciliar opiniões diversas, afinal “cada cabeça uma sentença”; 2 - Aceite as ideias dos outros; 3 - Não critique os colegas; 4 - Saiba dividir; 5 - Trabalhe; 6 - Seja participativo e solidário; 7 - Dialogue; 8 - Planeje." },
          { "id": "m2-t4", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "RTI: Relatório Técnico das Instalações Elétricas",
            "cards": [
              { "icon": "📌", "thumbs": [F + 'p16.1.png'], "lead": "", "title": "Não conformidades", "body": "Levantadas numa inspeção completa das instalações." },
              { "icon": "📋", "thumbs": [F + 'p16.2.png'], "lead": "", "title": "Documentação da NR 10", "body": "Verificada junto com as medidas de controle do risco." }
            ],
            "items": [{ "icon": "⚠️", "title": "RTI em cabines primárias, subestações, painéis e instalações prediais.", "text": "" }],
            "transcript": "O RTI é um diagnóstico documental, ou seja, é um levantamento da(s): a) não conformidades verificadas em uma inspeção completa das instalações elétricas; b) verificação das documentações requeridas pela NR 10, juntamente com as medidas de controle ao risco. Exemplo: elaboração do RTI de cabines primárias, subestações, painéis e instalações prediais." },
          video("m2-v7", "M2V7", "Linha viva: o que é e quem pode trabalhar", "1:15",
            "Eletricistas em cesto aéreo isolado trabalhando com segurança numa rede energizada.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Linha viva é a técnica de trabalho em redes energizadas, com equipamentos diferenciados, capazes de proteger você contra descargas e choques.",
            "Linha viva é a técnica de trabalho em redes energizadas, com equipamentos diferenciados, capazes de proteger você contra descargas e choques. Ela foi criada para proteger e capacitar quem trabalha em contato direto com redes energizadas. Antes dela, o risco de sofrer uma descarga elétrica era grande. A linha viva segue os procedimentos da NR 10 e metodologias específicas, que garantem a segurança dos trabalhadores. Atenção: é proibido fazer serviço de linha viva sem treinamento e qualificação específicos para essa atividade. O eletricista precisa ter concluído, com aproveitamento, o curso básico e o complementar da NR 10. E precisa ter, no mínimo, 3 anos de experiência como eletricista de linha morta, ou seja, em serviços com o condutor, com a linha desenergizada. Também se deseja alto grau de habilidade manual, coordenação motora e temperamento tranquilo. Um dos pré-requisitos mais importantes é a avaliação das condições física e psicológica de cada integrante da equipe. Ferramentas e equipamentos adequados e o treinamento obrigatório garantem que cada atividade seja feita com segurança."),
          { "id": "m2-t5", "type": "image", "kicker": "📄 Texto", "title": "Quem pode trabalhar em linha viva",
            "image": F + 'p18.1.png', "imageAlt": "Infográfico: LINHA VIVA QUEM PODE — Treinamento e qualificação específicos · Curso básico e complementar da NR 10 · 3 anos como eletricista de linha morta · Habilidade manual e coordenação motora · Temperamento tranquilo · Avaliação física e psicológica",
            "body": "A linha viva foi criada e desenvolvida com o objetivo de proteger e capacitar os profissionais que trabalham em contato direto com redes energizadas.",
            "transcript": "A linha viva foi criada e desenvolvida com o objetivo de proteger e capacitar os profissionais que trabalham em contato direto com redes energizadas. É uma técnica que permite a realização de procedimentos em sistemas energizados por meio de equipamentos diferenciados, capazes de proteger o profissional contra descargas e choques. Deve ser realizada com os procedimentos da NR 10 e metodologias específicas. a) é proibida a execução de serviços de linha viva por eletricistas que não tenham treinamento e qualificação específica para essa atividade; b) é indispensável que o eletricista tenha concluído com aproveitamento satisfatório o curso básico e o complementar exigidos pela NR 10; c) exige-se experiência mínima de 3 anos como eletricista de linha morta (qualquer serviço em que exista interação com o condutor, com a linha desenergizada). Características desejadas: alto grau de habilidade manual; coordenação motora; temperamento tranquilo. Pré-requisito dos mais importantes: avaliação das condições física e psicológica de cada integrante da equipe. Ferramentas e equipamentos adequados e o treinamento obrigatório garantem a segurança exigida." },
          video("m2-v8", "M2V8", "Ferramentas isolantes e linha morta", "0:40",
            "Bastões e ferramentas isolantes passando por ensaio e a linha desenergizada.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Equipamentos, ferramentas e dispositivos com materiais isolantes, usados em alta tensão, precisam passar por testes. São testes elétricos ou ensaios de laboratório periódicos, feitos conforme as especificações do fabricante",
            "Equipamentos, ferramentas e dispositivos com materiais isolantes, usados em alta tensão, precisam passar por testes. São testes elétricos ou ensaios de laboratório periódicos, feitos conforme as especificações do fabricante e os procedimentos da empresa. Na falta deles, os testes das normas técnicas são feitos uma vez por ano. Já a linha desenergizada, ou linha morta, só é considerada assim depois do procedimento de desenergização do item 10.5 da NR 10. E mesmo assim, considere os riscos adicionais, como chuvas, raios, altura e animais peçonhentos."),
          { "id": "m2-t6", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "Testes das ferramentas isolantes e linha morta",
            "cards": [
              { "icon": "📌", "thumbs": [F + 'p20.1.png'], "lead": "", "title": "Testes periódicos", "body": "Pelo fabricante, pela empresa ou, na falta deles, uma vez por ano, pelas normas técnicas." },
              { "icon": "✅", "thumbs": [F + 'p20.2.png'], "lead": "", "title": "Linha morta", "body": "Só depois da desenergização do item 10.5." }
            ],
            "items": [{ "icon": "⚠️", "title": "Faixa de regra: “Linha morta: depois da desenergização (item 10.5) e considerando chuvas, raios, altura e animais peçonhentos.", "text": "" }],
            "transcript": "Os equipamentos, ferramentas e dispositivos equipados com materiais isolantes, destinados ao trabalho em alta tensão, devem ser submetidos a testes elétricos ou ensaios de laboratório periódicos, obedecendo-se: às especificações do fabricante; aos procedimentos da empresa; e, na ausência desses, anualmente realizar os testes previstos em normas técnicas. Será considerada uma linha desenergizada (morta) após ser realizado o procedimento de desenergização da NR 10, item 10.5, considerando os riscos adicionais (chuvas, raios, altura, animais peçonhentos etc.)." },
          intro(2, "Plano em Ordem", 1, 1, '📋', "Ordem de serviço: toque nos seis passos do planejamento na ordem certa e leve o carimbo de aprovado."),
          { "id": "m2-order", "type": "order", "jogo": "ordem", "title": "Plano em ordem",
            "body": "Toque nos passos na ordem em que o planejamento é feito.",
            "items": [{"key":"s1","rank":1,"text":"Traçar o objetivo principal"},{"key":"s2","rank":2,"text":"Criar metas realistas"},{"key":"s3","rank":3,"text":"Listar todas as tarefas necessárias"},{"key":"s4","rank":4,"text":"Dividir as tarefas complexas em partes menores"},{"key":"s5","rank":5,"text":"Tornar o plano de ação visual"},{"key":"s6","rank":6,"text":"Acompanhar o andamento de todo o processo"}],
            "review": "Os seis passos do planejamento",
            "transcript": "Toque nos seis passos do planejamento na ordem certa." }
        ]
      },
      /* ================= MÓDULO 3 ================= */
      {
        "id": 3, "title": "Técnicas de trabalho no SEP", "meta": "Vídeo + texto · desafio Qual é o Método?",
        "titleUnlock": { "title": "MÉTODO CERTO", "body": "Você reconhece as técnicas de trabalho no SEP.", "icon": "⚡" },
        "screens": [
          cover(3, "Técnicas de trabalho no SEP", "As quatro técnicas de trabalho no SEP: o método a distância, o método ao contato, o método ao potencial e a técnica de segurança para painéis e cubículos."),
          video("m3-v9", "M3V9", "As técnicas de trabalho e o método a distância", "1:00",
            "Eletricista no potencial de terra, trabalhando com bastões isolantes a distância da rede.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No SEP, o trabalho em linha viva usa métodos que garantem a segurança dos trabalhadores. São 4 técnicas: o método a distância, o método ao contato, o método ao potencial",
            "No SEP, o trabalho em linha viva usa métodos que garantem a segurança dos trabalhadores. São 4 técnicas: o método a distância, o método ao contato, o método ao potencial e a técnica de segurança para trabalhos em painéis de cubículos. No método a distância, você trabalha no potencial de terra, posicionado em escadas isoladas, com ferramentas montadas na ponta de bastões isolantes. Você interage com a parte energizada a uma distância segura, com procedimentos, estruturas, ferramentas e dispositivos isolantes. Com esse método, é possível trabalhar em todas as classes de tensão. Nas redes de até 69 quilovolts, as distâncias entre as fases são menores. Por isso, os condutores energizados são afastados da posição de origem com moitões, bastões e suportes. E, em qualquer classe de tensão, observe rigorosamente a distância adequada de trabalho."),
          { "id": "m3-t1", "type": "image", "kicker": "📄 Texto", "title": "As 4 técnicas de trabalho no SEP",
            "image": F + 'p23.1.png', "imageAlt": "Infográfico: TÉCNICAS DE TRABALHO NO SEP — 1. Método a distância · 2. Método ao contato · 3. Método ao potencial · 4. Painéis e cubículos",
            "body": "A técnica de trabalho com linha energizada (linha viva) deve ser realizada mediante a adoção de procedimentos que garantam a segurança dos trabalhadores. As atividades podem se desenvolver pelos métodos: 1º linha viva, método a distância;",
            "transcript": "A técnica de trabalho com linha energizada (linha viva) deve ser realizada mediante a adoção de procedimentos que garantam a segurança dos trabalhadores. As atividades podem se desenvolver pelos métodos: 1º linha viva, método a distância; 2º linha viva, método ao contato; 3º linha viva, método ao potencial; 4º técnica de segurança para trabalhos em painéis de cubículos." },
          { "id": "m3-t2", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "Método a distância",
            "cards": [
              { "icon": "⏚", "thumbs": [F + 'p24.1.png'], "lead": "", "title": "Potencial de terra", "body": "Escada isolada e ferramentas na ponta de bastões isolantes." },
              { "icon": "✅", "thumbs": [F + 'p24.2.png'], "lead": "", "title": "Redes até 69 kV", "body": "Condutores afastados com moitões, bastões e suportes." }
            ],
            "items": [{ "icon": "⚠️", "title": "Faixa de regra: “Em qualquer classe de tensão: distância adequada de trabalho.", "text": "" }],
            "transcript": "Nesse método, os eletricistas devem: a) trabalhar em potencial de terra, posicionados em escadas isoladas, executando todos os serviços com ferramentas e equipamentos adequados; b) interagir com a parte energizada a uma distância segura, por meio de procedimentos, estruturas, equipamentos, ferramentas e dispositivos isolantes apropriados. Nas redes de tensões até 69 kV, em que as distâncias entre fases são menores, os condutores energizados devem ser afastados de sua posição de origem por meio de moitões, bastões, suportes, entre outros. O eletricista deve observar rigorosamente a distância adequada de trabalho, independente da classe de tensão. O eletricista executa as operações com auxílio de ferramentas montadas na extremidade dos bastões isolantes. Com esse método é possível trabalhar em todas as classes de tensão." },
          video("m3-v10", "M3V10", "O método ao contato", "0:25",
            "Eletricista isolado no cesto aéreo, com luvas e mangas isolantes, cobrindo a rede.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No método ao contato, você toca a rede energizada, mas não fica no mesmo potencial dela, porque está devidamente isolado.",
            "No método ao contato, você toca a rede energizada, mas não fica no mesmo potencial dela, porque está devidamente isolado. Os eletricistas ficam em um potencial intermediário, isolados do potencial de terra. Para trabalhar isolado e protegido, use EPIs e EPCs adequados ao nível de tensão, como botas, luvas e mangas isolantes, e coberturas e mantas isolantes na rede."),
          video("m3-v11", "M3V11", "O método ao potencial", "0:40",
            "Eletricista com vestimenta condutora, no mesmo potencial da linha, sobre plataforma isolada.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No método ao potencial, você fica em contato direto com a tensão da linha, no mesmo potencial da rede. Por isso, é importantíssimo garantir o mesmo potencial elétrico no corpo inteiro,",
            "No método ao potencial, você fica em contato direto com a tensão da linha, no mesmo potencial da rede. Por isso, é importantíssimo garantir o mesmo potencial elétrico no corpo inteiro, com o uso de um conjunto de vestimentas condutoras. Perto do condutor energizado, você conecta a sua vestimenta ao condutor, para entrar no mesmo potencial da linha. Antes, confirme que o seu isolamento está dentro dos limites de segurança. Teste a cadeira isolada, a escada, a cesta aérea ou o andaime com um microamperímetro, antes de usar."),
          { "id": "m3-t3", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Distância, contato e potencial",
            "groups": [{ "icon": "📏", "label": "Pontos principais", "items": [
              { "icon": "📏", "tone": "blue", "title": "A distância", "text": "No potencial de terra, com bastões isolantes.", "image": F + 'p27.1.png', "imageAlt": "A distância" },
              { "icon": "✅", "tone": "teal", "title": "Ao contato", "text": "Potencial intermediário, isolado da terra, com luvas e mangas isolantes.", "image": F + 'p27.2.png', "imageAlt": "Ao contato" },
              { "icon": "💡", "tone": "orange", "title": "Ao potencial", "text": "Mesmo potencial da linha, com vestimenta condutora.", "image": F + 'p27.3.png', "imageAlt": "Ao potencial" }
            ] }],
            "transcript": "Método ao contato: o trabalhador tem contato com a rede energizada, mas não fica ao mesmo potencial da rede elétrica, pois está devidamente isolado desta. Os eletricistas se posicionam em um potencial intermediário, ficando isolados do potencial de terra. Para trabalhar devidamente isolado, o eletricista deverá utilizar EPI e EPC adequados ao nível de tensão, tais como botas, luvas, mangas isolantes e coberturas e mantas isolantes. Método ao potencial: o trabalhador fica em contato direto com a tensão da linha, no mesmo potencial da rede. É importantíssimo garantir o mesmo potencial elétrico no corpo inteiro, com um conjunto de vestimentas condutoras. O eletricista conecta a sua vestimenta ao condutor para entrar no mesmo potencial da linha e, antes de usar a cadeira isolada, a escada, a cesta aérea ou o andaime, faz testes elétricos com um microamperímetro." },
          galeria('m3-g1', "As técnicas em campo", "Fotos reais do material: a linha morta e os três métodos de trabalho em linha viva.",
            [['pdf-campo-linha-morta', 'Linha morta: equipe com escada e caminhão'], ['pdf-campo-distancia', 'A distância: ferramentas na ponta de bastões isolantes'], ['pdf-campo-contato', 'Ao contato: eletricistas isolados no cesto'], ['pdf-campo-contato-2', 'Ao contato: luvas e mangas isolantes'], ['pdf-campo-potencial-heli', 'Ao potencial: eletricista levado de helicóptero'], ['pdf-campo-potencial-heli-2', 'Ao potencial: no mesmo potencial da linha']]),
          video("m3-v12", "M3V12", "Painéis e cubículos", "0:40",
            "Sala de cubículos de média tensão e o eletricista observando antes de abrir.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Na manutenção de painéis e cubículos, você fica exposto aos riscos de choque elétrico e de arco elétrico. Por isso, a segurança vem em primeiro lugar.",
            "Na manutenção de painéis e cubículos, você fica exposto aos riscos de choque elétrico e de arco elétrico. Por isso, a segurança vem em primeiro lugar. Antes de entrar no cubículo de uma subestação ou de abrir um painel, examine o ambiente de trabalho e veja onde vai posicionar o medidor e os demais equipamentos. Verifique se há riscos ambientais, como galhos de árvores, animais ou água, confira se as ferramentas estão isoladas adequadamente e identifique uma rota de fuga, para usar em caso de emergência."),
          { "id": "m3-t4", "type": "image", "kicker": "📄 Texto", "title": "Antes de abrir painéis e cubículos",
            "image": F + 'p29.1.png', "imageAlt": "Infográfico: ANTES DE ABRIR PAINÉIS E CUBÍCULOS — Examine o ambiente de trabalho · Defina onde ficam o medidor e os equipamentos · Riscos ambientais · galhos, animais, água · Ferramentas bem isoladas · Rota de fuga definida",
            "body": "Manutenções em painéis e cubículos são atividades em que os trabalhadores ficam expostos aos riscos de choque elétrico e arco elétrico. Deve-se priorizar a segurança em primeiro lugar.",
            "transcript": "Manutenções em painéis e cubículos são atividades em que os trabalhadores ficam expostos aos riscos de choque elétrico e arco elétrico. Deve-se priorizar a segurança em primeiro lugar. Sempre examinar o ambiente de trabalho antes de entrar em um cubículo de uma subestação, abrir um gabinete de um equipamento ou painel elétrico; observar onde vai posicionar o medidor e demais equipamentos. O eletricista deve: verificar se há riscos ambientais presentes, como galhos de árvores, animais ou água; verificar se as ferramentas estão isoladas adequadamente; identificar uma rota de fuga que possa usar em caso de emergência." },
          intro(3, "Qual é o Método?", 4, 3, '⚡', "Escala de potencial: em cada pergunta, escolha o método certo e veja onde o eletricista fica, entre a terra e a rede."),
          Object.assign(q('m3-q1', 3, 1, "Em qual método o eletricista trabalha no potencial de terra, com ferramentas na ponta de bastões isolantes?",
            "Método a distância",
            ["Método ao potencial","Método ao contato"], 1,
            "No método a distância, você fica no potencial de terra e alcança a rede com ferramentas montadas na ponta de bastões isolantes.", "Método a distância",
            "Ilustração neutra: Poste de rede de distribuição numa rua limpa, com uma escada encostada e bastões isolantes apoiados ao lado, sem pessoas"), { jogo: 'potencial' }),
          Object.assign(q('m3-q2', 3, 2, "Em qual método o eletricista fica no mesmo potencial da rede, usando vestimenta condutora?",
            "Método ao potencial",
            ["Método a distância","Método ao contato"], 0,
            "No método ao potencial, você entra no mesmo potencial da linha, com um conjunto de vestimentas condutoras.", "Método ao potencial",
            "Ilustração neutra: Torre de linha de transmissão sob céu limpo, vista de baixo, sem pessoas"), { jogo: 'potencial' }),
          Object.assign(q('m3-q3', 3, 3, "No método ao contato, em que potencial os eletricistas ficam?",
            "Em um potencial intermediário, isolados do potencial de terra",
            ["No mesmo potencial da rede","No potencial de terra, sem isolação"], 2,
            "No método ao contato, os eletricistas ficam em um potencial intermediário, isolados do potencial de terra.", "Método ao contato",
            "Ilustração neutra: Caminhão branco com cesto aéreo recolhido, estacionado numa rua arborizada, sem pessoas"), { jogo: 'potencial' }),
          Object.assign(q('m3-q4', 3, 4, "No método ao potencial, o que o eletricista faz antes de usar a cadeira isolada, a escada, a cesta aérea ou o andaime?",
            "Testa o isolamento com um microamperímetro",
            ["Só confere se estão limpos","Nada: por serem isolados, não precisam de teste"], 1,
            "Antes de usar, ele testa a cadeira, a escada, a cesta aérea ou o andaime com um microamperímetro, para garantir que o isolamento está dentro dos limites de segurança.", "Teste do isolamento",
            "Ilustração neutra: Cadeira isolada e escada isolada apoiadas no pátio de uma subestação, sem pessoas"), { jogo: 'potencial' })
        ]
      },
      /* ================= MÓDULO 4 ================= */
      {
        "id": 4, "title": "EPI, EPC e dispositivos do SEP", "meta": "Vídeo + texto · desafio EPI ou EPC?",
        "titleUnlock": { "title": "BEM PROTEGIDO", "body": "Você conhece os EPIs, os EPCs e os dispositivos do SEP.", "icon": "🦺" },
        "screens": [
          cover(4, "EPI, EPC e dispositivos do SEP", "Os EPIs específicos do SEP (Anexo I da NR 6), os EPCs usados no SEP e em suas proximidades, os dispositivos de manobra, os detectores de tensão e os dispositivos de isolação."),
          video("m4-v13", "M4V13", "Os EPIs do SEP", "0:55",
            "Os EPIs específicos do trabalho no SEP, da lista do Anexo I da NR 6.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No SEP, além dos EPIs do curso básico, entram outros equipamentos da lista do Anexo I da NR 6. Para os pés e as mãos, há o calçado de proteção do tipo condutivo, a botina de couro",
            "No SEP, além dos EPIs do curso básico, entram outros equipamentos da lista do Anexo I da NR 6. Para os pés e as mãos, há o calçado de proteção do tipo condutivo, a botina de couro e a luva de proteção em raspa e vaqueta. Há também a vestimenta de proteção condutiva, que é a usada no método ao potencial. Contra o arco elétrico, use a vestimenta de proteção para arco elétrico e o capuz balaclava, antichama e para arco elétrico. E, por cima da luva isolante de borracha, vai a luva de cobertura, que protege a luva de borracha. Lembre: os EPIs precisam ser adequados ao nível de tensão em que você vai trabalhar."),
          { "id": "m4-t1", "type": "image", "kicker": "📄 Texto", "title": "Os EPIs do SEP (Anexo I da NR 6)",
            "image": F + 'p32.1.png', "imageAlt": "Infográfico: OS EPIs DO SEP — Calçado condutivo · Botina de couro · Luva de raspa e vaqueta · Vestimenta para arco elétrico · Vestimenta condutiva · Capuz balaclava antichama · Luva isolante de borracha · Luva de cobertura",
            "body": "Para trabalhar devidamente isolado (protegido), o eletricista deverá utilizar EPI e EPC adequados ao nível de tensão, tais como botas, luvas, mangas isolantes e coberturas e mantas isolantes.",
            "transcript": "Para trabalhar devidamente isolado (protegido), o eletricista deverá utilizar EPI e EPC adequados ao nível de tensão, tais como botas, luvas, mangas isolantes e coberturas e mantas isolantes. Lista de EPI, ilustração dos componentes do Anexo I da NR 6: calçado de proteção tipo condutivo; calçado de proteção tipo botina de couro; luva de proteção em raspa e vaqueta; vestimenta de proteção (arco elétrico); vestimenta de proteção (condutivo); capuz balaclava (antichama e arco elétrico); luva isolante de borracha; luva de cobertura (proteção da luva de borracha)." },
          galeria('m4-g1', "Os EPIs do SEP na prática", "Fotos reais dos EPIs do Anexo I da NR 6 citados no material.",
            [['pdf-epi-calcado-condutivo', 'Calçado de proteção tipo condutivo'], ['pdf-epi-botina', 'Calçado tipo botina de couro'], ['pdf-epi-luva-raspa', 'Luva de raspa e vaqueta'], ['pdf-epi-luva-isolante', 'Luva isolante de borracha'], ['pdf-epi-luva-cobertura', 'Luva de cobertura'], ['pdf-epi-vest-arco', 'Vestimenta para arco elétrico'], ['pdf-epi-vest-condutiva', 'Vestimenta condutiva'], ['pdf-epi-balaclava', 'Capuz balaclava antichama']]),
          video("m4-v14", "M4V14", "Os EPCs do SEP", "0:30",
            "Área de trabalho delimitada e protegida em volta do poste.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Você já sabe que a proteção coletiva vem em primeiro lugar. Agora, conheça exemplos de EPC usados nos serviços no SEP e em suas proximidades.",
            "Você já sabe que a proteção coletiva vem em primeiro lugar. Agora, conheça exemplos de EPC usados nos serviços no SEP e em suas proximidades. A grade metálica dobrável, o cone e a fita de sinalização delimitam e sinalizam a área de trabalho. A banqueta isolante isola você do potencial da terra. E a cobertura isolante e a manta isolante cobrem as partes energizadas próximas do ponto de trabalho."),
          { "id": "m4-t2", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Os EPCs do SEP",
            "groups": [{ "icon": "🚧", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Grade metálica dobrável", "text": "Delimita a área de trabalho.", "image": F + 'p34.1.png', "imageAlt": "Grade metálica dobrável" },
              { "icon": "✅", "tone": "teal", "title": "Banqueta isolante", "text": "Isola do potencial da terra.", "image": F + 'p34.2.png', "imageAlt": "Banqueta isolante" },
              { "icon": "🪧", "tone": "orange", "title": "Cone e fita de sinalização", "text": "Sinalizam a área.", "image": F + 'p34.3.png', "imageAlt": "Cone e fita de sinalização" },
              { "icon": "🔧", "tone": "purple", "title": "Cobertura e manta isolante", "text": "Cobrem as partes energizadas perto do ponto de trabalho.", "image": F + 'p34.4.png', "imageAlt": "Cobertura e manta isolante" }
            ] }],
            "transcript": "Exemplos dos tipos de EPC: grade metálica dobrável; banqueta isolante; cone de sinalização; cobertura isolante; fita de sinalização; manta isolante." },
          galeria('m4-g2', "Os EPCs do SEP na prática", "Fotos reais dos EPCs citados no material.",
            [['pdf-epc-grade', 'Grade metálica dobrável'], ['pdf-epc-banqueta', 'Banqueta isolante'], ['pdf-epc-cone', 'Cone de sinalização'], ['pdf-epc-fita', 'Fita de sinalização'], ['pdf-epc-cobertura', 'Cobertura isolante'], ['pdf-epc-manta', 'Manta isolante']]),
          video("m4-v15", "M4V15", "Dispositivos de manobra e detectores de tensão", "0:35",
            "Bastões de manobra, DAC e detectores de tensão.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Para manobrar a rede a distância, você usa dispositivos de manobra. Os principais são o bastão de fibra de vidro, com mosquetão, e o bastão telescópico.",
            "Para manobrar a rede a distância, você usa dispositivos de manobra. Os principais são o bastão de fibra de vidro, com mosquetão, e o bastão telescópico. O dispositivo de abertura sob carga, o DAC, também chamado de LoadBuster, abre o circuito com carga. Para confirmar se há tensão, use o detector de tensão por aproximação ou o detector de tensão por contato. E os bastões também passam por teste de isolação elétrica."),
          { "id": "m4-t3", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Dispositivos de manobra",
            "groups": [{ "icon": "📌", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Bastões", "text": "De fibra de vidro, com mosquetão, e telescópico. Com teste de isolação.", "image": F + 'p36.1.png', "imageAlt": "Bastões" },
              { "icon": "✅", "tone": "teal", "title": "DAC (LoadBuster)", "text": "Dispositivo de abertura sob carga.", "image": F + 'p36.2.png', "imageAlt": "DAC (LoadBuster)" },
              { "icon": "⚡", "tone": "orange", "title": "Detectores de tensão", "text": "Por aproximação e por contato.", "image": F + 'p36.3.png', "imageAlt": "Detectores de tensão" }
            ] }],
            "transcript": "Dispositivos de manobra: bastão de fibra de vidro e mosquetão; bastão telescópico; dispositivo de abertura sobre carga (DAC ou LoadBuster); detector de tensão por aproximação; detector de tensão por contato; teste de isolação elétrica para bastões." },
          video("m4-v16", "M4V16", "Dispositivos de isolação", "0:25",
            "Coberturas isolantes laranja instaladas na rede.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No SEP, você também usa os dispositivos de isolação elétrica. Entre eles, a cobertura flexível classe 4, a cobertura para isolador de pino e a cobertura para isolador de disco.",
            "No SEP, você também usa os dispositivos de isolação elétrica. Entre eles, a cobertura flexível classe 4, a cobertura para isolador de pino e a cobertura para isolador de disco. Esses dispositivos normalmente são de cor laranja. Eles devem ser inspecionados a cada uso, e ficar limpos e bem acondicionados, porque a sujeira e a umidade podem torná-los condutivos."),
          { "id": "m4-t4", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "Dispositivos de isolação",
            "cards": [
              { "icon": "📌", "thumbs": [F + 'p38.1.png'], "lead": "", "title": "Coberturas isolantes", "body": "Flexível classe 4, para isolador de pino e para isolador de disco." },
              { "icon": "✅", "thumbs": [F + 'p38.2.png'], "lead": "", "title": "Limpos e bem guardados", "body": "Sujeira e umidade podem torná-los condutivos." }
            ],
            "items": [{ "icon": "⚠️", "title": "Faixa de regra: “Inspecione a cada uso. Guarde limpo e seco.", "text": "" }],
            "transcript": "Dispositivos de isolação elétrica: cobertura flexível classe 4; cobertura para isolador de pino; cobertura para isolador de disco. Os dispositivos de isolação elétrica normalmente são de cor laranja. Esses dispositivos devem: ser inspecionados a cada uso; ser limpos e bem acondicionados para evitar sujeiras e umidade que possam torná-los condutivos." },
          galeria('m4-g3', "Dispositivos de manobra e de isolação", "Fotos reais do material: bastões, detectores, o teste dos bastões e as coberturas isolantes, normalmente laranja.",
            [['pdf-disp-bastao-fibra', 'Bastão de fibra de vidro e mosquetão'], ['pdf-disp-bastao-telescopico', 'Bastão telescópico'], ['pdf-disp-dac', 'DAC (LoadBuster)'], ['pdf-disp-detector-aprox', 'Detector de tensão por aproximação'], ['pdf-disp-detector-contato', 'Detector de tensão por contato'], ['pdf-disp-teste-bastoes', 'Teste de isolação dos bastões'], ['pdf-iso-cobertura-flexivel', 'Cobertura flexível classe 4'], ['pdf-iso-isolador-pino', 'Cobertura para isolador pino'], ['pdf-iso-isolador-disco', 'Cobertura para isolador disco']]),
          intro(4, "EPI ou EPC?", 1, 1, '🦺', "Almoxarifado do SEP: guarde cada item no armário certo, EPI ou EPC."),
          { "id": "m4-sort", "type": "sort", "jogo": "almox", "title": "EPI ou EPC?", "body": "Arraste: direita = EPI · esquerda = EPC.",
            "leftLabel": "EPC", "rightLabel": "EPI",
            "items": [{"text":"Calçado de proteção do tipo condutivo","side":"right","why":"É EPI: está na lista do Anexo I da NR 6."},{"text":"Banqueta isolante","side":"left","why":"É EPC: isola do potencial da terra, de forma coletiva."},{"text":"Capuz balaclava, antichama e para arco elétrico","side":"right","why":"É EPI, de uso individual."},{"text":"Manta isolante","side":"left","why":"É EPC: cobre as partes energizadas perto do ponto de trabalho."},{"text":"Luva de cobertura","side":"right","why":"É EPI: protege a luva isolante de borracha."},{"text":"Grade metálica dobrável","side":"left","why":"É EPC: delimita a área de trabalho."},{"text":"Vestimenta de proteção condutiva","side":"right","why":"É EPI, usada no método ao potencial."},{"text":"Cone e fita de sinalização","side":"left","why":"É EPC: sinalizam a área de trabalho."}],
            "review": "Diferença entre EPI e EPC",
            "transcript": "Classifique cada item como EPI ou EPC: guarde no armário do EPI o que protege uma pessoa só, e no armário do EPC o que protege a área e todo o grupo." }
        ]
      },
      /* ================= MÓDULO 5 ================= */
      {
        "id": 5, "title": "Choque, primeiros socorros e fogo", "meta": "Vídeo + texto · desafio Duelo do SEP",
        "titleUnlock": { "title": "TRABALHADOR SEP", "body": "Você conhece os riscos do choque, os primeiros socorros e o fogo.", "icon": "🏆" },
        "screens": [
          cover(5, "Choque, primeiros socorros e fogo", "A lei de Ohm e a potência que vira calor no corpo, os sinais de hemorragia, a classificação das queimaduras, a RCP, o quadrado do fogo, a transmissão do calor, os métodos de extinção e o encerramento."),
          video("m5-v17", "M5V17", "A lei de Ohm e o choque elétrico", "0:50",
            "Ilustração didática da lei de Ohm e do calor que a corrente gera.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No curso básico, você viu como o choque age no corpo. Agora, veja a conta por trás dele. A primeira lei de Ohm diz que a tensão é igual à resistência vezes a corrente.",
            "No curso básico, você viu como o choque age no corpo. Agora, veja a conta por trás dele. A primeira lei de Ohm diz que a tensão é igual à resistência vezes a corrente. Ou seja: V igual a R vezes I. V é a diferença de potencial, em volts, e R é a resistência, em ohms. E I é a corrente elétrica, em ampères. O seu corpo tem uma resistência. Então, quanto maior a tensão, maior a corrente que passa por ele. E a potência dissipada é P igual a R vezes I ao quadrado. Quanto maior a corrente, mais energia elétrica vira energia térmica, e mais graves são as queimaduras."),
          { "id": "m5-t1", "type": "content", "layout": "duo", "kicker": "📄 Texto", "title": "A lei de Ohm",
            "cards": [
              { "icon": "📌", "thumbs": [F + 'p41.1.png'], "lead": "", "title": "V = R × I", "body": "Tensão (V) = resistência (Ω) × corrente (A)." },
              { "icon": "✅", "thumbs": [F + 'p41.2.png'], "lead": "", "title": "P = R × I²", "body": "A potência dissipada vira calor no corpo." }
            ],
            "transcript": "Primeira lei de Ohm: V = R × I. Onde: V = diferença de potencial, ou tensão aplicada [volts]; R = valor da resistência [Ω ou ohm]; I = corrente elétrica [A ou ampère]. Durante a passagem da corrente elétrica pelo corpo, ocorre a dissipação de calor; nosso corpo se torna uma resistência: P = R × I². Onde: P = potência dissipada [watt]. Houve, por um determinado intervalo de tempo, a transformação de energia elétrica em energia térmica." },
          galeria('m5-g1', "Improvisos que causam acidentes", "Fotos reais de situações de risco: nenhum desses trabalhos segue a NR 10. Observe o que está errado em cada uma.",
            [['pdf-improviso-tambores', 'Em cima de tambores empilhados, no poste', false], ['pdf-improviso-escada-vao', 'Escada deitada sobre um vão', false], ['pdf-improviso-rolo', 'Escada no poste apoiada num rolo compactador', false], ['pdf-improviso-cabo-torre', 'Andando sobre o cabo da linha de transmissão', false]], 'sensivel'),
          galeria('m5-g2', "O que o choque elétrico faz", "Fotos reais de acidentes com eletricidade. As imagens são fortes: toque em cada uma só se quiser ver.",
            [['pdf-acid-luvas', 'Luvas isolantes queimadas pelo arco', false], ['pdf-acid-dedos', 'Dedos queimados pela corrente'], ['pdf-acid-mao', 'Queimadura elétrica na mão'], ['pdf-acid-pe', 'Ponto de saída da corrente, no pé'], ['pdf-acid-braco', 'Braço queimado, em atendimento'], ['pdf-acid-poste', 'Vítima presa entre os cabos, no poste'], ['pdf-acid-cesto', 'Eletricista desacordado no cesto']], 'sensivel'),
          video("m5-v18", "M5V18", "Primeiros socorros: sinais de hemorragia e queimaduras", "0:35",
            "Maleta de primeiros socorros e a classificação das queimaduras, sem nenhuma pessoa ferida.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Em um acidente, saber os primeiros socorros pode salvar uma vida. Fique atento aos sinais de hemorragia: sangue pela boca, junto com vômito ou saliva, nas fezes ou na urina,",
            "Em um acidente, saber os primeiros socorros pode salvar uma vida. Fique atento aos sinais de hemorragia: sangue pela boca, junto com vômito ou saliva, nas fezes ou na urina, sangue pela vagina ou pelo ânus, pulso rápido, pele fria e úmida e pupilas dilatadas. Vômito, náuseas, costelas fraturadas ou afundamento no peito também são sinais de alerta. As queimaduras são classificadas em 4 graus: primeiro, segundo, terceiro e quarto grau, conforme a profundidade."),
          { "id": "m5-t2", "type": "image", "layout": "stack", "kicker": "📄 Texto", "title": "Sinais de hemorragia",
            "image": F + 'p43.1.png', "imageAlt": "Maleta de primeiros socorros aberta sobre uma mesa, com gazes, ataduras e luvas, numa subestação ao entardecer",
            "bullets": ["🩸 Sangue pela boca (com vômito ou saliva), nas fezes ou na urina", "🩸 Sangue pela vagina ou pelo ânus", "💓 Pulso rápido", "🥶 Pele fria e úmida", "👁️ Pupilas dilatadas", "🤢 Vômito e náuseas", "🦴 Costelas fraturadas ou afundamento no peito"],
            "transcript": "Sinais e sintomas: sangue pela boca (junto com o vômito ou saliva), nas fezes e na urina; sangue pela vagina ou ânus; pulso rápido; frio e pele úmida; pupilas dilatadas; vômito e náuseas; costelas fraturadas ou afundamento no peito." },
          { "id": "m5-t3", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Queimaduras: classificação",
            "groups": [{ "icon": "🔥", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "1º grau", "text": "", "image": F + 'p44.1.png', "imageAlt": "1º grau" },
              { "icon": "✅", "tone": "teal", "title": "2º grau", "text": "", "image": F + 'p44.2.png', "imageAlt": "2º grau" },
              { "icon": "💡", "tone": "orange", "title": "3º grau", "text": "", "image": F + 'p44.3.png', "imageAlt": "3º grau" },
              { "icon": "🔧", "tone": "purple", "title": "4º grau", "text": "", "image": F + 'p44.4.png', "imageAlt": "4º grau" }
            ] }],
            "transcript": "Queimaduras e classificação: 1º grau; 2º grau; 3º grau; 4º grau. (O slide só traz os nomes, ao lado de fotos.)" },
          video("m5-v19", "M5V19", "Ressuscitação cardiopulmonar (RCP)", "0:30",
            "Os passos da RCP, no infográfico.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "A ressuscitação cardiopulmonar, a RCP, combina respiração artificial com compressões externas sobre o peito. Num acidente com eletricidade, a energia precisa ser desligada antes: nunca toque na vítima antes disso.",
            "A ressuscitação cardiopulmonar, a RCP, combina respiração artificial com compressões externas sobre o peito. Num acidente com eletricidade, a energia precisa ser desligada antes: nunca toque na vítima antes disso. Depois, verifique se a pessoa está consciente e chame o pronto-socorro imediatamente. Deite a pessoa de costas e abra as vias aéreas. Verifique se há respiração, esperando de 3 a 5 segundos. Efetue 30 compressões e verifique o pulso."),
          { "id": "m5-t4", "type": "image", "kicker": "📄 Texto", "title": "RCP passo a passo",
            "image": F + 'p46.1.png', "imageAlt": "Infográfico: RCP PASSO A PASSO — 1. Energia desligada antes de tocar · 2. Verifique se está consciente · 3. Chame o pronto-socorro · 4. Deite a pessoa de costas · 5. Abra as vias aéreas · 6. Respiração · espere 3 a 5 s · 7. Efetue 30 compressões · 8. Verifique o pulso",
            "body": "RCP: consiste na combinação de respiração artificial com compressões externas sobre o peito.",
            "transcript": "RCP: consiste na combinação de respiração artificial com compressões externas sobre o peito. Técnicas e procedimentos: verifique se está consciente; chame o Pronto Socorro imediatamente; deite a pessoa de costas; abra as vias aéreas; verifique se há respiração (espere 3-5 segundos); efetue 30 compressões; verifique o pulso." },
          galeria('m5-g3', "Resgate do eletricista acidentado", "Fotos reais do material: bombeiros e eletricistas retiram a vítima do cesto aéreo.",
            [['pdf-resgate-1', 'Equipe de resgate no cesto aéreo', false], ['pdf-resgate-2', 'A vítima é retirada do cesto']], 'sensivel'),
          video("m5-v20", "M5V20", "O fogo: quadrado do fogo, calor e extinção", "0:55",
            "O quadrado do fogo, as formas de transmissão do calor e os métodos de extinção.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "No curso básico, você viu o triângulo do fogo: combustível, comburente e fonte de ignição. O quadrado do fogo acrescenta a reação em cadeia.",
            "No curso básico, você viu o triângulo do fogo: combustível, comburente e fonte de ignição. O quadrado do fogo acrescenta a reação em cadeia. Durante o fogo, as reações produzem a sua própria energia de ativação, o calor, enquanto houver oxigênio e material combustível para queimar. O calor se transmite de 3 formas. Na condução, ele passa de molécula em molécula, como no aquecimento dos metais. Na convecção, o ar quente ocupa o espaço do ar frio e pode atingir o ponto de fulgor. E na irradiação, o calor se transmite por ondas caloríficas. Para apagar o fogo, há 3 métodos: abafamento, resfriamento e retirada do material combustível. Cada um elimina um dos elementos do fogo: o comburente, o calor ou o combustível."),
          { "id": "m5-t5", "type": "image", "kicker": "📄 Texto", "title": "O quadrado do fogo",
            "image": F + 'p48.1.png', "imageAlt": "Infográfico: QUADRADO DO FOGO — Combustível · Oxigênio (comburente) · Calor · Reação em cadeia",
            "body": "Triângulo do fogo: fogo, calor, comburente, material combustível.",
            "transcript": "Triângulo do fogo: fogo, calor, comburente, material combustível. Quadrado do fogo: reação em cadeia, combustível, calor e oxigênio. São reações que se processam durante o fogo produzindo sua própria energia de ativação (calor), enquanto houver suprimento de comburente (oxigênio) e material combustível para queimar." },
          { "id": "m5-t6", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Transmissão do calor",
            "groups": [{ "icon": "📌", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Condução", "text": "De molécula em molécula, como no aquecimento dos metais.", "image": F + 'p49.1.png', "imageAlt": "Condução" },
              { "icon": "✅", "tone": "teal", "title": "Convecção", "text": "O ar quente ocupa o espaço do ar frio.", "image": F + 'p49.2.png', "imageAlt": "Convecção" },
              { "icon": "💡", "tone": "orange", "title": "Irradiação", "text": "Por ondas caloríficas.", "image": F + 'p49.3.png', "imageAlt": "Irradiação" }
            ] }],
            "transcript": "Transmissão de calor. Condução: transmissão de calor de molécula por molécula (aquecimento de metais). Convecção: deslocamento de ar quente, ocupando o espaço do ar frio, atingindo o ponto de fulgor. Irradiação: transmissão realizada por ondas caloríficas." },
          { "id": "m5-t7", "type": "content", "layout": "zonas", "kicker": "📄 Texto", "title": "Métodos de extinção e agentes extintores",
            "groups": [{ "icon": "📌", "label": "Pontos principais", "items": [
              { "icon": "📌", "tone": "blue", "title": "Abafamento", "text": "Tira o oxigênio (comburente).", "image": F + 'p50.1.png', "imageAlt": "Abafamento" },
              { "icon": "✅", "tone": "teal", "title": "Resfriamento", "text": "Tira o calor.", "image": F + 'p50.2.png', "imageAlt": "Resfriamento" },
              { "icon": "💡", "tone": "orange", "title": "Retirada do material", "text": "Tira o combustível.", "image": F + 'p50.3.png', "imageAlt": "Retirada do material" }
            ] }],
            "transcript": "Métodos de extinção: abafamento; resfriamento; retirada do material combustível. Se pudermos eliminar o combustível, eliminamos o problema. Se eliminarmos o comburente (o oxigênio), também teremos eliminado o problema, mas em condições ambientais não é muito simples. Se eliminarmos as fontes de ignição, também resolvemos o problema. Slide 135: “Agentes extintores” (só a foto de extintores, sem texto)." },
          galeria('m5-g4', "Agentes extintores", "Extintores de vários tipos e tamanhos: cada um serve a uma classe de fogo.",
            [['pdf-extintores', 'Extintores portáteis e sobre rodas']]),
          video("m5-v21", "M5V21", "Encerramento: a segurança é dever de todos", "0:25",
            "O instrutor encerra o curso; equipe diversa de eletricistas ao fim do dia de trabalho.",
            "Cinematográfico realista. Locução calma e direta, de instrutor para aluno.",
            "Você chegou ao fim do curso complementar da NR 10, para o Sistema Elétrico de Potência. Viu como o setor elétrico se organiza, da geração à distribuição,",
            "Você chegou ao fim do curso complementar da NR 10, para o Sistema Elétrico de Potência. Viu como o setor elétrico se organiza, da geração à distribuição, as técnicas de linha viva, os EPIs, os EPCs e os dispositivos do SEP, e os primeiros socorros e o combate ao fogo. Lembre sempre: a segurança é dever de todos! Bom trabalho!"),
          intro(5, "Duelo do SEP", 6, 5, '🏆', "Duelo contra o risco: responda sim ou não. Cada acerto tira energia do risco; cada erro tira a sua."),
          Object.assign(duelo('m5-d1', "Quem tem só o curso básico pode fazer serviço de linha viva.", false, "Não. É proibido sem treinamento e qualificação específicos, e o eletricista precisa do básico e do complementar.", "Quem tem só o curso básico pode fazer serviço de linha viva"), { jogo: 'duelo' }),
          Object.assign(duelo('m5-d2', "Para a linha viva, pede-se no mínimo 3 anos de experiência como eletricista de linha morta.", true, "Sim. É a experiência mínima pedida.", "Para a linha viva, pede-se no mínimo 3 anos de experiência…"), { jogo: 'duelo' }),
          Object.assign(duelo('m5-d3', "Os dispositivos de isolação devem ser inspecionados a cada uso e guardados limpos e secos.", true, "Sim. Sujeira e umidade podem torná-los condutivos.", "Os dispositivos de isolação devem ser inspecionados a cada…"), { jogo: 'duelo' }),
          Object.assign(duelo('m5-d4', "O quadrado do fogo acrescenta a reação em cadeia ao triângulo do fogo.", true, "Sim. Combustível, oxigênio, calor e reação em cadeia.", "O quadrado do fogo acrescenta a reação em cadeia ao…"), { jogo: 'duelo' }),
          Object.assign(duelo('m5-d5', "O resfriamento apaga o fogo tirando o combustível.", false, "Não. O resfriamento tira o calor; a retirada do material é que tira o combustível.", "O resfriamento apaga o fogo tirando o combustível"), { jogo: 'duelo' }),
          Object.assign(duelo('m5-d6', "Num acidente com eletricidade, você pode tocar na vítima antes de a energia ser desligada.", false, "Não. A energia precisa ser desligada antes.", "Num acidente com eletricidade, você pode tocar na vítima…"), { jogo: 'duelo' }),
          { "id": "m5-finale", "type": "finale", "kicker": "🏆 Conclusão", "eyebrow": "Certificado de conclusão", "title": "Parabéns",
            "image": F + 'capa-parabens.png', "imageAlt": "Capa de parabéns — conclusão do treinamento",
            "body": "Você concluiu o treinamento NR 10 – SEP: segurança no Sistema Elétrico de Potência.",
            "quote": "No SEP, planejar e se proteger vem antes de tocar.",
            "chips": ["NR 10", "SEP", "TecnoCursos"],
            "transcript": "Parabéns. Você concluiu o treinamento NR 10, SEP." }
        ]
      }
    ]
  };
})();
