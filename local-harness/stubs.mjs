// Local D1 / KV / R2 / Images stubs for the unmodified cutecity-worker index.js.
// D1 stub: in-memory tables. CREATE TABLE registers columns; INSERT stores bound
// rows; SELECT projects the requested column list (with AS aliases), honours a
// single `WHERE col = ?` / `WHERE col = 'lit'` filter and COUNT(*). Anything it
// cannot model returns empty/null, which index.js itself treats as "fall back to
// the in-code seed/default data" (see withCms in lib/cms-data.ts).
export class D1Stub {
  constructor() { this.tables = new Map(); }
  _table(name) { if (!this.tables.has(name)) this.tables.set(name, { cols: [], rows: [] }); return this.tables.get(name); }
  prepare(sql) { return new D1Stmt(this, sql, []); }
  async batch(stmts) { const out = []; for (const s of stmts) out.push(await s.run()); return out; }
  async exec(sql) { for (const part of sql.split(/;\s*/).filter(Boolean)) await this.prepare(part).run(); return { count: 1, duration: 0 }; }
  async dump() { return new ArrayBuffer(0); }
}
class D1Stmt {
  constructor(db, sql, params) { this.db = db; this.sql = sql.trim(); this.params = params; }
  bind(...params) { return new D1Stmt(this.db, this.sql, params); }
  _fromTable() { const m = this.sql.match(/FROM\s+([a-z_][a-z0-9_]*)/i); return m ? this.db._table(m[1]) : null; }
  _filter(rows) {
    const m = this.sql.match(/WHERE\s+([a-z_][a-z0-9_]*)\s*=\s*(\?|'[^']*')/i);
    if (!m) return rows;
    const val = m[2] === "?" ? this.params[0] : m[2].slice(1, -1);
    return rows.filter(r => String(r[m[1]] ?? "") === String(val ?? ""));
  }
  _project(row) {
    if (/COUNT\(\*\)/i.test(this.sql)) return { n: row.__count ?? 0 };
    const m = this.sql.match(/SELECT\s+(.+?)\s+FROM/is);
    if (!m || m[1].trim() === "*") return { ...row };
    const out = {};
    for (const part of m[1].split(",")) {
      const p = part.trim(); if (!p || /COUNT/i.test(p)) continue;
      const as = p.match(/([a-z_][a-z0-9_]*)\s+AS\s+([a-z_][a-z0-9_]*)/i);
      const plain = p.match(/^([a-z_][a-z0-9_]*)$/);
      if (as) out[as[2]] = row[as[1]] ?? null;
      else if (plain) out[plain[1]] = row[plain[1]] ?? null;
    }
    return out;
  }
  async first() {
    if (/^SELECT\s+1/i.test(this.sql)) return { "1": 1 };
    const t = this._fromTable(); if (!t) return null;
    const rows = this._filter(t.rows);
    if (/COUNT\(\*\)/i.test(this.sql)) return { n: rows.length };
    return rows.length ? this._project(rows[0]) : null;
  }
  async all() {
    if (/^SELECT\s+1/i.test(this.sql)) return { results: [{ "1": 1 }], success: true, meta: {} };
    const t = this._fromTable(); if (!t) return { results: [], success: true, meta: {} };
    const rows = this._filter(t.rows);
    if (/COUNT\(\*\)/i.test(this.sql)) return { results: [{ n: rows.length }], success: true, meta: {} };
    return { results: rows.map(r => this._project(r)), success: true, meta: {} };
  }
  async run() {
    const sql = this.sql;
    let m;
    if ((m = sql.match(/CREATE TABLE IF NOT EXISTS\s+([a-z_][a-z0-9_]*)\s*\((.+)\)/is))) {
      const t = this.db._table(m[1]);
      t.cols = [...m[2].matchAll(/^\s*([a-z_][a-z0-9_]*)\s+/gim)].map(x => x[1]);
      return { success: true, meta: {} };
    }
    if ((m = sql.match(/INSERT(?:\s+OR\s+IGNORE)?\s+INTO\s+([a-z_][a-z0-9_]*)\s*\(([^)]*)\)\s*VALUES/i))) {
      const t = this.db._table(m[1]); const cols = m[2].split(",").map(s => s.trim());
      const row = {}; cols.forEach((c, i) => { row[c] = this.params[i] ?? null; });
      const key = row.slug ?? row.key ?? row.platform ?? row.id ?? row.email;
      if (/OR\s+IGNORE/i.test(sql) && key != null && t.rows.some(r => (r.slug ?? r.key ?? r.platform ?? r.id ?? r.email) === key)) return { success: true, meta: {} };
      t.rows.push(row); return { success: true, meta: {} };
    }
    if ((m = sql.match(/UPDATE\s+([a-z_][a-z0-9_]*)\s+SET\s+([a-z_][a-z0-9_]*)\s*=\s*\?/i))) {
      const t = this.db._table(m[1]); const w = sql.match(/WHERE\s+([a-z_][a-z0-9_]*)\s*=\s*\?/i);
      for (const r of t.rows) if (!w || String(r[w[1]] ?? "") === String(this.params[1] ?? "")) r[m[2]] = this.params[0];
      return { success: true, meta: {} };
    }
    if ((m = sql.match(/DELETE\s+FROM\s+([a-z_][a-z0-9_]*)/i))) {
      const t = this.db._table(m[1]); const w = sql.match(/WHERE\s+([a-z_][a-z0-9_]*)\s*=\s*\?/i);
      if (w) t.rows = t.rows.filter(r => String(r[w[1]] ?? "") !== String(this.params[0] ?? ""));
      return { success: true, meta: {} };
    }
    return { success: true, meta: {} }; // CREATE INDEX and anything unmodelled: no-op success
  }
}
export class KVStub {
  constructor() { this.map = new Map(); }
  async get(key, opts) {
    const v = this.map.get(key); if (v === undefined) return null;
    if (opts?.type === "arrayBuffer") return v;
    if (opts?.type === "json") return JSON.parse(new TextDecoder().decode(v));
    return new TextDecoder().decode(v);
  }
  async put(key, value) { this.map.set(key, typeof value === "string" ? new TextEncoder().encode(value).buffer : value instanceof ArrayBuffer ? value : new Uint8Array(value).buffer); }
  async delete(key) { this.map.delete(key); }
  async list() { return { keys: [...this.map.keys()].map(name => ({ name })), list_complete: true, cursor: "" }; }
}
export const bucketStub = {
  async get() { return null; },
  async put() { return {}; },
  async head() { return null; },
  async delete() {},
  async list() { return { objects: [], truncated: false }; },
};
export const imagesStub = {
  input(body) { return { transform() { return { output: async () => ({ response: () => new Response(body, { status: 200 }) }) }; } }; },
};
