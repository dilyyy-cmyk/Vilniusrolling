// Ryšys su duomenų baze. Keisti nereikia.
(function () {
  const C = window.BALSAVIMAS;
  const base = (C.supabaseUrl || "").trim().replace(/\/+$/, "");
  const key = (C.supabaseKey || "").trim();
  const demo = !base || !key;
  const mem = {};
  const store = {
    get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch {} },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} },
  };
  async function rpc(name, body) {
    const r = await fetch(`${base}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify(body || {}),
      signal: AbortSignal.timeout(12000),
    });
    const data = await r.json().catch(() => null);
    if (!r.ok) throw new Error((data && data.message) || `HTTP ${r.status}`);
    return data;
  }
  const uuid = () => {
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
    return h.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
  };
  const demoBallots = () => JSON.parse(store.get("vr-demo2") || "[]");
  const demoOpen = () => store.get("vr-demo-closed") !== "1";

  window.API = {
    // "gruodžio 29 d. 21:30" Vilniaus laiku
    when: iso => new Date(iso).toLocaleDateString("lt-LT", { timeZone: "Europe/Vilnius", month: "long", day: "numeric" })
      + " " + new Date(iso).toLocaleTimeString("lt-LT", { timeZone: "Europe/Vilnius", hour: "2-digit", minute: "2-digit" }),
    demo, store,
    voter() { let v = store.get("vr-voter"); if (!v) store.set("vr-voter", v = uuid()); return v; },
    state: async () => demo ? { open: demoOpen(), round: +(store.get("vr-demo-round") || 1) } : rpc("voting_state"),
    // grąžina "ok", "already" arba "closed"
    async vote(picks) {
      if (!demo) return rpc("cast_ballot", { p_voter: this.voter(), p_picks: picks });
      if (!demoOpen()) return "closed";
      store.set("vr-demo2", JSON.stringify([...demoBallots(), picks]));
      return "ok";
    },
    async results(k) {
      if (!demo) return rpc("get_results", { p_key: k });
      const all = demoBallots();
      return { open: demoOpen(), ballots: all.length, rows: all.flatMap((b, i) => Object.entries(b).map(e => [...e, `DEMO${i + 1}`])) };
    },
    async clear(k) {
      if (!demo) return rpc("clear_votes", { p_key: k });
      store.del("vr-demo2"); store.set("vr-demo-round", String(+(store.get("vr-demo-round") || 1) + 1));
    },
    async setOpen(k, open) {
      if (!demo) return rpc("set_voting", { p_key: k, p_open: open });
      open ? store.del("vr-demo-closed") : store.set("vr-demo-closed", "1");
    },
  };
})();
