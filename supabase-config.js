/*
  Ligação do site e do painel com o Supabase.
  Preencha com o "Project URL" e a chave "publishable" (ou "anon") do projeto.
  Passo a passo em ../ella-g-banco/LEIA-ME.md.

  "loja" é o nome desta loja dentro do banco. O mesmo projeto do Supabase
  pode guardar várias lojas; cada uma só lê e grava o que é dela.
  Não mude depois de ligar: os dados ficam guardados com esse nome.

  NUNCA coloque aqui a chave "secret" ou "service_role": este arquivo é público.

  Enquanto url e key estiverem vazios, o site usa as peças do loja.js e o
  painel abre só em modo de teste. (Em 20/12/2026 o banco compartilhado das
  lojas estava fora do ar, por isso ficaram vazios.)
*/
window.SUPABASE = {
  url: "",
  key: "",
  loja: "ella-g"
};
