// Builds an iCalendar (RFC 5545) feed from the fixed schedule plus user-added events.
import { SCHEDULE, YEAR } from './schedule.js';

const TZ = 'Europe/Madrid';
const VTIMEZONE = [
  'BEGIN:VTIMEZONE', `TZID:${TZ}`,
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
  'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
  'END:VTIMEZONE',
];

const esc = (t) => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const iso = (md) => (md.length === 5 ? `${YEAR}-${md}` : md);
const ymd = (d) => iso(d).replace(/-/g, '');
const nextDay = (d) => {
  const x = new Date(iso(d) + 'T12:00:00Z');
  x.setUTCDate(x.getUTCDate() + 1);
  return x.toISOString().slice(0, 10);
};
const hm = (t) => t.replace(':', '') + '00';

// Fold lines longer than 75 octets (RFC 5545 §3.1).
function fold(line) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out = [];
  let cur = '';
  let curLen = 0;
  for (const ch of line) {
    const len = new TextEncoder().encode(ch).length;
    if (curLen + len > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = '';
      curLen = 0;
    }
    cur += ch;
    curLen += len;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export function buildIcs(customEvents = []) {
  const S = SCHEDULE.subjects;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = [];
  const timed = (uid, date, start, end, summary, desc = '', tentative = false) =>
    ev.push(['BEGIN:VEVENT', `UID:${uid}@bernardomorales.com`, `DTSTAMP:${stamp}`,
      `DTSTART;TZID=${TZ}:${ymd(date)}T${hm(start)}`, `DTEND;TZID=${TZ}:${ymd(date)}T${hm(end)}`,
      `SUMMARY:${esc(summary)}`, ...(desc ? [`DESCRIPTION:${esc(desc)}`] : []),
      ...(tentative ? ['STATUS:TENTATIVE'] : []), 'END:VEVENT']);
  const allDay = (uid, from, to, summary, desc = '', transparent = true) =>
    ev.push(['BEGIN:VEVENT', `UID:${uid}@bernardomorales.com`, `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(from)}`, `DTEND;VALUE=DATE:${ymd(nextDay(to))}`,
      `SUMMARY:${esc(summary)}`, ...(desc ? [`DESCRIPTION:${esc(desc)}`] : []),
      ...(transparent ? ['TRANSP:TRANSPARENT'] : []), 'END:VEVENT']);

  for (const [s, days] of Object.entries(SCHEDULE.sessions)) {
    const [start, end] = S[s].h.split('–');
    for (const d of days.split(' ')) {
      const note = SCHEDULE.notes[`${s}:${d}`] || '';
      const tent = !!SCHEDULE.tentative[s];
      timed(`ses-${s}-${YEAR}${d.replace('-', '')}`, d, start, end,
        `${S[s].n}${tent ? ' (propuesta)' : ''}`, note, tent);
    }
  }
  for (const [s, d, start, end, note, tent] of SCHEDULE.slots || []) {
    timed(`slot-${s}-${ymd(d)}-${hm(start)}`, d, start, end, `${S[s].n}${tent ? ' (pendiente)' : ''}`, note, tent);
  }
  SCHEDULE.deadlines.forEach(([d, text], i) => {
    if (/^Defensas TFG/.test(text)) return; // emitted as a multi-day range below
    allDay(`dl-${i}-${ymd(d)}`, d, d, `Fecha límite: ${text}`, '', false);
  });
  SCHEDULE.exams1.forEach(([a, b], i) => allDay(`ex1-${i}`, a, b, 'Exámenes · 1ª convocatoria'));
  SCHEDULE.exams2.forEach(([a, b], i) => allDay(`ex2-${i}`, a, b, 'Exámenes · 2ª convocatoria'));
  SCHEDULE.viuHolidays.forEach((d) => allDay(`hol-${ymd(d)}`, d, d, 'Festivo VIU'));
  SCHEDULE.noLectivo.forEach((d) => allDay(`nl-${ymd(d)}`, d, d, 'No lectivo VIU'));
  allDay('tfg-defensa-1', '07-05', '07-09', 'TFG · Periodo de defensa (1ª conv.)', '', false);
  allDay('tfg-borrador-2', '07-23', '07-23', 'TFG · Entrega del borrador (2ª conv.)', '', false);
  allDay('tfg-deposito-2', '2027-09-06', '2027-09-06', 'TFG · Depósito (2ª conv.)', '', false);
  allDay('tfg-defensa-2', '2027-09-20', '2027-09-24', 'TFG · Periodo de defensa (2ª conv.)', '', false);

  for (const e of customEvents) {
    const label = e.subject && S[e.subject] ? `${e.title} · ${S[e.subject].short}` : e.title;
    if (e.start) {
      const end = e.end || `${String(Math.min(23, +e.start.slice(0, 2) + 1)).padStart(2, '0')}:${e.start.slice(3)}`;
      timed(`own-${e.id}`, e.date, e.start, end, label, e.note);
    } else {
      allDay(`own-${e.id}`, e.date, e.date, label, e.note, false);
    }
  }

  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//bernardomorales.com//Calendario docente//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Calendario docente 2026-27', `X-WR-TIMEZONE:${TZ}`, 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H',
    ...VTIMEZONE, ...ev.flat(), 'END:VCALENDAR'];
  return lines.map(fold).join('\r\n') + '\r\n';
}
