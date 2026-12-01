/* Museu Histórico Virtual de PeryPery — comportamento.
   O conteúdo vem de acervo.js; aqui não é preciso mexer para adicionar itens.
   Todas as salas ficam na mesma página, uma seção abaixo da outra. */
(() => {
  const salas = window.ACERVO.salas;
  const $ = (s) => document.querySelector(s);
  const el = {
    museu: $(".museu"),
    nav: $(".salas"),
    modelo: $("#modelo-sala"),
    detalhe: $(".detalhe"),
    detalheCorpo: $(".detalhe-corpo"),
    catalogo: $(".catalogo"),
    busca: $(".busca"),
    lista: $(".catalogo-lista"),
  };
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const celular = matchMedia("(max-width: 860px)");
  history.scrollRestoration = "manual"; // quem decide a sala inicial é o link (#/sala/item)

  // Posição em cada sala: 0 = texto de abertura; 1..n = itens
  const posicoes = salas.map(() => 0);
  let atual = 0;       // sala visível na tela
  let detalheSala = 0; // sala do item aberto em "Ler a história"

  /* ---------- utilidades ---------- */

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const paragrafos = (t) => (t || "").trim().split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("");
  const normalizar = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const link = (s, it) => `#/${s.id}${it ? "/" + it.id : ""}`;
  const quando = (it) => it.data || it.ano || "";
  const ehLinha = (s) => s.tipo === "linha-do-tempo";
  const doisDigitos = (n) => String(n).padStart(2, "0");
  const itemAtual = (i) => salas[i].itens[posicoes[i] - 1]; // undefined na abertura
  const indiceDe = (no) => +no.closest(".parede").dataset.sala;

  // Linha do tempo: sempre em ordem cronológica, não importa a ordem no acervo
  salas.filter(ehLinha).forEach((s) => s.itens.sort((a, b) => a.ano - b.ano));

  // attr: "src" carrega já; "data-src" espera a sala chegar perto da tela
  const foto = (f, attr = "src") => f
    ? `<img loading="lazy" ${attr}="${esc(f.arquivo)}${window.versao ? "?v=" + window.versao : ""}" alt="${esc(f.legenda)}" data-arquivo="${esc(f.arquivo)}" draggable="false">`
    : `<div class="foto-pendente"><strong>Sem foto</strong></div>`;

  /* ---------- montagem: uma seção por sala ---------- */

  el.nav.innerHTML = salas.map((s) => `<a href="${link(s)}">${esc(s.nome)}</a>`).join("");
  const abas = [...el.nav.querySelectorAll("a")];

  const botoesNavegacao = el.modelo.content.querySelector(".navegacao").outerHTML;

  // Sala "linha do tempo": um caminho desenhado na parede, com um marco (ano + título) por evento
  function montarLinha(s) {
    const secao = document.createElement("section");
    secao.className = "parede parede-linha";
    secao.innerHTML = `
      <div class="linha-cabeca">
        <h2 class="titulo-sala">${esc(s.titulo)}</h2>${paragrafos(s.introducao)}
        <p class="dica">Arraste o caminho e clique em um ano para ler a história
          <span class="dica-setas" aria-hidden="true">${'<svg><use href="#i-divisa"/></svg>'.repeat(3)}</span></p>
      </div>
      <div class="caminho-janela">
        <div class="caminho">
          <svg class="caminho-trilha" aria-hidden="true"><path class="trilha-fundo"/><path class="trilha-luz"/><path class="trilha-medida"/></svg>
          ${s.itens.map((it, j) => `
            <button class="marco ${j % 2 ? "baixo" : "cima"}" type="button" data-pos="${j + 1}" aria-label="${esc(it.anoTexto || it.ano)}: ${esc(it.titulo)}">
              <span class="marco-ponto"></span>
              <span class="marco-ano${it.anoTexto ? " marco-ano-texto" : ""}">${esc(it.anoTexto || it.ano)}</span>
              <span class="marco-titulo">${esc(it.titulo)}${it.fotos?.length ? '<svg class="marco-foto" aria-label="com foto"><use href="#i-foto"/></svg>' : ""}</span>
            </button>`).join("")}
        </div>
      </div>
      ${botoesNavegacao}`;
    return secao;
  }

  const secoes = salas.map((s, i) => {
    const secao = ehLinha(s) ? montarLinha(s) : el.modelo.content.firstElementChild.cloneNode(true);
    secao.id = s.id;
    secao.dataset.sala = i;
    secao.style.setProperty("--parede", s.cor);
    secao.setAttribute("aria-label", s.nome);
    if (!ehLinha(s)) secao.querySelector(".trilho").innerHTML =
      `<li class="obra obra-intro" data-pos="0"><h2 class="titulo-sala">${esc(s.titulo)}</h2>${paragrafos(s.introducao)}
        <p class="dica">Deslize ou clique em Próximo para ver mais
          <span class="dica-setas" aria-hidden="true">${'<svg><use href="#i-divisa"/></svg>'.repeat(3)}</span></p></li>` +
      s.itens.map((it, j) =>
        `<li class="obra" data-pos="${j + 1}">
          <button class="quadro moldura-${esc(it.moldura || s.moldura || "dourada")}" type="button" aria-label="${esc(it.titulo)}"><span class="quadro-foto">${foto(it.fotos?.[0], "data-src")}</span></button>
        </li>`).join("");
    el.museu.append(secao);
    return secao;
  });
  const parte = (i, sel) => secoes[i].querySelector(sel);

  // As fotos de cada sala só são baixadas quando ela está perto de aparecer
  const carregador = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    carregador.unobserve(e.target);
    e.target.querySelectorAll("img[data-src]").forEach((img) => {
      img.loading = "eager"; // a sala inteira de uma vez, para as obras não mudarem de lugar ao navegar
      img.src = img.dataset.src;
    });
  }), { rootMargin: "75% 0px" });
  secoes.forEach((secao) => carregador.observe(secao));

  // Foto que ainda não existe na pasta → quadro provisório dizendo onde colocá-la
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || !img.dataset.arquivo) return;
    const div = document.createElement("div");
    div.className = "foto-pendente";
    if (!img.closest(".fotos-extras")) {
      div.innerHTML = `<strong>Foto a inserir</strong><span>${esc(img.dataset.arquivo)}</span>`;
    }
    const secao = img.closest(".parede");
    img.replaceWith(div);
    if (secao) centralizar(+secao.dataset.sala);
  }, true);

  /* ---------- seleção dentro de uma sala ---------- */

  // Posiciona os marcos em zigue-zague e desenha a trilha suave que passa por eles
  const medidas = []; // por sala: comprimento total da trilha e até cada marco
  function desenharCaminho(i) {
    const janela = parte(i, ".caminho-janela");
    const caminho = parte(i, ".caminho");
    const marcos = [...caminho.querySelectorAll(".marco")];
    const h = janela.clientHeight;
    const passo = celular.matches ? 175 : 250;
    const margem = celular.matches ? 110 : 170;
    const largura = margem * 2 + passo * (marcos.length - 1);
    const meio = h * 0.48;
    const pontos = marcos.map((_, j) => [margem + passo * j, h * (j % 2 ? 0.64 : 0.32)]);
    caminho.style.width = `${largura}px`;
    marcos.forEach((m, j) => {
      m.style.left = `${pontos[j][0]}px`;
      m.style.top = `${pontos[j][1]}px`;
    });
    const curva = (lista) => {
      let [px, py] = [0, meio];
      let d = `M0 ${meio}`;
      for (const [x, y] of lista) {
        const dx = (x - px) / 2;
        d += ` C${px + dx} ${py} ${x - dx} ${y} ${x} ${y}`;
        [px, py] = [x, y];
      }
      return d;
    };
    const svg = parte(i, ".caminho-trilha");
    svg.setAttribute("viewBox", `0 0 ${largura} ${h}`);
    svg.setAttribute("width", largura);
    svg.setAttribute("height", h);
    const tudo = curva([...pontos, [largura, meio]]);
    parte(i, ".trilha-fundo").setAttribute("d", tudo);
    const luz = parte(i, ".trilha-luz");
    luz.setAttribute("d", tudo);
    const medida = parte(i, ".trilha-medida");
    const ate = pontos.map((_, j) => { medida.setAttribute("d", curva(pontos.slice(0, j + 1))); return medida.getTotalLength(); });
    medidas[i] = { total: luz.getTotalLength(), ate };
    luz.style.strokeDasharray = medidas[i].total;
    acenderTrilha(i);
  }

  // A trilha fica dourada do início até o marco selecionado
  function acenderTrilha(i) {
    const m = medidas[i];
    if (!m) return;
    const pos = posicoes[i];
    parte(i, ".trilha-luz").style.strokeDashoffset = m.total - (pos ? m.ate[pos - 1] : 0);
  }

  // Alinha a obra em destaque à esquerda; as próximas ficam à direita, sumindo no fade
  function centralizar(i) {
    if (ehLinha(salas[i])) return desenharCaminho(i);
    const trilho = parte(i, ".trilho");
    const ativo = trilho.children[posicoes[i]];
    if (!ativo) return;
    const janela = parte(i, ".trilho-janela");
    const x = ativo.offsetLeft - janela.clientWidth * 0.06;
    trilho.style.transform = `translateX(${-x}px)`;
    // No celular, a área das obras tem a altura da obra em destaque (+16px no topo e 64px para a sombra caber inteira)
    janela.style.height = celular.matches ? `${ativo.offsetHeight + 16 + 64}px` : "";
  }

  let pronto = false; // só reescreve o link depois de ler o link de entrada
  function atualizarLink() {
    if (!pronto) return;
    const it = itemAtual(atual);
    history.replaceState(null, "", link(salas[atual], it));
    document.title = (it ? it.titulo + " — " : "") + "Museu Histórico Virtual de PeryPery";
  }

  const timersPlaca = [];
  function mostrar(i, p) {
    const s = salas[i];
    posicoes[i] = Math.max(0, Math.min(s.itens.length, p));
    const pos = posicoes[i];
    const it = itemAtual(i);

    if (ehLinha(s)) {
      const marcos = parte(i, ".caminho").querySelectorAll(".marco");
      marcos.forEach((m, j) => m.classList.toggle("ativo", j + 1 === pos));
      parte(i, ".nav-ant").disabled = pos === 0;
      parte(i, ".nav-prox").disabled = pos === s.itens.length;
      parte(i, ".contador").textContent = it ? `${doisDigitos(pos)} / ${doisDigitos(s.itens.length)}` : `${s.itens.length} marcos`;
      acenderTrilha(i);
      if (it) {
        const janela = parte(i, ".caminho-janela");
        janela.scrollTo({ left: marcos[pos - 1].offsetLeft - janela.clientWidth / 2, behavior: semMovimento ? "auto" : "smooth" });
      }
      if (i === atual) atualizarLink();
      return;
    }

    [...parte(i, ".trilho").children].forEach((li, j) => li.classList.toggle("ativa", j === pos));
    // Na abertura não há placa: o trilho ocupa a largura toda e o 1º item aparece à direita
    parte(i, ".exposicao").classList.toggle("abertura", !it);
    parte(i, ".nav-ant").disabled = pos === 0;
    parte(i, ".nav-prox").disabled = pos === s.itens.length;
    parte(i, ".contador").textContent = it ? `${doisDigitos(pos)} / ${doisDigitos(s.itens.length)}` : `${s.itens.length} peças`;
    centralizar(i);

    const anoFundo = parte(i, ".ano-fundo");
    anoFundo.textContent = ehLinha(s) && it ? it.ano : "";
    if (!semMovimento) anoFundo.animate([{ opacity: 0, transform: "translateY(2%)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "ease-out" });

    if (i === atual) atualizarLink();

    const placa = parte(i, ".placa");
    clearTimeout(timersPlaca[i]);
    if (!it) { placa.hidden = true; return; }
    placa.classList.add("trocando");
    timersPlaca[i] = setTimeout(() => {
      placa.innerHTML = placaItem(it);
      if (placa.hidden) {
        // vindo da abertura (placa escondida): mostra ainda invisível e força o navegador
        // a registrar esse estado, para o fade de entrada acontecer como nos outros itens
        placa.hidden = false;
        placa.offsetWidth;
      }
      placa.classList.remove("trocando");
    }, semMovimento ? 0 : 220);
  }

  function placaItem(it) {
    const n = it.fotos?.length || 0;
    return `
      ${quando(it) ? `<p class="placa-data">${esc(quando(it))}</p>` : ""}
      <h3>${esc(it.titulo)}</h3>
      ${it.local ? `<p class="placa-local">${esc(it.local)}</p>` : ""}
      ${it.resumo ? `<p class="placa-resumo">${esc(it.resumo)}</p>` : ""}
      <button class="botao-detalhe" type="button">Ler a história${n > 1 ? ` e ver ${n} fotos` : ""}</button>`;
  }

  /* ---------- rolagem entre salas ---------- */

  function irParaSala(i, suave = true) {
    secoes[i].scrollIntoView({ behavior: suave && !semMovimento ? "smooth" : "auto" });
  }

  // Logo: volta ao início da página com rolagem suave
  $(".marca").addEventListener("click", (e) => {
    e.preventDefault();
    irParaSala(0);
  });

  // Abas: rolam até a seção da sala
  el.nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    irParaSala(abas.indexOf(a));
  });

  // Aba destacada = sala que ocupa a maior parte da tela
  const visiveis = new Map();
  function marcarAba() {
    abas.forEach((a, j) => j === atual ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    // no celular as abas rolam de lado: mantém a aba ativa à vista
    el.nav.scrollTo({ left: abas[atual].offsetLeft - el.nav.offsetLeft - 16, behavior: "smooth" });
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => visiveis.set(+en.target.dataset.sala, en.intersectionRatio));
    const [maisVisivel] = [...visiveis].sort((a, b) => b[1] - a[1])[0];
    if (maisVisivel === atual) return;
    atual = maisVisivel;
    marcarAba();
    atualizarLink();
  }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
  secoes.forEach((s) => observador.observe(s));

  /* ---------- links diretos (#/sala/item) ---------- */

  function lerRota(suave) {
    const [, idSala, idItem] = location.hash.split("/");
    const i = salas.findIndex((s) => s.id === idSala);
    if (i < 0) return;
    const j = salas[i].itens.findIndex((it) => it.id === idItem);
    atual = i;
    marcarAba();
    if (j >= 0) mostrar(i, j + 1);
    irParaSala(i, suave);
  }
  addEventListener("hashchange", () => lerRota(true)); // ex.: itens do catálogo

  /* ---------- detalhes ---------- */

  function abrirDetalhe(i) {
    const it = itemAtual(i);
    if (!it) return;
    detalheSala = i;
    const fotos = it.fotos || [];
    const temFoto = fotos.length > 0;
    el.detalhe.classList.toggle("sem-foto", !temFoto); // sem foto: ficha só com o texto, mais estreita
    el.detalheCorpo.innerHTML = `${!temFoto ? "" : `
      <div class="galeria">
        <div class="foto-grande" title="Clique para ampliar">${foto(fotos[0])}</div>
        <p class="legenda"></p>
        ${fotos.length > 1 ? `<div class="fotos-extras">${fotos.map((f, k) =>
          `<button type="button" data-foto="${k}" aria-label="Foto ${k + 1}: ${esc(f.legenda)}">${foto(f)}</button>`).join("")}</div>` : ""}
      </div>`}
      <div class="ficha">
        ${quando(it) ? `<p class="placa-data">${esc(quando(it))}</p>` : ""}
        <h2>${esc(it.titulo)}</h2>
        ${it.local ? `<p class="placa-local">${esc(it.local)}</p>` : ""}
        <div class="ficha-texto">${paragrafos(it.texto || it.resumo)}</div>
      </div>`;
    if (temFoto) trocarFoto(fotos, 0);
    el.detalhe.showModal();
    animarModal(el.detalhe, true);
  }

  /* Abertura/fechamento: o painel nasce do quadro clicado na parede e se expande;
     ao fechar, encolhe de volta para ele. */
  const esperar = (anim, ms) => Promise.race([anim.finished, new Promise((r) => setTimeout(r, ms))]);

  // de onde cada modal "nasce": a ficha sai do quadro em destaque; o catálogo, do seu botão
  const origemDoModal = (dialog) =>
    dialog !== el.detalhe ? $(".botao-catalogo")
      : ehLinha(salas[detalheSala]) ? parte(detalheSala, ".marco.ativo .marco-ponto")
      : parte(detalheSala, ".obra.ativa .quadro");

  function animarModal(dialog, abrindo) {
    const origem = origemDoModal(dialog);
    if (semMovimento || !origem) return Promise.resolve();
    const o = origem.getBoundingClientRect();
    const d = dialog.getBoundingClientRect();
    const fechado = {
      transform: `translate(${o.left - d.left}px, ${o.top - d.top}px) scale(${o.width / d.width}, ${o.height / d.height})`,
      opacity: 0.4,
    };
    const aberto = { transform: "none", opacity: 1 };
    const conteudo = [...dialog.children];
    dialog.style.transformOrigin = "0 0";
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel());

    if (abrindo) {
      dialog.animate([fechado, aberto], { duration: 480, easing: "cubic-bezier(0.5, 0, 0.2, 1)" });
      dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: "ease-out", pseudoElement: "::backdrop" });
      // o conteúdo aparece quando o painel já está quase no lugar, para não "esticar" o texto
      conteudo.forEach((c) => c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 290, easing: "ease-out", fill: "backwards" }));
      return Promise.resolve();
    }
    conteudo.forEach((c) => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110, easing: "ease-in", fill: "forwards" }));
    dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-in", fill: "forwards", pseudoElement: "::backdrop" });
    const encolher = dialog.animate([aberto, fechado], { duration: 280, delay: 40, easing: "cubic-bezier(0.4, 0, 0.8, 0.4)", fill: "forwards" });
    return esperar(encolher, 450);
  }

  const fechando = new Set();
  async function fecharModal(dialog) {
    if (fechando.has(dialog) || !dialog.open) return;
    fechando.add(dialog);
    await animarModal(dialog, false);
    dialog.close();
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    fechando.delete(dialog);
  }
  // Esc também fecha com a animação
  document.querySelectorAll("dialog").forEach((d) => d.addEventListener("cancel", (e) => { e.preventDefault(); fecharModal(d); }));

  function trocarFoto(fotos, k) {
    const f = fotos[k];
    const grande = el.detalheCorpo.querySelector(".foto-grande");
    grande.classList.remove("ampliada");
    grande.style.height = "";
    grande.innerHTML = foto(f);
    el.detalheCorpo.querySelector(".legenda").innerHTML =
      f ? `${esc(f.legenda)}${f.credito ? `<em>${esc(f.credito)}</em>` : ""}` : "";
    el.detalheCorpo.querySelectorAll(".fotos-extras button").forEach((b, j) => b.setAttribute("aria-current", k === j));
  }

  el.detalheCorpo.addEventListener("click", (e) => {
    const miniatura = e.target.closest("[data-foto]");
    if (miniatura) return trocarFoto(itemAtual(detalheSala).fotos, +miniatura.dataset.foto);
    const grande = e.target.closest(".foto-grande");
    if (!grande || !grande.querySelector("img") || moveuFoto) return;
    alternarZoom(grande, e);
  });

  // Zoom: amplia centralizando no ponto clicado; um clique sem arrastar volta ao normal
  function alternarZoom(grande, e) {
    const img = grande.querySelector("img");
    const r = img.getBoundingClientRect();
    const fx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const fy = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    // trava a área no tamanho atual: o zoom acontece dentro dela, sem abrir espaços
    if (!grande.classList.contains("ampliada")) grande.style.height = `${grande.offsetHeight}px`;
    const ampliada = grande.classList.toggle("ampliada");
    grande.title = ampliada ? "Arraste para mover. Clique para voltar." : "Clique para ampliar";
    if (!ampliada) { grande.style.height = ""; return; }
    grande.scrollLeft = fx * img.offsetWidth - grande.clientWidth / 2;
    grande.scrollTop = fy * img.offsetHeight - grande.clientHeight / 2;
  }

  // Arrastar a foto ampliada para mover a visualização (sem barras de rolagem)
  let arrasteFoto = null;
  let moveuFoto = false;
  el.detalheCorpo.addEventListener("pointerdown", (e) => {
    const grande = e.target.closest(".foto-grande.ampliada");
    moveuFoto = false;
    if (!grande) return;
    arrasteFoto = { grande, x: e.clientX, y: e.clientY, left: grande.scrollLeft, top: grande.scrollTop };
    try { grande.setPointerCapture(e.pointerId); } catch {} // continua recebendo o arraste fora da foto
  });
  el.detalheCorpo.addEventListener("pointermove", (e) => {
    if (!arrasteFoto) return;
    const dx = e.clientX - arrasteFoto.x;
    const dy = e.clientY - arrasteFoto.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) {
      moveuFoto = true;
      arrasteFoto.grande.classList.add("arrastando");
    }
    arrasteFoto.grande.scrollLeft = arrasteFoto.left - dx;
    arrasteFoto.grande.scrollTop = arrasteFoto.top - dy;
  });
  const soltarFoto = () => {
    if (!arrasteFoto) return;
    arrasteFoto.grande.classList.remove("arrastando");
    arrasteFoto = null;
  };
  el.detalheCorpo.addEventListener("pointerup", soltarFoto);
  el.detalheCorpo.addEventListener("pointercancel", soltarFoto);

  /* ---------- catálogo ---------- */

  function montarCatalogo(termo = "") {
    const t = normalizar(termo);
    const blocos = salas.map((s) => {
      const achados = s.itens.filter((it) => normalizar([s.nome, it.titulo, it.local, quando(it), it.resumo].join(" ")).includes(t));
      if (!achados.length) return "";
      return `<h3>${esc(s.nome)}</h3><ul>${achados.map((it) =>
        `<li><a href="${link(s, it)}"><div class="capa">${it.fotos?.length ? foto(it.fotos[0]) : `<span class="capa-vazia">${esc(it.anoTexto || it.ano || it.titulo.charAt(0))}</span>`}</div><span>${esc(it.titulo)}</span><small>${esc(quando(it))}</small></a></li>`).join("")}</ul>`;
    }).join("");
    el.lista.innerHTML = blocos || `<p class="catalogo-vazio">Nada encontrado para “${esc(termo)}”. Tente outro nome, lugar ou ano.</p>`;
  }

  $(".botao-catalogo").addEventListener("click", () => {
    el.busca.value = "";
    montarCatalogo();
    el.catalogo.showModal();
    animarModal(el.catalogo, true);
  });
  // Espera a sala chegar (quase) ao topo e a obra parar de se mover, para a ficha nascer do quadro já no lugar.
  // Resolve false se a sala não chegar (ex.: a pessoa rolou para outro lugar no caminho).
  const chegada = (i) => new Promise((resolver) => {
    const limite = Date.now() + 3000;
    let antes = "";
    const relogio = setInterval(() => {
      const r = parte(i, ".obra.ativa, .marco.ativo").getBoundingClientRect();
      const agora = `${Math.round(r.left)},${Math.round(r.top)}`;
      const chegou = Math.abs(secoes[i].getBoundingClientRect().top) < innerHeight * 0.2 && agora === antes;
      if (chegou || Date.now() > limite) { clearInterval(relogio); resolver(chegou); }
      antes = agora;
    }, 120);
  });
  el.busca.addEventListener("input", () => montarCatalogo(el.busca.value));
  el.lista.addEventListener("click", async (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    await fecharModal(el.catalogo); // volta para o botão e só então rola até o item
    history.replaceState(null, "", a.getAttribute("href"));
    lerRota(true);
    const i = atual, pos = posicoes[i];
    const chegou = await chegada(i);
    // abre a ficha, a menos que a pessoa já tenha escolhido outra coisa nesse meio tempo
    if (chegou && posicoes[i] === pos && !document.querySelector("dialog[open]")) abrirDetalhe(i);
  });
  document.querySelectorAll(".fechar").forEach((b) => b.addEventListener("click", () => fecharModal(b.closest("dialog"))));
  // Fecha só com clique FORA do painel (no fundo escurecido); clicar nas bordas/margens do painel não fecha
  document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    const fora = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (fora) fecharModal(d);
  }));

  /* ---------- navegação dentro das salas ---------- */

  let arrastou = false;
  el.museu.addEventListener("click", (e) => {
    if (arrastou || !e.target.closest(".parede")) return;
    const i = indiceDe(e.target);
    if (e.target.closest(".nav-ant")) return mostrar(i, posicoes[i] - 1);
    if (e.target.closest(".nav-prox")) return mostrar(i, posicoes[i] + 1);
    if (e.target.closest(".botao-detalhe")) return abrirDetalhe(i);
    const marco = e.target.closest(".marco");
    if (marco) { mostrar(i, +marco.dataset.pos); return abrirDetalhe(i); }
    // Clique em obra lateral → seleciona; na obra em destaque → abre detalhes
    const li = e.target.closest(".obra");
    if (!li) return;
    const p = +li.dataset.pos;
    if (p !== posicoes[i]) mostrar(i, p);
    else if (e.target.closest(".quadro")) abrirDetalhe(i);
  });

  // Arrastar / deslizar o dedo
  let inicio = null;
  el.museu.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".trilho-janela")) return;
    inicio = { x: e.clientX, i: indiceDe(e.target) };
    arrastou = false;
  });
  addEventListener("pointerup", (e) => {
    if (!inicio) return;
    const dx = e.clientX - inicio.x;
    const { i } = inicio;
    inicio = null;
    if (Math.abs(dx) > 45) {
      arrastou = true;
      mostrar(i, posicoes[i] + (dx < 0 ? 1 : -1));
      setTimeout(() => (arrastou = false), 0);
    }
  });

  let arrasteCaminho = null;
  el.museu.addEventListener("pointerdown", (e) => {
    const janela = e.target.closest(".caminho-janela");
    if (!janela || e.pointerType !== "mouse") return;
    arrasteCaminho = { janela, x: e.clientX, left: janela.scrollLeft };
    arrastou = false;
  });
  addEventListener("pointermove", (e) => {
    if (!arrasteCaminho) return;
    const dx = e.clientX - arrasteCaminho.x;
    if (Math.abs(dx) > 5) {
      arrastou = true;
      arrasteCaminho.janela.classList.add("arrastando");
    }
    arrasteCaminho.janela.scrollLeft = arrasteCaminho.left - dx;
  });
  addEventListener("pointerup", () => {
    if (!arrasteCaminho) return;
    arrasteCaminho.janela.classList.remove("arrastando");
    arrasteCaminho = null;
    setTimeout(() => (arrastou = false), 0); // o clique que encerra o arraste não abre a ficha
  });

  // Trackpad na horizontal troca de obra; a rolagem vertical continua rolando a página
  let travado = false;
  el.museu.addEventListener("wheel", (e) => {
    if (!e.target.closest(".trilho-janela")) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    e.preventDefault();
    if (travado) return;
    travado = true;
    mostrar(indiceDe(e.target), posicoes[indiceDe(e.target)] + Math.sign(e.deltaX));
    setTimeout(() => (travado = false), 650);
  }, { passive: false });

  // Teclado: ← → navegam na sala que está na tela
  addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || e.target.matches("input, textarea")) return;
    if (e.key === "ArrowRight") mostrar(atual, posicoes[atual] + 1);
    else if (e.key === "ArrowLeft") mostrar(atual, posicoes[atual] - 1);
  });

  const centralizarTodas = () => secoes.forEach((_, i) => centralizar(i));
  el.museu.addEventListener("load", (e) => { if (e.target.closest?.(".parede")) centralizar(indiceDe(e.target)); }, true);
  addEventListener("resize", centralizarTodas);
  celular.addEventListener("change", centralizarTodas); // girar o celular / trocar de layout
  document.fonts?.ready.then(centralizarTodas);

  const desenhada = new Set();
  const salaLinha = secoes.find((_, i) => ehLinha(salas[i]));
  if (salaLinha) new IntersectionObserver((entradas) => entradas.forEach((en) => {
    const i = +en.target.dataset.sala;
    if (!en.isIntersecting || desenhada.has(i) || semMovimento) return;
    desenhada.add(i);
    const total = medidas[i]?.total || 0;
    parte(i, ".trilha-fundo").animate(
      [{ strokeDasharray: total, strokeDashoffset: total }, { strokeDasharray: total, strokeDashoffset: 0 }],
      { duration: 1800, easing: "cubic-bezier(0.4, 0, 0.2, 1)" });
    parte(i, ".caminho").querySelectorAll(".marco").forEach((m, j) =>
      m.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 250 + j * 90, easing: "ease-out", fill: "backwards" }));
  }), { threshold: 0.35 }).observe(salaLinha);

  secoes.forEach((_, i) => mostrar(i, 0));
  marcarAba();
  lerRota(false);
  pronto = true;
  if (location.hash) atualizarLink();
})();
