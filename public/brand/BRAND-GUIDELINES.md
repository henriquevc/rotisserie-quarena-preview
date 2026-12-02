# Rotisserie Quarena — Guia Compacto de Identidade Visual

## 1. Conceito da Marca ("O Galo & A Cloche")
Evolução direta do mascote histórico da Rotisserie Quarena na Vila Zelina: o galo chef de chapéu branco passa a compor um selo circular aberto, apresentando a *cloche* (campânula de servir) dourada sobre a faixa carmim tradicional da casa, acompanhada de tipografia geométrica proprietária.

## 2. Paleta Oficial

| Cor | Papel | HEX | RGB | CMYK (aprox.) | Pantone (aprox.) |
|---|---|---|---|---|---|
| **Pinho Báltico** | Cor principal / estrutura | `#173127` | `23 49 39` | `76 31 62 72` | `5535 C` |
| **Linho de Rótulo** | Superfície clara / versão invertida | `#F6F1E6` | `246 241 230` | `3 4 10 0` | `Warm Gray 1 C` |
| **Lacre Carmim** | Faixa histórica / selo de ação | `#9E2424` | `158 36 36` | `22 92 86 24` | `1807 C` |
| **Âmbar Krupnikas** | Cloche / filetes de rótulo | `#C9832B` | `201 131 43` | `18 49 92 8` | `7564 C` |

*Nota para fundos escuros (`#173127`):* usar as variantes `*-on-dark.svg`, onde o carmim sobe levemente de luminosidade (`#C93B3B`) e o âmbar abre para `#E09B3D` para preservar contraste óptico.

## 3. Área de Respiro e Tamanhos Mínimos
- **Área de respiro mínima:** `0,25 ×` a altura do selo em todos os lados (equivalente à altura da faixa carmim inferior).
- **Tamanho mínimo do selo completo:** `28 px` em tela / `12 mm` impresso.
- **Abaixo de `28 px` (favicons `16–24 px`):** utilizar exclusivamente o corte reduzido `favicon.svg` / `quarena-symbol-small-mono.svg`.

## 4. Arquivos Entregues (`public/brand/`)
- `quarena-horizontal-color.svg` — Assinatura horizontal principal para fundos claros (`#F6F1E6` / branco).
- `quarena-horizontal-on-dark.svg` — Assinatura horizontal para fundos escuros (`#173127`).
- `quarena-symbol-color.svg` — Selo isolado colorido para fundos claros.
- `quarena-symbol-on-dark.svg` — Selo isolado colorido para fundos escuros.
- `variants/quarena-symbol-black.svg`, `quarena-symbol-white.svg`, `quarena-symbol-mono-173127.svg` — Versões em 1 cor (carimbos, serigrafia de embalagem, bordado).
- `/favicon.svg`, `/favicon.ico`, `/apple-touch-icon.png`, `/og-quarena.png` — Ícones web e miniatura de compartilhamento no WhatsApp (`1200×630 px`).
