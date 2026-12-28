const CONFIG = {
  // Bump this when you change doctors, assignments, or other config data
  // so existing users get prompted to update their localStorage
  "configDataVersion": "2026-12-28T13:58:55Z",
  "places": [
    "Guadagnoli",
    "Baldaccio",
    "M.S.Savino",
    "Subbiano",
    "COT"
  ],
  "slots": [
    {
      "key": "mat",
      "label": "08:00–14:00",
      "hours": 6,
      "icon": "🌅"
    },
    {
      "key": "pom",
      "label": "14:00–20:00",
      "hours": 6,
      "icon": "🌆"
    }
  ],
  "doctors": [
    {
      "id": "mqgp5xpec24f6",
      "name": "Dott. Savianu",
      "patients": 225,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 0,
      "preferredPlace": "M.S.Savino",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": true
        },
        "mer": {
          "mat": true,
          "pom": false
        },
        "gio": {
          "mat": false,
          "pom": true
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2027-01-13",
          "to": "2027-01-13"
        },
        {
          "from": "2027-01-15",
          "to": "2027-01-15"
        },
        {
          "from": "2027-01-16",
          "to": "2027-01-16"
        },
        {
          "from": "2027-01-20",
          "to": "2027-01-20"
        },
        {
          "from": "2027-01-22",
          "to": "2027-01-22"
        },
        {
          "from": "2027-01-23",
          "to": "2027-01-23"
        },
        {
          "from": "2027-01-27",
          "to": "2027-01-27"
        },
        {
          "from": "2027-01-29",
          "to": "2027-01-29"
        },
        {
          "from": "2027-01-30",
          "to": "2027-01-30"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpev7h1m",
      "name": "Dott. Pasini",
      "patients": 126,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 1,
      "preferredPlace": "Subbiano",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": true
        },
        "mer": {
          "mat": true,
          "pom": false
        },
        "gio": {
          "mat": false,
          "pom": false
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-05",
          "to": "2026-11-05"
        },
        {
          "from": "2026-11-06",
          "to": "2026-11-06"
        },
        {
          "from": "2026-11-09",
          "to": "2026-11-09"
        },
        {
          "from": "2026-11-12",
          "to": "2026-11-12"
        },
        {
          "from": "2026-11-19",
          "to": "2026-11-19"
        },
        {
          "from": "2026-11-26",
          "to": "2026-11-26"
        },
        {
          "from": "2026-12-03",
          "to": "2026-12-03"
        },
        {
          "from": "2026-12-10",
          "to": "2026-12-10"
        },
        {
          "from": "2026-12-17",
          "to": "2026-12-17"
        },
        {
          "from": "2027-01-02",
          "to": "2027-01-02"
        },
        {
          "from": "2027-01-07",
          "to": "2027-01-07"
        },
        {
          "from": "2027-01-09",
          "to": "2027-01-09"
        },
        {
          "from": "2027-01-14",
          "to": "2027-01-14"
        },
        {
          "from": "2027-01-16",
          "to": "2027-01-16"
        },
        {
          "from": "2027-01-21",
          "to": "2027-01-21"
        },
        {
          "from": "2027-01-22",
          "to": "2027-01-22"
        },
        {
          "from": "2027-01-23",
          "to": "2027-01-23"
        },
        {
          "from": "2027-01-28",
          "to": "2027-01-28"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpe79zho",
      "name": "Dott. Cerofolini",
      "patients": 133,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 2,
      "preferredPlace": "M.S.Savino",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": true
        },
        "mer": {
          "mat": true,
          "pom": false
        },
        "gio": {
          "mat": false,
          "pom": true
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-10",
          "to": "2026-11-10"
        },
        {
          "from": "2026-11-17",
          "to": "2026-11-17"
        },
        {
          "from": "2026-11-24",
          "to": "2026-11-24"
        },
        {
          "from": "2026-12-03",
          "to": "2026-12-03"
        },
        {
          "from": "2027-01-04",
          "to": "2027-01-04"
        },
        {
          "from": "2027-01-05",
          "to": "2027-01-05"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpemfnc0",
      "name": "Dott. Gavetta",
      "patients": 730,
      "weeklyHours": 24,
      "isPool": false,
      "colorIndex": 3,
      "preferredPlace": null,
      "availability": {
        "lun": {
          "mat": false,
          "pom": true
        },
        "mar": {
          "mat": true,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": true,
          "pom": false
        },
        "ven": {
          "mat": false,
          "pom": true
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-05",
          "to": "2026-11-05"
        },
        {
          "from": "2026-11-10",
          "to": "2026-11-10"
        },
        {
          "from": "2026-11-12",
          "to": "2026-11-12"
        },
        {
          "from": "2026-11-17",
          "to": "2026-11-17"
        },
        {
          "from": "2026-11-19",
          "to": "2026-11-19"
        },
        {
          "from": "2026-11-24",
          "to": "2026-11-24"
        },
        {
          "from": "2026-11-26",
          "to": "2026-11-26"
        },
        {
          "from": "2026-12-01",
          "to": "2026-12-01"
        },
        {
          "from": "2026-12-03",
          "to": "2026-12-03"
        },
        {
          "from": "2026-12-10",
          "to": "2026-12-10"
        },
        {
          "from": "2026-12-15",
          "to": "2026-12-15"
        },
        {
          "from": "2026-12-17",
          "to": "2026-12-17"
        },
        {
          "from": "2026-12-22",
          "to": "2026-12-22"
        },
        {
          "from": "2026-12-29",
          "to": "2026-12-29"
        },
        {
          "from": "2027-01-04",
          "to": "2027-01-04"
        },
        {
          "from": "2027-01-05",
          "to": "2027-01-05"
        },
        {
          "from": "2027-01-07",
          "to": "2027-01-07"
        },
        {
          "from": "2027-01-12",
          "to": "2027-01-12"
        },
        {
          "from": "2027-01-14",
          "to": "2027-01-14"
        },
        {
          "from": "2027-01-19",
          "to": "2027-01-19"
        },
        {
          "from": "2027-01-21",
          "to": "2027-01-21"
        },
        {
          "from": "2027-01-26",
          "to": "2027-01-26"
        },
        {
          "from": "2027-01-28",
          "to": "2027-01-28"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpehbrke",
      "name": "Dott. Sodo",
      "patients": 1322,
      "weeklyHours": 6,
      "isPool": false,
      "colorIndex": 4,
      "preferredPlace": null,
      "availability": {
        "lun": {
          "mat": false,
          "pom": true
        },
        "mar": {
          "mat": true,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": false,
          "pom": true
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-19",
          "to": "2026-11-19"
        },
        {
          "from": "2026-11-20",
          "to": "2026-11-20"
        },
        {
          "from": "2026-11-26",
          "to": "2026-11-26"
        },
        {
          "from": "2026-12-04",
          "to": "2026-12-04"
        },
        {
          "from": "2026-12-05",
          "to": "2026-12-05"
        },
        {
          "from": "2026-12-07",
          "to": "2026-12-07"
        },
        {
          "from": "2026-12-08",
          "to": "2026-12-08"
        },
        {
          "from": "2027-01-01",
          "to": "2027-01-01"
        },
        {
          "from": "2027-01-02",
          "to": "2027-01-02"
        },
        {
          "from": "2027-01-29",
          "to": "2027-01-29"
        },
        {
          "from": "2027-01-30",
          "to": "2027-01-30"
        }
      ],
      "aft": "",
      "monthlyBudget": 48
    },
    {
      "id": "mqgp5xpe8eeqy",
      "name": "Dott. Bensi",
      "patients": 1250,
      "weeklyHours": 6,
      "isPool": false,
      "colorIndex": 5,
      "preferredPlace": "Subbiano",
      "availability": {
        "lun": {
          "mat": false,
          "pom": true
        },
        "mar": {
          "mat": true,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": true,
          "pom": false
        },
        "ven": {
          "mat": false,
          "pom": true
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-05",
          "to": "2026-11-05"
        },
        {
          "from": "2026-11-06",
          "to": "2026-11-06"
        },
        {
          "from": "2027-01-13",
          "to": "2027-01-13"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpe3wotk",
      "name": "Dott. Gabrielli",
      "patients": 171,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 6,
      "preferredPlace": "M.S.Savino",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": true
        },
        "mer": {
          "mat": true,
          "pom": false
        },
        "gio": {
          "mat": false,
          "pom": true
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-09",
          "to": "2026-11-09"
        },
        {
          "from": "2026-11-10",
          "to": "2026-11-10"
        },
        {
          "from": "2026-11-11",
          "to": "2026-11-11"
        },
        {
          "from": "2026-11-27",
          "to": "2026-11-27"
        },
        {
          "from": "2026-12-07",
          "to": "2026-12-07"
        },
        {
          "from": "2026-12-08",
          "to": "2026-12-08"
        },
        {
          "from": "2026-12-09",
          "to": "2026-12-09"
        },
        {
          "from": "2026-12-10",
          "to": "2026-12-10"
        },
        {
          "from": "2026-12-11",
          "to": "2026-12-11"
        },
        {
          "from": "2026-12-12",
          "to": "2026-12-12"
        },
        {
          "from": "2027-01-04",
          "to": "2027-01-04"
        },
        {
          "from": "2027-01-05",
          "to": "2027-01-05"
        },
        {
          "from": "2027-01-06",
          "to": "2027-01-06"
        },
        {
          "from": "2027-01-07",
          "to": "2027-01-07"
        },
        {
          "from": "2027-01-08",
          "to": "2027-01-08"
        },
        {
          "from": "2027-01-09",
          "to": "2027-01-09"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpeohiai",
      "name": "Dott. Graziotti",
      "patients": 60,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 7,
      "preferredPlace": "M.S.Savino",
      "availability": {
        "lun": {
          "mat": false,
          "pom": true
        },
        "mar": {
          "mat": true,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": true,
          "pom": false
        },
        "ven": {
          "mat": true,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-20",
          "to": "2026-11-20"
        },
        {
          "from": "2026-12-03",
          "to": "2026-12-03"
        },
        {
          "from": "2026-12-05",
          "to": "2026-12-05"
        },
        {
          "from": "2026-12-07",
          "to": "2026-12-07"
        }
      ],
      "aft": ""
    },
    {
      "id": "mqgp5xpekiw12",
      "name": "Dott. Miroballo",
      "patients": 554,
      "weeklyHours": 24,
      "isPool": false,
      "colorIndex": 8,
      "preferredPlace": "M.S.Savino",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": false,
          "pom": false
        },
        "ven": {
          "mat": false,
          "pom": false
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [],
      "aft": ""
    },
    {
      "id": "mqgp5xpe6gb6b",
      "name": "Dott. Zuppardo",
      "patients": 1,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 9,
      "preferredPlace": "Subbiano",
      "availability": {
        "lun": {
          "mat": true,
          "pom": false
        },
        "mar": {
          "mat": false,
          "pom": true
        },
        "mer": {
          "mat": true,
          "pom": false
        },
        "gio": {
          "mat": true,
          "pom": false
        },
        "ven": {
          "mat": false,
          "pom": true
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2026-11-06",
          "to": "2026-11-06"
        },
        {
          "from": "2026-11-09",
          "to": "2026-11-09"
        },
        {
          "from": "2026-11-13",
          "to": "2026-11-13"
        },
        {
          "from": "2026-11-20",
          "to": "2026-11-20"
        },
        {
          "from": "2026-12-11",
          "to": "2026-12-11"
        },
        {
          "from": "2026-12-14",
          "to": "2026-12-14"
        },
        {
          "from": "2026-12-18",
          "to": "2026-12-18"
        },
        {
          "from": "2026-12-24",
          "to": "2026-12-24"
        },
        {
          "from": "2027-01-15",
          "to": "2027-01-15"
        },
        {
          "from": "2027-01-16",
          "to": "2027-01-16"
        },
        {
          "from": "2027-01-29",
          "to": "2027-01-29"
        },
        {
          "from": "2027-01-30",
          "to": "2027-01-30"
        }
      ],
      "aft": ""
    },
    {
      "id": "mrasudwdk87n",
      "name": "Olivieri",
      "patients": 122,
      "weeklyHours": 38,
      "isPool": false,
      "colorIndex": 15,
      "preferredPlace": null,
      "availability": {
        "lun": {
          "mat": false,
          "pom": true
        },
        "mar": {
          "mat": true,
          "pom": false
        },
        "mer": {
          "mat": false,
          "pom": true
        },
        "gio": {
          "mat": true,
          "pom": false
        },
        "ven": {
          "mat": false,
          "pom": true
        },
        "sab": {
          "mat": true
        }
      },
      "unavailPeriods": [
        {
          "from": "2027-01-22",
          "to": "2027-01-22"
        }
      ],
      "aft": ""
    }
  ],
  "assignments": {
    "2026-08-03_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-03_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-03_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-08-03_pom_Subbiano": "mrasudwdk87n",
    "2026-08-04_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-04_mat_Subbiano": "mqgp5xpemfnc0",
    "2026-08-04_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-04_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-05_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-05_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-05_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-05_pom_Subbiano": "mrasudwdk87n",
    "2026-08-06_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-06_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-06_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-08-06_pom_Subbiano": "mqgp5xpehbrke",
    "2026-08-07_mat_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-08-07_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-07_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-07_pom_Subbiano": "mrasudwdk87n",
    "2026-08-10_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-10_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-10_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-08-10_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-08-11_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-11_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-08-11_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-11_pom_Subbiano": "mqgp5xpe3wotk",
    "2026-08-12_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-12_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-12_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-12_pom_Subbiano": "mrasudwdk87n",
    "2026-08-13_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-13_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-13_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-08-13_pom_Subbiano": "mqgp5xpe79zho",
    "2026-08-17_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-17_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-17_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-08-17_pom_Subbiano": "mrasudwdk87n",
    "2026-08-18_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-18_mat_Subbiano": "mqgp5xpehbrke",
    "2026-08-18_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-18_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-19_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-19_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-19_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-19_pom_Subbiano": "mrasudwdk87n",
    "2026-08-20_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-20_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-20_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-20_pom_Subbiano": "mqgp5xpec24f6",
    "2026-08-21_mat_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-08-21_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-21_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-21_pom_Subbiano": "mrasudwdk87n",
    "2026-08-24_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-24_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-24_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-08-24_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-08-25_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-25_mat_Subbiano": "mrasudwdk87n",
    "2026-08-25_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-25_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-26_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-26_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-26_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-26_pom_Subbiano": "mrasudwdk87n",
    "2026-08-27_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-08-27_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-27_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-27_pom_Subbiano": "mqgp5xpehbrke",
    "2026-08-28_mat_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-08-28_mat_Subbiano": "mqgp5xpec24f6",
    "2026-08-28_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-08-28_pom_Subbiano": "mrasudwdk87n",
    "2026-08-31_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-08-31_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-08-31_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-08-31_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-09-01_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-01_mat_Subbiano": "mrasudwdk87n",
    "2026-09-01_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-01_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-02_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-02_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-02_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-02_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-09-03_mat_M.S.Savino": "mrasudwdk87n",
    "2026-09-03_mat_Subbiano": "mqgp5xpe3wotk",
    "2026-09-03_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-09-03_pom_Subbiano": "mqgp5xpec24f6",
    "2026-09-04_mat_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-09-04_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-04_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-04_pom_Subbiano": "mrasudwdk87n",
    "2026-09-07_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-07_mat_Subbiano": "mqgp5xpe79zho",
    "2026-09-07_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-09-07_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-09-08_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-08_mat_Subbiano": "mrasudwdk87n",
    "2026-09-08_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-08_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-09_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-09_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-09_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-09_pom_Subbiano": "mrasudwdk87n",
    "2026-09-10_mat_M.S.Savino": "mqgp5xpemfnc0",
    "2026-09-10_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-10_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-10_pom_Subbiano": "mqgp5xpec24f6",
    "2026-09-11_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-09-11_mat_Subbiano": "mqgp5xpehbrke",
    "2026-09-11_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-11_pom_Subbiano": "mqgp5xpe79zho",
    "2026-09-14_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-14_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-14_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-09-14_pom_Subbiano": "mqgp5xpehbrke",
    "2026-09-15_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-15_mat_Subbiano": "mrasudwdk87n",
    "2026-09-15_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-15_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-16_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-16_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-16_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-09-16_pom_Subbiano": "mrasudwdk87n",
    "2026-09-17_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-17_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-17_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-17_pom_Subbiano": "mqgp5xpec24f6",
    "2026-09-18_mat_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-09-18_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-18_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-18_pom_Subbiano": "mrasudwdk87n",
    "2026-09-21_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-21_mat_Subbiano": "mqgp5xpe79zho",
    "2026-09-21_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-09-21_pom_Subbiano": "mrasudwdk87n",
    "2026-09-22_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-22_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-09-22_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-09-22_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-23_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-23_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-09-23_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-09-23_pom_Subbiano": "mrasudwdk87n",
    "2026-09-24_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-09-24_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-24_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-24_pom_Subbiano": "mqgp5xpev7h1m",
    "2026-09-25_mat_M.S.Savino": "mqgp5xpehbrke",
    "2026-09-25_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-25_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-09-25_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-28_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-28_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-28_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-09-28_pom_Subbiano": "mqgp5xpekiw12",
    "2026-09-29_mat_M.S.Savino": "mrasudwdk87n",
    "2026-09-29_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-09-29_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-09-29_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-09-30_mat_M.S.Savino": "mqgp5xpe6gb6b",
    "2026-09-30_mat_Subbiano": "mqgp5xpec24f6",
    "2026-09-30_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-09-30_pom_Subbiano": "mrasudwdk87n",
    "2026-10-01_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-01_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-01_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-10-01_pom_Subbiano": "mqgp5xpe8eeqy",
    "2026-10-02_mat_M.S.Savino": "mqgp5xpev7h1m",
    "2026-10-02_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-02_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-02_pom_Subbiano": "mrasudwdk87n",
    "2026-10-05_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-05_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-05_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-10-05_pom_Subbiano": "mrasudwdk87n",
    "2026-10-06_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-06_mat_Subbiano": "mqgp5xpehbrke",
    "2026-10-06_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-06_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-07_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-07_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-10-07_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-10-07_pom_Subbiano": "mrasudwdk87n",
    "2026-10-08_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-08_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-08_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-08_pom_Subbiano": "mqgp5xpec24f6",
    "2026-10-09_mat_M.S.Savino": "mqgp5xpev7h1m",
    "2026-10-09_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-09_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-09_pom_Subbiano": "mqgp5xpe79zho",
    "2026-10-12_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-12_mat_Subbiano": "mqgp5xpe79zho",
    "2026-10-12_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-10-12_pom_Subbiano": "mrasudwdk87n",
    "2026-10-13_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-13_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-10-13_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-13_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-14_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-14_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-14_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-10-14_pom_Subbiano": "mrasudwdk87n",
    "2026-10-15_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-15_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-15_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-15_pom_Subbiano": "mqgp5xpec24f6",
    "2026-10-16_mat_M.S.Savino": "mqgp5xpev7h1m",
    "2026-10-16_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-16_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-16_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-19_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-19_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-19_pom_M.S.Savino": "mrasudwdk87n",
    "2026-10-19_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-10-20_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-20_mat_Subbiano": "mqgp5xpehbrke",
    "2026-10-20_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-20_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-21_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-21_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-21_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-21_pom_Subbiano": "mrasudwdk87n",
    "2026-10-22_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-22_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-22_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-22_pom_Subbiano": "mqgp5xpec24f6",
    "2026-10-23_mat_M.S.Savino": "mqgp5xpev7h1m",
    "2026-10-23_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-23_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-23_pom_Subbiano": "mrasudwdk87n",
    "2026-10-26_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-26_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-10-26_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-10-26_pom_Subbiano": "mrasudwdk87n",
    "2026-10-27_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-27_mat_Subbiano": "mrasudwdk87n",
    "2026-10-27_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-27_pom_Subbiano": "mqgp5xpe79zho",
    "2026-10-28_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-10-28_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-10-28_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-10-28_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-10-29_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-29_mat_Subbiano": "mrasudwdk87n",
    "2026-10-29_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-10-29_pom_Subbiano": "mqgp5xpec24f6",
    "2026-10-30_mat_M.S.Savino": "mqgp5xpev7h1m",
    "2026-10-30_mat_Subbiano": "mqgp5xpec24f6",
    "2026-10-30_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-10-30_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-02_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-02_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-02_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-11-02_pom_Subbiano": "mqgp5xpehbrke",
    "2026-11-03_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-03_mat_Subbiano": "mrasudwdk87n",
    "2026-11-03_pom_M.S.Savino": "mqgp5xpev7h1m",
    "2026-11-03_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-04_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-04_mat_Subbiano": "mqgp5xpe3wotk",
    "2026-11-04_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-04_pom_Subbiano": "mrasudwdk87n",
    "2026-11-05_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-05_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-05_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-05_pom_Subbiano": "mqgp5xpe79zho",
    "2026-11-06_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-06_mat_Subbiano": "mqgp5xpehbrke",
    "2026-11-06_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-06_pom_Subbiano": "mqgp5xpe3wotk",
    "2026-11-09_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-09_mat_Subbiano": "mqgp5xpeohiai",
    "2026-11-09_pom_M.S.Savino": "mrasudwdk87n",
    "2026-11-09_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-11-10_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-10_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-11-10_pom_M.S.Savino": "mqgp5xpev7h1m",
    "2026-11-10_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-11_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-11_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-11_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-11_pom_Subbiano": "mqgp5xpekiw12",
    "2026-11-12_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-12_mat_Subbiano": "mrasudwdk87n",
    "2026-11-12_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-12_pom_Subbiano": "mqgp5xpec24f6",
    "2026-11-13_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-13_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-11-13_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-13_pom_Subbiano": "mrasudwdk87n",
    "2026-11-16_mat_M.S.Savino": "mqgp5xpekiw12",
    "2026-11-16_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-11-16_pom_M.S.Savino": "mqgp5xpe8eeqy",
    "2026-11-16_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-11-17_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-17_mat_Subbiano": "mrasudwdk87n",
    "2026-11-17_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-17_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-18_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-18_mat_Subbiano": "mqgp5xpe79zho",
    "2026-11-18_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-18_pom_Subbiano": "mqgp5xpekiw12",
    "2026-11-19_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-19_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-19_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-19_pom_Subbiano": "mqgp5xpec24f6",
    "2026-11-20_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-20_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-11-20_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-20_pom_Subbiano": "mrasudwdk87n",
    "2026-11-23_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-23_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-11-23_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-11-23_pom_Subbiano": "mqgp5xpe8eeqy",
    "2026-11-24_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-24_mat_Subbiano": "mrasudwdk87n",
    "2026-11-24_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-24_pom_Subbiano": "mqgp5xpec24f6",
    "2026-11-25_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-25_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-25_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-11-25_pom_Subbiano": "mrasudwdk87n",
    "2026-11-26_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-26_mat_Subbiano": "mqgp5xpeohiai",
    "2026-11-26_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-11-26_pom_Subbiano": "mqgp5xpec24f6",
    "2026-11-27_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-11-27_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-11-27_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-11-27_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-30_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-11-30_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-11-30_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-11-30_pom_Subbiano": "mrasudwdk87n",
    "2026-12-01_mat_COT": "mrasudwdk87n",
    "2026-12-01_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-01_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-12-01_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-12-01_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-02_mat_COT": "mqgp5xpe79zho",
    "2026-12-02_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-02_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-12-02_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-02_pom_Subbiano": "mqgp5xpekiw12",
    "2026-12-03_mat_COT": "mrasudwdk87n",
    "2026-12-03_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-03_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-03_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-03_pom_Subbiano": "mqgp5xpehbrke",
    "2026-12-04_mat_COT": "mqgp5xpec24f6",
    "2026-12-04_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-12-04_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-04_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-04_pom_Subbiano": "mqgp5xpeohiai",
    "2026-12-05_mat_COT": "mqgp5xpe6gb6b",
    "2026-12-07_mat_COT": "mrasudwdk87n",
    "2026-12-09_mat_COT": "mqgp5xpev7h1m",
    "2026-12-09_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-12-09_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-09_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-12-09_pom_Subbiano": "mqgp5xpeohiai",
    "2026-12-10_mat_COT": "mrasudwdk87n",
    "2026-12-10_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-10_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-10_pom_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-10_pom_Subbiano": "mqgp5xpe79zho",
    "2026-12-11_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-11_mat_Subbiano": "mqgp5xpe79zho",
    "2026-12-11_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-11_pom_Subbiano": "mrasudwdk87n",
    "2026-12-12_mat_COT": "mqgp5xpec24f6",
    "2026-12-14_mat_COT": "mqgp5xpev7h1m",
    "2026-12-14_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-14_mat_Subbiano": "mqgp5xpe79zho",
    "2026-12-14_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-12-14_pom_Subbiano": "mrasudwdk87n",
    "2026-12-15_mat_COT": "mrasudwdk87n",
    "2026-12-15_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-15_mat_Subbiano": "mqgp5xpehbrke",
    "2026-12-15_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-15_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-16_mat_COT": "mqgp5xpe79zho",
    "2026-12-16_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-16_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-16_pom_M.S.Savino": "mqgp5xpekiw12",
    "2026-12-16_pom_Subbiano": "mqgp5xpeohiai",
    "2026-12-17_mat_COT": "mrasudwdk87n",
    "2026-12-17_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-17_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-17_pom_M.S.Savino": "mqgp5xpe79zho",
    "2026-12-17_pom_Subbiano": "mqgp5xpec24f6",
    "2026-12-18_mat_COT": "mqgp5xpev7h1m",
    "2026-12-18_mat_M.S.Savino": "mqgp5xpe79zho",
    "2026-12-18_mat_Subbiano": "mqgp5xpec24f6",
    "2026-12-18_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-18_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-12-19_mat_COT": "mqgp5xpeohiai",
    "2026-12-21_mat_COT": "mqgp5xpekiw12",
    "2026-12-21_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-21_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-21_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-12-21_pom_Subbiano": "mrasudwdk87n",
    "2026-12-22_mat_COT": "mqgp5xpehbrke",
    "2026-12-22_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-22_mat_Subbiano": "mqgp5xpe8eeqy",
    "2026-12-22_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-22_pom_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-23_mat_COT": "mqgp5xpe79zho",
    "2026-12-23_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-23_mat_Subbiano": "mqgp5xpev7h1m",
    "2026-12-23_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-23_pom_Subbiano": "mqgp5xpemfnc0",
    "2026-12-24_mat_COT": "mqgp5xpe3wotk",
    "2026-12-28_mat_COT": "mqgp5xpec24f6",
    "2026-12-28_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-28_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-28_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2026-12-28_pom_Subbiano": "mrasudwdk87n",
    "2026-12-29_mat_COT": "mqgp5xpe8eeqy",
    "2026-12-29_mat_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-29_mat_Subbiano": "mrasudwdk87n",
    "2026-12-29_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2026-12-29_pom_Subbiano": "mqgp5xpe79zho",
    "2026-12-30_mat_COT": "mqgp5xpev7h1m",
    "2026-12-30_mat_M.S.Savino": "mqgp5xpec24f6",
    "2026-12-30_mat_Subbiano": "mqgp5xpe6gb6b",
    "2026-12-30_pom_M.S.Savino": "mqgp5xpeohiai",
    "2026-12-30_pom_Subbiano": "mqgp5xpekiw12",
    "2026-12-31_mat_COT": "mqgp5xpe79zho",
    "2027-01-04_mat_COT": "mqgp5xpev7h1m",
    "2027-01-04_mat_M.S.Savino": "mqgp5xpec24f6",
    "2027-01-04_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-04_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-04_pom_Subbiano": "mrasudwdk87n",
    "2027-01-07_mat_COT": "mrasudwdk87n",
    "2027-01-07_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-07_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-07_pom_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-07_pom_Subbiano": "mqgp5xpec24f6",
    "2027-01-08_mat_COT": "mqgp5xpe79zho",
    "2027-01-08_mat_M.S.Savino": "mqgp5xpec24f6",
    "2027-01-08_mat_Subbiano": "mqgp5xpev7h1m",
    "2027-01-08_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-08_pom_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-09_mat_COT": "mqgp5xpec24f6",
    "2027-01-11_mat_COT": "mqgp5xpec24f6",
    "2027-01-11_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-11_mat_Subbiano": "mqgp5xpe79zho",
    "2027-01-11_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-11_pom_Subbiano": "mqgp5xpemfnc0",
    "2027-01-12_mat_COT": "mrasudwdk87n",
    "2027-01-12_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-12_mat_Subbiano": "mqgp5xpe8eeqy",
    "2027-01-12_pom_M.S.Savino": "mqgp5xpec24f6",
    "2027-01-12_pom_Subbiano": "mqgp5xpev7h1m",
    "2027-01-13_mat_COT": "mqgp5xpev7h1m",
    "2027-01-13_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-13_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-13_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-13_pom_Subbiano": "mqgp5xpekiw12",
    "2027-01-14_mat_COT": "mrasudwdk87n",
    "2027-01-14_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-14_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-14_pom_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-14_pom_Subbiano": "mqgp5xpec24f6",
    "2027-01-15_mat_COT": "mqgp5xpev7h1m",
    "2027-01-15_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-15_mat_Subbiano": "mqgp5xpe79zho",
    "2027-01-15_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2027-01-15_pom_Subbiano": "mrasudwdk87n",
    "2027-01-18_mat_COT": "mqgp5xpe79zho",
    "2027-01-18_mat_M.S.Savino": "mqgp5xpec24f6",
    "2027-01-18_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-18_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-18_pom_Subbiano": "mqgp5xpemfnc0",
    "2027-01-19_mat_COT": "mqgp5xpehbrke",
    "2027-01-19_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-19_mat_Subbiano": "mrasudwdk87n",
    "2027-01-19_pom_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-19_pom_Subbiano": "mqgp5xpec24f6",
    "2027-01-20_mat_COT": "mqgp5xpev7h1m",
    "2027-01-20_mat_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-20_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-20_pom_M.S.Savino": "mqgp5xpekiw12",
    "2027-01-20_pom_Subbiano": "mqgp5xpemfnc0",
    "2027-01-21_mat_COT": "mrasudwdk87n",
    "2027-01-21_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-21_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-21_pom_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-21_pom_Subbiano": "mqgp5xpec24f6",
    "2027-01-22_mat_COT": "mqgp5xpe3wotk",
    "2027-01-22_mat_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-22_mat_Subbiano": "mqgp5xpev7h1m",
    "2027-01-22_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2027-01-22_pom_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-25_mat_COT": "mqgp5xpec24f6",
    "2027-01-25_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-25_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-25_pom_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-25_pom_Subbiano": "mrasudwdk87n",
    "2027-01-26_mat_COT": "mqgp5xpe8eeqy",
    "2027-01-26_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-26_mat_Subbiano": "mqgp5xpehbrke",
    "2027-01-26_pom_M.S.Savino": "mqgp5xpec24f6",
    "2027-01-26_pom_Subbiano": "mqgp5xpe3wotk",
    "2027-01-27_mat_COT": "mqgp5xpe79zho",
    "2027-01-27_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-27_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-27_pom_M.S.Savino": "mqgp5xpekiw12",
    "2027-01-27_pom_Subbiano": "mqgp5xpeohiai",
    "2027-01-28_mat_COT": "mrasudwdk87n",
    "2027-01-28_mat_M.S.Savino": "mqgp5xpeohiai",
    "2027-01-28_mat_Subbiano": "mqgp5xpe6gb6b",
    "2027-01-28_pom_M.S.Savino": "mqgp5xpe79zho",
    "2027-01-28_pom_Subbiano": "mqgp5xpec24f6",
    "2027-01-29_mat_COT": "mqgp5xpev7h1m",
    "2027-01-29_mat_M.S.Savino": "mqgp5xpe3wotk",
    "2027-01-29_mat_Subbiano": "mqgp5xpe79zho",
    "2027-01-29_pom_M.S.Savino": "mqgp5xpemfnc0",
    "2027-01-29_pom_Subbiano": "mrasudwdk87n",
    "2027-01-30_mat_COT": "mqgp5xpev7h1m"
  },
  "closedDays": [
    "2026-12-07",
    "2026-12-24",
    "2026-12-31",
    "2027-01-05"
  ],
  "placeSchedules": {
    "COT": {
      "slots": [
        "mat"
      ],
      "days": [
        "lun",
        "mar",
        "mer",
        "gio",
        "ven",
        "sab"
      ]
    },
    "Baldaccio": {
      "slots": [
        "mat",
        "pom"
      ],
      "days": [
        "lun",
        "mar",
        "mer",
        "gio",
        "ven"
      ]
    },
    "Guadagnoli": {
      "slots": [
        "mat",
        "pom"
      ],
      "days": [
        "lun",
        "mar",
        "mer",
        "gio",
        "ven"
      ]
    }
  },
  "placeInactive": {
    "Baldaccio": [
      "2027-01"
    ],
    "Guadagnoli": [
      "2027-01"
    ]
  },
  "placeActiveFrom": {
    "Baldaccio": "2027-01",
    "Guadagnoli": "2027-01"
  },
  "placeActiveUntil": {},
  "placeOpenDays": {
    "COT": [
      "2026-12-07",
      "2026-12-24",
      "2026-12-31",
      "2027-01-05"
    ]
  }
};
