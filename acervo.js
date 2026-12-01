/* =====================================================================
   ACERVO DO MUSEU — este é o ÚNICO arquivo que você precisa editar
   para adicionar, remover ou mudar conteúdos.

   Como funciona:
   - O museu é dividido em SALAS. Cada sala tem uma cor de parede e uma
     lista de ITENS (as obras penduradas na parede).
   - Cada item tem textos e uma lista de FOTOS. A primeira foto é a que
     aparece na parede; as demais aparecem ao abrir "Ver detalhes".
   - Coloque as fotos na pasta  fotos/  e escreva o caminho em "arquivo".
     Se a foto ainda não existir, o site mostra um quadro provisório
     indicando onde ela deve ser colocada.
   - No campo "texto", deixe uma linha em branco entre os parágrafos.
   - "id" deve ser único, sem espaços nem acentos (vira o link do item).

   Molduras disponíveis: "dourada", "escura", "clara".

   ATENÇÃO: os textos abaixo são EXEMPLOS para demonstrar o layout.
   Substitua por informações verificadas antes de publicar.
   ===================================================================== */

window.ACERVO = {
  salas: [
    {
      /* Sala especial: com tipo "linha-do-tempo", cada item precisa de "ano"
         (só o número). Os itens são ordenados pelo ano automaticamente e a
         sala vira um caminho com um marco por ano. "data" é opcional
         (ex.: "Março de 1910"). "fotos" também é opcional: use fotos: []
         quando não houver uma foto do próprio evento, e a ficha abre só com o texto. */
      id: "linha-do-tempo",
      nome: "Linha do tempo",
      tipo: "linha-do-tempo",
      titulo: "Piripiri ano a ano",
      introducao: `Do povoado à cidade: os acontecimentos que marcaram a história de Piripiri, em ordem.`,
      cor: "#1f3552",
      moldura: "escura",
      itens: [
        {
          id: "povos-originarios",
          ano: -4000,
          anoTexto: "Antes de 1777",
          data: "Antes da colonização",
          titulo: "Os primeiros habitantes",
          local: "Território de Piripiri",
          resumo:
            "Muito antes do Padre Freitas, a região já era habitada por povos indígenas, que deixaram pinturas nas rochas.",
          texto: `Antes da chegada dos colonizadores portugueses, a região de Piripiri era habitada por povos indígenas. Os registros históricos citam os Tremembé, que viviam ali antes do século XVI, e depois os Tabajara, Potiguara, Tacarijú, Quitaiaú e Ocongá, este último mencionado no século XVII.

Esses povos deixaram marcas que ainda podem ser vistas. O IPHAN tem 29 sítios arqueológicos registrados no município, 27 deles com pinturas rupestres, algumas estimadas em cerca de 6 mil anos. Na Pedra do Cantagalo I, a datação por carbono-14 indicou cerca de 1.180 anos.

O próprio nome da cidade vem do tupi periperi, palavra ligada a uma planta dos brejos e lagoas.

(Texto baseado na Wikipédia, que cita registros do IPHAN e estudos de Luis Carlos Cavalcante, e em post do perfil @indica.piaui)
`,
          fotos: [],
        },
        {
          id: "sesmaria-da-botica",
          ano: 1777,
          data: "20 de janeiro de 1777",
          titulo: "As terras da Botica",
          local: "Data Botica",
          resumo:
            "As terras onde surgiria Piripiri são concedidas a Antônio Fernandes de Macedo.",
          texto: `Em 20 de janeiro de 1777, as terras conhecidas como Botica foram concedidas a Antônio Fernandes de Macedo. É dessa área, chamada de Data Botica, que Piripiri se originou. Quando o Padre Freitas chegou, décadas depois, a região já tinha alguns moradores, como membros da família Medeiros.

(Texto baseado no histórico municipal do IBGE, com dados da Prefeitura de Piripiri, e no blog História de Piripiri para Estudantes, que cita a historiadora Judith Alves Santana)
`,
          fotos: [],
        },
        {
          id: "fundacao-fazenda-piripiri",
          ano: 1844,
          titulo: "Fundação da Fazenda Piripiri",
          local: "Data Botica, antiga sesmaria",
          resumo:
            "O Padre Domingos de Freitas e Silva ergue a casa da fazenda e uma capela: o começo da futura cidade.",
          texto: `Natural da Vila da Parnaíba, o Padre Domingos de Freitas e Silva havia participado do movimento pela independência do Piauí e buscava refúgio. Depois de viver na fazenda Gameleira, na freguesia de Piracuruca, comprou terras na Data Botica por volta de 1840. Ali, num local chamado Anajás, fundou em 1844 a fazenda que deu origem à cidade, dedicada à criação de gado, à produção de farinha e a um engenho de cana que fazia cachaça e rapadura. Ainda hoje existe na região um pequeno açude com o nome de Anajás.

A casa da fazenda foi a primeira construção do lugar. Ao lado dela, o padre ergueu uma capela, onde celebrou a primeira missa. Segundo o pesquisador F. Newton, ela foi dedicada primeiro a Nossa Senhora do Rosário, em homenagem aos negros que acompanhavam o padre, e passou a se chamar Nossa Senhora dos Remédios em 16 de outubro de 1853.

Por ter rompido o celibato e deixado muitos filhos, o padre deu origem a uma lenda que ainda circula na cidade: a de que seus descendentes teriam sido amaldiçoados. Na reportagem do centenário, em 2010, sua bisneta Maria de Freitas Medeiros, então com 84 anos, contou que a família não leva a história a sério.

(Texto baseado no histórico municipal do IBGE, no blog História de Piripiri para Estudantes, que cita a historiadora Judith Alves Santana e a escritora Cléa Rezende Neves de Melo, em postagens do grupo Peripery das Antigas e em reportagem de Carlos Lustosa Filho para o Cidadeverde.com, 2010)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/casarao-padre-freitas.webp",
              legenda:
                "Casarão do Padre Freitas, a primeira casa de Piripiri (acima), e o mesmo local em 2020 (abaixo)",
              credito:
                "Fabiano Melo (foto antiga) e Rodolfo de Sousa Pereira (2020), via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "terras-doadas",
          ano: 1855,
          titulo: "Terras doadas para o povoado",
          local: "Fazenda Piripiri",
          resumo:
            "O Padre Freitas divide suas terras em lotes e os doa a quem quisesse morar ali.",
          texto: `Até 1855, a casa da fazenda e a capela eram as únicas construções do lugar. Naquele ano, o Padre Freitas dividiu as terras de sua propriedade em lotes e passou a doá-los a quem quisesse construir. A escritora Cléa Rezende Neves de Melo chega a chamar o gesto de uma "reforma agrária".

O resultado veio rápido: em 1857 o lugar já tinha um bom número de moradores e começava a ganhar ares de vila. Em 1860, o padre ainda doou à capela de Nossa Senhora dos Remédios 300 braças quadradas de terra, demarcadas judicialmente.

(Texto baseado no blog História de Piripiri para Estudantes e em postagem do grupo Peripery das Antigas, com dados do site da Prefeitura de Piripiri)
`,
          fotos: [],
        },
        {
          id: "distrito-de-paz",
          ano: 1860,
          data: "25 de agosto de 1860",
          titulo: "Distrito de Paz e primeira escola",
          local: "Povoado de Piripiri",
          resumo:
            "O povoado recebe seu primeiro título oficial e ganha uma escola de primeiras letras e latim.",
          texto: `Em 25 de agosto de 1860, o povoado recebeu seu primeiro título oficial: Distrito de Paz. Por essa época, o Padre Freitas também mantinha uma escola onde ele mesmo ensinava as primeiras letras e latim. O histórico do IBGE e da Prefeitura data a abertura da escola de 1857; o blog História de Piripiri para Estudantes a situa em 1860. Entre os alunos estavam dois nomes que marcariam a história do Piauí: Simplício Coelho de Rezende e Thomaz Rebello, este com cerca de dez anos de idade.

Naquele tempo, em volta do povoado existiam as fazendas Gameleira, Casa do Desterro, Casa do Curral de Pedras, Casa da Caiçara, Casa do Piripiri do Corrente e Casa da Residência.

(Texto baseado no blog História de Piripiri para Estudantes e no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [],
        },
        {
          id: "freguesia",
          ano: 1870,
          data: "16 de agosto de 1870",
          titulo: "Piripiri vira freguesia",
          local: "Paróquia de Nossa Senhora dos Remédios",
          resumo:
            "O distrito é elevado a freguesia e ganha uma escola primária da paróquia.",
          texto: `Em 16 de agosto de 1870, uma lei provincial elevou o distrito à categoria de freguesia (paróquia), com o nome de Nossa Senhora dos Remédios, ainda ligado civilmente a Piracuruca. O blog História de Piripiri para Estudantes cita a Lei nº 689; os registros do IBGE reproduzidos pela Prefeitura citam a Resolução nº 698. As duas fontes concordam na data.

No mesmo ano foi inaugurada a Escola Primária da Paróquia, que teve como professor, desde o início, Manoel Pedro de Souza Bem.

Pouco antes, em 26 de dezembro de 1868, havia morrido o fundador, Padre Domingos de Freitas e Silva, aos 70 anos. Ele foi sepultado na capela que construiu.

(Texto baseado no blog História de Piripiri para Estudantes e em postagens do grupo Peripery das Antigas)
`,
          fotos: [],
        },
        {
          id: "vila",
          ano: 1874,
          data: "16 de junho de 1874",
          titulo: "Piripiri vira vila",
          local: "Vila de Piripiri",
          resumo:
            "Piripiri ganha autonomia como município e, no ano seguinte, instala sua Câmara Municipal.",
          texto: `A Lei Provincial nº 849, de 16 de junho de 1874, elevou Piripiri à categoria de vila, desmembrando seu território de Piracuruca, Pedro II e Campo Maior. A data da instalação oficial aparece de duas formas nas fontes: 8 de setembro de 1874, segundo o IBGE, e 18 de setembro, segundo o blog História de Piripiri para Estudantes, que lembra que essa data deu nome a uma rua da cidade.

A Câmara Municipal começou a funcionar em 14 de janeiro de 1875, tendo Antônio Alves de Oliveira Lopes como primeiro administrador oficial da vila. Antônio Albino de Araújo e Silva e Estêvão Rabelo de Araújo e Silva cederam o prédio e toda a mobília para a Câmara e o Juizado durante oito anos. Os dois dão nome a ruas de Piripiri.

(Texto baseado no blog História de Piripiri para Estudantes e em postagem do grupo Peripery das Antigas, com dados do site da Prefeitura de Piripiri)
`,
          fotos: [],
        },
        {
          id: "primeira-matriz",
          ano: 1884,
          titulo: "A primeira Igreja Matriz",
          local: "Centro",
          resumo:
            "A capela fundada pelo Padre Freitas dá lugar à primeira Igreja Matriz de Piripiri.",
          texto: `Em 1884 foi fundada a primeira Igreja Matriz de Piripiri, dedicada a Nossa Senhora dos Remédios. Ela substituiu a pequena capela erguida pelo Padre Freitas e funcionou até ser trocada pela igreja atual, construída pelos franciscanos na década de 1950.

(Texto baseado na Wikipédia e no perfil @piripiri.piaui)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/primeira-igreja.webp",
              legenda: "A primeira Igreja Matriz de Piripiri",
              credito:
                "Almanaque de Piripiri, ano desconhecido, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "primeiro-recenseamento",
          ano: 1887,
          data: "8 de outubro de 1887",
          titulo: "O primeiro recenseamento",
          local: "Vila de Piripiri",
          resumo: "Um retrato da vila: 74 casas de telha e 78 de palha.",
          texto: `Em 8 de outubro de 1887 foi feito o que se considera o primeiro recenseamento de Piripiri. A contagem mostra uma vila ainda pequena: 74 casas cobertas de telha e 78 cobertas de palha, a Igreja Matriz, uma capela, um cemitério, um prédio que servia ao mesmo tempo de Câmara, Júri e cadeia, e uma casa onde funcionava a estação telegráfica.

(Texto baseado no blog História de Piripiri para Estudantes)
`,
          fotos: [],
        },
        {
          id: "casarao-do-embaixador-1888",
          ano: 1888,
          titulo: "O casarão mais antigo",
          local: "Centro",
          resumo:
            "O Cel. Antônio Coelho de Rezende constrói o casarão que hoje é patrimônio tombado.",
          texto: `Em 1888, o tenente-coronel Antônio Coelho de Rezende construiu a residência da família Coelho de Rezende, com tijolos de adobe feitos à mão, madeiramento de carnaúba e telhas artesanais. É o casarão mais antigo de Piripiri ainda de pé.

Em 1922 nasceu ali Espedito de Freitas Rezende, que se tornaria embaixador do Brasil no Vaticano, e por isso a casa ficou conhecida como Casarão do Embaixador. Em 29 de fevereiro de 1998 foi tombada pela Fundação Cultural do Piauí (FUNDAC).

(Texto baseado na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/casarao.webp",
              legenda:
                "Foto da antiga residência da família Coelho de Rezende, atual Casarão do Embaixador",
              credito:
                "NTE Núcleo de Tecnologia Educacional 3ª GRE, ano desconhecido, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "instituto-arcoverde",
          ano: 1908,
          titulo: "Instituto Arcoverde",
          local: "Piripiri",
          resumo:
            "Nasce um educandário que prestou relevantes serviços à educação da cidade.",
          texto: `Em 1908 foi fundado em Piripiri o Instituto Arcoverde, um educandário que prestou relevantes serviços à cidade. Segundo os dados reunidos pela Prefeitura, o fundador foi o Padre Antônio Bezerra de Menezes, com a colaboração de José de Arimathéa Tito e João de Freitas Filho. A biografia de Arimathéa Tito publicada pelo Tribunal de Justiça do Piauí o aponta como fundador do instituto, na época em que ele era juiz distrital em Piripiri.

(Texto baseado em postagem do grupo Peripery das Antigas, com dados do site da Prefeitura de Piripiri, e na biografia do Des. José de Arimathéa Tito publicada pelo Tribunal de Justiça do Piauí)
`,
          fotos: [],
        },
        {
          id: "cidade",
          ano: 1910,
          data: "4 de julho de 1910",
          titulo: "Piripiri vira cidade",
          local: "Palacete do Conselho",
          resumo:
            "A vila é elevada a cidade, no mesmo ano em que é inaugurado o Palacete do Conselho.",
          texto: `A Lei Estadual nº 570, de 4 de julho de 1910, elevou a vila à categoria de cidade, com o nome de Piripiri. No mesmo ano foi inaugurado o Palacete do Conselho da Vila, prédio construído em 1909, onde funcionaram o conselho municipal e, depois, a prefeitura. Ali aconteceram grandes discussões e decisões sobre o desenvolvimento do município.

Nessa época, o Coronel Thomaz Rebello era o intendente de Piripiri, cargo que ocupou de 1909 a 1916.

(Texto baseado em postagem do grupo Peripery das Antigas, com dados do site da Prefeitura de Piripiri, e no Almanaque de Piripiri, de Evonaldo Andrade)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/palacete-do-conselho.webp",
              legenda:
                "Palacete do Conselho em foto antiga (acima) e em 2021 (abaixo)",
              credito:
                "Fabiano Melo (foto antiga), via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "usina-eletrica",
          ano: 1931,
          titulo: "Chega a energia elétrica",
          local: "Usina Elétrica, atual Casa das Letras",
          resumo:
            "A Usina Elétrica de Piripiri começa a funcionar, símbolo da modernização da cidade.",
          texto: `Em 1931 foi inaugurada a Usina Elétrica de Piripiri, movida primeiro a vapor e depois a diesel. Ela funcionou até 1969, quando o fornecimento de energia passou para a CEPISA. O Almanaque de Piripiri inclui a usina entre as realizações de Aderson Ferreira, que foi intendente e prefeito da cidade.

Depois de cerca de vinte anos sem uso, o prédio foi reformado em 1990 e transformado na Casa das Letras, a Biblioteca Pública Municipal.

(Texto baseado no perfil @nephipiripiri e no Almanaque de Piripiri, de Evonaldo Andrade)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/usina.webp",
              legenda: "O prédio da antiga usina, hoje Casa das Letras",
              credito:
                "Fabiano Melo, ano desconhecido, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "chegada-do-trem",
          ano: 1937,
          titulo: "O trem chega a Piripiri",
          local: "Estação Ferroviária",
          resumo: "A Estrada de Ferro Central do Piauí alcança a cidade.",
          texto: `Aberta em 1922 a partir do porto de Luís Correia, a Estrada de Ferro Central do Piauí avançou lentamente pelo interior e chegou a Piripiri em 1937. Só em 1952 os trilhos alcançaram Campo Maior, e Teresina em 1969. Os trens de passageiros circularam pelo menos até 1979.

No mesmo ano, em 1º de abril, começaram as obras da barragem do Açude Caldeirão. E em 10 de novembro de 1937 uma lei municipal criou a Biblioteca Municipal, que desde 1990 funciona no prédio da antiga usina elétrica, a Casa das Letras.

(Texto baseado no site Estações Ferroviárias do Brasil e na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/ferrovia.webp",
              legenda: "Vista aérea da antiga estação ferroviária de Piripiri",
              credito:
                "NTE Núcleo de Tecnologia Educacional 3ª. GRE, ano desconhecido, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "ano-das-obras",
          ano: 1940,
          titulo: "Calçamento, cinema e a nova capela",
          local: "Rua João de Freitas e Praça da Bandeira",
          resumo:
            "Um ano de grandes obras: cinema, calçamento, um obelisco ao fundador e uma nova capela.",
          texto: `1940 foi um ano movimentado. O Cine Éden foi inaugurado, e o Almanaque de Piripiri atribui a Aderson Ferreira o pioneirismo do cinema na cidade. O prefeito Nélson Coelho de Rezende inaugurou o calçamento da Rua João de Freitas e um obelisco que marca o lugar da primeira capela e do túmulo do fundador.

Em 19 de setembro de 1940 foi aberta a nova Capela de Nossa Senhora do Rosário, construída para receber os restos mortais do Padre Freitas, retirados da primeira capela, que havia sido demolida. O terreno foi doado por Carolina de Moraes Aguiar e Silva, esposa de João de Freitas e Silva, descendente do fundador. A capela é o túmulo definitivo do Padre Freitas.

Também em 1940 foi fundado o Grupo Escolar Cassiana Rocha, inaugurado oficialmente em 1942.

(Texto baseado no blog História de Piripiri para Estudantes, que cita Cléa Rezende Neves de Melo, Memórias de Piripiri, e no Almanaque de Piripiri, de Evonaldo Andrade)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/rua-joao-de-freitas-1940.webp",
              legenda: "Construção do calçamento da Rua João de Freitas",
              credito:
                "Autor desconhecido, via blog História de Piripiri para Estudantes",
            },
            {
              arquivo: "fotos/linha-do-tempo/rua-joao-de-freitas-1940-b.webp",
              legenda: "Outra vista do calçamento da Rua João de Freitas",
              credito:
                "Autor desconhecido, via blog História de Piripiri para Estudantes",
            },
          ],
        },
        {
          id: "grupo-escolar-cassiana-rocha-1942",
          ano: 1942,
          data: "10 de março de 1942",
          titulo: "Grupo Escolar Cassiana Rocha",
          local: "Piripiri",
          resumo:
            "Criada oficialmente a escola que homenageia D. Cassiana Rocha.",
          texto: `Pelo Decreto-Lei nº 501, de 10 de março de 1942, foi criado oficialmente o Grupo Escolar Cassiana Rocha, fundado em 1940. O nome homenageia Cassiana Pires Rebelo da Rocha, filha do Cel. Thomaz Rebello e de D. Lina Cassiana Rebello e primeira esposa de José Narciso da Rocha Filho. Depois da morte precoce de Cassiana, José Narciso construiu a escola com recursos que ela havia deixado.

A primeira diretora foi D. Alda Rocha. No dia seguinte à criação do grupo, a professora Luiza Assunção foi nomeada para lecionar ali; em 1945 assumiu a direção, onde ficou até 1966.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/cassiana-rocha.webp",
              legenda:
                "Fachada do Grupo Escolar Cassiana Rocha, ano desconhecido",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "peripery-vira-piripiri",
          ano: 1944,
          titulo: "Peripery vira Piripiri",
          local: "Município de Piripiri",
          resumo:
            "Uma resolução do IBGE fixa a grafia atual do nome da cidade.",
          texto: `A grafia original do nome era Peripery. Em 1944, uma resolução do IBGE fixou a forma atual, Piripiri.

O nome vem do tupi periperi. Há duas explicações para o significado: para uns, quer dizer "capim-capim" ou "capinzal"; para outros, é o nome do junco, uma planta que cresce perto de lagoas e brejos.

A grafia antiga sobrevive no Museu de Perypery.

(Texto baseado no histórico municipal do IBGE, na Wikipédia e no blog da ClickBus)
`,
          fotos: [],
        },
        {
          id: "acude-caldeirao-1945",
          ano: 1945,
          titulo: "Inaugurado o Açude Caldeirão",
          local: "Rio Caldeirão, a cerca de 9 km da cidade",
          resumo:
            "Depois de oito anos de obras, a barragem do Rio Caldeirão é concluída.",
          texto: `As obras da barragem começaram em 1º de abril de 1937 e terminaram em 1945, sob a responsabilidade da Inspetoria Federal de Obras Contra as Secas (IFOCS), mais tarde DNOCS. O objetivo era regularizar o Rio Caldeirão e irrigar as várzeas da região nos períodos de seca.

A construção foi feita por administração direta do órgão e só terminou em meados de 1945. Durante as obras, problemas cuja causa não foi determinada obrigaram a mudar o projeto. Além de muros de concreto, a parte da barragem voltada para o rio abaixo ganhou, a partir de uma berma na cota 94, um enrocamento revestido de pedra argamassada. As manilhas que existiam abaixo dessa berma foram eliminadas, e o restante do projeto foi mantido.

Mesmo depois de pronta, a barragem deu trabalho. Em 1957, o engenheiro Casemiro Munarski relatou problemas de surgência, ou seja, água brotando através do maciço, e um grande solapamento no corpo da barragem perto da estaca 32, corrigido com um sistema de filtros invertidos. Novos sinais do problema apareceram mais perto da ombreira esquerda, e a situação, segundo o relatório, ficava cada dia mais crítica, a ponto de se temer o rompimento da barragem. A parte atingida foi removida, e foram abertas duas valetas no lado do reservatório, isolando o muro de pé em torno da estaca 34.

A obra também trouxe gente nova para Piripiri. Foi a serviço da IFOCS que chegou à cidade a teresinense Isis Cavalcante, que se tornaria uma das professoras mais lembradas de Piripiri.

(Texto baseado na Wikipédia, na Coluna do Dideka, de José de Ribamar da Silva, e em publicação sobre a construção do açude, que cita o relatório de 1957 do engenheiro Casemiro Munarski; as duas últimas foram publicadas no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/caldeirao.webp",
              legenda: "Vista do açude ainda em construção",
              credito:
                "DNOCS, durante a construção, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "matriz-franciscana",
          ano: 1954,
          titulo: "A nova Igreja Matriz",
          local: "Praça da Bandeira",
          resumo:
            "Os frades franciscanos constroem o convento e a atual Igreja Matriz.",
          texto: `Em 1954, os frades franciscanos construíram o convento e a atual Igreja Matriz de Nossa Senhora dos Remédios, que substituiu a matriz de 1884. O projeto se inspira na Catedral de São Paulo, na cidade de Münster, na Alemanha.

A igreja fica de frente para a Praça da Bandeira, no Morro da Saudade, e é o centro do festejo da padroeira.

(Texto baseado na Wikipédia, no blog da ClickBus e em post do perfil @indica.piaui)
`,
          fotos: [
            {
              arquivo: "fotos/linha-do-tempo/igreja.webp",
              legenda: "A Igreja Matriz construída pelos franciscanos",
              credito:
                "Almanaque de Piripiri, ano desconhecido, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "memorial-expedito-resende",
          ano: 1985,
          titulo: "Memorial Expedito Resende",
          local: "Piripiri",
          resumo:
            "É erguido o memorial em homenagem ao embaixador nascido na cidade.",
          texto: `Em 1985 foi erguido em Piripiri o Memorial Expedito Resende, em homenagem ao diplomata nascido no Casarão do Embaixador. O memorial é mantido pelo governo do estado.

(Texto baseado na Wikipédia)
`,
          fotos: [],
        },
        {
          id: "museu-de-perypery-1987",
          ano: 1987,
          data: "4 de julho de 1987",
          titulo: "Nasce o Museu de Perypery",
          local: "Centro",
          resumo:
            "Inaugurado o museu idealizado pelo médico piripiriense Adauto Rezende.",
          texto: `Em 4 de julho de 1987 foi inaugurado o Museu de Perypery, idealizado e fundado pelo médico Adauto Coelho de Rezende com a ajuda de amigos. O museu manteve a grafia antiga do nome da cidade e ocupa um prédio da década de 1930, onde já funcionaram o Cine Éden, o Clube Elite e agências bancárias. Depois de alguns anos fechado, foi reinaugurado em 2016.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas, e na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/museu de perypery.webp",
              legenda: "Fachada do Museu",
              credito: "Moacir Ximenes, 2020",
            },
          ],
        },
        {
          id: "centenario",
          ano: 2010,
          data: "4 de julho de 2010",
          titulo: "Cem anos de cidade",
          local: "Piripiri",
          resumo: "Piripiri comemora o centenário de sua emancipação política.",
          texto: `Em 4 de julho de 2010, Piripiri completou cem anos de emancipação política. Na época, a cidade era lembrada pelo Açude Caldeirão, por uma forte indústria têxtil e por ter dado ao Piauí alguns de seus humoristas mais famosos.

A data passou a ser comemorada todo ano como o aniversário do município. Nas reportagens do centenário, descendentes do fundador, como a bisneta Maria de Freitas Medeiros, então com 84 anos, contaram as histórias da família.

(Texto baseado em reportagem de Carlos Lustosa Filho para o Cidadeverde.com, publicada em 28 de junho de 2010, e na Wikipédia)
`,
          fotos: [],
        },
      ],
    },

    {
      id: "patrimonios",
      nome: "Patrimônios",
      titulo: "Patrimônios de Piripiri",
      introducao: `Prédios, praças e paisagens que guardam a memória da cidade. Cada lugar desta sala conta um pedaço da história de quem construiu Piripiri.`,
      cor: "#7b2f1d",
      moldura: "dourada",
      itens: [
        {
          id: "igreja-matriz",
          titulo: "Igreja Matriz de Nossa Senhora dos Remédios",
          data: "1954",
          local: "Av. Tomaz Rebelo, Centro",
          resumo:
            "Templo da padroeira da cidade e ponto de encontro das grandes celebrações religiosas.",
          texto: `A história da primeira igreja de Piripiri começa em 1844. Naquele ano, o Padre Domingos de Freitas e Silva, fundador da cidade, construiu uma pequena capela dedicada a Nossa Senhora do Rosário, em homenagem aos seus escravos.

Em 1853, a capela passou a se chamar Nossa Senhora dos Remédios, a atual padroeira. Em 1884, deu lugar à primeira Igreja Matriz, que funcionou até ser substituída pelo templo de hoje, construído pelos frades franciscanos em 1954.

(Texto baseado no perfil @piripiri.piaui, com a construção de 1954 baseada na Wikipédia, no blog da ClickBus e em post do perfil @indica.piaui)

Complemento: o Padre Freitas celebrou a primeira missa de Piripiri na capela que construiu ao lado da casa da fazenda. Segundo o pesquisador F. Newton, a mudança do nome de Nossa Senhora do Rosário para Nossa Senhora dos Remédios foi feita em 16 de outubro de 1853 por Antônio de Freitas e Silva Sampaio, filho do fundador. Em 1940, uma nova capela de Nossa Senhora do Rosário foi erguida para receber os restos mortais do Padre Freitas.

(Complemento baseado no blog História de Piripiri para Estudantes)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/igreja.webp",
              legenda: "Fachada da Igreja",
              credito: "@piripiri.piaui, 2026",
            },
          ],
        },
        {
          id: "museu-perypery",
          titulo: "Museu PeryPery",
          data: "1930",
          local: "Centro",
          resumo:
            "Museu municipal que apresenta documentos e peças que contam a história da cidade.",
          texto: `O Museu PeryPery nasceu da iniciativa de Adauto Coelho de Resende, com o apoio do humorista João Cláudio Moreno. O nome preserva a grafia antiga da cidade, Perypery, como marca da instituição.

O museu ocupa um prédio da década de 1930 que já teve muitas vidas: ali funcionaram o Cine Éden, o Clube Elite, agências do Banco do Brasil e do Banco do Estado do Piauí e a Escola do Comércio. Em 1987, o prédio se tornou a sede do museu.

No fim dos anos 2000, o museu ficou alguns anos fechado ao público. Foi reaberto em 2016, depois de uma grande reforma.

(Texto baseado na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/museu de perypery.webp",
              legenda: "Fachada do Museu",
              credito: "Moacir Ximenes, 2020",
            },
          ],
        },
        {
          id: "casarao-embaixador",
          titulo: "Casarão Expedito Rezende",
          data: "1888",
          local: "Centro",
          resumo:
            "O Casarão do Expedito Rezende é o casarão mais antigo da cidade, tendo sido construído em 1888.",
          texto: `Construído em 1888 pelo Coronel Antônio Coelho de Rezende para ser a residência da família Coelho de Rezende, este é o casarão mais antigo de Piripiri. Ali nasceu, em 1922, Espedito de Freitas Rezende, que morou na casa e mais tarde foi embaixador do Brasil no Chile e no Vaticano. Por isso o prédio é conhecido como Casarão do Embaixador ou Casarão do Expedito Rezende.

O casarão fica no centro da cidade e é patrimônio cultural do Piauí: foi tombado pela Fundação Cultural do Piauí (FUNDAC) em 29 de fevereiro de 1998, no processo nº 9.818.

(Texto baseado na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/casarao do embaixador.webp",
              legenda: "Fachada do Casarão do Expedito Rezende",
              credito: "Moacir Ximenes, 2020",
            },
          ],
        },
        {
          id: "acude-caldeirao",
          titulo: "Açude Caldeirão",
          data: "1945",
          local: "Zona rural",
          resumo:
            "Espelho d'água que marcou e marca o lazer e o abastecimento de gerações de piripirienses.",
          texto: `O Açude Caldeirão represa o Rio Caldeirão a cerca de 9 km da sede de Piripiri. Inaugurado em 1945, foi construído para regularizar o rio e irrigar as várzeas da região, que nas secas ficavam inabitáveis. Acumula 54,6 milhões de metros cúbicos de água, com vazão de 2,16 m³/s.

A ideia de represar o rio veio das muitas estiagens do começo do século XX. A "Comissão do Piauí" estudou a área entre agosto de 1933 e julho de 1936, e a Seção Técnica da Inspetoria Federal de Obras Contra as Secas (IFOCS) desenhou o projeto executivo entre julho de 1936 e julho de 1937. A barragem começou a ser erguida em 1º de abril de 1937 e ficou pronta em meados de 1945.

(Texto baseado na Wikipédia)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/caldeirao.webp",
              legenda: "Vista do açude",
              credito: "Foto de Jadson g, 2017",
            },
          ],
        },
        {
          id: "casa-das-letras",
          titulo: "Casa das Letras",
          data: "1990",
          local: "Centro",
          resumo: "Biblioteca Pública Municipal de Piripiri.",
          texto: `A Casa das Letras, Biblioteca Pública Municipal de Piripiri, ocupa um prédio histórico inaugurado em 1931 para ser a Usina Elétrica da cidade, um símbolo da modernização de Piripiri. A usina funcionou primeiro a vapor e depois a diesel, até 1969, quando a CEPISA assumiu o fornecimento de energia.

O prédio ficou cerca de vinte anos sem uso. Em 1990, o prefeito Arimatéa Melo o reformou e o transformou na Biblioteca Municipal, um espaço para a leitura e a cultura.

Hoje a Casa das Letras precisa com urgência de reforma, modernização, internet, computadores e acervo novo. O edifício está em processo de tombamento como Patrimônio Cultural de Piripiri.

(Texto baseado no perfil @nephipiripiri)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/casa das letras.webp",
              legenda: "Fachada da Casa das Letras",
              credito: "Rodolfo de Sousa Pereira, 2021",
            },
          ],
        },
        {
          id: "estacao-ferroviaria",
          titulo: "Antiga Estação Ferroviária",
          data: "1937",
          local: "Estação",
          resumo:
            "Estrutura que serviu à linha férrea que ligava Piripiri a outros municípios do Piauí.",
          texto: `A Estrada de Ferro Central do Piauí foi aberta em 1922, ligando o porto de Luís Correia à estação de Cocal. Os trilhos avançaram devagar e só chegaram a Piripiri em 1937.

Daqui, a linha alcançou Campo Maior em 1952, mas os trens de passageiros só chegaram lá em 1966. Altos e Teresina foram alcançadas em 1969, e os trens de passageiros circularam pelo menos até 1979.

A ferrovia nunca foi oficialmente desativada, mas os trilhos já foram arrancados na maior parte do percurso. Só o trecho entre Altos e Teresina continua em uso, como parte da ligação entre o Ceará e o Maranhão.

(Texto baseado no site Estações Ferroviárias do Brasil)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/estacao.webp",
              legenda: "Antiga estação ferroviária de Piripiri",
              credito: "Moacir Ximenes, 2019",
            },
          ],
        },
        {
          id: "casarao-padre-freitas",
          titulo: "Casarão do Padre Freitas",
          data: "década de 1840 – década de 1980",
          local: "Rua João de Freitas, Praça da Bandeira",
          resumo:
            "A primeira casa de Piripiri, residência do fundador, demolida nos anos 1980.",
          texto: `O casarão do Padre Domingos de Freitas e Silva foi a primeira residência construída nas terras da antiga Fazenda Piripiri, entre 1840 e 1844. Era simples e espaçoso, com paredes largas, portas e janelas amplas, teto de carnaúba, piso de ladrilhos e telhado colonial. Ao lado ficava a capela de Nossa Senhora do Rosário. Os dois foram os primeiros edifícios do lugar.

Enquanto pertenceu à família Freitas, o casarão foi preservado. Depois foi vendido e, no início da década de 1980, demolido, depois de existir por mais de 136 anos. Em 2014, a Prefeitura adquiriu o terreno, e há quem defenda a reconstrução do prédio para abrigar uma casa de cultura de Piripiri.

(Texto baseado em texto de Rodolfo de Sousa Pereira, com informações de Luiz Mário Getirana, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/casarao-padre-freitas.webp",
              legenda:
                "O casarão em foto antiga (acima) e o mesmo local em 2020 (abaixo)",
              credito:
                "Fabiano Melo (foto antiga) e Rodolfo de Sousa Pereira (2020)",
            },
          ],
        },
        {
          id: "casarao-estevao-rabelo",
          titulo: "Casarão do Cel. Estêvão Rabelo",
          data: "Final do século XIX",
          local: "Praça da Bandeira",
          resumo:
            "Um dos casarões mais antigos de Piripiri que ainda estão de pé.",
          texto: `Na Praça da Bandeira está um dos casarões mais antigos de Piripiri que resistem ao tempo. Ali morou o Coronel Estêvão Rabelo de Araújo e Silva (1845–1926), presidente da Câmara Municipal no final do século XIX. Junto com Antônio Albino de Araújo e Silva, ele cedeu o prédio e a mobília para o funcionamento da primeira Câmara e do Juizado, instalados em 1875.

Segundo Gérson Ribeiro, que morreu aos 104 anos em 2015, a casa também foi residência do Sr. João Cornélio. Pelo estilo, acredita-se que tenha sido construída no final do século XIX.

(Texto baseado em texto de Reinaldo Coutinho, publicado no grupo Peripery das Antigas, e no blog História de Piripiri para Estudantes)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/casarao-estevao-rabelo.webp",
              legenda: "Fachada do casarão na Praça da Bandeira",
              credito:
                "Rodolfo de Sousa Pereira, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "palacete-do-conselho",
          titulo: "Palacete do Conselho",
          data: "1909 – 1910",
          local: "Praça da Bandeira",
          resumo: "Sede do antigo conselho municipal e, depois, da prefeitura.",
          texto: `Construído em 1909 e inaugurado em 1910, o mesmo ano em que Piripiri se tornou cidade, o Palacete do Conselho da Vila abrigou o conselho municipal e, mais tarde, a prefeitura. Foi palco de grandes discussões e decisões sobre o desenvolvimento do município.

(Texto baseado em postagem do grupo Peripery das Antigas, com dados do site da Prefeitura de Piripiri)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/palacete-do-conselho.webp",
              legenda: "O palacete em foto antiga (acima) e em 2021 (abaixo)",
              credito:
                "Fabiano Melo (foto antiga), via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "monumento-centenario",
          titulo: "Monumento do Centenário",
          data: "1944",
          local: "Praça da Bandeira",
          resumo:
            "Erguido no primeiro centenário de Piripiri em memória do fundador, o Padre Domingos de Freitas e Silva.",
          texto: `Em 1944, quando Piripiri completou cem anos de fundação, foi erguido na Praça da Bandeira um monumento em homenagem à memória do fundador, o Padre Domingos de Freitas e Silva. Traz as datas 1844–1944, do primeiro centenário da cidade. Para o professor Rodolfo de Sousa Pereira, o monumento marca o início do desenvolvimento da cidade.

Na foto datada de 16 de outubro de 1944, aparece ao fundo a torre da antiga Igreja Matriz. Na foto de 2018, o monumento aparece com outra pintura e com mudanças na base e no topo. 

(Texto baseado em postagem de Rodolfo de Sousa Pereira no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/monumento-centenario-2018.webp",
              legenda: "O monumento em 30 de abril de 2018",
              credito:
                "Rodolfo de Sousa Pereira, via grupo Peripery das Antigas",
            },
            {
              arquivo: "fotos/patrimonios/monumento-centenario-1944.webp",
              legenda:
                "O monumento em 16 de outubro de 1944, com a antiga matriz ao fundo",
              credito:
                "Arquivo Público do Estado do Piauí; reprodução de Rodolfo de Sousa Pereira, via grupo Peripery das Antigas",
            },
          ],
        },
        {
          id: "portal-sesquicentenario",
          titulo: "Portal Sesquicentenário",
          data: "2014",
          resumo:
            "Construído nos 150 anos da Paróquia de Nossa Senhora dos Remédios.",
          texto: `O Portal Sesquicentenário foi construído em 2014 para lembrar os 150 anos da Paróquia de Nossa Senhora dos Remédios. A paróquia foi criada em 16 de outubro de 1864 pelo bispo Dom Frei Luís da Conceição Saraiva, de São Luís do Maranhão, e teve como primeiro pároco do povoado o Padre Joaquim Mariano Guimarães.

A paróquia veio depois do povoamento iniciado por volta de 1844 pelo fundador, o Padre Domingos de Freitas e Silva, o primeiro líder religioso a trazer a fé católica ao lugar. No alto do portal, um sino e uma cruz lembram a origem religiosa da cidade.

(Texto baseado em postagem de Rodolfo de Sousa Pereira no grupo Peripery das Antigas, com informações da Paróquia de Nossa Senhora dos Remédios)
`,
          fotos: [
            {
              arquivo: "fotos/patrimonios/portal-sesquicentenario.webp",
              legenda: "O Portal Sesquicentenário",
              credito:
                "Rodolfo de Sousa Pereira, via grupo Peripery das Antigas",
            },
          ],
        },
      ],
    },

    {
      id: "personalidades",
      nome: "Personalidades",
      titulo: "Gente que fez a história",
      introducao: `Personalidades que deixaram sua marca em Piripiri.`,
      cor: "#22433a",
      moldura: "dourada",
      itens: [
        {
          id: "padre-freitas",
          titulo: "Padre Domingos de Freitas e Silva",
          data: "1798 – 1868",
          local: "Fundador de Piripiri",
          resumo:
            "O padre que fundou a Fazenda Piripiri e doou as terras que deram origem à cidade.",
          texto: `Domingos de Freitas e Silva nasceu em 1798 na Vila da Parnaíba, filho mais novo de Domingos de Freitas Caldas, de origem portuguesa, e de Rita Maria de Almeida. Seu padrinho, o vigário Henrique José da Silva, pagou seus estudos e o seminário, e dele Domingos herdou o sobrenome. Foi ordenado padre em São Luís do Maranhão e, de volta à terra natal, ensinou latim e trabalhou na Igreja.

Durante o movimento pela independência do Piauí, em 1822, fugiu para Granja, no Ceará, com o irmão Bernardo e outros líderes. Depois se estabeleceu nas terras da freguesia de Piracuruca, na fazenda Gameleira, onde viveu com a companheira Lucinda Rosa de Sousa e os filhos. Ali escapou de uma tentativa de assassinato encomendada a um pistoleiro conhecido como Franco Cascavel.

Lucinda morreu em 1839. Com a nova companheira, Jesuína Francisca da Silva, o padre comprou terras na Data Botica e ali fundou, em 1844, a Fazenda Piripiri. Em 1855 dividiu as terras em lotes e os doou a quem quisesse morar ali, dando origem ao povoado. Também abriu a primeira escola do lugar, onde ensinava primeiras letras e latim.

Em seu testamento, de 1862, reconheceu doze filhos, dos quais descendem muitas famílias de Piripiri. Morreu em 26 de dezembro de 1868, aos 70 anos, e foi sepultado na capela que fundou. Em 1940 seus restos foram transferidos para a nova Capela de Nossa Senhora do Rosário. Não se conhece nenhum retrato dele: segundo a família, tinha estatura mediana, pele rosada e olhos azuis.

(Texto baseado no blog História de Piripiri para Estudantes, que cita Judith Santana, O Padre Freitas de Piripiri, 1984, e Cléa Rezende Neves de Melo, Memórias de Piripiri, 2001)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/padre-freitas-filho.webp",
              legenda:
                "Domingos de Freitas Silva Júnior, filho do fundador (não se conhece retrato do Padre Freitas)",
              credito:
                "Arquivo da família, via blog História de Piripiri para Estudantes",
            },
          ],
        },

        {
          id: "manoel-pedro-souza-bem",
          titulo: "Manoel Pedro de Souza Bem",
          data: "1837 – 1915",
          local: "Professor e músico",
          resumo:
            "Primeiro professor da Escola Primária da Paróquia, aberta em 1870.",
          texto: `Manoel Pedro de Souza Bem foi professor da Escola Primária da Paróquia de Piripiri desde a sua inauguração, em 1870. Homem de muitos talentos, também era músico.

Gozava de tanto prestígio entre os piripirienses que foi nomeado curador dos filhos do Padre Freitas Antônio, Umbelina e Aureliano. Casou-se com Maria Alves de Souza Bem, com quem teve os filhos João, Joaquim, Tomaz, José, Eliza, Leonor e Izabel.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/manoel-pedro-souza-bem.webp",
              legenda: "Professor Manoel Pedro de Souza Bem",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "personalidade-1",
          titulo: "Simplício Rezende",
          data: "1841 – 1915",
          local: "Advogado, jornalista, professor e político",
          resumo:
            "Natural de Piripiri, foi um exímio advogado, jornalista, professor e político do Brasil.",
          texto: `Simplício Coelho de Rezende nasceu em Piripiri em 1841, filho do tenente-coronel Simplício Coelho de Rezende e de Rosa Lina de Castelo Branco. Formou-se em Direito no Recife, em 1868. De volta ao Piauí, foi promotor público em Piracuruca e Parnaíba e juiz municipal em Barras, ensinou Geografia no Liceu Piauiense e escreveu nos jornais A Época, A Falange e O Democrata.

Na política, foi deputado provincial pelo Partido Conservador de 1870 a 1873 e deputado geral pelo Piauí de 1885 a 1889. Na Assembleia Geral do Império, propôs a rede telegráfica do Piauí. Em 1886, ao defender o militar Pedro José de Lima, acusado de corrupção, fez um discurso duro contra o coronel Ernesto Augusto da Cunha Matos, que desencadeou uma das crises militares mais graves do Império.

Perseguido politicamente depois da proclamação da República, mudou-se para o Amazonas. Lá advogou e, em 1909, ajudou a fundar a Escola Universitária Livre de Manaós, onde foi o primeiro diretor da Faculdade de Direito. Manteve laços com a família imperial no exílio e, nas viagens à Europa, hospedava-se com D. Luiz de Orleans e Bragança. Seu filho mais velho, Simplício Coelho de Mello Rezende, foi secretário político do príncipe e traduziu com ele o livro Sob o Cruzeiro do Sul. No Bombardeio de Manaus, em 1910, a casa de Simplício foi atingida pela Armada, provavelmente por engano, por ficar perto da casa do governador Antônio Clemente Ribeiro Bittencourt.

Foi casado com a pernambucana Cândida Nympha de Mello Rezende. Entre seus descendentes estão o filho Análio de Mello Rezende, professor emérito da Faculdade de Direito do Amazonas, o neto Jorge Fonte de Rezende, obstetra e membro da Academia Nacional de Medicina, e o bisneto Álvaro Rubin de Pinho, psiquiatra que presidiu a Associação Brasileira de Psiquiatria. Simplício era sogro do senador Aristides Rocha e do governador do Amazonas César do Rego Monteiro, e tio-avô do diplomata Espedito Resende.

(Texto baseado na Wikipédia)

Complemento: Simplício nasceu em 1º de abril de 1841 e morreu em Manaus em 17 de fevereiro de 1915. Ainda menino, foi aluno da escola de primeiras letras e latim aberta pelo Padre Freitas em Piripiri por volta de 1860. É patrono da Cadeira nº 26 da Academia Piauiense de Letras.

(Complemento baseado no blog História de Piripiri para Estudantes e em postagem do grupo Peripery das Antigas, que cita o Dicionário Histórico e Geográfico do Estado do Piauí, de Cláudio Bastos)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/simplicio rezende.webp",
              legenda: "Retrato de Simplício Rezende",
              credito: "Reprodução",
            },
          ],
        },

        {
          id: "thomaz-rebello",
          titulo: "Coronel Thomaz Rebello",
          data: "Nascido em 1850",
          local: "Político e educador",
          resumo:
            "Considerado o maior nome da política de Piripiri, chegou a governar o Piauí interinamente.",
          texto: `Thomaz Rebello de Oliveira Castro nasceu em 20 de dezembro de 1850, na sede da fazenda Casa Piripiri do Corrente, quando Piripiri ainda era uma pequena povoação. Era filho do Capitão José Joaquim da Silva Rebello e de Joaquina de Oliveira Castro. Aprendeu as primeiras letras aos dez anos, como aluno do próprio fundador da cidade, o Padre Freitas.

Coronel da Guarda Nacional e comandante superior das comarcas de Batalha, Piracuruca e Pedro II, foi juiz de paz, deputado provincial (1882–1883), presidente do Conselho de Intendência (1890–1891) e intendente de Piripiri em três períodos: 1909–1916, 1921–1924 e 1929–1930. Foi vice-governador do Piauí de 1904 a 1908 e, nesse período, assumiu duas vezes, interinamente, o governo do estado.

Também se destacou na educação: em 9 de junho de 1889 foi nomeado Inspetor de Ensino. Sua filha Cassiana, casada com José Narciso da Rocha Filho, deu nome ao Grupo Escolar Cassiana Rocha. Uma das principais avenidas de Piripiri, a Av. Tomaz Rebelo, leva o seu nome.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/thomaz-rebello.webp",
              legenda:
                "Coronel Thomaz Rebello (recorte de foto com a esposa, Linoca Pires Rebello)",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
            {
              arquivo: "fotos/personalidades/thomaz-rebello-2.webp",
              legenda: "Thomaz Rebello (recorte de foto com a filha, Angélica)",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "jose-narciso",
          titulo: "José Narciso da Rocha Filho",
          data: "1879 – 1951",
          local: "Empresário e político",
          resumo:
            "Benemérito ligado a Piripiri pelo casamento, ergueu a escola que homenageia sua primeira esposa.",
          texto: `José Narciso da Rocha Filho nasceu em Piracuruca em 25 de abril de 1879. Começou a vida como comerciante de gado, comprando boiadas em várias cidades do Piauí, inclusive Piripiri, e embarcando-as em Amarração (hoje Luís Correia) rumo a Belém. Em 1907 já estava em Parnaíba, onde abriu a Loja Iracema.

Foi intendente de Parnaíba entre 1921 e 1928 e deputado estadual em 1935. Como administrador, investiu em energia elétrica, no porto, em estradas e principalmente em escolas. Com recursos próprios, construiu um hospital anexo à Santa Casa de Parnaíba, que recebeu o seu nome, mas morreu antes da inauguração, em 13 de abril de 1951.

Sua ligação com Piripiri veio pelo casamento com duas piripirienses: primeiro, em 1906, com Cassiana Pires Rebelo, filha do Cel. Thomaz Rebello; depois de viúvo, com Antonieta de Rezende, filha do Cel. Sesóstris Coelho de Rezende. Em memória de Cassiana, construiu em Piripiri o Grupo Escolar Cassiana Rocha. A cidade também deu o seu nome ao Ginásio José Narciso da Rocha Filho. Não deixou filhos.

(Texto baseado em texto publicado na página Piripiri Terra Querida e no Almanaque de Piripiri, de Evonaldo Andrade)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/jose-narciso.webp",
              legenda:
                "José Narciso da Rocha Filho (recorte de foto com a esposa, Antonieta)",
              credito:
                "Fabiano Melo, Almanaque de Piripiri, via página Piripiri Terra Querida",
            },
          ],
        },

        {
          id: "sinha-carvalho",
          titulo: "Sinhá Carvalho",
          data: "Nascida em 1883",
          local: "Professora",
          resumo:
            "Primeira diretora das Escolas Reunidas Padre Freitas, ensinou gerações em sua própria casa.",
          texto: `Maria de Jesus Carvalho, a Sinhá Carvalho, nasceu em 3 de setembro de 1883 na Vila de Barras, filha do professor Francisco Nélson de Carvalho e de Carlota Lima de Castro. Passou a maior parte da vida em Piripiri e considerava a cidade a sua terra natal.

Católica fervorosa e catequista por vocação, sonhava ser freira. Começou a ensinar os jovens de Piripiri em sua própria casa, na Praça da Bandeira (antiga Praça da Independência), onde depois foi construído o prédio da extinta Telepisa. Foi a primeira diretora das Escolas Reunidas Padre Freitas, onde também lecionou.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/sinha-carvalho.webp",
              legenda: "Sinhá Carvalho",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "baurelio-mangabeira",
          titulo: "Baurélio Mangabeira",
          data: "1884 – 1937",
          local: "Poeta, jornalista e artista",
          resumo:
            "Bisneto do fundador, poeta satírico e um dos fundadores da Academia Piauiense de Letras.",
          texto: `Benedito Aurélio de Freitas, que assinava Baurélio Mangabeira, nasceu em 18 de julho de 1884 na fazenda Pau d'Arco, no município de Piripiri, descendente do Padre Freitas. Perdeu a mãe no parto e o pai aos cinco anos, e foi criado pela tia e madrasta Carolina Rosa da Silva. Aprendeu as primeiras letras na escola do professor Nélson Francisco de Carvalho, em Piripiri, e aos 12 anos foi levado para Barras, onde fez seus únicos estudos regulares. Daí em diante foi autodidata.

Trabalhou em farmácias em União, Floriano e Teresina, onde se tornou farmacêutico prático, e mais tarde foi juiz distrital em Alto Longá. Mas foi nas letras que se destacou: começou na poesia naturalista e, influenciado por Bocage, tornou-se um satírico mordaz. Seu panfleto Sonetos Piauienses (1910) quase lhe rendeu uma surra em plena rua de Teresina. Mantinha sozinho um jornal ambulante, A Jornada, impresso num prelo portátil, e colaborou com diversos jornais, entre eles O Periperi. Era também desenhista, pintor, xilógrafo e escultor.

Em 1917 participou da fundação da Academia Piauiense de Letras, onde ocupou a Cadeira nº 6. O pseudônimo juntava o "B" de São Benedito, o "Aurélio" do nome do pai e "Mangabeira", árvore que produzia borracha no Piauí. Morreu em Teresina em 16 de abril de 1937.

(Texto baseado nas biografias de Roger Bezerra, publicada pela Academia Piauiense de Letras, e de Reginaldo Miranda, publicada no Portal Entretextos, e no Almanaque de Piripiri, de Evonaldo Andrade)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/baurelio-mangabeira.webp",
              legenda: "Baurélio Mangabeira",
              credito: "Almanaque de Piripiri, via grupo Peripery das Antigas",
            },
            {
              arquivo: "fotos/personalidades/baurelio-mangabeira-2.webp",
              legenda: "Outro retrato de Baurélio Mangabeira",
              credito: "Reprodução: Portal Entretextos",
            },
          ],
        },

        {
          id: "arimathea-tito",
          titulo: "José de Arimathéa Tito",
          data: "1887 – 1963",
          local: "Juiz, jurista e poeta",
          resumo:
            "Juiz distrital em Piripiri, ajudou a fundar o Instituto Arcoverde e escreveu a letra do hino da cidade.",
          texto: `José de Arimathéa Tito nasceu em Barras em 18 de março de 1887, filho de Silvestre Tito Castelo Branco e Rosa Amélia de Castro Tito. Formou-se em Direito no Recife e foi promotor e juiz em Barras, juiz distrital em Piripiri e juiz de direito em Teresina. Chegou ao Tribunal de Justiça do Piauí em 1938 e foi professor catedrático de Direito Civil na Faculdade de Direito do Piauí. Segundo o Tribunal, nenhuma de suas sentenças foi reformada por outra corte.

Em Piripiri deixou uma marca duradoura: participou da fundação do Instituto Arcoverde e é o autor da letra do hino da cidade. Também foi jornalista, orador e poeta, membro da Academia Piauiense de Letras. Morreu em Teresina em 24 de março de 1963.

Seu filho, o escritor José de Arimathéa Tito Filho, o A. Tito Filho (1924–1992), presidiu a Academia Piauiense de Letras por 21 anos e publicou 38 livros sobre a literatura e a memória do Piauí.

(Texto baseado na biografia publicada pelo Tribunal de Justiça do Piauí e em texto de Vanize Lemos publicado pela Academia Piauiense de Letras)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/arimathea-tito.webp",
              legenda: "Desembargador José de Arimathéa Tito",
              credito: "Acervo do Tribunal de Justiça do Piauí",
            },
            {
              arquivo: "fotos/personalidades/a-tito-filho.webp",
              legenda: "O escritor A. Tito Filho, seu filho",
              credito: "Reprodução: Academia Piauiense de Letras",
            },
          ],
        },

        {
          id: "aderson-ferreira",
          titulo: "Aderson Ferreira",
          data: "1897 – 1975",
          local: "Comerciante e político",
          resumo:
            "Intendente e quatro vezes prefeito, ligado à usina elétrica, ao primeiro calçamento e ao cinema da cidade.",
          texto: `Aderson Alves Ferreira nasceu em Piripiri em 24 de dezembro de 1897, filho de Antônio Alves Ferreira e Joana Paula Alves Ferreira. Casou-se com Rosa de Rezende Ferreira, com quem teve nove filhos. Foi um grande comerciante e político de renome: aos vinte anos já era conselheiro municipal.

Em 1928 tornou-se intendente municipal, substituindo por dois anos o amigo Cel. Thomaz Rebello. Depois foi prefeito em quatro mandatos: 1945–1946, 1951–1955, 1959–1963 e 1967–1970. Entre as realizações atribuídas a ele estão a Usina Elétrica, a primeira área calçada da cidade, a estrada Piripiri–Batalha, o mercado público e o matadouro. Também é apontado como pioneiro do cinema em Piripiri, com o Cine Éden, inaugurado em 1940.

Morreu em 26 de fevereiro de 1975. Seu nome está na Unidade Escolar Aderson Ferreira.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas e na página Piripiri Terra Querida)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/aderson-ferreira.webp",
              legenda: "Aderson Alves Ferreira",
              credito:
                "Quadro fotografado por Evonaldo Andrade, Almanaque de Piripiri",
            },
            {
              arquivo: "fotos/personalidades/aderson-ferreira-2.webp",
              legenda: "Aderson Ferreira em foto de corpo inteiro",
              credito: "Fabiano Melo, Almanaque de Piripiri",
            },
          ],
        },

        {
          id: "adauto-rezende",
          titulo: "Dr. Adauto Rezende",
          data: "1906 – 1991",
          local: "Médico pediatra",
          resumo:
            "Pediatra respeitado no Rio de Janeiro, criou o posto de puericultura e o Museu de Perypery.",
          texto: `Adauto Coelho de Rezende nasceu em Piripiri em 1º de junho de 1906, filho do prefeito Nélson Coelho de Rezende e de Carlota Amélia de Rezende. Aprendeu a ler no Colégio Castelo, um dos primeiros colégios particulares da cidade, e fez o ginásio no Liceu Piauiense, em Teresina.

Formou-se em Medicina no Rio de Janeiro em 1930, com uma tese sobre o tratamento do pé torto sem cirurgia. Lecionou no curso de puericultura do Instituto Fernandes Figueira, escreveu sessenta trabalhos sobre pediatria e foi membro da Academia Americana de Pediatria.

Em Piripiri, criou a Sociedade de Proteção à Maternidade e à Infância, que deu origem ao Posto de Puericultura Dr. Adauto Rezende. Também idealizou e fundou, com a ajuda de amigos, o Museu de Perypery, inaugurado em 4 de julho de 1987. Morreu no Rio de Janeiro em 5 de maio de 1991, sem deixar descendentes.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/adauto-rezende.webp",
              legenda: "Adauto Coelho de Rezende",
              credito:
                "Quadro fotografado por Evonaldo Andrade, Almanaque de Piripiri",
            },
          ],
        },

        {
          id: "joao-bandeira-monte",
          titulo: "Dr. João Bandeira Monte",
          data: "1908 – 1988",
          local: "Médico obstetra e político",
          resumo:
            "O Dr. Bandeira salvou muitas vidas como obstetra numa época sem cesarianas.",
          texto: `João Bandeira Monte, o Dr. Bandeira, nasceu em Piripiri em 13 de março de 1908, filho de João Damasceno Monte e Maria Bandeira da Silva. Formou-se em Medicina em 1933 pela Universidade do Brasil, no Rio de Janeiro, e voltou para exercer a profissão na terra natal.

Foi diretor de Saúde e do Hospital Chagas Rodrigues. Como obstetra, numa época em que não se fazia parto cesariano, sua habilidade salvou muitas vidas. Na política, foi eleito vereador em 1966, vice-prefeito em 1970 e presidente da Câmara, e assumiu a prefeitura entre 16 de junho e 3 de julho de 1971, substituindo Jônatas Melo.

Alegre e festeiro, era conhecido pelas piadas e pelas rodas de forró pé de serra, baião e xote. Casou-se com Maria dos Remédios Rezende Monte, com quem teve três filhos. Morreu em Piripiri em 8 de maio de 1988.

(Texto baseado em texto de Demerval F. Lima, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/joao-bandeira-monte.webp",
              legenda:
                "Dr. Bandeira Monte (recorte de foto com a filha, Lúcia Helena)",
              credito: "Reprodução: grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "luiza-assuncao",
          titulo: "Luiza Assunção Pinho Melo",
          data: "1913 – 2003",
          local: "Professora e diretora",
          resumo:
            "Dirigiu o Grupo Escolar Cassiana Rocha por mais de vinte anos.",
          texto: `Luiza Assunção nasceu em Piripiri em 13 de março de 1913, filha de Vicente Amâncio de Assunção e Joaquina Rosa do Espírito Santo. Aprendeu a ler com a professora Maria da Silveira Sampaio, a Cota Sampaio, e em 1936 formou-se professora normalista pelo Colégio Sagrado Coração de Jesus, em Teresina.

Começou a lecionar em 1937 no Grupo Escolar Padre Freitas. Em 11 de março de 1942, um dia depois da criação oficial do Grupo Escolar Cassiana Rocha, foi nomeada professora da nova escola, e em 1945 tornou-se sua diretora, substituindo Alda Martins da Rocha. Ficou no cargo, lecionando quando era preciso, até o fim de 1966.

Em 1967 mudou-se para Teresina, onde se aposentou em 1968. Foi catequista e zeladora do Apostolado da Oração por muitos anos. Morreu em Teresina em 19 de setembro de 2003 e, como desejava, foi sepultada em Piripiri.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/luiza-assuncao.webp",
              legenda: "Professora Luiza Assunção",
              credito: "Fabiano Melo, via grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "isis-cavalcante",
          titulo: "Isis Cavalcante de Freitas",
          data: "1914 – c. 2004",
          local: "Professora",
          resumo:
            "Chegou com as obras do Açude Caldeirão e se tornou uma professora de excelência.",
          texto: `Isis Cavalcante nasceu em Teresina em 1914, filha de Gonçalo Castro Cavalcante e Carmen Burlamaqui de Abreu. Chegou a Piripiri a serviço da Inspetoria Federal de Obras Contra as Secas (mais tarde DNOCS), na época da construção do Açude Caldeirão. Na cidade casou-se com Cassiano de Araújo Freitas, com quem teve os filhos Ronald e Carmen.

Deixou o emprego para cuidar da família e depois se tornou professora, primeiro em sua escola particular, a Escola Nossa Senhora de Fátima. Embora a escola não fosse registrada, o professor Omar Rezende aceitava para o exame de admissão os alunos preparados por ela, tamanha a seriedade do seu trabalho. Dominava como poucos a gramática da língua portuguesa e, nomeada professora, lecionou nos grupos escolares Padre Freitas e Cassiana Rocha.

Morreu aos 90 anos, com muito orgulho da cidade que adotou e do título de Comendadora Juncal, recebido da Prefeitura. Anos depois, Piripiri inaugurou o Centro Educativo Municipal Professora Isis Cavalcante de Freitas.

(Texto baseado na Coluna do Dideka, de José de Ribamar da Silva, publicada no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/isis-cavalcante.webp",
              legenda: "Professora Isis Cavalcante de Freitas",
              credito: "Reprodução: grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "francisca-melo",
          titulo: "Francisca Holanda Felinto de Melo",
          data: "1916 – 1941",
          local: "Primeira prefeita de Piripiri",
          resumo: "Aos 22 anos, assumiu interinamente a prefeitura em 1938.",
          texto: `Francisca Holanda Felinto de Melo nasceu em Piripiri em 1916, filha de Diógenes Felinto de Melo e Violante Holanda de Melo. Bonita, inteligente e comunicativa, trabalhava como secretária da Câmara Municipal.

Em 1938, o prefeito Nélson Coelho de Rezende precisou se afastar por quinze dias para cumprir o serviço militar. De 25 de junho a 10 de julho daquele ano, quem comandou o município foi Francisca, que se tornou assim a primeira mulher a chefiar a prefeitura de Piripiri.

Morreu de tuberculose em 22 de abril de 1941, com apenas 25 anos e já aposentada, deixando a cidade consternada.

(Texto baseado em texto de Evonaldo Andrade, publicado na página Piripiri Terra Querida)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/francisca-melo.webp",
              legenda: "Francisca Holanda Felinto de Melo",
              credito:
                "Quadro fotografado por Evonaldo Andrade, Almanaque de Piripiri",
            },
          ],
        },

        {
          id: "jose-newton-freitas",
          titulo: "José Newton de Freitas",
          data: "1920 – 1940",
          local: "Poeta",
          resumo:
            "Morreu aos 19 anos e é considerado o introdutor do Modernismo na poesia do Piauí.",
          texto: `José Newton de Freitas nasceu em Piripiri em 21 de novembro de 1920, filho do professor Felismino de Freitas Weser e de Celina de Carvalho Melo e Freitas. Começou os estudos em casa, com os pais, e os concluiu em Teresina, no Grupo Escolar Antonino Freire, no Ginásio São Francisco de Sales e no Liceu Piauiense, onde foi colega de turma do futuro jornalista Carlos Castello Branco.

Em 1937 foi para Fortaleza se preparar para o curso de Direito, mas a tuberculose interrompeu os estudos. Passou mais de um ano procurando tratamento, sem sucesso, e morreu em 8 de fevereiro de 1940, com apenas 19 anos e dois meses.

Não chegou a ver publicado o seu único livro, Deslumbrado, editado dois meses depois de sua morte como homenagem do pai. Mesmo com a obra curta, é considerado um dos maiores poetas do Piauí e o introdutor do Modernismo no estado, e um dos poetas que morreram mais jovens em toda a literatura brasileira.

(Texto baseado em texto de Zózimo Tavares, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/jose-newton-freitas.webp",
              legenda: "O poeta José Newton de Freitas",
              credito: "Reprodução: grupo Peripery das Antigas",
            },
          ],
        },

        {
          id: "personalidade-2",
          titulo: "Espedito Resende",
          data: "1923 – 1981",
          local: "Diplomata",
          resumo:
            "Diplomata brasileiro e bacharel em Direito, cuja carreira incluiu representações oficiais do Brasil em Buenos Aires (Argentina), Santiago (Chile), Roma (Itália), Bruxelas (Bélgica) e Assunção (Paraguai).",
          texto: `Espedito Resende nasceu no Casarão do Embaixador, em Piripiri, em 22 de outubro de 1923. Era filho de Cassiano Coelho de Rezende e Benedita Aguiar Freitas. Os avós paternos eram Antônio Coelho de Rezende e Filomena Rosa de Melo, e os maternos, João de Freitas e Silva e Carolina de Moraes Aguiar. Era sobrinho-neto do jornalista e político Simplício Rezende, irmão de seu avô paterno.

Registros do site de genealogia FamilySearch indicam que ele descendia do fundador da cidade. Seu bisavô Raimundo de Freitas e Silva, pai de João de Freitas e Silva, aparece no testamento do Padre Domingos de Freitas e Silva como filho do padre com a primeira esposa, Lucinda Rosa de Souza. Espedito seria, portanto, trineto do fundador de Piripiri.

Estudou no Colégio Diocesano, em Teresina, e no Colégio Lafayette, no Rio de Janeiro. Formou-se em Direito na atual Universidade Federal do Rio de Janeiro e no Instituto Rio Branco, a escola de diplomatas do Brasil. Entrou para a carreira diplomática em 1950 e chegou a chefe da Divisão da América Meridional, a Secretário-Geral Adjunto para Organismos Regionais Americanos e a embaixador do Brasil junto à Santa Sé.

A casa onde nasceu foi construída em 1888 por seu avô, o tenente-coronel Antônio Coelho de Rezende, com tijolos de adobe feitos à mão, madeira de carnaúba e telhas artesanais. É a mais antiga de Piripiri, já abrigou o Museu de Perypery e foi tombada pela FUNDAC em 1998.

(Texto baseado na Wikipédia)

Complemento: segundo o internacionalista Aurino Gonçalves Dias Filho, Espedito foi aluno da primeira turma do Instituto Rio Branco e serviu no Paraguai, na Argentina, na Itália, na Bélgica, no Chile e no Vaticano. Grande estudioso do direito internacional e da política da Bacia do Prata, teve papel importante nas negociações que levaram ao Tratado de Itaipu. Em 1977 foi nomeado embaixador junto à Santa Sé e à Ordem de Malta, e trabalhou na preparação da visita do papa João Paulo II ao Brasil, que incluiu uma passagem por Teresina. O ex-secretário-geral do Itamaraty Paulo Tarso Flecha de Lima o definiu como "dos nossos melhores". Esse texto informa o nascimento em 22 de outubro de 1922; a Wikipédia indica 1923.

(Complemento baseado em texto de Aurino Gonçalves Dias Filho, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/espedito resende.webp",
              legenda: "Retrato",
              credito: "Reprodução",
            },
          ],
        },

        {
          id: "professor-giovani",
          titulo: "Professor Giovani",
          data: "1940 – 2004",
          local: "Professor de língua portuguesa",
          resumo:
            "Mestre de gerações, ensinou português, literatura e francês por 31 anos.",
          texto: `Antônio Giovani Alves de Souza nasceu em Piripiri em 20 de setembro de 1940, filho do carpinteiro Antônio Alves de Souza Sobrinho, o mestre Toinho, e de Ocila Laurindo Alves. (Algumas fontes grafam o nome como Giovanni Alves de Sousa.) Fez o primário no Grupo Escolar Cassiana Rocha, o ginásio em Parnaíba, Teresina e Tianguá e o curso clássico no Seminário Franciscano de Santo Antônio, em Ipuarana, na Paraíba, onde estudou também latim, francês, inglês e grego.

Convidado pelo diretor Omar Rezende para ensinar português no Ginásio José Narciso, entrou para a rede estadual em 1965. Lecionou português, literatura e francês por 31 anos, também nas escolas Aderson Ferreira, Embaixador Espedito Resende e no Patronato Santa Catarina Labouré, e aposentou-se em 1996.

Lembrado como profissional sério, exigente e respeitado, formou gerações de jovens e adultos de Piripiri e região. Morreu em 15 de novembro de 2004.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas, e em texto do professor Luiz Mário Getirana republicado pela Coordenação de Pedagogia da UESPI/Piripiri)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/giovani.webp",
              legenda: "Professor Giovani",
              credito: "Fabiano Melo, Almanaque de Piripiri",
            },
            {
              arquivo: "fotos/personalidades/giovani-2.webp",
              legenda: "Outro retrato do Professor Giovani",
              credito: "Reprodução: Coordenação de Pedagogia UESPI/Piripiri",
            },
          ],
        },

        {
          id: "paulo-machado",
          titulo: "Paulo Machado",
          data: "1944 – 1998",
          local: "Professor e animador cultural",
          resumo:
            "Professor, diretor de escola e criador da festa Broto Legal das Férias.",
          texto: `Paulo Machado nasceu em Piripiri em 25 de outubro de 1944, filho de Ademar de Castro Machado e Maria do Socorro Freitas Machado. Fez parte da turma pioneira do Ginásio José Narciso da Rocha Filho, cursou o pedagógico no Colégio das Irmãs e estudou também no Recife. Licenciou-se em Biologia pela UESPI.

Começou a dar aulas na Escola Paroquial Frei Jordão e depois lecionou nas escolas Padre Freitas, José Narciso, Colégio das Irmãs, Christus e Maria José, entre outras. Foi diretor da Unidade Escolar Aderson Ferreira, o Liceu de Piripiri.

Ligado ao esporte e ao lazer, presidiu o Radar Futebol Clube e criou a festa Broto Legal das Férias. Morreu em Piripiri em 15 de março de 1998.

(Texto baseado no Almanaque de Piripiri, de Evonaldo Andrade, publicado no grupo Peripery das Antigas)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/paulo-machado.webp",
              legenda: "Paulo Machado (recorte de um mosaico de fotos)",
              credito: "Fabiano Melo, Almanaque de Piripiri",
            },
          ],
        },

        {
          id: "personalidade-3",
          titulo: "João Cláudio Moreno",
          data: "1967 – ",
          local: "Humorista, ator e compositor",
          resumo:
            "Considerado um dos grandes nomes do humor do Brasil, já contracenou com Chico Anísio.",
          texto: `João Cláudio Moreno nasceu em Piripiri em 6 de maio de 1967. Humorista, ator e compositor, tornou-se um dos maiores representantes e defensores do Piauí e é considerado um dos grandes nomes do humor brasileiro. É apontado como o imitador mais fiel de Luiz Gonzaga.

Aos 14 anos, mudou-se para Teresina, onde morou com uma irmã no bairro Parque Piauí e estudou no Colégio Diocesano. Lá conheceu o Padre Florêncio, seu professor de química, que virou um dos personagens dos seus shows. A mudança não foi fácil para quem estava acostumado a ser o centro das atenções: ele conta que o primeiro dia era sempre o mais difícil, porque o anonimato o esmagava. Chegou a pensar no sacerdócio, mas, depois de um congresso na UnB, escolheu o curso de Comunicação Social na Universidade Federal do Piauí. Da porta de casa ele via a Serra da Ibiapaba e achava que o mundo acabava ali, até descobrir que o mundo continuava do outro lado.

Começou cedo em cargos públicos. Aos 18 anos, foi assessor de comunicação da Fundação Cepro e editor da revista Carta Cepro. Aos 23, foi Secretário de Cultura de Teresina e presidente da Fundação Cultural Monsenhor Chaves. Também foi vereador da capital.

O primeiro show de humor, em 1989, foi um sucesso de bilheteria e chamou a atenção de Teresina. No mesmo ano estreou na TV Pioneira com o programa diário A Química de João Cláudio, que ficou no ar até 1991 e voltou depois na TV Timon, mais tarde TV Meio Norte. No Rio de Janeiro, foi redator e depois ator do programa Chico Total, de Chico Anysio, na TV Globo, e escreveu de vez em quando para a Revista Domingo, do Jornal do Brasil.

Seu humor é refinado, crítico e político. Criou cerca de quarenta personagens e cem imitações, como Dercy Gonçalves, Oscar Niemeyer, Alceu Valença, Jackson do Pandeiro, Alcione e, sobretudo, Luiz Gonzaga. Entre seus espetáculos estão "De médico e louco todo mundo tem um pouco", "O dia em que Mão Santa perdeu o emprego", "Imitações" e "Um piauiense no Rio de Janeiro". Em 2012, apresentou a Cantata Gonzaguiana com a Orquestra Sinfônica de Teresina, e lançou DVDs como "Pegando Estrada" e "Cantata Gonzaguiana". Recebeu prêmios e títulos de cidadania em vários municípios, influenciou novas gerações de artistas piauienses e conquista um público de todas as idades e origens.

(Texto baseado em texto de Alisson Carvalho, publicado no portal Geleia Total)
`,
          fotos: [
            {
              arquivo: "fotos/personalidades/joao claudio moreno.webp",
              legenda: "Foto de João Cláudio Moreno",
              credito: "Reprodução",
            },
          ],
        },
      ],
    },

    {
      id: "festas",
      nome: "Festas e tradições",
      titulo: "Festas e tradições",
      introducao: `Festejos religiosos, carnavais, quadrilhas e celebrações que reúnem a cidade ano após ano.`,
      cor: "#94501d",
      moldura: "clara",
      itens: [
        {
          id: "festejo-padroeira",
          titulo: "Festejo de Nossa Senhora dos Remédios",
          data: "Anual",
          local: "Igreja Matriz e ruas do centro",
          resumo: "Novenário e procissão em homenagem à padroeira.",
          texto: `Realizado entre os dias 06 e 16 de outubro, o festejo de Nossa Senhora dos Remédios é a maior festa religiosa de Piripiri. A festa ocorre ao longo da Av. Tomaz Rebelo de frente para a fachada posterior da Igreja Matriz, estendendo-se para a praça da bandeira e demais ruas do centro após as novenas. 
          
          A festa atrai milhares de fiéis e turistas todos os anos, sendo um momento de devoção e celebração para a comunidade local. Segundo a Paróquia de Piripiri, o festejo é o segundo maior do Piauí e em anos normais costuma reunir entre 5 a 10 mil pessoas durante as missas e procissões.

`,
          fotos: [
            {
              arquivo: "fotos/festas/festejos.webp",
              legenda: "Vista áerea de novena",
              credito: "@piripiri.piaui, 2026",
            },
          ],
        },
        {
          id: "pirifolia",
          titulo: "Pirifolia",
          data: "Anual",
          local: "Av. Raimundo Holanda Sobrinho",
          resumo: "Micareta de Piripiri.",
          texto: `O Pirifolia é a maior micareta e carnaval fora de época do estado do Piauí, realizado anualmente na Av. Raimundo Holanda Sobrinho, em Piripiri. O Pirifolia é um evento que movimenta o comércio, fortalece a economia local e reúne milhares de pessoas. 
          
          A festa reune blocos de rua, trios elétricos e artistas populares, proporcionando uma experiência única de música, dança e alegria para os participantes. O evento é organizado pela Prefeitura Municipal de Piripiri e conta com o apoio de patrocinadores e parceiros da região.`,
          fotos: [
            {
              arquivo: "fotos/festas/pirifolia.avif",
              legenda: "Foto de multidão no Pirifolia",
              credito: "Foto de Prefeitura de Piripiri, 2026",
            },
          ],
        },
      ],
    },
  ],
};
