/*
  Dados da loja Ella G Moda Praia. Tudo que aparece no site sai daqui.
  Fonte: prints do Instagram @useellag (grade de posts e os destaques
  "vocês" e "macaquinho") mandados em 20/12/2026. O servidor não consegue
  abrir o Instagram, então não vieram legendas: só o que aparece nas imagens.

  COM O PAINEL LIGADO (supabase-config.js preenchido), o site passa a ler
  os dados do banco, e quem muda as peças é o painel em /admin. Este arquivo
  vira só o ponto de partida e a reserva se o banco estiver fora do ar.

  ANTES DE PUBLICAR, confira com a loja (lista completa no LEIA-ME.md):
  - o único preço real é o do tube top (1 por R$ 49,90, 3 por R$ 129,90,
    escrito no post). Todos os outros estão marcados /* simulado *\/.
  - nomes das peças, cores e tamanhos foram deduzidos das fotos ("a confirmar").
  - a loja não mostrou WhatsApp nos prints: os botões levam ao Direct do Instagram.
  - cor sem foto própria usa a foto de várias cores da mesma peça ("foto só no ...").

  FOTOS: ficam em img/pecas/ e saem de instagram/useellag/recortar.py
  (miniaturas da grade ampliadas: trocar pelas originais da loja).
  ordemCores diz qual cor vem primeiro (o banco embaralha as chaves).

  combo: { qtd: 3, preco: 129.90 } = a cada 3 unidades da peça (cores
  misturadas), a sacola cobra o preço do combo. O painel não edita esse campo,
  mas guarda.
*/
window.LOJA = {
  nome: "Ella G",
  whatsapp: "",                       // não apareceu nos prints: sem número, os botões abrem o Direct
  instagram: "useellag",
  grupoVip: "",

  endereco: "",                       // os prints não mostram loja física
  mapa: "",

  inicio: {
    titulo: "Biquíni bom e bonito, em todas as cores do verão.",
    texto: "Cortininha, tomara que caia, top com aro e tube top em dezenas de cores. Escolha a peça, a cor e o tamanho, e feche o pedido com a gente no Direct.",
    foto: "img/abertura.jpg"
  },

  destaque: {
    peca: "tube-top",
    titulo: "Pause a tela e descubra a sua cor",
    texto: "O tube top sai por R$ 49,90, e três saem por R$ 129,90. Mistura as cores e monta o seu combo."
  },

  entregas: {
    app: "Você escolhe as peças aqui, manda o pedido e a gente confirma tudo pelo Direct: cores, tamanhos, pagamento e entrega.",
    correios: "Enviamos para todo o Brasil. Informe o CEP no pedido e mandamos o valor do frete pelo Direct.",   /* a confirmar */
    encomenda: "",
    trocas: [
      "Trocas em até 7 dias depois do recebimento.",                 /* a confirmar */
      "Por higiene, a calcinha do biquíni precisa voltar com o forro protetor.",   /* a confirmar */
      "Combine a troca antes pelo Direct."                           /* a confirmar */
    ]
  },

  colecoes: [],

  /* fotos da seção "Vocês" (posts com modelos e clientes) */
  girls: ["img/voces-1.jpg", "img/voces-2.jpg", "img/voces-3.jpg", "img/voces-4.jpg"],

  /* destaque "vocês": stories de clientes repostados pela loja */
  depoimentos: [
    { texto: "Se o biquíni é bom e bonito, só pode ser da Ella G.", quem: "Thamiris" },
    { texto: "Simplesmente apaixonada na minha compra de hoje.", quem: "Isabella" },
    { texto: "Motivação de hoje foi o look novo da Ella G.", quem: "Cliente, no treino" }
  ],

  tamanhos: ["P", "M", "G"],         /* a confirmar */
  medidas: [],

  categorias: [
    { id: "biquinis", nome: "Biquínis" },
    { id: "tops",     nome: "Tube tops e regatas" },
    { id: "fitness",  nome: "Fitness" }
  ],

  cores: {
    "rosa":        { nome: "Rosa",          hex: "#F4A3C0" },
    "pink":        { nome: "Pink",          hex: "#E0367A" },
    "vinho":       { nome: "Vinho",         hex: "#7A1F35" },
    "vermelho":    { nome: "Vermelho",      hex: "#D8262E" },
    "laranja":     { nome: "Laranja",       hex: "#F27420" },
    "amarelo":     { nome: "Amarelo",       hex: "#F5C842" },
    "amarelo-claro": { nome: "Amarelo claro", hex: "#F3E7A8" },
    "verde":       { nome: "Verde",         hex: "#1F8A55" },
    "oliva":       { nome: "Verde oliva",   hex: "#8A8F3A" },
    "azul-claro":  { nome: "Azul claro",    hex: "#9ED0EC" },
    "azul-royal":  { nome: "Azul royal",    hex: "#1F4FD1" },
    "marinho":     { nome: "Marinho",       hex: "#1E2A4A" },
    "roxo":        { nome: "Roxo",          hex: "#8E2A8F" },
    "marrom":      { nome: "Marrom",        hex: "#5E3326" },
    "off-white":   { nome: "Off-white",     hex: "#F2ECDF" },
    "preto":       { nome: "Preto",         hex: "#1B1B1D" },
    "vichy-rosa":  { nome: "Vichy rosa",    hex: "#D65A9A" },
    "poa":         { nome: "Off-white com poá", hex: "#EFE6D8" },
    "dourado":     { nome: "Branco com dourado", hex: "#E8D3A2" },
    "estampado":   { nome: "Estampado",     hex: "#3C5BA8" },
    "brasil":      { nome: "Amarelo e verde", hex: "#F2B705" }
  },

  produtos: [
    {
      id: "tube-top", nome: "Tube top", categoria: "tops",
      preco: 49.90, promo: null, novo: true, colecao: "",
      combo: { qtd: 3, preco: 129.90 },   /* post "pause a tela e descubra a cor perfeita para você": 1 por 49,90, 3 por 129,90 */
      descricao: "O tube top que vai do biquíni ao jeans. Vem em um monte de cores: escolhe três e paga R$ 129,90.",
      detalhes: ["1 por R$ 49,90", "3 por R$ 129,90, cores misturadas", "Tamanho único"],   /* tamanho único a confirmar */
      tamanhos: ["Único"],
      ordemCores: ["rosa", "marrom", "roxo", "oliva", "preto", "azul-claro", "laranja", "vermelho"],
      /* foto só no rosa, marrom e roxo: as outras cores usam as fotos com várias */
      fotos: {
        "rosa":       ["img/pecas/tube-rosa-2.jpg", "img/pecas/tube-rosa-1.jpg"],
        "marrom":     ["img/pecas/tube-marrom-1.jpg"],
        "roxo":       ["img/pecas/tube-roxo-1.jpg"],
        "oliva":      ["img/pecas/tube-rosa-2.jpg"],
        "preto":      ["img/pecas/tube-rosa-2.jpg"],
        "azul-claro": ["img/pecas/tube-cores-1.jpg"],
        "laranja":    ["img/pecas/tube-cores-1.jpg"],
        "vermelho":   ["img/pecas/tube-cores-1.jpg"]
      }
    },
    {
      id: "bandeau-franzido", nome: "Biquíni tomara que caia franzido", categoria: "biquinis",   /* nome a confirmar */
      preco: 139.90, promo: null, novo: true, colecao: "",   /* simulado */
      descricao: "Top tomara que caia franzido com argolinha no centro e calcinha de amarrar. Sem marquinha de alça.",
      detalhes: ["Top tomara que caia com bojo franzido", "Calcinha de lacinho"],
      ordemCores: ["azul-claro", "pink", "amarelo", "rosa", "vinho", "verde", "marinho"],
      /* foto só no azul claro, pink e amarelo: as outras usam a foto com várias */
      fotos: {
        "azul-claro": ["img/pecas/bandeau-azul-claro-1.jpg", "img/pecas/bandeau-azul-claro-2.jpg"],
        "pink":       ["img/pecas/bandeau-pink-1.jpg", "img/pecas/bandeau-cores-1.jpg"],
        "amarelo":    ["img/pecas/bandeau-amarelo-1.jpg"],
        "rosa":       ["img/pecas/bandeau-cores-1.jpg"],
        "vinho":      ["img/pecas/bandeau-cores-1.jpg"],
        "verde":      ["img/pecas/bandeau-cores-1.jpg"],
        "marinho":    ["img/pecas/bandeau-cores-1.jpg"]
      }
    },
    {
      id: "vichy", nome: "Biquíni Vichy", categoria: "biquinis",
      preco: 149.90, promo: null, novo: true, colecao: "",   /* simulado */
      descricao: "O xadrezinho do verão em rosa. Vem com top cortininha ou top com aro, e calcinha fio.",
      detalhes: ["Estampa vichy", "Top cortininha ou com aro (escolha na mensagem)", "Calcinha fio"],   /* a confirmar */
      ordemCores: ["vichy-rosa"],
      fotos: { "vichy-rosa": ["img/pecas/vichy-rosa-1.jpg", "img/pecas/vichy-rosa-3.jpg", "img/pecas/vichy-rosa-2.jpg"] }
    },
    {
      id: "poa", nome: "Biquíni Poá", categoria: "biquinis",
      preco: 149.90, promo: null, novo: true, colecao: "",   /* simulado */
      descricao: "Bolinhas pretas no off-white, com top com aro ou cortininha e calcinha fio.",
      detalhes: ["Estampa poá", "Top com aro ou cortininha", "Calcinha fio"],   /* a confirmar */
      ordemCores: ["poa"],
      fotos: { "poa": ["img/pecas/poa-off-1.jpg"] }
    },
    {
      id: "top-aro", nome: "Biquíni top com aro", categoria: "biquinis",
      preco: 159.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Top com aro e bojo franzido, que segura e valoriza, com calcinha fio. Um dos queridinhos da loja.",
      detalhes: ["Top com aro", "Alças reguláveis", "Calcinha fio"],
      ordemCores: ["marrom", "preto", "azul-royal", "vinho", "vermelho", "verde", "marinho"],
      /* foto só no marrom, preto e azul royal: as outras usam a foto com várias */
      fotos: {
        "marrom":     ["img/pecas/aro-marrom-1.jpg", "img/pecas/aro-marrom-2.jpg"],
        "preto":      ["img/pecas/aro-preto-1.jpg"],
        "azul-royal": ["img/pecas/aro-azul-royal-1.jpg"],
        "vinho":      ["img/pecas/aro-cores-1.jpg"],
        "vermelho":   ["img/pecas/aro-cores-1.jpg"],
        "verde":      ["img/pecas/aro-cores-1.jpg"],
        "marinho":    ["img/pecas/aro-cores-1.jpg"]
      }
    },
    {
      id: "cortininha", nome: "Biquíni cortininha", categoria: "biquinis",
      preco: 129.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "O clássico: top cortininha de amarrar e calcinha de lacinho, pra ajustar do seu jeito.",
      detalhes: ["Top cortininha", "Calcinha de amarrar"],
      ordemCores: ["vinho", "marrom", "marinho", "pink", "azul-royal", "verde", "vermelho"],
      fotos: {
        "vinho":      ["img/pecas/cortininha-vinho-1.jpg", "img/pecas/cortininha-vinho-2.jpg"],
        "marrom":     ["img/pecas/cortininha-marrom-1.jpg", "img/pecas/cortininha-marrom-2.jpg"],
        "marinho":    ["img/pecas/cortininha-marinho-1.jpg"],
        "pink":       ["img/pecas/cortininha-cores-1.jpg"],
        "azul-royal": ["img/pecas/cortininha-cores-1.jpg"],
        "verde":      ["img/pecas/cortininha-cores-1.jpg"],
        "vermelho":   ["img/pecas/cortininha-cores-1.jpg"]
      }
    },
    {
      id: "texturizado-vivo", nome: "Biquíni texturizado com vivo", categoria: "biquinis",   /* nome a confirmar */
      preco: 159.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Tecido texturizado com acabamento de vivo em cor contrastante. Top com aro e calcinha fio.",
      detalhes: ["Tecido texturizado", "Vivo em cor contrastante", "Top com aro"],
      ordemCores: ["marrom", "oliva", "pink", "amarelo", "off-white"],
      fotos: {
        "marrom":    ["img/pecas/vivo-marrom-1.jpg"],
        "oliva":     ["img/pecas/vivo-oliva-1.jpg"],
        "pink":      ["img/pecas/vivo-cores-1.jpg"],
        "amarelo":   ["img/pecas/vivo-cores-1.jpg"],
        "off-white": ["img/pecas/vivo-cores-1.jpg"]
      }
    },
    {
      id: "brasil", nome: "Biquíni Brasil", categoria: "biquinis",
      preco: 159.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Top com aro amarelo com vivo verde, e calcinha verde. Pra torcer com estilo.",
      detalhes: ["Top com aro", "Vivo em contraste"],
      ordemCores: ["brasil"],
      fotos: { "brasil": ["img/pecas/brasil-1.jpg"] }
    },
    {
      id: "estampado", nome: "Biquíni estampado", categoria: "biquinis",
      preco: 149.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Estampas exclusivas em top com aro ou cortininha. A branca com dourado é de sol e conchinhas.",
      detalhes: ["Estampas variadas", "Top com aro ou cortininha"],
      ordemCores: ["dourado", "estampado"],
      fotos: {
        "dourado":   ["img/pecas/estampado-dourado-1.jpg"],
        "estampado": ["img/pecas/estampado-cores-1.jpg", "img/pecas/franzido-cores-1.jpg"]
      }
    },
    {
      id: "jacquard", nome: "Biquíni listrado texturizado", categoria: "biquinis",   /* nome a confirmar */
      preco: 149.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Listras em relevo, com top cortininha e alças finas de amarrar.",
      detalhes: ["Tecido com listras em relevo", "Top cortininha"],
      ordemCores: ["preto", "off-white"],
      fotos: {
        "preto":     ["img/pecas/jacquard-preto-1.jpg"],
        "off-white": ["img/pecas/jacquard-off-1.jpg"]
      }
    },
    {
      id: "canelado-lacinho", nome: "Biquíni canelado de lacinho", categoria: "biquinis",   /* nome a confirmar */
      preco: 129.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Canelado, com top cortininha e calcinha de amarrar. Cores vibrantes pra brilhar no sol.",
      detalhes: ["Tecido canelado", "Top cortininha", "Calcinha de amarrar"],
      ordemCores: ["vermelho", "laranja"],
      fotos: {
        "vermelho": ["img/pecas/canelado-vermelho-1.jpg"],
        "laranja":  ["img/pecas/canelado-vermelho-1.jpg"]
      }
    },
    {
      id: "top-argola", nome: "Biquíni top com argola", categoria: "biquinis",   /* nome a confirmar */
      preco: 139.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Top franzido com argola no centro, em doze cores. Escolha a sua e combine a calcinha.",
      detalhes: ["Top franzido com argola", "Alças finas"],
      ordemCores: ["marrom", "verde", "azul-royal", "laranja", "pink", "vermelho", "roxo"],
      /* uma foto com todas as cores */
      fotos: {
        "marrom":     ["img/pecas/argola-cores-1.jpg"],
        "verde":      ["img/pecas/argola-cores-1.jpg"],
        "azul-royal": ["img/pecas/argola-cores-1.jpg"],
        "laranja":    ["img/pecas/argola-cores-1.jpg"],
        "pink":       ["img/pecas/argola-cores-1.jpg"],
        "vermelho":   ["img/pecas/argola-cores-1.jpg"],
        "roxo":       ["img/pecas/argola-cores-1.jpg"]
      }
    },
    {
      id: "croche", nome: "Biquíni de crochê", categoria: "biquinis",
      preco: 169.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Cortininha de crochê marrom, com calcinha fio. Feito pra foto na areia.",
      detalhes: ["Crochê", "Top cortininha", "Calcinha fio"],
      ordemCores: ["marrom"],
      fotos: { "marrom": ["img/pecas/croche-marrom-1.jpg"] }
    },
    {
      id: "regata-brasil", nome: "Regata Brasil", categoria: "tops",   /* nome a confirmar */
      preco: 69.90, promo: null, novo: false, colecao: "",   /* simulado */
      descricao: "Regatinha de alça fina com a bandeirinha do Brasil bordada.",
      detalhes: ["Alça fina", "Bandeira do Brasil aplicada"],
      ordemCores: ["amarelo", "azul-royal", "verde"],
      fotos: {
        "amarelo":    ["img/pecas/regata-brasil-1.jpg"],
        "azul-royal": ["img/pecas/regata-brasil-1.jpg"],
        "verde":      ["img/pecas/regata-brasil-1.jpg"]
      }
    },
    {
      id: "macaquinho", nome: "Macaquinho fitness", categoria: "fitness",
      preco: 119.90, promo: null, novo: true, colecao: "",   /* simulado */
      descricao: "Macaquinho de alcinha, colado no corpo e confortável pro treino. Do destaque \"macaquinho\" da loja.",
      detalhes: ["Alças finas", "Short curto", "Tecido com elastano"],   /* tecido a confirmar */
      ordemCores: ["vinho", "marinho"],
      fotos: {
        "vinho":   ["img/pecas/macaquinho-vinho-1.jpg"],
        "marinho": ["img/pecas/macaquinho-marinho-1.jpg"]
      }
    }
  ]
};
