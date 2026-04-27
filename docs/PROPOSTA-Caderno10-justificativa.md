# Proposta de Caderno 10 — Interfaces Digitais
## Análise estrutural do MIV 7.0 e justificativa do novo capítulo

---

## 1. Análise do MIV 7.0 vigente

O Manual de Identidade Visual da PRF, em sua 7ª Edição (22/11/2024), está estruturado em **9 cadernos** que cobrem a corporação em sua dimensão **física**: emblema impresso, viaturas, fachadas, papelaria, uniformes. A síntese do escopo:

| Caderno | Escopo | Foco |
|---|---|---|
| 01 | Símbolos Nacionais | Bandeira, Armas (legislação) |
| 02 | Símbolos Institucionais | Emblema PRF, Logotipo, Bandeira PRF, Hino, 191, **Tipografia auxiliar (Fira Sans)** |
| 03 | Outros Símbolos | Mercosul |
| 04 | Frota | Viaturas, motos, helicópteros, avião |
| 05 | Edificações | Tintas Coral, **Padrão Cromático** (Pantone TPX), sinalização |
| 06 | Papelaria | Impressos institucionais |
| 07 | Uniformes | Operacional, esportivo, instrucional |
| 08 | UNIPRF | Assinatura própria, padrão cromático secundário |

**Constatação**: o manual é integralmente **analógico-first**. Não há, em suas 293 páginas, uma única página dedicada a interfaces digitais — sistemas internos, painéis operacionais, dashboards, portais, aplicativos. As cores são definidas em CMYK e Pantone TPX (foco em impressão), com hex genérico como anexo. A tipografia oficializada (Fira Sans) é tratada apenas em sua função de assinatura, não como sistema tipográfico modular para UI.

## 2. A lacuna

A PRF opera, hoje, dezenas de sistemas digitais (SIGI, SIMP, MPA digital, intranet, portais públicos). Cada um foi desenvolvido sem padrão visual unificado, gerando:

- **Diluição da identidade institucional**: cada sistema escolhe seu próprio azul, cada portal define sua própria tipografia.
- **Risco de não-conformidade legal**: sistemas digitais de órgãos federais devem atender à WCAG 2.1 AA (Lei Brasileira de Inclusão, Decreto 9.094/2017, eMAG). Sem norma corporativa, o cumprimento fica a cargo de cada equipe.
- **Custo de retrabalho**: cada novo sistema reinventa botões, formulários, tabelas, paletas.
- **Impossibilidade de padronizar editais**: contratações de software não têm referência técnica para exigir padrão visual.

## 3. Solução proposta — Caderno 10 · Interfaces Digitais

Novo caderno, encaixado **após o atual Caderno 09 (UNIPRF)**, espelhando a estrutura visual dos demais cadernos. Não substitui nenhuma norma vigente — **estende** o padrão cromático e tipográfico já consolidado para o universo digital.

### Onde se encaixa: opção A (recomendada)

**Novo Caderno 10**, ao final, depois de UNIPRF.
- Mantém numeração 01–09 intacta.
- Respeita lógica "do físico ao digital".
- Abre espaço para futuros padrões (apps, redes sociais, kit de mídia digital).

### Conteúdo do caderno proposto (14 páginas A4 paisagem)

| Pág. | Seção | Conteúdo |
|---|---|---|
| 1 | Abertura | Capa do caderno, idêntica em estilo aos cadernos 01–09 |
| 2 | Apresentação | Escopo, relação com Cadernos anteriores, advertência |
| 3 | Princípios | Cinco princípios fundamentais do design system |
| 4 | Padrão Cromático | Os 3 chips cromáticos oficiais com CMYK/RGB/HSB/L*a*b*/Pantone/Hex — **idênticos aos da pág. 189 do Caderno 05** |
| 5 | Escalas Auxiliares (Azul) | 9 tonalidades derivadas, exclusivas para UI digital |
| 6 | Escalas Auxiliares (Amarelo) | 6 tonalidades derivadas |
| 7 | Cores de Status | 4 cores funcionais (sucesso, atenção, erro, informação) |
| 8 | Tipografia em Interfaces | Escala modular base 16, 8 níveis hierárquicos — referencia Caderno 02 pág. 74 |
| 9 | Acessibilidade Cromática | Tabela WCAG 2.1 AA, combinações autorizadas e proibidas, exigência de relatório |
| 10 | Temas e Densidade | Tema claro (padrão), tema escuro (variação), 3 densidades |
| 11 | Componentes de Interface | Variações canônicas de botão, regra "1 primário por tela" |
| 12 | Usos Proibidos | 10 práticas vedadas com justificativa técnica |
| 13 | Biblioteca Técnica | 6 formatos canônicos (CSS, Tailwind, shadcn, JSX, fontes, logos) |
| 14 | Atualização e versionamento | Política de versionamento, processo de evolução via SEI/CGCOM |

## 4. Aderência ao MIV vigente — pontos de validação

O caderno proposto **respeita rigorosamente** o que já está oficializado:

1. **Cores oficiais idênticas**. Os hex listados (#000D4B, #FFC900, #FFFFFF) **batem com os valores oficiais da pág. 189 do Caderno 05**. Nada novo, nada divergente.
2. **Tipografia já oficializada**. Fira Sans foi convencionada como tipografia secundária institucional pela própria PRF (Caderno 02, pág. 74). O caderno proposto apenas **estende** seu uso para UI digital, sistematizando pesos e escala.
3. **Nada substitui**. Os Cadernos 01 a 09 permanecem soberanos para seus respectivos escopos. O Caderno 10 aplica-se exclusivamente a interfaces digitais (advertência explícita na pág. 2).
4. **Pantone também TPX**. Mesmas referências Pantone (19-4027 TPX, 14-0852 TPX) já oficializadas no Caderno 05.

## 5. Encaminhamento sugerido

Para incorporação formal:

1. **Validação técnica** pela CGCOM (Coordenação de Comunicação Institucional) — verificação de consistência cromática e tipográfica.
2. **Validação técnica complementar** pela DTIC — verificação da exequibilidade dos tokens em sistemas existentes.
3. **Portaria do Diretor-Geral** instituindo o Caderno 10 como anexo oficial do MIV 7.0, com prazo de adequação para sistemas existentes (sugestão: 18 meses).
4. **Disponibilização da biblioteca técnica** em repositório oficial da PRF (intranet, GitHub corporativo ou equivalente), acessível a desenvolvedores internos e fornecedores contratados.

## 6. Entregáveis deste arquivo

- `MIV-7.0-Caderno-10-Interfaces-Digitais.docx` — caderno em formato editável, A4 paisagem, espelhando o estilo visual dos cadernos vigentes.
- `MIV-7.0-Caderno-10-Interfaces-Digitais.pdf` — versão para apresentação e revisão.
- Pacote técnico complementar (já entregue separadamente): `tokens.css`, `globals.css`, `tailwind.config.js`, `fonts.css`.

---

*Documento de uso interno — proposta para apreciação da Coordenação de Comunicação Institucional.*
