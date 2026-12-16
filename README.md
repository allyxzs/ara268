<p align="center"><img src="assets/demo.gif" alt="Demonstração do ARA 268" width="820"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo ARA 268" width="96"></p>

# ARA 268 · Idosos Conectados

> Letras grandes, botões enormes e companhia de verdade.

Agente local e privado de tecnologia e companhia para a terceira idade: pareia cada pessoa com o voluntário mais compatível (interesses, horário, quem ensina), recomenda aulas no nível certo e com vaga, e organiza lembretes próximos — tudo numa interface de alto contraste, fontes grandes e botões enormes, com botão A+ para aumentar ainda mais.

## O que faz

- **Companhia pareada**: nota 0–100 com motivos (interesses, horário, ensino, prioridade).
- **Aulas no nível certo**: do primeiro toque no celular ao banco com cuidado, só com vaga.
- **Lembretes próximos**: até 3 dias, em letras grandes.
- **Acessibilidade de verdade**: preto/branco/amarelo, fonte mínima 22px, botões de 72px, foco visível e A+.

## Demonstração (saída real, determinística e offline)

```text
ARA 268 · Idosos Conectados — tecnologia e companhia (referência 2026-12-16)
  companhia e ensino (melhor par por pessoa):
    💛 Dona Cida (fictícia), 78 anos → Marina (fictícia) · nota 88/100 (interesses em comum: música; horário em comum: manhã; voluntário ensina: celular, videochamada; companhia prioritária)
       aulas no nível certo: Primeiros toques no celular (nível 0, 5 vaga(s)) · Videochamada com a família (nível 1, 6 vaga(s))
    💛 Seu Jorge (fictício), 82 anos → Rui (fictício) · nota 88/100 (interesses em comum: futebol; horário em comum: tarde; voluntário ensina: celular; companhia prioritária)
       aulas no nível certo: Videochamada com a família (nível 1, 6 vaga(s)) · Fotos e mensagens com segurança (nível 2, 5 vaga(s))
    💛 Seu Antônio (fictício), 85 anos → Rui (fictício) · nota 88/100 (interesses em comum: xadrez; horário em comum: tarde; voluntário ensina: celular; companhia prioritária)
       aulas no nível certo: Primeiros toques no celular (nível 0, 5 vaga(s)) · Videochamada com a família (nível 1, 6 vaga(s))
    💛 Dona Rosa (fictícia), 71 anos → Marina (fictícia) · nota 81/100 (interesses em comum: culinária, música; horário em comum: manhã)
       aulas no nível certo: Fotos e mensagens com segurança (nível 2, 5 vaga(s)) · Banco no celular (com cuidado) (nível 3, 6 vaga(s))
  lembretes em letras grandes (até 3 dias):
    🔔 Dona Cida (fictícia): aula de celular no centro comunitário (aula, em 1 dia(s))
    🔔 Seu Jorge (fictício): videochamada com o neto (família, em 2 dia(s))
  acessibilidade: fonte 22px, botões de 72px, contraste alto, botão A+
  observação (mascarada): encontro quinta 10h; token: ••••
```

<p align="center"><img src="assets/print.png" alt="Interface do ARA 268" width="820"></p>

<p align="center"><img src="assets/grafico.svg" alt="Gráfico gerado pelo ARA 268" width="720"></p>

## Como rodar

```bash
./bin/ara268 demo        # demonstração offline com dados fictícios
./bin/ara268 serve       # interface em http://127.0.0.1:2680
make test                  # testes
make check                 # testes + gráfico byte a byte + exemplo
```

## API local (só 127.0.0.1:2680)

- `GET /api/health` → `{"ok":true,"agente":"ara268","porta":2680}`
- `GET /api/demo` → organização da demonstração
- `POST /api/organizar` → corpo JSON como `exemplo/comunidade.json`
- CLI: `./bin/ara268 organizar exemplo/comunidade.json`

## Privacidade

Local e privado: roda só na sua máquina, sem rede externa, sem CDN, sem
telemetria e sem dependências além da biblioteca padrão. Comunicação externa
só aconteceria com endereço/credencial que você mesmo indicar — por padrão
tudo é simulação local determinística, e segredos que aparecerem na entrada
são mascarados na saída, nunca ecoados por inteiro.

> Ressalva: companhia e aulas apoiam a rede de apoio — não substituem família, cuidadores nem acompanhamento de saúde.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
