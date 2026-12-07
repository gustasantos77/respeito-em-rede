# Documentação — Respeito em Rede

> Registro completo de tudo o que foi construído, decidido e conversado neste projeto.
> Documento de trabalho da equipe. **Não publicado no site.**
> Última atualização: 04/12/2026.

---

## 1. Resumo do projeto

**Respeito em Rede** é um site educativo estático sobre igualdade de gênero e direitos das mulheres, criado como **Projeto de Extensão**. Publicado gratuitamente na internet.

| Item | Definição |
|---|---|
| Endereço no ar | https://gustasantos77.github.io/respeito-em-rede/ |
| Repositório | https://github.com/gustasantos77/respeito-em-rede |
| Tecnologia | HTML + CSS + JavaScript puros (site estático) |
| Idioma | Português do Brasil (pt-BR) |
| Público | Público geral, tom simples e educativo |
| Prazo | 2–3 dias |

### O que o projeto **não** tem (exigência do usuário)

- ❌ Login, senha ou cadastro
- ❌ Banco de dados
- ❌ Quiz ou painel administrativo
- ❌ Servidor próprio
- ❌ Mínimo possível de vulnerabilidades

### As páginas

| # | Arquivo | Título |
|---|---|---|
| 1 | `index.html` | Início |
| 2 | `igualdade-genero.html` | Igualdade de gênero |
| 3 | `direitos-mulheres.html` | Direitos das mulheres |
| 4 | `onde-buscar-ajuda.html` | Onde buscar ajuda |
| 5 | `recados.html` | Recados (mural + formulário) |

### Inventário de arquivos (19 publicados)

```
index.html  igualdade-genero.html  direitos-mulheres.html
onde-buscar-ajuda.html  recados.html  README.md  _headers
css/style.css  css/fonts.css
js/main.js
assets/hero.svg  assets/igualdade.svg  assets/direitos.svg
assets/ajuda.svg  assets/favicon.svg
assets/fonts/inter-latin.woff2  inter-latin-ext.woff2
assets/fonts/fraunces-latin.woff2  fraunces-latin-ext.woff2
```

---

## 2. Histórico de commits

| Hash | Mensagem | Conteúdo |
|---|---|---|
| `603b3a9` | Site educativo Respeito em Rede - Projeto de Extensao | Versão inicial completa |
| `d0a9645` | Segurança: CSP estrita, fontes auto-hospedadas, sem estilos inline, anti-frame-buster | Endurecimento de segurança |
| `0981895` | Corrige tel: no desktop - painel com numero e botao copiar | Correção dos links de telefone |
| `212dd59` | Página de recados com formulario FormSubmit, links no menu e cabecalhos _headers | Recados + formulário real + `_headers` |

Todos os commits estão **pushados** e o site no ar está na versão `212dd59`.

---

## 3. Segurança (o que foi feito e por quê)

O usuário pediu segurança duas vezes. O resultado:

### 3.1 Content Security Policy (CSP) em cada página

```http
Content-Security-Policy: default-src 'self'; base-uri 'self';
object-src 'none'; script-src 'self'; style-src 'self';
img-src 'self' data:; font-src 'self'; connect-src 'none';
form-action 'none'; frame-src 'none'; frame-ancestors 'none';
upgrade-insecure-requests
```

- Enviado por `<meta>` (GitHub Pages não permite personalizar cabeçalhos HTTP).
- **Nenhuma fonte externa** é permitida: se alguém injetar script/link malicioso, o navegador bloqueia.
- `frame-ancestors 'none'` + `upgrade-insecure-requests`.
- **Exceção única**: `recados.html` abre `connect-src` e `form-action` **apenas** para `https://formsubmit.co`. As outras 4 páginas continuam com `connect-src 'none'`.

### 3.2 Outras proteções no HTML

- `<meta name="referrer" content="no-referrer">` em todas as páginas → nenhum dado de navegação vaza.
- **Zero estilos inline** (`style=""`) — substituídos por classes utilitárias (`.mt-xs/.mt-sm/.mt-md/.mt-lg`, `.grid-spaced`, `.section-flush-top/bottom`).
- **Zero handlers inline** (`onclick=` etc.) — tudo em `js/main.js`.
- Um único `<h1>` por página.
- Sem `innerHTML`, `eval()`, `document.write`.

