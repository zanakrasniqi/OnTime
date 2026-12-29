# OnTime Design System — Modern Editorial Utility

Sipas Prompt 03 të dizajneres, 29 dhjetor 2026.

## Paleta e ngjyrave

| Roli | Hex | Përdorimi |
|---|---|---|
| Navy | `#1E3A5F` | Brand kryesor: logo, butonat primarë, linke aktive |
| Navy Light | `#E8EEF6` | Hover i leht, badge, sfond butoni sekondar |
| Canvas | `#F8F7F4` | Sfondi i faqes (ngrohtë) |
| White | `#FFFFFF` | Kartat, format, modal-et |
| Ink | `#23313D` | Teksti kryesor |
| Ink Soft | `#66717E` | Teksti sekondar, muted |
| Border | `#E2E5E8` | Kufijt e kartave, ndarjet |
| Green | `#3D7564` | Status "në rregull", "e paguar" |
| Amber | `#B77932` | Status "afër skadimit", "për t'u paguar" |
| Danger | `#B54848` | Status "ka skaduar", "e vonuar" |

## Tipografia

- **Headings:** Manrope (fallback: Inter, system-ui)
- **Body:** Inter (fallback: system-ui, sans-serif)
- **Monospace:** JetBrains Mono

### Shkalla
- 32px / 700 — H1 (titulli i faqes)
- 24px / 700 — H2 (titulli i seksionit)
- 18px / 600 — H3
- 15px / 400 — Body
- 13px / 500 — Caption / meta
- 11px / 600 — Overline (UPPERCASE)

## Spacing

Sistem 4px / 8px: 4, 8, 12, 16, 24, 32, 48, 64.

## Radius

- 4px — input, badge i vogël
- 8px — buton, chip
- 12px — kartë
- 16px — modal, kutia e mesme
- 999px — badge i rrumbullakosur, pill

## Komponentët

- **Button**: primary (navy), secondary (bardh me kornizë navy), ghost (vetëm tekst), danger (danger bg).
- **Field**: label 13px, input 15px, error 13px ngjyra danger.
- **Status pill**: 13px/600 me paddingX 10px, paddingY 4px, radius 999px.
- **Card**: 12px radius, 1px solid border, padding 24px, sfond white.
