// CLI do ARA 268.
import { readFileSync, writeFileSync } from "node:fs";
import { demo, graficoSvg, organizar, VERSAO, PORTA, mascarar } from "./nucleo.ts";
import { serve } from "./servidor.ts";
const [cmd = "demo", arg] = process.argv.slice(2);
try {
  if (cmd === "demo") process.stdout.write(demo());
  else if (cmd === "organizar") {
    if (!arg) { console.error("uso: ara268 organizar arquivo.json"); process.exit(2); }
    console.log(JSON.stringify(organizar(JSON.parse(readFileSync(arg, "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    if (arg) writeFileSync(arg, graficoSvg()); else process.stdout.write(graficoSvg());
  } else if (cmd === "serve") serve(arg ? Number(arg) : PORTA);
  else if (cmd === "--version" || cmd === "-V") console.log("ara268 " + VERSAO);
  else { console.error("uso: ara268 [demo|organizar arquivo.json|grafico [saida.svg]|serve [porta]|--version]"); process.exit(2); }
} catch (e) { console.error("erro: " + mascarar(String(e))); process.exit(1); }
