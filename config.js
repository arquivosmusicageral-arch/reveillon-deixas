// ============================================
// CONFIGURAÇÃO - Réveillon da Paz - Deixas
// ============================================

const SUPABASE_URL = "https://roqlubexsgcpjrrtjqwx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_sKSQx5Gx-nvMKk7dxZ_1Nw_d2v5cCWd";

// PIN simples para acessar o painel de controle
const PAINEL_PIN = "1234";

// Nomes exibidos para cada apresentador (edite como quiser)
const NOME_APRESENTADOR_1 = "RAPHAEL";
const NOME_APRESENTADOR_2 = "DELNI";

// Cores de cada "autor" da fala — mesma paleta usada no Halleluya
const CORES = {
  ap1: { bg: "#20fa18", label: NOME_APRESENTADOR_1 },   // verde
  ap2: { bg: "#ff3299", label: NOME_APRESENTADOR_2 },   // rosa
  aviso: { bg: "#e9da0e", label: "Todos" }        // amarelo
};
