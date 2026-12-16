// Servidor local 127.0.0.1:2680 (node:http, zero dependências).
import { createServer } from "node:http";
import { organizar, DEMO, PORTA, mascarar } from "./nucleo.ts";
import { pagina } from "./pagina.ts";
export function criarServidor() {
  return createServer((req, res) => {
    const enviar = (codigo: number, corpo: string, tipo = "application/json; charset=utf-8") => {
      res.writeHead(codigo, { "Content-Type": tipo }); res.end(corpo);
    };
    if (req.method === "GET" && req.url === "/") return enviar(200, pagina(), "text/html; charset=utf-8");
    if (req.method === "GET" && req.url === "/api/health")
      return enviar(200, JSON.stringify({ ok: true, agente: "ara268", porta: PORTA }));
    if (req.method === "GET" && req.url === "/api/demo")
      return enviar(200, JSON.stringify(organizar(DEMO)));
    if (req.method === "POST" && req.url === "/api/organizar") {
      let corpo = "";
      req.on("data", (p) => { corpo += p; });
      req.on("end", () => {
        try { enviar(200, JSON.stringify(organizar(JSON.parse(corpo || "{}")))); }
        catch (e) { enviar(400, JSON.stringify({ erro: mascarar(String(e)) })); }
      });
      return;
    }
    enviar(404, JSON.stringify({ erro: "rota não encontrada" }));
  });
}
export function serve(porta: number = PORTA) {
  criarServidor().listen(porta, "127.0.0.1", () =>
    console.log(`ARA 268 em http://127.0.0.1:${porta} (Ctrl+C para sair)`));
}
