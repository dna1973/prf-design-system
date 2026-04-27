# CLAUDE.md

> Este arquivo instrui o Claude (Claude Code, Claude in Chrome, claude.ai) sobre
> as convenções deste projeto. Leia-o antes de propor alterações de UI, código ou documentação.

---

## 🎯 Sobre este projeto

**Nome**: <preencher>
**Owner**: Daniel Ávila — DIAD/CIP/PRF
**Stack**: <ex: React + Vite + TypeScript + Tailwind + shadcn/ui + Supabase>
**Categoria**: Sistema institucional da Polícia Rodoviária Federal

---

## 🎨 Design System: PRF Design System v1.0 (2026)

**Este projeto adota OBRIGATORIAMENTE o PRF Design System.** Toda decisão visual
deve respeitar os tokens institucionais. Não inventar cores, tipografia, espaçamentos.

### Cores institucionais (NÃO substituir)

```
Azul PRF       #000D4B  (Pantone 19-4027 TPX) — primária
Amarelo PRF    #FFC900  (Pantone 14-0852 TPX) — destaque/alerta
Branco/Gelo    #FFFFFF                        — neutra
```

Estes valores estão alinhados ao **Manual de Identidade Visual da PRF
(MIV 7.0)**, Caderno 05, pág. 189 e Caderno 09, pág. 287.

**Não usar** `blue-900`, `navy`, `#1e3a8a` ou qualquer aproximação. **Não usar**
amarelo como cor de fundo amplo (apenas destaque/alerta).

### Tipografia

Família única: **Fira Sans** (oficializada no MIV Caderno 02, pág. 74).
9 pesos disponíveis. Não substituir por Inter, Roboto, Arial ou afins.

### Acessibilidade

WCAG 2.1 AA é requisito não-negociável. Combinações proibidas:
- Branco sobre Amarelo PRF (1.54:1 — falha)
- Amarelo PRF sobre Branco (1.54:1 — falha)

Combinações válidas para texto:
- Branco sobre Azul PRF (18.12:1 ✓)
- Azul PRF sobre Branco (18.12:1 ✓)
- Amarelo PRF sobre Azul PRF (11.74:1 ✓)
- Azul PRF sobre Amarelo PRF (11.74:1 ✓)

### Arquivos canônicos do design system neste projeto

```
src/styles/
├── tokens.css           ← variáveis CSS de todas as cores, tipografia, etc.
├── globals.css          ← integração com shadcn/ui (HSL tokens)
└── fonts.css            ← @font-face do Fira Sans

tailwind.config.js       ← tokens mapeados como utilities Tailwind
```

**Fonte canônica (URLs raw para o Claude buscar via web_fetch):**

- Repo: https://github.com/Dna1973/prf-design-system
- Tokens CSS: https://raw.githubusercontent.com/Dna1973/prf-design-system/main/tokens.css
- Globals (shadcn): https://raw.githubusercontent.com/Dna1973/prf-design-system/main/globals.css
- Tailwind config: https://raw.githubusercontent.com/Dna1973/prf-design-system/main/tailwind.config.js
- Fonts: https://raw.githubusercontent.com/Dna1973/prf-design-system/main/fonts.css
- README: https://raw.githubusercontent.com/Dna1973/prf-design-system/main/README.md

---

## ✅ Convenções obrigatórias

### Cores em código

```tsx
// ❌ NUNCA
<div className="bg-blue-900 text-white">
<div style={{ backgroundColor: '#1e3a8a' }}>

// ✅ SEMPRE
<div className="bg-prf-azul text-white">
<div className="bg-azul-95 text-prf-azul">           {/* fundo sutil */}
<div className="bg-prf-amarelo text-prf-azul">       {/* destaque */}
```

### Botões

- 1 botão primário (Azul PRF) por tela. Múltiplos primários diluem hierarquia.
- Botão "amarelo" reservado para alertas/destaques institucionais.
- Botão destrutivo usa `--status-danger` (#B32020), não amarelo.

### Status

```
sucesso     #1F7A3A
atenção     #B26B00
erro        #B32020
informação  #1E4FB2
```

### Tema escuro

Quando aplicável (centros de comando, painéis 24×7), o Amarelo PRF assume
papel de cor primária; Azul PRF fica reservado a accent. Tokens já preparados
no `globals.css` via `[data-theme="dark"]`.

---

## 📚 Referências oficiais

- **MIV 7.0** (Manual de Identidade Visual da PRF) — `docs/MIV_7_22Nov_2024.pdf`
- **Caderno 10 — Interfaces Digitais** (proposta) — `docs/MIV-7.0-Caderno-10-Interfaces-Digitais.pdf`
- **Repositório do design system** — github.com/Dna1973/prf-design-system

---

## 🤖 Instruções para o Claude

Ao trabalhar neste projeto:

1. **Antes de qualquer alteração visual**, consulte os tokens em `src/styles/tokens.css`.
2. **Não introduza cores hardcoded** — sempre via token (`var(--prf-azul)` ou classe Tailwind `bg-prf-azul`).
3. **Não troque a tipografia.** Se algo não tem Fira Sans aplicada, é bug — corrija.
4. **Aplique acessibilidade WCAG 2.1 AA** automaticamente em qualquer combinação cromática proposta.
5. **Em PDFs gerados** (rvr, IMR, relatórios), use cabeçalho Azul PRF + régua amarela 4px como assinatura visual padrão.
6. **Em docx/pptx institucionais**, use Fira Sans (corpo) e Azul PRF como cor de títulos.

Se Daniel pedir algo que viole o design system (ex: "use um azul mais claro"),
**alerte antes de executar**: explique a vedação institucional e ofereça alternativas
dentro da escala auxiliar (`azul-40`, `azul-60` etc.). Só execute se ele confirmar.
