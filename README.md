# Respeito em Rede

Site educativo gratuito sobre **igualdade de gênero, respeito e direitos das mulheres** — Projeto de Extensão.

Sem cadastro, sem login, sem banco de dados: o visitante entra e o conteúdo já está disponível.

## Seções

1. **Início** (`index.html`) — apresentação do site, finalidade educativa e destaque dos canais de ajuda.
2. **Igualdade de gênero** (`igualdade-genero.html`) — conceitos de sexo e gênero, respeito, preconceito × discriminação, estereótipos e como combater a discriminação no dia a dia.
3. **Direitos das mulheres** (`direitos-mulheres.html`) — Constituição, Lei Maria da Penha (as 6 formas de violência), medidas protetivas, feminicídio, igualdade salarial e políticas públicas.
4. **Onde buscar ajuda** (`onde-buscar-ajuda.html`) — Ligue 180, 190, 192, 100, passo a passo para registrar ocorrência e pedir medida protetiva, rede de serviços e orientações para quem conhece uma vítima.

## Estrutura

```
.
├── index.html
├── igualdade-genero.html
├── direitos-mulheres.html
├── onde-buscar-ajuda.html
├── css/
│   └── style.css          # design system completo (variáveis, componentes, responsivo)
├── js/
│   └── main.js            # apenas menu móvel e ano do rodapé
├── assets/
│   ├── hero.svg           # ilustração da página inicial
│   ├── igualdade.svg      # ilustração da seção de igualdade
│   ├── direitos.svg       # ilustração da seção de direitos
│   ├── ajuda.svg          # ilustração da seção de ajuda
│   └── favicon.svg
└── README.md
```

## Como visualizar

Basta abrir `index.html` em qualquer navegador (duplo clique). Não é preciso instalar nada, não há build nem dependências além das fontes do Google Fonts.

Para publicar gratuitamente, suba a pasta em qualquer hospedagem estática:

- **GitHub Pages** — publique a pasta em um repositório e ative Pages.
- **Netlify** — arraste a pasta em [app.netlify.com/drop](https://app.netlify.com/drop).
- **Cloudflare Pages**, **Vercel** ou **InfinityFree** também funcionam.

## Decisões de projeto

- **100 % estático** — HTML + CSS + JavaScript mínimo. Nenhum dado do visitante é coletado.
- **Acessibilidade** — link de pular para o conteúdo, navegação por teclado, `aria-current` na página ativa, textos alternativos nas imagens, contraste alto e suporte a `prefers-reduced-motion`.
- **Responsivo** — menu hambúrguinho abaixo de 760 px e layout adaptado até celulares pequenos.
- **Ilustrações próprias** — os 4 SVGs foram desenhados para o projeto (leves e sem direitos autorais).
- **Conteúdo verificado** — informações legais conferidas nas fontes oficiais (Planalto e gov.br) em dezembro de 2026.

## Fontes oficiais utilizadas

- [Lei Maria da Penha — Lei nº 11.340/2006](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm)
- [Constituição Federal](https://www.planalto.gov.br/ccivil_03/Constituicao/Constituicao.htm)
- [Ministério das Mulheres](https://www.gov.br/mulheres/pt-br)
- [Ligue 180 — Central de Atendimento à Mulher](https://www.gov.br/mulheres/pt-br/canais_atendimento/ligue-180)

## Contatos de emergência

| Canal | Uso |
| --- | --- |
| **190** | Emergência / risco imediato (Polícia Militar) |
| **192** | Ambulância (SAMU) |
| **180** | Ligue 180 — Central de Atendimento à Mulher (24 h, gratuito, sigiloso) |
| **100** | Direitos Humanos |
