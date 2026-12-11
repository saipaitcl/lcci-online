/*
 * သင်ခန်းစာ content ရေးရန် အတိုကောက် helper
 * L({ wh, w, wx, yh, y, hh, rules, et, steps, table, check, gl, quiz, take })
 *   wh/w/wx  — what: ခေါင်းစဉ် / ရှင်းလင်းချက် / နေ့စဉ်ဘဝ ဥပမာ
 *   yh/y     — why: ခေါင်းစဉ် / ရှင်းလင်းချက်
 *   hh       — how: ခေါင်းစဉ်
 *   rules    — [[title, [lines], dark?], ...]
 *   et/steps — ဥပမာ ခေါင်းစဉ် / အဆင့်များ
 *   table    — [headers, ...rows] (မထည့်လည်းရ)
 *   check    — နောက်ဆုံး စစ်ဆေးချက်
 *   gl       — [[English, မြန်မာ], ...]
 *   quiz     — [[question, [opts], rightIndex, ok, no], ...]
 *   take     — မှတ်ရန် အချက်များ
 */
module.exports = function L(o) {
  const ex = { title: o.et, steps: o.steps || [] };
  if (o.table) ex.table = { headers: o.table[0], rows: o.table.slice(1) };
  if (o.tAccounts) ex.tAccounts = o.tAccounts;
  if (o.check) ex.check = o.check;
  return {
    what: { heading: o.wh, body: o.w, example: o.wx ? '<b>နေ့စဉ်ဘဝ ဥပမာ —</b> ' + o.wx : undefined },
    why: { heading: o.yh, body: o.y },
    how: {
      heading: o.hh,
      rules: (o.rules || []).map(([title, lines, dark], i) => ({ title, lines, dark: dark === undefined ? i % 2 === 0 : dark })),
      example: o.et ? ex : null,
      glossary: o.gl || []
    },
    quiz: o.quiz.map(([text, opts, right, ok, no]) => ({ text, opts, right, ok: 'မှန်ပါတယ်! ' + ok, no })),
    takeaways: o.take
  };
};
