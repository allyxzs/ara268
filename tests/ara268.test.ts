import { test } from "node:test";
import assert from "node:assert/strict";
import { parear, aulasRecomendadas, organizar, demo, graficoSvg, mascarar, DEMO } from "../src/nucleo.ts";
import { pagina } from "../src/pagina.ts";
import { criarServidor } from "../src/servidor.ts";

test("pareamento bom passa de 65", () => {
  assert.ok(parear(DEMO.idosos[0], DEMO.voluntarios[0]).nota >= 65);
});
test("sem horário em comum derruba a nota", () => {
  const semHorario = parear(DEMO.idosos[0], DEMO.voluntarios[1]).nota;
  const comHorario = parear(DEMO.idosos[0], DEMO.voluntarios[0]).nota;
  assert.ok(semHorario < comHorario);
});
test("aulas no nível certo e com vaga", () => {
  const aulas = aulasRecomendadas(DEMO.idosos[0], DEMO.aulas);
  assert.ok(aulas.some((a) => a.includes("Primeiros toques")));
  assert.ok(!aulas.some((a) => a.includes("Banco")));
});
test("lembretes só até 3 dias", () => {
  assert.equal(organizar(DEMO).lembretes_proximos.length, 2);
});
test("mascara segredo", () => {
  assert.ok(!demo().includes("segredo-que-nao-deve-vazar"));
  assert.ok(mascarar("token: abc").includes("••••"));
});
test("demo e gráfico determinísticos", () => {
  assert.equal(demo(), demo()); assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Dona Cida"));
});
test("organizar inválido falha", () => {
  assert.throws(() => organizar({ idosos: [], voluntarios: [], aulas: [], lembretes: [] }));
});
test("página acessível: fonte grande e botão enorme", () => {
  const html = pagina();
  assert.ok(html.includes("font-size:22px"));
  assert.ok(html.includes("min-height:72px"));
  assert.ok(html.includes("A+ letras maiores"));
});
test("servidor health/demo/POST/página", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara268", porta: 2680 });
    const demoJson = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json();
    assert.equal(demoJson.companhia.length, 4);
    const html = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(html.includes("Idosos Conectados"));
    const post = await (await fetch(`http://127.0.0.1:${porta}/api/organizar`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEMO) })).json();
    assert.equal(post.lembretes_proximos.length, 2);
  } finally { srv.close(); }
});
