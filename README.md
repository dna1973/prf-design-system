# PRF Design System

> Sistema de design oficial da Polícia Rodoviária Federal — versão para interfaces digitais.
> Alinhado ao Manual de Identidade Visual (MIV 7.0).

**Versão:** v1.0 · 2026
**Mantenedor:** Daniel Ávila — DIAD/CIP/PRF
**Licença:** Uso interno PRF + parceiros institucionais autorizados

---

## 🎯 O que é

Um sistema de tokens cromáticos, tipográficos e componentes para construção de
interfaces digitais da PRF — sistemas internos, painéis operacionais, dashboards,
portais institucionais.

**Fontes de autoridade:**

- Manual de Identidade Visual da PRF (MIV 7.0, 22/11/2024)
- Caderno 10 — Interfaces Digitais (proposta institucional, 2026)

---

## 🎨 Cores institucionais

| Nome | Hex | Pantone TPX | Uso |
|---|---|---|---|
| Azul PRF | `#000D4B` | 19-4027 | Primária |
| Amarelo PRF | `#FFC900` | 14-0852 | Destaque/alerta |
| Branco/Gelo | `#FFFFFF` | — | Neutra |

Plus: escalas auxiliares (azul-10 a azul-95, amarelo-20 a amarelo-100) e cores
de status (sucesso/atenção/erro/informação) para uso exclusivo em UI digital.

## 🔤 Tipografia

**Fira Sans** — oficializada no MIV Caderno 02, pág. 74.
9 pesos (Thin a Black) com itálicos correspondentes. Licença OFL.

## ♿ Acessibilidade

WCAG 2.1 AA. Combinações de contraste documentadas. Branco/Amarelo (1.54:1) é
proibido para texto.

---

## 📦 Como usar

### Opção 1: Tailwind CSS

```bash
# 1. copie os arquivos pro seu projeto
curl -L https://github.com/Dna1973/prf-design-system/archive/main.tar.gz | tar xz
cp prf-design-system-main/{tokens.css,globals.css,tailwind.config.js,fonts.css} src/styles/
cp -r prf-design-system-main/assets/fonts src/assets/

# 2. importe no entry point (main.tsx ou app/layout.tsx)
import './styles/globals.css';

# 3. use as utilities
<button className="bg-prf-azul text-white hover:bg-azul-30">
  Salvar
</button>
```

### Opção 2: HTML/CSS puro

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="fonts.css">

<style>
  .meu-botao {
    background: var(--prf-azul);
    color: var(--prf-branco);
    font-family: var(--font-sans);
  }
</style>
```

### Opção 3: Como template Vite

```bash
gh repo create meu-projeto-prf --template Dna1973/avila-starter-prf --private --clone
cd meu-projeto-prf
npm install && npm run dev
```

(template `avila-starter-prf` já vem com o DS aplicado de fábrica)

---

## 📁 Conteúdo do repositório

```
.
├── tokens.css           # variáveis CSS — fonte primária dos tokens
├── globals.css          # tema shadcn/ui (HSL), tema dark, base styles
├── tailwind.config.js   # tokens mapeados como utilities Tailwind
├── fonts.css            # @font-face do Fira Sans
├── assets/
│   ├── fonts/           # Fira Sans .ttf (OFL)
│   ├── brasao-cmyk.png  # brasão oficial
│   └── logotipo-*.png   # variações azul/amarelo/branco
├── components/
│   ├── BrasaoPRF.tsx    # componente React do brasão
│   └── LogotipoPRF.tsx  # logotipo "PRF" em variações
├── docs/
│   ├── MIV-7.0.pdf                              # manual oficial
│   ├── Caderno-10-Interfaces-Digitais.pdf       # caderno proposto
│   └── PROPOSTA-Caderno10-justificativa.md      # análise estrutural
├── CLAUDE.md            # instruções pro Claude (modelo)
└── README.md            # este arquivo
```

---

## 🤖 Uso com Claude / IA

Este repositório inclui um **`CLAUDE.md` de referência** — copie-o para a raiz
de qualquer projeto novo PRF e o Claude vai automaticamente respeitar o DS ao
trabalhar no código.

Em chats novos do Claude, basta apontar para este repo:
> "Aplica o PRF Design System (github.com/Dna1973/prf-design-system) neste projeto"

O Claude busca o `tokens.css`, lê os valores, e aplica.

---

## 🚫 Vedações

1. **Não substituir** Azul PRF, Amarelo PRF ou Fira Sans.
2. **Não usar** Amarelo PRF como cor de fundo amplo de tela.
3. **Não combinar** texto Branco com fundo Amarelo PRF (ou inverso) — falha WCAG.
4. **Não distorcer** brasão; respeitar área de respiro de 1x.
5. **Não codificar informação exclusivamente por cor** — sempre acompanhada de texto/ícone.

Lista completa: ver `docs/Caderno-10-Interfaces-Digitais.pdf`, página 12.

---

## 📝 Versionamento

- **v1.x** — alterações em componentes ou tokens auxiliares.
- **v2.0+** — alterações em cores oficiais, tipografia ou princípios.

Toda alteração com prazo mínimo de 90 dias para adequação de sistemas existentes.

---

## 📞 Contato

Sugestões, dúvidas ou demandas técnicas: abrir issue neste repositório ou
processo SEI à CGCOM.
