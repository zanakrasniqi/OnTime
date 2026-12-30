# OnTime — Security Review

**Data:** 30 dhjetor 2026
**Qëllimi:** Review i sigurisë sipas Prompt 19 të dizajneres.

## Gjendja aktuale

| Komponenti | Implementimi |
|---|---|
| Fjalëkalimet | SHA-256 me salt të rastësishme në browser |
| Sesioni | `localStorage.setItem('ontime-session', userId)` |
| Serveri | json-server pa autorizim |
| Autentikimi | Klient-i kontrollon kredencialet nga db.json |

## Rreziqet kritike

| ID | Rreziku | Si shfrytëzohet | Zgjidhja në prodhim |
|---|---|---|---|
| S1 | **Autorizim i munguar** | `curl /users` i jep gjithë listën me hash dhe salt | Backend me middleware auth (JWT) |
| S2 | **Qasje te të dhënat e tjetrit** | `curl /documents?userId=X` i jep krejt dokumentet e X | Server verifikon userId nga token |
| S3 | **SHA-256 me salt është i dobët** | GPU hamendëson fjalëkalime të dobëta në sekonda | **Argon2id** në server, me cost të lartë |
| S4 | **localStorage s'është i sigurt** | XSS mund ta vjedhë sesionin | Server me HttpOnly + Secure cookies |
| S5 | **Pa rate limiting** | Brute force i pakufizuar | Rate limiter në backend |

## Plani i migrimit drejt prodhimit

1. **Backend i vërtetë** (Node.js + Express ose Rails) me autorizim për çdo rrugë.
2. **Argon2id** për hash-imin e fjalëkalimeve.
3. **HttpOnly SameSite=Lax cookies** në vend të localStorage për sesion.
4. **Rate limiter** te `/kycu` dhe `/regjistrohu` (p.sh. 10 përpjekje në minutë për IP).
5. **Validim i pranishëm në server** për çdo kërkesë POST/PATCH, jo vetëm në formë.
6. **Logging strukturuar**, pa zbuluar të dhëna sensitive.
7. **Backup i rregullt** i databazës.

## Çka s'duhet të publikohet pa:

- Backend-in e vërtetë në vend të json-server (ndryshim i madh arkitekturor)
- Autorizim real për çdo rrugë
- Fjalëkalimet në Argon2id
- Cookies HttpOnly në vend të localStorage

## Bllokuesit për publikim publik

- **S1, S2, S3** janë blockers. Pa to, s'mund të dalë aplikacioni publikisht edhe me emra realë përdoruesish.
