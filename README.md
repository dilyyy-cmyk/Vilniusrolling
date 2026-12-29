# Vilnius Rolling balsavimas

- `/` – klubo svetainės demo (statinis puslapis)
- `/balsavimas/` – VRRA balsavimas be prisijungimo
- `/rezultatai/` – gyva balsų lentelė su kopijavimo mygtuku (reikia rakto)

Kol `config.js` neįrašyti Supabase duomenys, veikia bandomasis režimas: balsai lieka tik jūsų naršyklėje.

## Paleidimas

1. **Nominacijos.** Jų pavadinimai yra `config.js` faile. Laimėtojus balsuotojai įrašo patys.
2. **Duomenų bazė.** supabase.com sukurkite projektą (geriausia ES regione). SQL Editor lange paleiskite visą `supabase.sql` ir išsisaugokite parodytą rezultatų raktą.
3. **Sujungimas.** Supabase projekto nustatymuose nukopijuokite Project URL ir viešą (`publishable` arba `anon`) raktą į `config.js`.
4. **GitHub.** Sukurkite viešą (Public) saugyklą, spauskite *Add file → Upload files* ir įkelkite visus šio aplanko failus bei aplankus.
5. **Nuoroda.** *Settings → Pages → Deploy from a branch → main, / (root) → Save.* Po kelių minučių adresas bus `https://VARDAS.github.io/SAUGYKLA/`.

Rezultatų rakto ir Supabase `secret` / `service_role` rakto į GitHub nekelkite.

## Prieš tikrą balsavimą

- Nemokamas Supabase projektas užmiega po savaitės be veiklos. Prieš renginį patikrinkite, ar jis įjungtas.
- Rezultatų puslapio apačioje spauskite „Ištrinti visus balsus“. Po to ir bandę telefonai galės balsuoti iš naujo.
- Balsavimui prasidėjus nekeiskite `id` reikšmių `config.js`.

Pamiršote rezultatų raktą: `select results_key from public.vr_settings;`

## Ribojimas

Vienas balsas leidžiamas vienai naršyklei. Be prisijungimo to visiškai užtikrinti negalima: inkognito langas ar kita naršyklė leis balsuoti dar kartą.
