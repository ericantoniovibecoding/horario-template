// Fechas ficticias, sin relación con ningún centro.
const SCHOOL_CALENDAR = {
  "sourceStart": "2026-09-01",
  "sourceEnd": "2027-07-31",
  "courseStart": "2026-09-01",
  "courseEnd": "2027-06-30",
  "breaks": [
    {
      "start": "2026-12-24",
      "end": "2027-01-06",
      "name": "Vacaciones de Navidad",
      "message": "No hay clases."
    },
    {
      "start": "2027-03-22",
      "end": "2027-03-28",
      "name": "Vacaciones de primavera",
      "message": "No hay clases."
    }
  ],
  "holidays": {
    "2026-10-19": "Festivo de ejemplo",
    "2027-02-12": "Festivo de ejemplo",
    "2027-05-07": "Festivo de ejemplo"
  },
  "events": {
    "2026-12-18": [
      "Entrega de calificaciones"
    ],
    "2027-03-15": [
      "Entrega de calificaciones"
    ],
    "2027-06-30": [
      "Fin de curso"
    ]
  }
};
if(typeof module!=='undefined')module.exports=SCHOOL_CALENDAR;
