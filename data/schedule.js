// Horario ficticio. Edita estos datos para crear el tuyo.
const SCHEDULE = {
  "timezone": "auto",
  "activeDays": [
    0,
    1,
    2,
    3,
    4
  ],
  "subjects": {
    "MAT": {
      "name": "Matemáticas"
    },
    "INF": {
      "name": "Informática"
    },
    "LEN": {
      "name": "Lengua"
    },
    "ING": {
      "name": "Inglés"
    },
    "HIS": {
      "name": "Historia"
    },
    "CIE": {
      "name": "Ciencias"
    },
    "ART": {
      "name": "Arte"
    },
    "REC": {
      "name": "Recreo"
    }
  },
  "slots": [
    {
      "start": "08:00",
      "end": "09:00",
      "days": [
        "MAT",
        "LEN",
        "INF",
        "ING",
        "CIE"
      ]
    },
    {
      "start": "09:00",
      "end": "10:00",
      "days": [
        "INF",
        "MAT",
        "HIS",
        "MAT",
        "LEN"
      ]
    },
    {
      "start": "10:00",
      "end": "10:30",
      "days": [
        "REC",
        "REC",
        "REC",
        "REC",
        "REC"
      ]
    },
    {
      "start": "10:30",
      "end": "11:30",
      "days": [
        "ING",
        "CIE",
        "LEN",
        "INF",
        "ART"
      ]
    },
    {
      "start": "11:30",
      "end": "12:30",
      "days": [
        "HIS",
        "INF",
        "CIE",
        "LEN",
        "MAT"
      ]
    },
    {
      "start": "12:30",
      "end": "13:30",
      "days": [
        "ART",
        "ING",
        "MAT",
        "HIS",
        "INF"
      ]
    }
  ]
};
if(typeof module!=='undefined')module.exports=SCHEDULE;
