// Single source of truth for the fixed Jan–Jul 2027 teaching schedule.
// Served to the signed-in calendar by /api/schedule and turned into iCalendar by /api/ics.
// Day keys are "MM-DD" in 2027 unless a full ISO date is given.

export const YEAR = 2027;

export const SCHEDULE = {
  // uni groups the subjects in the filters and the event form.
  subjects: {
    mas: { uni: 'VIU', n: '17MEDB · Máster', short: 'Máster', c: 'var(--mas)', h: '20:00–22:00' },
    clil: { uni: 'VIU', n: '62GEPR · CLIL (C/D)', short: 'CLIL', c: 'var(--clil)', h: '18:00–20:00' },
    ef: { uni: 'VIU', n: '23GEPR · CLIL Educación Física', short: 'CLIL EF', c: 'var(--ef)', h: '18:00–20:00' },
    ing: { uni: 'VIU', n: '65GEPR / 14GEPR · Inglés aula II', short: 'Inglés II', c: 'var(--ing)', h: '20:00–22:00' },
    prac: { uni: 'VIU', n: 'Prácticas III y IV', short: 'Prácticas', c: 'var(--prac)' },
    tfg: { uni: 'VIU', n: 'TFG', short: 'TFG', c: 'var(--tfg)' },
    adp: { uni: 'UNIR', n: 'Advanced Didactics · Primaria', short: 'ADEL P', c: '#0e7490', when: 'mar/jue' },
    adi: { uni: 'UNIR', n: 'Advanced Didactics · Infantil', short: 'ADEL I', c: '#c2410c', when: 'mar/jue' },
    gram: { uni: 'UNIR', n: 'English Grammar', short: 'Gram', c: '#4d7c0f', when: 'mié 18–20' },
  },
  sessions: {
    mas: '01-07 01-14 01-21 01-28 02-02 02-03 02-09 02-10 02-16 02-17 02-23 02-24 03-02',
    clil: '02-11 02-18 02-25 03-04 03-11 03-16 03-18 03-25 04-08 04-15 04-22 04-29 05-06',
    ef: '02-08 02-15 02-22 03-01 03-08 03-15 03-22 04-12 04-19 04-26 05-03',
    ing: '2026-12-04 2026-12-11 2026-12-18 01-15',
  },
  tentative: { ef: true },
  // UNIR classes, each with its own time: [subject, ISO date, start, end, note, tentative]
  // UNIR 1st semester: classes until 22 Jan 2027, no classes 21 Dec – 3 Jan, exams 1–5 Feb.
  slots: [
    // Week of 30 Nov (agreed with UNIR scheduling)
    ['adp', '2026-12-02', '18:00', '20:00', '', false],
    ['adi', '2026-12-03', '18:00', '20:00', '', false],
    ['gram', '2026-12-03', '20:00', '21:30', 'Class 10 · presentación de la Actividad 3', false],
    ['adi', '2026-12-04', '19:00', '20:00', 'sesión extra de una hora', false],
    // Week of 7 Dec — 8 Dec is a public holiday: pending confirmation
    ['adi', '2026-12-08', '18:00', '20:00', 'festivo: pendiente de confirmar', true],
    ['gram', '2026-12-08', '16:00', '17:30', 'Class 12 · resolución de la Actividad 2 · festivo: pendiente de confirmar', true],
    ['adi', '2026-12-11', '19:00', '20:00', 'sesión extra de una hora', false],
    ['adp', '2026-12-11', '09:00', '10:30', '', false],
    // From the week of 14 Dec: ADEL Infantil and Primaria alternate Tue/Thu, English Grammar on Wednesdays
    ['adp', '2026-12-15', '18:00', '20:00', '', false],
    ['gram', '2026-12-16', '18:00', '20:00', 'Class 13', false],
    ['adi', '2026-12-17', '18:00', '20:00', '', false],
    ['adi', '2027-01-05', '18:00', '20:00', '', false],
    ['adp', '2027-01-07', '18:00', '20:00', '', false],
    ['adp', '2027-01-12', '18:00', '20:00', '', false],
    ['gram', '2027-01-13', '18:00', '20:00', 'Class 15', false],
    ['adi', '2027-01-14', '18:00', '20:00', '', false],
    ['adi', '2027-01-19', '18:00', '20:00', '', false],
    ['gram', '2027-01-20', '18:00', '20:00', 'Class 17', false],
    ['adp', '2027-01-21', '18:00', '20:00', '', false],
    // Extra 1-hour sessions (4 per subject), requested from UNIR scheduling: pending confirmation
    ['adi', '2026-12-18', '09:00', '10:00', 'sesión extra (1/4) · pendiente de confirmar', true],
    ['adi', '2027-01-08', '09:00', '10:00', 'sesión extra (2/4) · pendiente de confirmar', true],
    ['adi', '2027-01-15', '09:00', '10:00', 'sesión extra (3/4) · pendiente de confirmar', true],
    ['adi', '2027-01-22', '09:00', '10:00', 'sesión extra (4/4) · pendiente de confirmar', true],
    ['adp', '2026-12-02', '20:00', '21:00', 'sesión extra (1/4) · pendiente de confirmar', true],
    ['adp', '2026-12-11', '10:30', '11:30', 'sesión extra (2/4) · pendiente de confirmar', true],
    ['adp', '2026-12-15', '20:00', '21:00', 'sesión extra (3/4) · pendiente de confirmar', true],
    ['adp', '2027-01-12', '20:00', '21:00', 'sesión extra (4/4) · pendiente de confirmar', true],
    ['gram', '2026-12-09', '20:00', '21:00', 'sesión extra (1/4) · pendiente de confirmar', true],
    ['gram', '2026-12-16', '20:00', '21:00', 'sesión extra (2/4) · pendiente de confirmar', true],
    ['gram', '2027-01-13', '20:00', '21:00', 'sesión extra (3/4): Class 16, repaso y dudas · pendiente de confirmar', true],
    ['gram', '2027-01-20', '20:00', '21:00', 'sesión extra (4/4): Class 18, examen de prueba · pendiente de confirmar', true],
  ],
  notes: {
    'clil:02-11': 'tutoría colectiva inicial',
    'clil:05-06': 'tutoría colectiva final',
    'clil:03-16': 'sesión extra en martes',
    'mas:03-02': 'última sesión',
    'ing:2026-12-04': 'sesión 10 · actividad + feedback UC3',
    'ing:2026-12-11': 'sesión 11 · actividad + feedback UC3',
    'ing:2026-12-18': 'sesión 12 · revisión y feedback UC1-2-3',
    'ing:01-15': 'sesión 13 · tutoría colectiva final',
    'ef:02-08': 'primera sesión',
    'ef:05-03': 'tutoría colectiva final',
  },
  deadlines: [
    ['2026-12-15', 'English Grammar · entrega de la Actividad 3 (23:59)', 'gram'],
    ['2026-12-18', '65GEPR · entrega recomendada de la Evidencia 3', 'ing'],
    ['01-15', '65GEPR · portafolio 1ª convocatoria', 'ing'],
    ['02-05', 'Examen 65GEPR · 1ª convocatoria (18:00–22:00)', 'ing'],
    ['01-11', 'Aulas 62GEPR y 23GEPR configuradas + guía docente', null],
    ['01-22', 'UNIR · última semana de clases', null],
    ['02-01', 'Aulas publicadas + anuncio de bienvenida', null],
    ['02-01', 'UNIR · semana de exámenes (1–5 feb)', null],
    ['04-09', 'Examen Máster · 1ª convocatoria', 'mas'],
    ['04-21', 'Examen Máster · 2ª convocatoria', 'mas'],
    ['05-03', 'Portafolio 2ª C 65GEPR · portafolio 1ª C 23GEPR', 'ing'],
    ['05-06', 'Portafolio 1ª C CLIL 62GEPR', 'clil'],
    ['05-07', 'Portafolio 1ª C 14GEPR (asíncrona)', 'ing'],
    ['05-17', 'Memoria de prácticas · 1ª conv.', 'prac'],
    ['05-28', 'Borrador TFG', 'tfg'],
    ['06-04', 'Fin del periodo de prácticas', 'prac'],
    ['06-11', 'Portafolio 2ª C (62GEPR, 23GEPR, 14GEPR)', null],
    ['06-11', 'Examen 65GEPR · 2ª convocatoria (18:00–22:00)', 'ing'],
    ['06-14', 'Memoria de prácticas · 2ª conv.', 'prac'],
    ['06-21', 'Depósito TFG', 'tfg'],
    ['07-05', 'Defensas TFG (5–9 jul)', 'tfg'],
    ['07-19', 'Acta del 2º claustro horizontal', null],
  ],
  viuHolidays: ['2026-12-08', '2026-12-25', '01-01', '01-06', '01-22', '03-19', '03-26', '04-05', '06-24'],
  noLectivo: ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31',
    '01-04', '01-05', '03-29', '03-30', '03-31', '04-01', '04-02'],
  madrid: { '2026-12-08': 'Inmaculada', '2026-12-25': 'Navidad', '01-01': 'Año Nuevo', '01-06': 'Epifanía', '03-19': 'San José', '03-25': 'Jueves Santo', '03-26': 'Viernes Santo', '05-01': 'Día del Trabajo' },
  exams1: [['01-25', '02-05'], ['05-17', '05-28']],
  exams2: [['06-01', '07-02']],
  semanaSanta: ['03-21', '03-28'],
  tfgSteps: [
    ['1ª convocatoria', [
      ['2026-10-14', 'Tutoría colectiva TFG', ''],
      ['2026-10-19', 'Seminarios de investigación', '19 y 26 oct · 2, 9 y 16 nov'],
      ['2027-05-28', 'Entrega del borrador', ''],
      ['2027-06-21', 'Depósito del TFG', ''],
      ['2027-07-05', 'Periodo de defensa', '5–9 jul 2027'],
    ]],
    ['2ª convocatoria', [
      ['2027-07-23', 'Entrega del borrador', ''],
      ['2027-09-06', 'Depósito del TFG', ''],
      ['2027-09-20', 'Periodo de defensa', '20–24 sep 2027'],
    ]],
  ],
};

// Every fixed class as a flat list with a stable id (used for moves/edits) and the
// iCalendar UID already used by the feed, so a moved class updates in Google Calendar
// instead of appearing twice.
const isoDate = (d) => (d.length === 5 ? `${YEAR}-${d}` : d);
export function baseEntries() {
  const S = SCHEDULE.subjects;
  const out = [];
  for (const [s, days] of Object.entries(SCHEDULE.sessions)) {
    const [start, end] = S[s].h.split('–');
    for (const d of days.split(' ')) {
      const date = isoDate(d);
      out.push({ id: `ses:${s}:${date}`, uid: `ses-${s}-${date.replace(/-/g, '')}`, s, date, start, end,
        note: SCHEDULE.notes[`${s}:${d}`] || '', tent: !!SCHEDULE.tentative[s] });
    }
  }
  for (const [s, date, start, end, note, tent] of SCHEDULE.slots || []) {
    out.push({ id: `slot:${s}:${date}:${start}`, uid: `slot-${s}-${date.replace(/-/g, '')}-${start.replace(':', '')}00`, s, date, start, end,
      note, tent: !!tent });
  }
  return out;
}
