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
    adp: { uni: 'UNIR', n: 'Advanced Didactics · Primaria', short: 'Adv. Did. Primaria', c: '#0e7490' },
    adi: { uni: 'UNIR', n: 'Advanced Didactics · Infantil', short: 'Adv. Did. Infantil', c: '#c2410c' },
    gram: { uni: 'UNIR', n: 'English Grammar', short: 'English Grammar', c: '#4d7c0f' },
  },
  sessions: {
    mas: '01-07 01-14 01-21 01-28 02-02 02-03 02-09 02-10 02-16 02-17 02-23 02-24 03-02',
    clil: '02-11 02-18 02-25 03-04 03-11 03-16 03-18 03-25 04-08 04-15 04-22 04-29 05-06',
    ef: '02-08 02-15 02-22 03-01 03-08 03-15 03-22 04-12 04-19 04-26 05-03',
    ing: '01-15',
  },
  tentative: { ef: true },
  notes: {
    'clil:02-11': 'tutoría colectiva inicial',
    'clil:05-06': 'tutoría colectiva final',
    'clil:03-16': 'sesión extra en martes',
    'mas:03-02': 'última sesión',
    'ing:01-15': 'tutoría colectiva final',
    'ef:02-08': 'primera sesión',
    'ef:05-03': 'tutoría colectiva final',
  },
  deadlines: [
    ['01-11', 'Aulas 62GEPR y 23GEPR configuradas + guía docente', null],
    ['02-01', 'Aulas publicadas + anuncio de bienvenida', null],
    ['04-09', 'Examen Máster · 1ª convocatoria', 'mas'],
    ['04-21', 'Examen Máster · 2ª convocatoria', 'mas'],
    ['05-03', 'Portafolio 2ª C 65GEPR · portafolio 1ª C 23GEPR', 'ing'],
    ['05-06', 'Portafolio 1ª C CLIL 62GEPR', 'clil'],
    ['05-07', 'Portafolio 1ª C 14GEPR (asíncrona)', 'ing'],
    ['05-17', 'Memoria de prácticas · 1ª conv.', 'prac'],
    ['05-28', 'Borrador TFG', 'tfg'],
    ['06-04', 'Fin del periodo de prácticas', 'prac'],
    ['06-11', 'Portafolio 2ª C (62GEPR, 23GEPR, 14GEPR)', null],
    ['06-14', 'Memoria de prácticas · 2ª conv.', 'prac'],
    ['06-21', 'Depósito TFG', 'tfg'],
    ['07-05', 'Defensas TFG (5–9 jul)', 'tfg'],
    ['07-19', 'Acta del 2º claustro horizontal', null],
  ],
  viuHolidays: ['01-01', '01-06', '01-22', '03-19', '03-26', '04-05', '06-24'],
  noLectivo: ['01-04', '01-05', '03-29', '03-30', '03-31', '04-01', '04-02'],
  madrid: { '01-01': 'Año Nuevo', '01-06': 'Epifanía', '03-19': 'San José', '03-25': 'Jueves Santo', '03-26': 'Viernes Santo', '05-01': 'Día del Trabajo' },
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
