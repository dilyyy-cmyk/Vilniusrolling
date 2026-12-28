// VISKAS, KĄ REIKIA KEISTI, YRA ŠIAME FAILE.
window.BALSAVIMAS = {
  // Supabase: Project Settings -> API. Kol tuščia, veikia bandomasis režimas.
  // Čia dėkite TIK viešą raktą (publishable arba anon). Niekada: secret / service_role.
  supabaseUrl: "",
  supabaseKey: "",

  klubas: "Vilnius Rolling",
  renginys: "Lietuvos riedučių apdovanojimai",
  pavadinimas: "Best\nof ‘26",          // \n – nauja eilutė
  aprasymas: "Kiekvienoje nominacijoje gali skirti 1 balsą. Laimi surinkę daugiausiai.",

  // Session dalyviai – vienas sąrašas visoms nominacijoms.
  // Naują žmogų galima pridėti ir balsavimo metu: duokite jam NAUJĄ "id".
  // Balsavimui prasidėjus esamų "id" nekeiskite: pagal juos skaičiuojami balsai.
  dalyviai: [
    { id: "d1", vardas: "Dalyvis 1" },
    { id: "d2", vardas: "Dalyvis 2" },
    { id: "d3", vardas: "Dalyvis 3" },
  ],

  // Jei kuriai nominacijai reikia kito sąrašo, pridėkite jai: kandidatai: [ {id, vardas}, ... ]
  nominacijos: [
    { id: "grind",      pavadinimas: "Best Grind",          aprasymas: "Rail / box" },
    { id: "transition", pavadinimas: "Best Transition",     aprasymas: "Quarteriai, gap, stall, whatever" },
    { id: "creative",   pavadinimas: "Most Creative Trick" },
    { id: "bail",       pavadinimas: "Brutal Bail" },
  ],
};