### 3.3 Fontes auto-hospedadas

- Google Fonts **removido** (era terceiro que recebia o IP de cada visitante).
- `css/fonts.css` + 4 arquivos `.woff2` locais (Inter e Fraunces).

### 3.4 Anti frame-buster

`js/main.js` verifica se a página está dentro de um iframe e, se estiver, tenta `top.location = self.location` (proteção contra clickjacking para navegadores que ignoram a CSP).

### 3.5 Cabeçalhos HTTP — arquivo `_headers` (novo, commit `212dd59`)

O GitHub Pages **não** envia cabeçalhos personalizados. Criamos o arquivo `_headers` que o **Cloudflare Pages** lê (no GitHub ele é inerte e não atrapalha):

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Permitted-Cross-Domain-Policies: none

/assets/*   Cache-Control: public, max-age=604800
/css/*      Cache-Control: public, max-age=86400
/js/*       Cache-Control: public, max-age=86400
```

> Atenção ao formato: **não usar comentários `#` dentro dos blocos** — o Cloudflare pode interpretar como nome de cabeçalho. O arquivo final está sem comentários internos (validado).

### 3.6 Correção dos links `tel:` (commit `0981895`)

- **Celular**: mantém a discagem nativa do aparelho.
- **Desktop**: abre painel modal com o número e botão **"Copiar número"**.
- Detecção por User-Agent (`ehCelular`), sem bibliotecas.
- Painel: fecha com `Esc`, prende `Tab` dentro (focus trap), devolve foco ao abrir, botão copiar usa `navigator.clipboard` com fallback por seleção de texto.
- Números cobertos: **190, 192, 100, 180** (8 ocorrências em `onde-buscar-ajuda.html` + 1 em `index.html`).

### 3.7 Números de emergência

Todos levam a algum lugar sensato (reclamação do usuário, já corrigido):
`190` (Polícia Militar), `192` (SAMU), `100` (Direitos Humanos), `180` (Central da Mulher).

**Ligue 180**: gratuito, 24h, sigiloso · WhatsApp (61) 9610-0180 · e-mail central180@mulheres.gov.br · Libras por videochamada.

### 3.8 Verificações automatizadas (todas passaram)

- Links internos quebrados → nenhum
- Tags equilibradas (`div/section/main/header/footer/nav/ul/li/form/...`)
- XML dos 5 SVGs válido
- UTF-8 íntegro
- CSP + referrer presentes em todas as páginas
- Sem `style=""`, sem handlers `on*`
- Classes usadas no HTML/JS existem no CSS
- `node --check` no `main.js` → OK
- Falso positivo conhecido: classe `hero-text` (wrapper estrutural do grid do hero — não precisa de estilo, comportamento intencional)

---

## 4. Página de Recados (o que mudou no commit `212dd59`)

### 4.1 Estrutura

1. **Como funciona** — 3 passos (`.steps`): nada é publicado automaticamente; a equipe lê e aprova.
2. **Formulário** — nome opcional (40 chars) + recado (10–800 chars), aviso "não escreva dados pessoais".
3. **Mural** — 3 recados de exemplo com selo **"exemplo"** (`.badge-exemplo`) — **falsos de propósito, devem ser trocados antes de considerar o mural real**.
4. Alerta de emergência + chamada para a página de ajuda.

### 4.2 Integração com FormSubmit

| Item | Valor |
|---|---|
| Endpoint AJAX | `https://formsubmit.co/ajax/gustavodossantoa7@gmail.com` |
| E-mail de destino | `gustavodossantoa7@gmail.com` (definido pelo usuário; pode ser trocado depois) |
| Envio | Via `fetch` + `URLSearchParams` — o visitante **não sai da página** |
| Resposta esperada | JSON `{"success":"true"}` |
| Fallback sem JS | POST tradicional para a `action` do formulário |

**Campos ocultos enviados:**

```html
<input type="hidden" name="_subject" value="Novo recado no site Respeito em Rede">
<input type="hidden" name="_captcha" value="false">
<input type="hidden" name="_template" value="table">
```

**Antispam:**
- Honeypot `_honey` (nome confirmado na documentação do FormSubmit) — invisível, robô preenche e é descartado em silêncio.
- reCAPTCHA **desativado de propósito**: ativá-lo exigiria carregar script do Google, quebrando a CSP e a política de zero terceiros.
- Validação mínima de 10 caracteres no cliente, com `aria-invalid` + mensagem em `aria-live`.
- O FormSubmit ainda aplica o filtro de spam dele por conta própria.

**CSP específica de `recados.html`:**

```
connect-src https://formsubmit.co
form-action https://formsubmit.co
```

As outras 4 páginas continuam com `connect-src 'none'; form-action 'none'`.

### 4.3 ⚠️ Status da ativação — FORMULÁRIO DESATIVADO (07/12/2026)

> **Atualização:** o FormSubmit passou a responder **HTTP 521** (servidor fora do ar) e o e-mail de ativação nunca chegou. Por decisão do usuário, o **formulário foi desativado do site** em 07/12/2026: links "Recados" removidos dos menus das 5 páginas e o formulário substituído por aviso de indisponibilidade. O `js/main.js` e o código do formulário permanecem no repositório, prontos para reativação quando o serviço voltar (será preciso reenviar a ativação e restaurar os links).

O FormSubmit trava o endereço até confirmação por e-mail.

- Disparei um envio de teste (via `curl` com cabeçalhos de web server) e a resposta foi:

  > *"This form needs Activation. We've sent you an email containing an 'Activate Form' link."*

- **Falta**: abrir `gustavodossantoa7@gmail.com`, localizar o e-mail do FormSubmit (confiar também na caixa de spam) e **clicar no link de ativação**.
- Sem ativação, todo envio retorna erro.
- Observação: um teste com `Origin: gustasantos77.github.io` retornou **HTTP 500** antes da ativação — retestar depois de ativar. Se persistir, verificar se o FormSubmit aceita origem do GitHub Pages.

### 4.4 Sobre a preocupação com e-mail lotando

Discussão com o usuário: "vai encher minha caixa?". Conclusão combinada:

- Criar **filtro/folder** no Gmail/Outlook com o assunto fixo → vai direto para "Respeito em Rede", não suja a caixa principal.
- Volume esperado de projeto de extensão: baixo (dezenas de mensagens no total).
- Não é risco de segurança — publicação é manual, spam não vira problema público.
- Se um dia crescer: migrar para **Formspree** (50 envios/mês grátis) mudando só a `action`. Site não muda.

---

## 5. Publicação e hospedagem

### 5.1 Situação atual

- **GitHub Pages** — no ar, funcionando. Endereço: `gustasantos77.github.io/respeito-em-rede`.
- Desvantagem apontada pelo usuário: **o endereço mostra o usuário do Git** (`gustasantos77`).

### 5.2 Alternativas avaliadas (gratuitas, escondem o usuário)

| Provedor | Endereço | Observação |
|---|---|---|
| GitHub Pages (atual) | `gustasantos77.github.io/respeito-em-rede` | Usuário visível; sem cabeçalhos customizados |
| **Netlify Drop** | `respeito-em-rede.netlify.app` | Arrasta a pasta, sem Git |
| **Cloudflare Pages** | `respeito-em-rede.pages.dev` | Suporta o `_headers` (cabeçalhos de segurança de verdade) |

### 5.3 Pacote pronto para o Cloudflare

- **Arquivo**: `C:\Users\gustavo.lima\AppData\Local\Temp\opencode\respeito-em-rede-cloudflare.zip`
- **Tamanho**: 296,8 KB · **19 arquivos** · sem a pasta `.git`
- Inclui: as 5 páginas, menu com "Recados", formulário ativo e o `_headers`.

**Passo a passo (em outra máquina):**

1. Criar conta grátis em dash.cloudflare.com
2. Workers & Pages → Create application → Get started → Drag and drop your files
3. Nome do projeto: `respeito-em-rede`
4. Arrastar o zip → Deploy site → endereço `respeito-em-rede.pages.dev`

**Alternativa via CLI:** `npx wrangler login` (abre o navegador) → `npx wrangler pages deploy`. Wrangler 4.171.0 já foi testado nesta máquina, mas **nenhuma conta Cloudflare está configurada** (nem `CLOUDFLARE_API_TOKEN`, nem `CLOUDFLARE_ACCOUNT_ID`).

> O `_headers` também pode ser aplicado ao Netlify (arquivo `_headers` é lido por ele também), mas só o Cloudflare envia HSTS/Permissions-Policy nativamente.

### 5.4 Decisão do usuário

**Manter o GitHub Pages como está por enquanto.** A migração para Cloudflare será tratada **outro dia**, de uma máquina que não seja a corporativa.

---

## 6. ⚠️ Notebook corporativo — investigação de segurança

### 6.1 Contexto

O usuário relatou: **na última vez que subiu um site pelo Vercel, o sistema da empresa apontou que dados estavam subindo.** Por isso perguntou se o Cloudflare causaria o mesmo problema.

### 6.2 O que foi encontrado nesta máquina

**Agentes ativos:**

| Serviço | Status | Função |
|---|---|---|
| Sophos Endpoint Defense Service | Rodando | Proteção de endpoint |
| Sophos Network Threat Protection | Rodando | Proteção de rede |
| Sophos MCS Agent | Rodando | Comunicação com o console corporativo |
| **Wazuh** (`WazuhSvc`) | Rodando | Coleta de logs, syscheck, conexões de rede |
| GLPI agent | Rodando | Inventário da máquina |
| Windows Defender Antivírus | Parado (substituído pelo Sophos) | — |

**Inspeção de TLS confirmada** — certificados na loja raiz:

```
O=Sophos, CN=Sophos Endpoint RSA Root   válido até 04/12/2031
O=Sophos, CN=Sophos Endpoint EC Root    válido até 04/12/2031
```

Esses certificados permitem ao Sophos **descriptografar e ler o conteúdo** do tráfego HTTPS da máquina — não só observar o destino.

**Outros indícios:**
- Proxy residual `192.168.108.54:8080` no registro do sistema (proxy corporativo).
- `ossec.conf` do Wazuh com acesso **negado** para o usuário → configurado e protegido pela TI.
- Não foi possível ler as regras de web filtering do Sophos (esperado — é gerenciado remotamente).

### 6.3 Por que o Vercel apontou

Não foi pelo conteúdo (site educativo é inofensivo). Foi o **padrão de comportamento**: notebook corporativo → envio em massa de arquivos → serviço de nuvem externo. Ferramenta de DLP detecta o volume saindo, independente do destino.

**Conclusão: o Cloudflare causaria o mesmo alerta.** `wrangler pages deploy` envia os mesmos arquivos do mesmo jeito. Trocar de provedor não muda nada — o que dispara é o ato de subir dados, não quem recebe.

### 6.4 Atividade de rede já gerada nesta sessão (transparência)

Antes de a questão ser levantada, já foram feitas:

- `git push` para o GitHub — **2 vezes** (commits `d0a9645`, `0981895`, depois `212dd59`)
- `curl` para `api.github.com`, `formsubmit.co`, `developers.cloudflare.com`, `formsubmit.co`
- `npx wrangler` → download do pacote npm

Não é possível verificar daqui se algum alerta foi gerado — esse painel é da TI.

### 6.5 Avaliação de risco

- **Risco de dados**: nenhum relevante. O que sobe é HTML/CSS/JS/SVG público — sem dado corporativo, sem credencial, sem dado pessoal de cliente.
- **Risco político/institucional**: usar notebook da empresa para projeto pessoal pode violar a política de uso aceitável e gera alerta que alguém da TI precisa investigar.

### 6.6 Opções apresentadas (por risco crescente)

| Opção | Risco |
|---|---|
| Não publicar daqui — manter local ou publicar de dispositivo pessoal | Nenhum novo alerta |
| Manter GitHub Pages atual (já no ar) | Já ocorrido |
| Arrastar o zip no painel do Cloudflare (sem CLI) | Menor que wrangler, mas ainda é upload do notebook |
| `wrangler login` + deploy | Maior: instala processo novo, OAuth, upload em massa |

### 6.7 Decisão final

> **"Vamos deixar do jeito que está, mas deixa tudo no ponto para caso eu vá subir pelo cloudflare em outra máquina."**

- Nenhum upload adicional deste notebook.
- Pacote do Cloudflare mantido pronto (seção 5.3).
- Pendências registradas na seção 7.

---

## 7. Pendências / próximos passos

| # | Pendência | Prioridade | Quando |
|---|---|---|---|
| 1 | **Reativar o formulário de recados**: quando o FormSubmit voltar (estava 521), reenviar o e-mail de ativação, clicar no link no `gustavodossantoa7@gmail.com` e restaurar os links/menus removidos em 07/12/2026 | 🔴 Alta — formulário está desativado no site | Quando o serviço voltar |
| 2 | Testar o formulário no site publicado (`recados.html`) após ativar | 🔴 Alta | Após nº 1 |
| 3 | Se der erro de origem (HTTP 500), investigar aceitação do GitHub Pages pelo FormSubmit | 🟡 Média | Após nº 2 |
| 4 | Trocar os **3 recados de exemplo** do mural por reais (ou remover) | 🟡 Média | Antes de divulgar |
| 5 | Definir filtro de e-mail para organizar os recados | 🟡 Média | Quando quiser |
| 6 | Migrar para Cloudflare Pages **de outra máquina** (zip pronto) | 🟡 Média | Outro dia, fora do notebook corporativo |
| 7 | Decidir se o GitHub Pages continua ativo depois da migração | 🟢 Baixa | Após nº 6 |
| 8 | Se o volume de e-mail crescer: migrar para Formspree (50/mês) | 🟢 Baixa | Se acontecer |
| 9 | Avaliar se o mural ganha mais funções (arquivo no repositório) | 🔵 Backlog | — |

---

## 8. Curiosidades e decisões técnicas registradas

- **Imagens**: geração por IA indisponível no ambiente → as 5 ilustrações SVG (`hero`, `igualdade`, `direitos`, `ajuda`, `favicon`) foram desenhadas à mão em SVG.
- **String misteriosa "teknodidaktika.es"**: apareceu em algum momento, foi **excluída** do site.
- **Numeração das seções do `css/style.css`**: 19 utilitários · 20 painel de discagem · 21 formulário/mural · 22 responsividade · 23 movimento reduzido · 24 impressão.
- **Credenciais**: token do GitHub em `/home/gustavolima/.git-credentials` (WSL) e `C:\Users\gustavo.lima\.git-credentials` (Windows). **Nunca exibido.** Usuário `gustasantos77`.
- **Ferramenta de push**: `git -c http.extraheader="AUTHORIZATION: basic ..."` com token extraído via `sed`, para não vazar no histórico.
- **Verificação do Pages**: `GET /repos/gustasantos77/respeito-em-rede/pages` com polling até status `built`.
- **Pré-visualização local**: `python3 -m http.server` + `curl` para smoke test; abertura no navegador via `Start-Process`. Não há ferramenta de screenshot neste ambiente.
- **`websearch`** estava quebrado (HTTP 402) — documentação consultada via `webfetch`/`curl`.

---

## 9. Comandos úteis

```bash
# Status do Pages
curl -H "Authorization: basic ..." \
  https://api.github.com/repos/gustasantos77/respeito-em-rede/pages

# Preview local
cd "/home/gustavolima/projeto extensao"
python3 -m http.server 8097 --bind 127.0.0.1

# Verificar site no ar
curl -s https://gustasantos77.github.io/respeito-em-rede/ | grep recados

# Testar sintaxe do JS
node --check js/main.js
```

---

*Fim da documentação. Atualizar este arquivo sempre que houver mudança relevante.*
