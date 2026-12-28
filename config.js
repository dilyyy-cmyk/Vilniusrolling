// VISKAS, KĄ REIKIA KEISTI, YRA ŠIAME FAILE.
window.BALSAVIMAS = {
  // Supabase: Project Settings -> API. Kol tuščia, veikia bandomasis režimas.
  // Čia dėkite TIK viešą raktą (publishable arba anon). Niekada: secret / service_role.
  supabaseUrl: "",
  supabaseKey: "",

  klubas: "Vilnius Rolling",
  renginys: "Lietuvos riedučių apdovanojimai",
  pavadinimas: "Best\nof ‘26",          // \n – nauja eilutė
  aprasymas: "Kiekvienoje kategorijoje pasirink po vieną. Prisijungti nereikia.",

  // Pavadinimus keiskite laisvai. Balsavimui prasidėjus NEKEISKITE "id":
  // pagal juos skaičiuojami balsai.
  nominacijos: [
    { id: "n1", pavadinimas: "Iš vis nesistengia kiekvieną session", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n2", pavadinimas: "Galvoja, kad moka triuką, bet iš tikro nelabai", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n3", pavadinimas: "Trečia kategorija", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n4", pavadinimas: "Ketvirta kategorija", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
  ],
};
