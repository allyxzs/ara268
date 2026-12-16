// ARA 268 · Idosos Conectados — tecnologia e companhia p/ a terceira idade (local/privado).
export const VERSAO = "1.0.0";
export const PORTA = 2680;

export interface Idoso { nome: string; idade: number; interesses: string[]; nivel_tech: number;
  horarios: string[]; precisa_companhia: boolean }
export interface Voluntario { nome: string; interesses: string[]; horarios: string[]; ensina: string[] }
export interface Aula { tema: string; nivel: number; vagas: number; inscritos: string[] }
export interface Lembrete { pessoa: string; texto: string; em_dias: number; tipo: string }
export interface Entrada { idosos: Idoso[]; voluntarios: Voluntario[]; aulas: Aula[];
  lembretes: Lembrete[]; observacao?: string }

export function mascarar(texto: string): string {
  return String(texto).replace(/(token|senha|secret|api[_-]?key)\s*[:=]\s*\S+/gi, "$1: ••••");
}
const comum = (a: string[], b: string[]): string[] =>
  a.filter((x) => b.some((y) => y.toLowerCase() === x.toLowerCase()));

// Nota 0..100 do pareamento de companhia/ensino entre idoso e voluntário.
export function parear(i: Idoso, v: Voluntario): { nota: number; motivos: string[] } {
  let nota = 20; const motivos: string[] = [];
  const interesses = comum(i.interesses, v.interesses);
  nota += interesses.length * 18;
  if (interesses.length) motivos.push("interesses em comum: " + interesses.join(", "));
  const horarios = comum(i.horarios, v.horarios);
  if (horarios.length) { nota += 25; motivos.push("horário em comum: " + horarios.join(", ")); }
  else { nota -= 20; motivos.push("sem horário em comum"); }
  if (i.nivel_tech <= 1 && v.ensina.length) { nota += 15; motivos.push("voluntário ensina: " + v.ensina.join(", ")); }
  if (i.precisa_companhia) { nota += 10; motivos.push("companhia prioritária"); }
  return { nota: Math.max(0, Math.min(100, nota)), motivos };
}

// Aulas no nível certo (atual ou um acima) e com vaga.
export function aulasRecomendadas(i: Idoso, aulas: Aula[]): string[] {
  return aulas
    .filter((a) => (a.nivel === i.nivel_tech || a.nivel === i.nivel_tech + 1) && a.inscritos.length < a.vagas)
    .map((a) => `${a.tema} (nível ${a.nivel}, ${a.vagas - a.inscritos.length} vaga(s))`);
}

export function organizar(e: Entrada) {
  if (!e.idosos?.length) throw new Error("informe ao menos uma pessoa idosa");
  const companhia = e.idosos.map((i) => {
    let melhor: { voluntario: string; nota: number; motivos: string[] } | null = null;
    for (const v of e.voluntarios ?? []) {
      const p = parear(i, v);
      if (!melhor || p.nota > melhor.nota) melhor = { voluntario: v.nome, nota: p.nota, motivos: p.motivos };
    }
    return { pessoa: i.nome, idade: i.idade, melhor_par: melhor,
      aulas: aulasRecomendadas(i, e.aulas ?? []) };
  }).sort((a, b) => (b.melhor_par?.nota ?? 0) - (a.melhor_par?.nota ?? 0));
  const lembretes = (e.lembretes ?? []).filter((l) => l.em_dias <= 3)
    .sort((a, b) => a.em_dias - b.em_dias)
    .map((l) => `${l.pessoa}: ${l.texto} (${l.tipo}, em ${l.em_dias} dia(s))`);
  return { companhia, lembretes_proximos: lembretes,
    acessibilidade: { fonte_base_px: 22, botao_min_px: 72, contraste: "preto/branco/amarelo (alto)",
      botao_aumentar_fonte: true },
    observacao: mascarar(e.observacao ?? "") };
}

