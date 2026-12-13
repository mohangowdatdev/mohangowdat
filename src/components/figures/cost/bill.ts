// Shared by SameBill.astro (server render) and its script (live re-layout): an illustrative
// monthly data and AI bill, and where each line sits when grouped by platform or by owner.

export type View = 'meter' | 'owner';
export type Row = { key: string; name: string; sub: string; total: number; risk?: boolean };
export type Place = { r: number; x: number; w: number; tagged: boolean };

export const METERS = [
  { key: 'dbx', name: 'Databricks', sub: 'DBUs' },
  { key: 'sf', name: 'Snowflake', sub: 'Credits' },
  { key: 'fab', name: 'Fabric', sub: 'Capacity units, F64' },
  { key: 'tok', name: 'Model APIs', sub: 'Tokens' },
] as const;

export const OWNERS = [
  { key: 'cs', name: 'Customer service', sub: 'Cost per resolved query' },
  { key: 'sales', name: 'Sales analytics', sub: 'Cost per active report user' },
  { key: 'fin', name: 'Finance forecasting', sub: 'Cost per forecast' },
  { key: 'ds', name: 'Data science exploration', sub: 'A capped sandbox budget' },
  { key: 'plat', name: 'Data platform, shared', sub: 'Split by usage share' },
  { key: 'legal', name: 'Contract review', sub: 'Cost per contract reviewed' },
] as const;

export const NONE = { key: 'none', name: 'No owner', sub: 'Nobody can defend it' };

/** Listed in the order they get tagged as coverage rises. Amounts in $k a month. */
export const ITEMS = [
  { id: 'd1', name: 'Nightly ingestion jobs', meter: 'dbx', owner: 'plat', k: 18 },
  { id: 's1', name: 'Finance reporting warehouse', meter: 'sf', owner: 'fin', k: 12 },
  { id: 't1', name: 'Service assistant calls', meter: 'tok', owner: 'cs', k: 21 },
  { id: 'f1', name: 'Sales semantic models', meter: 'fab', owner: 'sales', k: 9 },
  { id: 'd2', name: 'Demand forecast training', meter: 'dbx', owner: 'fin', k: 14 },
  { id: 's2', name: 'Shared BI warehouse', meter: 'sf', owner: 'sales', k: 16 },
  { id: 'f3', name: 'Dataflows and notebooks', meter: 'fab', owner: 'plat', k: 3 },
  { id: 'd4', name: 'Vector index refresh', meter: 'dbx', owner: 'cs', k: 6 },
  { id: 'f2', name: 'Copilot in Power BI', meter: 'fab', owner: 'sales', k: 4 },
  { id: 't2', name: 'Contract summariser', meter: 'tok', owner: 'legal', k: 7 },
  { id: 's3', name: 'Sandbox warehouse', meter: 'sf', owner: 'ds', k: 5 },
  { id: 'd3', name: 'All-purpose clusters', meter: 'dbx', owner: 'ds', k: 11 },
  { id: 't3', name: 'Experiments on a shared API key', meter: 'tok', owner: 'ds', k: 9 },
] as const;

export type Item = (typeof ITEMS)[number];
export const TOTAL = ITEMS.reduce((s, i) => s + i.k, 0);

/** Which lines carry an owner tag at a given coverage (percentage of spend). */
export function taggedAt(coverage: number): Set<string> {
  const out = new Set<string>();
  let sum = 0;
  for (const i of ITEMS) {
    sum += i.k;
    if (sum <= (coverage / 100) * TOTAL + 0.01) out.add(i.id);
  }
  return out;
}

export function layout(view: View, coverage: number) {
  const tagged = taggedAt(coverage);
  const groups: { row: Row; items: Item[] }[] =
    view === 'meter'
      ? METERS.map((m) => ({ row: { key: m.key, name: m.name, sub: m.sub, total: 0 }, items: ITEMS.filter((i) => i.meter === m.key) }))
      : [
          ...OWNERS.map((o) => ({ row: { key: o.key, name: o.name, sub: o.sub, total: 0 }, items: ITEMS.filter((i) => i.owner === o.key && tagged.has(i.id)) })),
          { row: { ...NONE, total: 0, risk: true }, items: ITEMS.filter((i) => !tagged.has(i.id)) },
        ];
  groups.forEach((g) => {
    g.items = [...g.items].sort((a, b) => b.k - a.k);
    g.row.total = g.items.reduce((s, i) => s + i.k, 0);
  });
  const scale = Math.max(...groups.map((g) => g.row.total), 1);
  const place: Record<string, Place> = {};
  groups.forEach((g, r) => {
    let x = 0;
    for (const i of g.items) {
      const w = (i.k / scale) * 100;
      place[i.id] = { r, x: +x.toFixed(3), w: +w.toFixed(3), tagged: tagged.has(i.id) };
      x += w;
    }
  });
  const unallocated = ITEMS.filter((i) => !tagged.has(i.id)).reduce((s, i) => s + i.k, 0);
  return { rows: groups.map((g) => g.row), place, unallocated };
}

export const money = (k: number) => (k === 0 ? '$0' : `$${k}k`);
