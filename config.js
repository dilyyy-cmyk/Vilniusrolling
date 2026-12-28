// VISKAS, KĄ REIKIA KEISTI, YRA ŠIAME FAILE.
window.BALSAVIMAS = {
  // Supabase: Project Settings -> API. Kol tuščia, veikia bandomasis režimas.
  // Čia dėkite TIK viešą raktą (publishable arba anon). Niekada: secret / service_role.
  supabaseUrl: "https://wrxyskigjuvopksbibej.supabase.co",
  supabaseKey: "sb_publishable_KdKrlbazuOREkK1QTvN9Wg_WunCFBIM",

  klubas: "Vilnius Rolling",
  santrumpa: "VRRA",
  renginys: "Vilniusrolling riedučių apdovanojimai",
  pavadinimas: "Best\nof ‘26",          // \n – nauja eilutė
  aprasymas: "Įrašyk savo laimėtoją kiekvienoje nominacijoje. Vienai nominacijai – 1 balsas.",

  // Balsavimui prasidėjus "id" nekeiskite: pagal juos atpažįstami balsai.
  nominacijos: [
    { id: "grind",      pavadinimas: "Best Grind",          aprasymas: "Rail / box" },
    { id: "transition", pavadinimas: "Best Transition",     aprasymas: "Quarteriai, gap, stall, whatever" },
    { id: "creative",   pavadinimas: "Most Creative Trick" },
    { id: "bail",       pavadinimas: "Brutal Bail" },
  ],
};
