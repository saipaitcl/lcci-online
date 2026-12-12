/*
 * Extra detail for a lesson:
 * D({ deep: [[heading, body]], ex: [{ t, steps, table: [headers, ...rows], tAccounts, check }],
 *     err: [[wrong, right]], prac: [[question, answer]], quiz: [[text, opts, rightIndex, ok, no]] })
 */
const plain = (t) => (t == null ? t : String(t).replace(/<\/?[a-zA-Z][^<>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
module.exports = function D(o) {
  return {
    deep: (o.deep || []).map(([h, b]) => ({ h: plain(h), b })),
    examples: (o.ex || []).map((e) => {
      const x = { title: plain(e.t), steps: e.steps || [] };
      if (e.table) x.table = { headers: e.table[0], rows: e.table.slice(1) };
      if (e.tAccounts) x.tAccounts = e.tAccounts;
      if (e.check) x.check = plain(e.check);
      return x;
    }),
    mistakes: (o.err || []).map(([wrong, right]) => ({ wrong, right })),
    practice: (o.prac || []).map(([q, a]) => ({ q, a })),
    quiz: (o.quiz || []).map(([text, opts, right, ok, no]) => ({ text: plain(text), opts: opts.map(plain), right, ok: 'မှန်ပါတယ်! ' + plain(ok), no: plain(no) }))
  };
};
