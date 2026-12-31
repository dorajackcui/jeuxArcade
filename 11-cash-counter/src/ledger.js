// Compact, versioned Google Sheets handoff. Keep money as 1/10,000 yuan
// until formatting so rounding monthly figures doesn't change the grand total.
export const ZERO = Object.freeze({count:0, words:0, total:0, paid:0});
export const fields = Object.keys(ZERO);
const safe = (v) => Number.isSafeInteger(v) && Math.abs(v) <= 9e14;

export function decode(payload) {
  if (payload === 'empty') return [];
  if (typeof payload !== 'string' || !payload || payload.length > 16000) throw Error('无效的账本链接');
  const seen = new Set();
  const sums = { ...ZERO };
  return payload.split('_').map(encoded => {
    const [month, ...values] = encoded.split('.');
    if (!/^(?:[12]\d{3}(?:0[1-9]|1[0-2])|000000)$/.test(month) || seen.has(month)
      || values.length !== fields.length || !values.every(str => /^-?\d{1,15}$/.test(str))) throw Error('无效的月度记录');
    seen.add(month);
    const row = {month};
    fields.forEach((key,i) => {
      row[key] = Number(values[i]);
      sums[key] += row[key];
      if (!safe(row[key]) || !safe(sums[key])) throw Error('汇总超出范围');
    });
    if (row.count < 1 || row.count > 1e7) throw Error('项目数有误');
    return row;
  }).sort((a,b) => a.month.localeCompare(b.month));
}

export function cumulative(rows) {
  let last = ZERO;
  return rows.map(row => {
    const point = { month: row.month };
    fields.forEach(key => { point[key] = last[key] + row[key]; });
    last = point;
    return point;
  });
}
const comma = new Intl.NumberFormat('en-US');
export const integer = n => comma.format(Math.round(n));
// Each ledger unit is 1/10,000 yuan. Round the running total only once,
// to the same displayed cent for both the amount and the counter.
export const displayedCents = n => Math.sign(n)*Math.round(Math.abs(n)/100);
export const amount = n => {
  const cents = Math.abs(displayedCents(n));
  return (n < 0 && cents ? '−' : '') + integer(Math.floor(cents/100)) + '.' + String(cents % 100).padStart(2,'0');
};
export const label = m => !m || m === '000000' ? '未分月' : m.slice(0,4)+'年'+ Number(m.slice(-2))+'月';

// The sheet offers the current and coming year even before a delivery.
// Keep both visible on the counter as well as every year in the handoff.
export function ledgerYears(rows,now=new Date()){
  const current=Number(new Intl.DateTimeFormat('en-US',{year:'numeric',timeZone:'Asia/Shanghai'}).format(now));
  const years=new Set([String(current),String(current+1)]);
  for(const row of rows)years.add(row.month.slice(0,4));
  return [...years].sort().reverse();
}

// Start from raw months, so January never inherits a previous year's balance.
export function periodPoints(rows,year=''){
  return cumulative(year?rows.filter(row=>row.month.slice(0,4)===year):rows);
}
