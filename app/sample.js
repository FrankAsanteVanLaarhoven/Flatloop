import { home, join, act, routes } from '../shared/core.mjs'
function sample() {
  let t = {
      id: 'a',
      name: 'Alex Morgan',
    },
    e = {
      id: 'b',
      name: 'Maya Patel',
    },
    a = {
      id: 'c',
      name: 'Owen Reed',
    },
    r = {
      id: 'd',
      name: 'Zara Khan',
    },
    o = home('Willow House', t)
  for (let g of [e, a, r]) join(o, g)
  o.threads = o.threads.slice(0, 1)
  let s = o.threads[0].id,
    n = Date.now(),
    i = 86400000,
    f = 60000,
    l = (g) => n - g * f,
    d = (g, q, H, B) =>
      act(
        o,
        g,
        {
          op: 'message',
          id: q,
          text: H,
        },
        l(B),
      ),
    u = (g, q, H) =>
      act(
        o,
        g,
        {
          op: 'create',
          route: routes[0],
          ...q,
        },
        l(H),
      ),
    p = u(
      'a',
      {
        kind: 'dm',
        person: 'b',
      },
      3510,
    )
  d('b', p, 'Could you grab some washing-up liquid?', 2980)
  d('a', p, 'Already sorted, it’s under the sink!', 2970)
  d('b', p, 'Perfect, thank you!', 90)
  let m = u(
    'a',
    {
      kind: 'dm',
      person: 'c',
    },
    3200,
  )
  d('c', m, 'I left your post on the table.', 1620)
  d('a', m, 'Thanks Owen 👍', 1610)
  let x = u(
    'a',
    {
      kind: 'dispute',
      title: 'Deposit deduction',
      text: 'The proposed cleaning deduction includes a mark visible in my check-in inventory.',
      remedy: 'Please review the inventory and send an itemised breakdown.',
      due: n + i * 4,
    },
    1570,
  )
  d('a', x, 'I’ve found the check-in inventory.', 1490)
  let v = u(
    'a',
    {
      kind: 'repair',
      title: 'Kitchen tap leak',
      room: 'Kitchen',
      shared: true,
      text: 'Water collects under the tap whenever it runs. The cupboard below is damp.',
      due: n + i,
    },
    1380,
  )
  function S(g, q, H) {
    act(
      o,
      'a',
      {
        op: 'advance',
        id: v,
        next: g,
        text: q,
        due: n + i,
        expected: o.threads.find((B) => B.id === v).events.length,
      },
      l(H),
    )
  }
  S('reported', 'I emailed the letting agent and requested a visit.', 1330)
  S('acknowledged', 'The agent replied with reference KA-104.', 1210)
  d('b', s, 'Morning! Any news on the kitchen tap?', 48)
  d('a', s, 'Yes, the plumber is coming tomorrow morning.', 43)
  S('booked', 'The plumber is due tomorrow between 10 and 12.', 42)
  act(
    o,
    'a',
    {
      op: 'reference',
      id: s,
      link: v,
    },
    l(41),
  )
  d('c', s, 'I’ll be in. I can let them through 👍', 34)
  act(
    o,
    'b',
    {
      op: 'react',
      id: s,
      event: o.threads.find((g) => g.id === s).events.at(-1).id,
      emoji: '❤️',
    },
    l(33),
  )
  let L = u(
    'b',
    {
      kind: 'bill',
      title: 'Electricity bill',
      amount: '86.40',
      weights: [1, 1, 1, 1],
      roster: 'a,b,c,d',
      text: 'This month’s meter reading is on the invoice.',
      due: n + i * 2,
    },
    24,
  )
  for (let [g, q] of [
    ['c', 'sent'],
    ['b', 'received'],
  ])
    act(
      o,
      g,
      {
        op: 'share',
        id: L,
        person: 'c',
        next: q,
        expected: o.threads.find((H) => H.id === L).events.length,
      },
      l(g === 'b' ? 20 : 21),
    )
  d('b', s, 'I’ve split the electricity bill four ways.', 16)
  act(
    o,
    'b',
    {
      op: 'reference',
      id: s,
      link: L,
    },
    l(15),
  )
  d('d', s, 'Thanks Maya, I’ll send mine this afternoon.', 5)
  for (let g of o.threads)
    g.kind === 'bill'
      ? (g.seen.a = 2)
      : g.id === s
        ? (g.seen.a = g.events.length - 2)
        : g.id !== p && (g.seen.a = g.events.length)
  return {
    h: o,
    me: 'a',
  }
}
export { sample }
