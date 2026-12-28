// VISKAS, KĄ REIKIA KEISTI, YRA ŠIAME FAILE.
window.BALSAVIMAS = {
  // Supabase: Project Settings -> API. Kol tuščia, veikia bandomasis režimas.
  // Čia dėkite TIK viešą raktą (publishable arba anon). Niekada: secret / service_role.
  supabaseUrl: "",
  supabaseKey: "",

  klubas: "Vilnius Rolling",
  pavadinimas: "Balsuok už nominantus",
  aprasymas: "Kiekvienoje nominacijoje pasirink po vieną. Prisijungti nereikia.",

  // Pavadinimus keiskite laisvai. Balsavimui prasidėjus NEKEISKITE "id":
  // pagal juos skaičiuojami balsai.
  nominacijos: [
    { id: "n1", pavadinimas: "Nominacija 1", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n2", pavadinimas: "Nominacija 2", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n3", pavadinimas: "Nominacija 3", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
    { id: "n4", pavadinimas: "Nominacija 4", kandidatai: [
      { id: "k1", vardas: "Kandidatas A" },
      { id: "k2", vardas: "Kandidatas B" },
      { id: "k3", vardas: "Kandidatas C" },
    ]},
  ],
};
