# OnTime — Auditi i produktit

**Data:** 29 dhjetor 2026
**Qëllimi:** Gjetjet e vëmendjes para redesign-it, sipas Prompt 02 të dizajneres.

## Kritike

| # | Problemi | Ndikimi | Zgjidhja |
|---|---|---|---|
| C1 | Fjalëkalimet pa validim serveri | Çdokush mund të shtojë kredentiale te `/users` me curl | Backend real me Argon2 |
| C2 | json-server s'ka autorizim | Një user mund të shohë dokumentet e tjetrit përmes URL-së | Server me middleware auth |

## E lartë

| # | Problemi | Ndikimi | Zgjidhja |
|---|---|---|---|
| H1 | Mobile: navbar hapet në disa rreshta | Dobët në telefon | Hamburger menu |
| H2 | Downgrade automatik mund të surprizojë përdoruesin | Humb besimin | Lajmërim para |
| H3 | Pa dark mode | S'funksionon natën | Theme toggle në Settings |

## Mesatare

| # | Problemi | Ndikimi | Zgjidhja |
|---|---|---|---|
| M1 | Kategoritë mungojnë te dokumentet | Lista e gjatë s'ndahet mirë | Template të paracaktuar |
| M2 | Pa kërkim global | Vështirë me gjetur | Ctrl+K search |
| M3 | Kujtesat vetëm 1 ditë para | Jo mjaft fleksibil | 30/14/7/3/1 ditë |

## Çka s'duhet të prishet

- Routing, Context, Format ekzistuese
- Rrjedha e kyçjes (funksionon)
- json-server + db.json (për zhvillim)
- Krejt commit-et në histori (secila veçori në branch të vet)
