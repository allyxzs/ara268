// Página acessível: preto alto contraste, fontes grandes, botões enormes.
import { organizar, DEMO } from "./nucleo.ts";
export function pagina(): string {
  const r = organizar(DEMO);
  const cartoes = r.companhia.map((c) => `<article class="pessoa">
    <h3>${c.pessoa}</h3><p class="idade">${c.idade} anos</p>
    <p>Companhia: <strong>${c.melhor_par?.voluntario}</strong> · nota <strong>${c.melhor_par?.nota}/100</strong></p>
    <p>${c.melhor_par?.motivos.join("; ")}</p>
    <p>Aulas: ${c.aulas.join(" · ") || "nenhuma com vaga"}</p>
    <button class="grande" onclick="alert('Combinado registrado só neste aparelho.')">Quero participar</button>
  </article>`).join("");
  const lembretes = r.lembretes_proximos.map((l) => `<li>🔔 ${l}</li>`).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>ARA 268 · Idosos Conectados</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#000;color:#fff;font-family:system-ui,sans-serif;font-size:22px;line-height:1.55}
header{padding:32px 5vw 6px;display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.logo{width:84px;height:84px;border-radius:22px;background:#ffd400;color:#000;display:grid;place-items:center;font-size:36px;font-weight:900}
h1{margin:0;font-size:clamp(36px,5vw,56px);letter-spacing:.5px}
.sub{color:#ffd400;font-size:24px;margin:6px 0 0;font-weight:600}
nav{padding:18px 5vw;display:flex;gap:14px;flex-wrap:wrap}
nav span{padding:16px 28px;border-radius:999px;border:3px solid #fff;font-size:22px;font-weight:700}
nav span.on{background:#ffd400;color:#000;border-color:#ffd400}
.numeros{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;padding:8px 5vw}
.num{border:3px solid #fff;border-radius:26px;padding:22px;background:#111}
.num b{font-size:64px;color:#ffd400;display:block;line-height:1.05}
main{display:grid;grid-template-columns:2fr 1fr;gap:20px;padding:22px 5vw 44px}
@media(max-width:900px){main{grid-template-columns:1fr}}
.grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.pessoa{border:3px solid #ffd400;border-radius:28px;padding:24px;background:#111}
.pessoa h3{font-size:30px;margin:0}.idade{color:#ffd400;font-weight:800;font-size:24px}
.painel{border:3px solid #fff;border-radius:28px;padding:24px;margin-bottom:16px;background:#111}
.painel ul{font-size:24px;line-height:1.8;padding-left:24px}
button.grande{min-height:72px;width:100%;font-size:26px;font-weight:900;border-radius:999px;
border:0;background:#ffd400;color:#000;cursor:pointer;padding:16px 28px;margin-top:12px}
button.fonte{min-height:72px;font-size:28px;font-weight:900;border-radius:999px;border:3px solid #ffd400;
background:#000;color:#ffd400;cursor:pointer;padding:14px 34px}
pre{white-space:pre-wrap;color:#ffd400;font-size:22px}
:focus-visible{outline:5px solid #ffd400;outline-offset:3px}
</style></head><body>
<header><div class="logo">268</div><div><h1>Idosos Conectados</h1>
<p class="sub">Tecnologia e companhia para a terceira idade — letras grandes, sem pressa.</p></div>
<button class="fonte" onclick="aumentar()" aria-label="Aumentar o tamanho das letras">A+ letras maiores</button></header>
<nav><span class="on">Companhia</span><span>Aulas de tecnologia</span><span>Lembretes</span><span>Voluntários</span></nav>
<section class="numeros">
<div class="num"><b>4</b>pessoas participando</div>
<div class="num"><b>3</b>voluntários</div>
<div class="num"><b>4</b>aulas, do zero ao avançado</div>
<div class="num"><b>22px+</b>fonte mínima, botões de 72px</div></section>
<main><section><h2 style="font-size:36px">Companhia e aulas para cada pessoa</h2><div class="grade">${cartoes}</div></section>
<aside><div class="painel"><h2 style="font-size:32px">Lembretes próximos</h2><ul>${lembretes}</ul>
<button class="grande" onclick="rodar()">Ver o resumo</button><pre id="saida"></pre></div></aside></main>
<script>
let extra=0;
function aumentar(){extra+=4;document.body.style.fontSize=(22+extra)+'px';}
async function rodar(){const r=await fetch('/api/demo');const j=await r.json();
document.getElementById('saida').textContent=j.companhia.length+' pares de companhia · '+j.lembretes_proximos.length+' lembretes próximos';}
</script></body></html>`;
}