export const DEMO: Entrada = {
  idosos: [
    { nome: "Dona Cida (fictícia)", idade: 78, interesses: ["música", "jardinagem"], nivel_tech: 0,
      horarios: ["manhã"], precisa_companhia: true },
    { nome: "Seu Jorge (fictício)", idade: 82, interesses: ["futebol", "notícias"], nivel_tech: 1,
      horarios: ["tarde"], precisa_companhia: true },
    { nome: "Dona Rosa (fictícia)", idade: 71, interesses: ["culinária", "música"], nivel_tech: 2,
      horarios: ["manhã", "tarde"], precisa_companhia: false },
    { nome: "Seu Antônio (fictício)", idade: 85, interesses: ["xadrez", "notícias"], nivel_tech: 0,
      horarios: ["tarde"], precisa_companhia: true },
  ],
  voluntarios: [
    { nome: "Marina (fictícia)", interesses: ["música", "culinária"], horarios: ["manhã"], ensina: ["celular", "videochamada"] },
    { nome: "Rui (fictício)", interesses: ["futebol", "xadrez"], horarios: ["tarde"], ensina: ["celular"] },
    { nome: "Lia (fictícia)", interesses: ["jardinagem", "notícias"], horarios: ["manhã", "tarde"], ensina: ["fotos", "mensagens"] },
  ],
  aulas: [
    { tema: "Primeiros toques no celular", nivel: 0, vagas: 8, inscritos: ["a", "b", "c"] },
    { tema: "Videochamada com a família", nivel: 1, vagas: 8, inscritos: ["a", "b"] },
    { tema: "Fotos e mensagens com segurança", nivel: 2, vagas: 6, inscritos: ["a"] },
    { tema: "Banco no celular (com cuidado)", nivel: 3, vagas: 6, inscritos: [] },
  ],
  lembretes: [
    { pessoa: "Dona Cida (fictícia)", texto: "aula de celular no centro comunitário", em_dias: 1, tipo: "aula" },
    { pessoa: "Seu Jorge (fictício)", texto: "videochamada com o neto", em_dias: 2, tipo: "família" },
    { pessoa: "Dona Rosa (fictícia)", texto: "renovar a carteirinha do clube", em_dias: 9, tipo: "documento" },
  ],
  observacao: "encontro quinta 10h; token: segredo-que-nao-deve-vazar",
};

export function demo(): string {
  const r = organizar(DEMO);
  const linhas = ["ARA 268 · Idosos Conectados — tecnologia e companhia (referência 2026-12-16)",
    "  companhia e ensino (melhor par por pessoa):"];
  for (const c of r.companhia) {
    linhas.push(`    💛 ${c.pessoa}, ${c.idade} anos → ${c.melhor_par?.voluntario} · nota ${c.melhor_par?.nota}/100 (${c.melhor_par?.motivos.join("; ")})`);
    linhas.push(`       aulas no nível certo: ${c.aulas.join(" · ") || "nenhuma com vaga"}`);
  }
  linhas.push("  lembretes em letras grandes (até 3 dias):");
  for (const l of r.lembretes_proximos) linhas.push("    🔔 " + l);
  linhas.push(`  acessibilidade: fonte ${r.acessibilidade.fonte_base_px}px, botões de ${r.acessibilidade.botao_min_px}px, contraste alto, botão A+`);
  linhas.push("  observação (mascarada): " + r.observacao);
  return linhas.join("\n") + "\n";
}

export function graficoSvg(): string {
  const r = organizar(DEMO);
  const barras = r.companhia.map((c, idx) => {
    const y = 64 + idx * 60; const w = Math.round(500 * (c.melhor_par?.nota ?? 0) / 100);
    return `<text x="24" y="${y + 16}" fill="#ffffff" font-size="17">${c.pessoa} → ${c.melhor_par?.voluntario}</text>` +
      `<rect x="24" y="${y + 24}" width="${w}" height="20" rx="10" fill="#ffd400"/>` +
      `<text x="${34 + w}" y="${y + 40}" fill="#ffd400" font-size="16">${c.melhor_par?.nota}/100</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 340"><rect width="720" height="340" fill="#000000"/>` +
    `<text x="24" y="42" fill="#ffffff" font-size="24" font-weight="bold">Nota do melhor par de companhia (demo)</text>${barras}</svg>\n`;
}
