'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "kr-age-man",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "C",
    "D",
    "E"
  ],
  "LAW_META": {
    "region": "KR",
    "jurisdiction": "KR",
    "taxYear": 2027,
    "effectiveFrom": "2023-06-28",
    "effectiveTo": "2027-12-31",
    "reviewDue": "2027-12-31",
    "authority": "Ministry of Government Legislation (MOLEG) & National Law Information Center",
    "officialUrl": "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%96%89%EC%A0%95%EA%B8%B0%EB%B3%B8%EB%B2%95",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Seoul",
    "sources": [
      "Framework Act on Administration Art. 7-2 (Act No. 19148, eff. 2023-06-28)",
      "Civil Act Art. 4 (Act No. 10429, eff. 2013-07-01), Art. 158 (Act No. 19098, eff. 2023-06-28), Arts. 159-160 (Act No. 471, eff. 1960-01-01)",
      "Youth Protection Act Art. 2(1) (Act No. 6479, eff. 2001-08-25; retained in Act No. 21537, eff. 2026-10-08)",
      "Military Service Act Art. 11 (cohort entry year turning 19)",
      "Public Official Election Act Art. 15 (Act No. 16864, eff. 2020-01-14)"
    ],
    "exclusions": [
      "Criminal liability ages and school-entry cutoff rules are outside the four displayed threshold cards",
      "Local election non-age residency/permanent-resident requirements (Election Act Art. 15(2))",
      "Military exam deferral/carryover and exemption decisions beyond initial cohort year",
      "Exact Lunar New Year / Ipchun zodiac boundary lookup (offline Gregorian year with Jan-Feb caveat)"
    ],
    "assumptions": [
      "Historical comparison dates prior to 2023-06-28 are evaluated under current statutory age definitions for comparison reference",
      "Traditional Korean Age (세는 나이) and 60-year zodiac (띠) are non-statutory conventions"
    ]
  },
  "ruleSets": [
    {
      "id": "kr-age-unified-2023",
      "from": "2023-06-28",
      "toExclusive": "2028-01-01",
      "paramsRef": "kr2023"
    }
  ],
  "format": {
    "currency": "XXX",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "FLOOR"
  },
  "inputs": [
    {
      "id": "birthDate",
      "type": "date",
      "default": "2008-01-05",
      "privacy": "public",
      "required": true
    },
    {
      "id": "refDate",
      "type": "date",
      "default": "2027-01-01",
      "privacy": "public",
      "required": true
    },
    {
      "id": "birthYear",
      "type": "integer",
      "min": "1920",
      "max": "2100",
      "default": "2008",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "birthMonth",
      "type": "integer",
      "min": "1",
      "max": "12",
      "default": "1",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "birthDay",
      "type": "integer",
      "min": "1",
      "max": "31",
      "default": "5",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "refYear",
      "type": "integer",
      "min": "1920",
      "max": "2100",
      "default": "2027",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "refMonth",
      "type": "integer",
      "min": "1",
      "max": "12",
      "default": "1",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "refDay",
      "type": "integer",
      "min": "1",
      "max": "31",
      "default": "1",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    }
  ],
  "params": {
    "kr2023": {
      "yeonThreshold": "19",
      "militaryThreshold": "19",
      "voteAge": "18",
      "adultAge": "19",
      "zodiacOffset": "4"
    }
  },
  "nodes": [
    {
      "id": "bL4Q",
      "op": "math.divRound",
      "args": [
        "$in.birthYear",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bL4P",
      "op": "math.mul",
      "args": [
        "$n.bL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "bL4Mod",
      "op": "math.sub",
      "args": [
        "$in.birthYear",
        "$n.bL4P"
      ]
    },
    {
      "id": "bL100Q",
      "op": "math.divRound",
      "args": [
        "$in.birthYear",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bL100P",
      "op": "math.mul",
      "args": [
        "$n.bL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "bL100Mod",
      "op": "math.sub",
      "args": [
        "$in.birthYear",
        "$n.bL100P"
      ]
    },
    {
      "id": "bL400Q",
      "op": "math.divRound",
      "args": [
        "$in.birthYear",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bL400P",
      "op": "math.mul",
      "args": [
        "$n.bL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "bL400Mod",
      "op": "math.sub",
      "args": [
        "$in.birthYear",
        "$n.bL400P"
      ]
    },
    {
      "id": "bLD4",
      "op": "logic.eq",
      "args": [
        "$n.bL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bLND100",
      "op": "logic.ne",
      "args": [
        "$n.bL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bLD400",
      "op": "logic.eq",
      "args": [
        "$n.bL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bLRuleA",
      "op": "logic.and",
      "args": [
        "$n.bLD4",
        "$n.bLND100"
      ]
    },
    {
      "id": "bLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.bLRuleA",
        "$n.bLD400"
      ]
    },
    {
      "id": "bMIsFeb",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bMFebDays",
      "op": "logic.if",
      "args": [
        "$n.bLIsLeap",
        {
          "int": "29"
        },
        {
          "int": "28"
        }
      ]
    },
    {
      "id": "bMIs4",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "bMIs6",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "bMIs9",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "bMIs11",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "bMIs30",
      "op": "logic.or",
      "args": [
        "$n.bMIs4",
        "$n.bMIs6",
        "$n.bMIs9",
        "$n.bMIs11"
      ]
    },
    {
      "id": "bMNonFebDays",
      "op": "logic.if",
      "args": [
        "$n.bMIs30",
        {
          "int": "30"
        },
        {
          "int": "31"
        }
      ]
    },
    {
      "id": "bMMaxDay",
      "op": "logic.if",
      "args": [
        "$n.bMIsFeb",
        "$n.bMFebDays",
        "$n.bMNonFebDays"
      ]
    },
    {
      "id": "validBirthDay",
      "op": "round.clamp",
      "args": [
        "$in.birthDay"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": "$n.bMMaxDay",
      "errorField": "birthDay"
    },
    {
      "id": "rL4Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rL4P",
      "op": "math.mul",
      "args": [
        "$n.rL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "rL4Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.rL4P"
      ]
    },
    {
      "id": "rL100Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rL100P",
      "op": "math.mul",
      "args": [
        "$n.rL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "rL100Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.rL100P"
      ]
    },
    {
      "id": "rL400Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rL400P",
      "op": "math.mul",
      "args": [
        "$n.rL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "rL400Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.rL400P"
      ]
    },
    {
      "id": "rLD4",
      "op": "logic.eq",
      "args": [
        "$n.rL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rLND100",
      "op": "logic.ne",
      "args": [
        "$n.rL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rLD400",
      "op": "logic.eq",
      "args": [
        "$n.rL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rLRuleA",
      "op": "logic.and",
      "args": [
        "$n.rLD4",
        "$n.rLND100"
      ]
    },
    {
      "id": "rLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.rLRuleA",
        "$n.rLD400"
      ]
    },
    {
      "id": "rMIsFeb",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "rMFebDays",
      "op": "logic.if",
      "args": [
        "$n.rLIsLeap",
        {
          "int": "29"
        },
        {
          "int": "28"
        }
      ]
    },
    {
      "id": "rMIs4",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "rMIs6",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "rMIs9",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "rMIs11",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "rMIs30",
      "op": "logic.or",
      "args": [
        "$n.rMIs4",
        "$n.rMIs6",
        "$n.rMIs9",
        "$n.rMIs11"
      ]
    },
    {
      "id": "rMNonFebDays",
      "op": "logic.if",
      "args": [
        "$n.rMIs30",
        {
          "int": "30"
        },
        {
          "int": "31"
        }
      ]
    },
    {
      "id": "rMMaxDay",
      "op": "logic.if",
      "args": [
        "$n.rMIsFeb",
        "$n.rMFebDays",
        "$n.rMNonFebDays"
      ]
    },
    {
      "id": "validRefDay",
      "op": "round.clamp",
      "args": [
        "$in.refDay"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": "$n.rMMaxDay",
      "errorField": "refDay"
    },
    {
      "id": "birthDateCheck",
      "op": "const",
      "args": [],
      "value": "$in.birthDate",
      "requires": [
        "$in.birthDate"
      ],
      "errorField": "birthDate"
    },
    {
      "id": "refDateCheck",
      "op": "const",
      "args": [],
      "value": "$in.refDate",
      "requires": [
        "$in.refDate"
      ],
      "errorField": "refDate"
    },
    {
      "id": "bDMLe2",
      "op": "logic.lte",
      "args": [
        "$in.birthMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bDYAdj",
      "op": "logic.if",
      "args": [
        "$n.bDMLe2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bDYr",
      "op": "math.sub",
      "args": [
        "$in.birthYear",
        "$n.bDYAdj"
      ]
    },
    {
      "id": "bDEra",
      "op": "math.divRound",
      "args": [
        "$n.bDYr",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bDEra400",
      "op": "math.mul",
      "args": [
        "$n.bDEra",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "bDYoe",
      "op": "math.sub",
      "args": [
        "$n.bDYr",
        "$n.bDEra400"
      ]
    },
    {
      "id": "bDMOff",
      "op": "logic.if",
      "args": [
        "$n.bDMLe2",
        {
          "int": "9"
        },
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "bDMp",
      "op": "math.add",
      "args": [
        "$in.birthMonth",
        "$n.bDMOff"
      ]
    },
    {
      "id": "bDMp153",
      "op": "math.mul",
      "args": [
        "$n.bDMp",
        {
          "int": "153"
        }
      ]
    },
    {
      "id": "bDMp2",
      "op": "math.add",
      "args": [
        "$n.bDMp153",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bDMp5",
      "op": "math.divRound",
      "args": [
        "$n.bDMp2",
        {
          "int": "5"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bDDoy0",
      "op": "math.add",
      "args": [
        "$n.bDMp5",
        "$n.validBirthDay"
      ]
    },
    {
      "id": "bDDoy",
      "op": "math.sub",
      "args": [
        "$n.bDDoy0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "bDYoe365",
      "op": "math.mul",
      "args": [
        "$n.bDYoe",
        {
          "int": "365"
        }
      ]
    },
    {
      "id": "bDYoe4",
      "op": "math.divRound",
      "args": [
        "$n.bDYoe",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bDYoe100",
      "op": "math.divRound",
      "args": [
        "$n.bDYoe",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bDDoeA",
      "op": "math.add",
      "args": [
        "$n.bDYoe365",
        "$n.bDYoe4"
      ]
    },
    {
      "id": "bDDoeB",
      "op": "math.sub",
      "args": [
        "$n.bDDoeA",
        "$n.bDYoe100"
      ]
    },
    {
      "id": "bDDoe",
      "op": "math.add",
      "args": [
        "$n.bDDoeB",
        "$n.bDDoy"
      ]
    },
    {
      "id": "bDEraDays",
      "op": "math.mul",
      "args": [
        "$n.bDEra",
        {
          "int": "146097"
        }
      ]
    },
    {
      "id": "bDTotalDays",
      "op": "math.add",
      "args": [
        "$n.bDEraDays",
        "$n.bDDoe"
      ]
    },
    {
      "id": "bDDayIdx",
      "op": "math.sub",
      "args": [
        "$n.bDTotalDays",
        {
          "int": "719468"
        }
      ]
    },
    {
      "id": "rDMLe2",
      "op": "logic.lte",
      "args": [
        "$in.refMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "rDYAdj",
      "op": "logic.if",
      "args": [
        "$n.rDMLe2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rDYr",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.rDYAdj"
      ]
    },
    {
      "id": "rDEra",
      "op": "math.divRound",
      "args": [
        "$n.rDYr",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rDEra400",
      "op": "math.mul",
      "args": [
        "$n.rDEra",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "rDYoe",
      "op": "math.sub",
      "args": [
        "$n.rDYr",
        "$n.rDEra400"
      ]
    },
    {
      "id": "rDMOff",
      "op": "logic.if",
      "args": [
        "$n.rDMLe2",
        {
          "int": "9"
        },
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "rDMp",
      "op": "math.add",
      "args": [
        "$in.refMonth",
        "$n.rDMOff"
      ]
    },
    {
      "id": "rDMp153",
      "op": "math.mul",
      "args": [
        "$n.rDMp",
        {
          "int": "153"
        }
      ]
    },
    {
      "id": "rDMp2",
      "op": "math.add",
      "args": [
        "$n.rDMp153",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "rDMp5",
      "op": "math.divRound",
      "args": [
        "$n.rDMp2",
        {
          "int": "5"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rDDoy0",
      "op": "math.add",
      "args": [
        "$n.rDMp5",
        "$n.validRefDay"
      ]
    },
    {
      "id": "rDDoy",
      "op": "math.sub",
      "args": [
        "$n.rDDoy0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rDYoe365",
      "op": "math.mul",
      "args": [
        "$n.rDYoe",
        {
          "int": "365"
        }
      ]
    },
    {
      "id": "rDYoe4",
      "op": "math.divRound",
      "args": [
        "$n.rDYoe",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rDYoe100",
      "op": "math.divRound",
      "args": [
        "$n.rDYoe",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "rDDoeA",
      "op": "math.add",
      "args": [
        "$n.rDYoe365",
        "$n.rDYoe4"
      ]
    },
    {
      "id": "rDDoeB",
      "op": "math.sub",
      "args": [
        "$n.rDDoeA",
        "$n.rDYoe100"
      ]
    },
    {
      "id": "rDDoe",
      "op": "math.add",
      "args": [
        "$n.rDDoeB",
        "$n.rDDoy"
      ]
    },
    {
      "id": "rDEraDays",
      "op": "math.mul",
      "args": [
        "$n.rDEra",
        {
          "int": "146097"
        }
      ]
    },
    {
      "id": "rDTotalDays",
      "op": "math.add",
      "args": [
        "$n.rDEraDays",
        "$n.rDDoe"
      ]
    },
    {
      "id": "rDDayIdx",
      "op": "math.sub",
      "args": [
        "$n.rDTotalDays",
        {
          "int": "719468"
        }
      ]
    },
    {
      "id": "isFuture",
      "op": "logic.gt",
      "args": [
        "$n.bDDayIdx",
        "$n.rDDayIdx"
      ]
    },
    {
      "id": "notFuture",
      "op": "logic.not",
      "args": [
        "$n.isFuture"
      ]
    },
    {
      "id": "bmIs2",
      "op": "logic.eq",
      "args": [
        "$in.birthMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bdIs29",
      "op": "logic.eq",
      "args": [
        "$n.validBirthDay",
        {
          "int": "29"
        }
      ]
    },
    {
      "id": "isFeb29Birth",
      "op": "logic.and",
      "args": [
        "$n.bmIs2",
        "$n.bdIs29"
      ]
    },
    {
      "id": "yeonNai",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$in.birthYear"
      ]
    },
    {
      "id": "koreanAge",
      "op": "math.add",
      "args": [
        "$n.yeonNai",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "btL4Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btL4P",
      "op": "math.mul",
      "args": [
        "$n.btL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "btL4Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.btL4P"
      ]
    },
    {
      "id": "btL100Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btL100P",
      "op": "math.mul",
      "args": [
        "$n.btL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "btL100Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.btL100P"
      ]
    },
    {
      "id": "btL400Q",
      "op": "math.divRound",
      "args": [
        "$in.refYear",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btL400P",
      "op": "math.mul",
      "args": [
        "$n.btL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "btL400Mod",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.btL400P"
      ]
    },
    {
      "id": "btLD4",
      "op": "logic.eq",
      "args": [
        "$n.btL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "btLND100",
      "op": "logic.ne",
      "args": [
        "$n.btL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "btLD400",
      "op": "logic.eq",
      "args": [
        "$n.btL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "btLRuleA",
      "op": "logic.and",
      "args": [
        "$n.btLD4",
        "$n.btLND100"
      ]
    },
    {
      "id": "btLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.btLRuleA",
        "$n.btLD400"
      ]
    },
    {
      "id": "btNotLeap",
      "op": "logic.not",
      "args": [
        "$n.btLIsLeap"
      ]
    },
    {
      "id": "btRoll",
      "op": "logic.and",
      "args": [
        "$n.isFeb29Birth",
        "$n.btNotLeap"
      ]
    },
    {
      "id": "btMonth",
      "op": "logic.if",
      "args": [
        "$n.btRoll",
        {
          "int": "3"
        },
        "$in.birthMonth"
      ]
    },
    {
      "id": "btDay",
      "op": "logic.if",
      "args": [
        "$n.btRoll",
        {
          "int": "1"
        },
        "$n.validBirthDay"
      ]
    },
    {
      "id": "btDMLe2",
      "op": "logic.lte",
      "args": [
        "$n.btMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "btDYAdj",
      "op": "logic.if",
      "args": [
        "$n.btDMLe2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "btDYr",
      "op": "math.sub",
      "args": [
        "$in.refYear",
        "$n.btDYAdj"
      ]
    },
    {
      "id": "btDEra",
      "op": "math.divRound",
      "args": [
        "$n.btDYr",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btDEra400",
      "op": "math.mul",
      "args": [
        "$n.btDEra",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "btDYoe",
      "op": "math.sub",
      "args": [
        "$n.btDYr",
        "$n.btDEra400"
      ]
    },
    {
      "id": "btDMOff",
      "op": "logic.if",
      "args": [
        "$n.btDMLe2",
        {
          "int": "9"
        },
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "btDMp",
      "op": "math.add",
      "args": [
        "$n.btMonth",
        "$n.btDMOff"
      ]
    },
    {
      "id": "btDMp153",
      "op": "math.mul",
      "args": [
        "$n.btDMp",
        {
          "int": "153"
        }
      ]
    },
    {
      "id": "btDMp2",
      "op": "math.add",
      "args": [
        "$n.btDMp153",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "btDMp5",
      "op": "math.divRound",
      "args": [
        "$n.btDMp2",
        {
          "int": "5"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btDDoy0",
      "op": "math.add",
      "args": [
        "$n.btDMp5",
        "$n.btDay"
      ]
    },
    {
      "id": "btDDoy",
      "op": "math.sub",
      "args": [
        "$n.btDDoy0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "btDYoe365",
      "op": "math.mul",
      "args": [
        "$n.btDYoe",
        {
          "int": "365"
        }
      ]
    },
    {
      "id": "btDYoe4",
      "op": "math.divRound",
      "args": [
        "$n.btDYoe",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btDYoe100",
      "op": "math.divRound",
      "args": [
        "$n.btDYoe",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "btDDoeA",
      "op": "math.add",
      "args": [
        "$n.btDYoe365",
        "$n.btDYoe4"
      ]
    },
    {
      "id": "btDDoeB",
      "op": "math.sub",
      "args": [
        "$n.btDDoeA",
        "$n.btDYoe100"
      ]
    },
    {
      "id": "btDDoe",
      "op": "math.add",
      "args": [
        "$n.btDDoeB",
        "$n.btDDoy"
      ]
    },
    {
      "id": "btDEraDays",
      "op": "math.mul",
      "args": [
        "$n.btDEra",
        {
          "int": "146097"
        }
      ]
    },
    {
      "id": "btDTotalDays",
      "op": "math.add",
      "args": [
        "$n.btDEraDays",
        "$n.btDDoe"
      ]
    },
    {
      "id": "btDDayIdx",
      "op": "math.sub",
      "args": [
        "$n.btDTotalDays",
        {
          "int": "719468"
        }
      ]
    },
    {
      "id": "birthdayPassed",
      "op": "logic.gte",
      "args": [
        "$n.rDDayIdx",
        "$n.btDDayIdx"
      ]
    },
    {
      "id": "sameMonth",
      "op": "logic.eq",
      "args": [
        "$in.refMonth",
        "$n.btMonth"
      ]
    },
    {
      "id": "sameDay",
      "op": "logic.eq",
      "args": [
        "$n.validRefDay",
        "$n.btDay"
      ]
    },
    {
      "id": "isBdayDayMatch",
      "op": "logic.and",
      "args": [
        "$n.sameMonth",
        "$n.sameDay"
      ]
    },
    {
      "id": "isBirthdayToday",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.isBdayDayMatch"
      ]
    },
    {
      "id": "yeonMinus1",
      "op": "math.sub",
      "args": [
        "$n.yeonNai",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "manNaiRaw",
      "op": "logic.if",
      "args": [
        "$n.birthdayPassed",
        "$n.yeonNai",
        "$n.yeonMinus1"
      ]
    },
    {
      "id": "manNaiClamped",
      "op": "math.max",
      "args": [
        "$n.manNaiRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "manNai",
      "op": "logic.if",
      "args": [
        "$n.isFuture",
        {
          "int": "0"
        },
        "$n.manNaiClamped"
      ]
    },
    {
      "id": "monthDiff",
      "op": "math.sub",
      "args": [
        "$in.refMonth",
        "$in.birthMonth"
      ]
    },
    {
      "id": "yeonMonths",
      "op": "math.mul",
      "args": [
        "$n.yeonNai",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "rawMonthsBase",
      "op": "math.add",
      "args": [
        "$n.yeonMonths",
        "$n.monthDiff"
      ]
    },
    {
      "id": "refDayLtBirthDay",
      "op": "logic.lt",
      "args": [
        "$n.validRefDay",
        "$n.validBirthDay"
      ]
    },
    {
      "id": "monthsAdjust",
      "op": "logic.if",
      "args": [
        "$n.refDayLtBirthDay",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "rawMonthsAdj",
      "op": "math.sub",
      "args": [
        "$n.rawMonthsBase",
        "$n.monthsAdjust"
      ]
    },
    {
      "id": "monthsClamped",
      "op": "math.max",
      "args": [
        "$n.rawMonthsAdj",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "manIsZero",
      "op": "logic.eq",
      "args": [
        "$n.manNai",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isInfant",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.manIsZero"
      ]
    },
    {
      "id": "infantMonths",
      "op": "logic.if",
      "args": [
        "$n.isInfant",
        "$n.monthsClamped",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "nextYear",
      "op": "math.add",
      "args": [
        "$in.refYear",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "bnL4Q",
      "op": "math.divRound",
      "args": [
        "$n.nextYear",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnL4P",
      "op": "math.mul",
      "args": [
        "$n.bnL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "bnL4Mod",
      "op": "math.sub",
      "args": [
        "$n.nextYear",
        "$n.bnL4P"
      ]
    },
    {
      "id": "bnL100Q",
      "op": "math.divRound",
      "args": [
        "$n.nextYear",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnL100P",
      "op": "math.mul",
      "args": [
        "$n.bnL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "bnL100Mod",
      "op": "math.sub",
      "args": [
        "$n.nextYear",
        "$n.bnL100P"
      ]
    },
    {
      "id": "bnL400Q",
      "op": "math.divRound",
      "args": [
        "$n.nextYear",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnL400P",
      "op": "math.mul",
      "args": [
        "$n.bnL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "bnL400Mod",
      "op": "math.sub",
      "args": [
        "$n.nextYear",
        "$n.bnL400P"
      ]
    },
    {
      "id": "bnLD4",
      "op": "logic.eq",
      "args": [
        "$n.bnL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bnLND100",
      "op": "logic.ne",
      "args": [
        "$n.bnL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bnLD400",
      "op": "logic.eq",
      "args": [
        "$n.bnL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bnLRuleA",
      "op": "logic.and",
      "args": [
        "$n.bnLD4",
        "$n.bnLND100"
      ]
    },
    {
      "id": "bnLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.bnLRuleA",
        "$n.bnLD400"
      ]
    },
    {
      "id": "bnNotLeap",
      "op": "logic.not",
      "args": [
        "$n.bnLIsLeap"
      ]
    },
    {
      "id": "bnRoll",
      "op": "logic.and",
      "args": [
        "$n.isFeb29Birth",
        "$n.bnNotLeap"
      ]
    },
    {
      "id": "bnMonth",
      "op": "logic.if",
      "args": [
        "$n.bnRoll",
        {
          "int": "3"
        },
        "$in.birthMonth"
      ]
    },
    {
      "id": "bnDay",
      "op": "logic.if",
      "args": [
        "$n.bnRoll",
        {
          "int": "1"
        },
        "$n.validBirthDay"
      ]
    },
    {
      "id": "bnDMLe2",
      "op": "logic.lte",
      "args": [
        "$n.bnMonth",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bnDYAdj",
      "op": "logic.if",
      "args": [
        "$n.bnDMLe2",
        {
          "int": "1"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bnDYr",
      "op": "math.sub",
      "args": [
        "$n.nextYear",
        "$n.bnDYAdj"
      ]
    },
    {
      "id": "bnDEra",
      "op": "math.divRound",
      "args": [
        "$n.bnDYr",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnDEra400",
      "op": "math.mul",
      "args": [
        "$n.bnDEra",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "bnDYoe",
      "op": "math.sub",
      "args": [
        "$n.bnDYr",
        "$n.bnDEra400"
      ]
    },
    {
      "id": "bnDMOff",
      "op": "logic.if",
      "args": [
        "$n.bnDMLe2",
        {
          "int": "9"
        },
        {
          "int": "-3"
        }
      ]
    },
    {
      "id": "bnDMp",
      "op": "math.add",
      "args": [
        "$n.bnMonth",
        "$n.bnDMOff"
      ]
    },
    {
      "id": "bnDMp153",
      "op": "math.mul",
      "args": [
        "$n.bnDMp",
        {
          "int": "153"
        }
      ]
    },
    {
      "id": "bnDMp2",
      "op": "math.add",
      "args": [
        "$n.bnDMp153",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "bnDMp5",
      "op": "math.divRound",
      "args": [
        "$n.bnDMp2",
        {
          "int": "5"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnDDoy0",
      "op": "math.add",
      "args": [
        "$n.bnDMp5",
        "$n.bnDay"
      ]
    },
    {
      "id": "bnDDoy",
      "op": "math.sub",
      "args": [
        "$n.bnDDoy0",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "bnDYoe365",
      "op": "math.mul",
      "args": [
        "$n.bnDYoe",
        {
          "int": "365"
        }
      ]
    },
    {
      "id": "bnDYoe4",
      "op": "math.divRound",
      "args": [
        "$n.bnDYoe",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnDYoe100",
      "op": "math.divRound",
      "args": [
        "$n.bnDYoe",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "bnDDoeA",
      "op": "math.add",
      "args": [
        "$n.bnDYoe365",
        "$n.bnDYoe4"
      ]
    },
    {
      "id": "bnDDoeB",
      "op": "math.sub",
      "args": [
        "$n.bnDDoeA",
        "$n.bnDYoe100"
      ]
    },
    {
      "id": "bnDDoe",
      "op": "math.add",
      "args": [
        "$n.bnDDoeB",
        "$n.bnDDoy"
      ]
    },
    {
      "id": "bnDEraDays",
      "op": "math.mul",
      "args": [
        "$n.bnDEra",
        {
          "int": "146097"
        }
      ]
    },
    {
      "id": "bnDTotalDays",
      "op": "math.add",
      "args": [
        "$n.bnDEraDays",
        "$n.bnDDoe"
      ]
    },
    {
      "id": "bnDDayIdx",
      "op": "math.sub",
      "args": [
        "$n.bnDTotalDays",
        {
          "int": "719468"
        }
      ]
    },
    {
      "id": "targetNextBdayDays",
      "op": "logic.if",
      "args": [
        "$n.birthdayPassed",
        "$n.bnDDayIdx",
        "$n.btDDayIdx"
      ]
    },
    {
      "id": "rawDaysToNext",
      "op": "math.sub",
      "args": [
        "$n.targetNextBdayDays",
        "$n.rDDayIdx"
      ]
    },
    {
      "id": "notBdayToday",
      "op": "logic.not",
      "args": [
        "$n.isBirthdayToday"
      ]
    },
    {
      "id": "needCountdown",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.notBdayToday"
      ]
    },
    {
      "id": "daysToNextBday",
      "op": "logic.if",
      "args": [
        "$n.needCountdown",
        "$n.rawDaysToNext",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "alcoholYear",
      "op": "math.add",
      "args": [
        "$in.birthYear",
        "$p.yeonThreshold"
      ]
    },
    {
      "id": "yeonMeets19",
      "op": "logic.gte",
      "args": [
        "$n.yeonNai",
        "$p.yeonThreshold"
      ]
    },
    {
      "id": "alcoholEligible",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.yeonMeets19"
      ]
    },
    {
      "id": "militaryYear",
      "op": "math.add",
      "args": [
        "$in.birthYear",
        "$p.militaryThreshold"
      ]
    },
    {
      "id": "yeonMeetsMil",
      "op": "logic.gte",
      "args": [
        "$n.yeonNai",
        "$p.militaryThreshold"
      ]
    },
    {
      "id": "militaryEligible",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.yeonMeetsMil"
      ]
    },
    {
      "id": "voteYearTarget",
      "op": "math.add",
      "args": [
        "$in.birthYear",
        "$p.voteAge"
      ]
    },
    {
      "id": "vtL4Q",
      "op": "math.divRound",
      "args": [
        "$n.voteYearTarget",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vtL4P",
      "op": "math.mul",
      "args": [
        "$n.vtL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "vtL4Mod",
      "op": "math.sub",
      "args": [
        "$n.voteYearTarget",
        "$n.vtL4P"
      ]
    },
    {
      "id": "vtL100Q",
      "op": "math.divRound",
      "args": [
        "$n.voteYearTarget",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vtL100P",
      "op": "math.mul",
      "args": [
        "$n.vtL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "vtL100Mod",
      "op": "math.sub",
      "args": [
        "$n.voteYearTarget",
        "$n.vtL100P"
      ]
    },
    {
      "id": "vtL400Q",
      "op": "math.divRound",
      "args": [
        "$n.voteYearTarget",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "vtL400P",
      "op": "math.mul",
      "args": [
        "$n.vtL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "vtL400Mod",
      "op": "math.sub",
      "args": [
        "$n.voteYearTarget",
        "$n.vtL400P"
      ]
    },
    {
      "id": "vtLD4",
      "op": "logic.eq",
      "args": [
        "$n.vtL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "vtLND100",
      "op": "logic.ne",
      "args": [
        "$n.vtL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "vtLD400",
      "op": "logic.eq",
      "args": [
        "$n.vtL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "vtLRuleA",
      "op": "logic.and",
      "args": [
        "$n.vtLD4",
        "$n.vtLND100"
      ]
    },
    {
      "id": "vtLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.vtLRuleA",
        "$n.vtLD400"
      ]
    },
    {
      "id": "vtNotLeap",
      "op": "logic.not",
      "args": [
        "$n.vtLIsLeap"
      ]
    },
    {
      "id": "vtRoll",
      "op": "logic.and",
      "args": [
        "$n.isFeb29Birth",
        "$n.vtNotLeap"
      ]
    },
    {
      "id": "vtMonth",
      "op": "logic.if",
      "args": [
        "$n.vtRoll",
        {
          "int": "3"
        },
        "$in.birthMonth"
      ]
    },
    {
      "id": "vtDay",
      "op": "logic.if",
      "args": [
        "$n.vtRoll",
        {
          "int": "1"
        },
        "$n.validBirthDay"
      ]
    },
    {
      "id": "manMeetsVote",
      "op": "logic.gte",
      "args": [
        "$n.manNai",
        "$p.voteAge"
      ]
    },
    {
      "id": "voteEligible",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.manMeetsVote"
      ]
    },
    {
      "id": "adultYearTarget",
      "op": "math.add",
      "args": [
        "$in.birthYear",
        "$p.adultAge"
      ]
    },
    {
      "id": "adL4Q",
      "op": "math.divRound",
      "args": [
        "$n.adultYearTarget",
        {
          "int": "4"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "adL4P",
      "op": "math.mul",
      "args": [
        "$n.adL4Q",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "adL4Mod",
      "op": "math.sub",
      "args": [
        "$n.adultYearTarget",
        "$n.adL4P"
      ]
    },
    {
      "id": "adL100Q",
      "op": "math.divRound",
      "args": [
        "$n.adultYearTarget",
        {
          "int": "100"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "adL100P",
      "op": "math.mul",
      "args": [
        "$n.adL100Q",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "adL100Mod",
      "op": "math.sub",
      "args": [
        "$n.adultYearTarget",
        "$n.adL100P"
      ]
    },
    {
      "id": "adL400Q",
      "op": "math.divRound",
      "args": [
        "$n.adultYearTarget",
        {
          "int": "400"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "adL400P",
      "op": "math.mul",
      "args": [
        "$n.adL400Q",
        {
          "int": "400"
        }
      ]
    },
    {
      "id": "adL400Mod",
      "op": "math.sub",
      "args": [
        "$n.adultYearTarget",
        "$n.adL400P"
      ]
    },
    {
      "id": "adLD4",
      "op": "logic.eq",
      "args": [
        "$n.adL4Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "adLND100",
      "op": "logic.ne",
      "args": [
        "$n.adL100Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "adLD400",
      "op": "logic.eq",
      "args": [
        "$n.adL400Mod",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "adLRuleA",
      "op": "logic.and",
      "args": [
        "$n.adLD4",
        "$n.adLND100"
      ]
    },
    {
      "id": "adLIsLeap",
      "op": "logic.or",
      "args": [
        "$n.adLRuleA",
        "$n.adLD400"
      ]
    },
    {
      "id": "adNotLeap",
      "op": "logic.not",
      "args": [
        "$n.adLIsLeap"
      ]
    },
    {
      "id": "adRoll",
      "op": "logic.and",
      "args": [
        "$n.isFeb29Birth",
        "$n.adNotLeap"
      ]
    },
    {
      "id": "adMonth",
      "op": "logic.if",
      "args": [
        "$n.adRoll",
        {
          "int": "3"
        },
        "$in.birthMonth"
      ]
    },
    {
      "id": "adDay",
      "op": "logic.if",
      "args": [
        "$n.adRoll",
        {
          "int": "1"
        },
        "$n.validBirthDay"
      ]
    },
    {
      "id": "manMeetsAdult",
      "op": "logic.gte",
      "args": [
        "$n.manNai",
        "$p.adultAge"
      ]
    },
    {
      "id": "adultEligible",
      "op": "logic.and",
      "args": [
        "$n.notFuture",
        "$n.manMeetsAdult"
      ]
    },
    {
      "id": "yeonManDiff",
      "op": "math.sub",
      "args": [
        "$n.yeonNai",
        "$n.manNai"
      ]
    },
    {
      "id": "koreanManDiff",
      "op": "math.sub",
      "args": [
        "$n.koreanAge",
        "$n.manNai"
      ]
    },
    {
      "id": "zShift",
      "op": "math.sub",
      "args": [
        "$in.birthYear",
        "$p.zodiacOffset"
      ]
    },
    {
      "id": "zStemQ",
      "op": "math.divRound",
      "args": [
        "$n.zShift",
        {
          "int": "10"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zStemP",
      "op": "math.mul",
      "args": [
        "$n.zStemQ",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "zStemMod",
      "op": "math.sub",
      "args": [
        "$n.zShift",
        "$n.zStemP"
      ]
    },
    {
      "id": "zBranchQ",
      "op": "math.divRound",
      "args": [
        "$n.zShift",
        {
          "int": "12"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zBranchP",
      "op": "math.mul",
      "args": [
        "$n.zBranchQ",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "zBranchMod",
      "op": "math.sub",
      "args": [
        "$n.zShift",
        "$n.zBranchP"
      ]
    },
    {
      "id": "zPrevShift",
      "op": "math.add",
      "args": [
        "$n.zBranchMod",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "zPrevQ",
      "op": "math.divRound",
      "args": [
        "$n.zPrevShift",
        {
          "int": "12"
        }
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "zPrevP",
      "op": "math.mul",
      "args": [
        "$n.zPrevQ",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "zPrevMod",
      "op": "math.sub",
      "args": [
        "$n.zPrevShift",
        "$n.zPrevP"
      ]
    }
  ],
  "outputs": [
    {
      "id": "isFuture",
      "ref": "$n.isFuture",
      "type": "boolean"
    },
    {
      "id": "manNai",
      "ref": "$n.manNai",
      "type": "integer",
      "unit": "yrs"
    },
    {
      "id": "yeonNai",
      "ref": "$n.yeonNai",
      "type": "integer",
      "unit": "yrs"
    },
    {
      "id": "koreanAge",
      "ref": "$n.koreanAge",
      "type": "integer",
      "unit": "yrs"
    },
    {
      "id": "months",
      "ref": "$n.infantMonths",
      "type": "integer",
      "unit": "mo"
    },
    {
      "id": "birthdayPassed",
      "ref": "$n.birthdayPassed",
      "type": "boolean"
    },
    {
      "id": "isBirthdayToday",
      "ref": "$n.isBirthdayToday",
      "type": "boolean"
    },
    {
      "id": "daysToNextBday",
      "ref": "$n.daysToNextBday",
      "type": "integer",
      "unit": "days"
    },
    {
      "id": "alcoholEligible",
      "ref": "$n.alcoholEligible",
      "type": "boolean"
    },
    {
      "id": "alcoholYear",
      "ref": "$n.alcoholYear",
      "type": "integer",
      "unit": "year"
    },
    {
      "id": "militaryEligible",
      "ref": "$n.militaryEligible",
      "type": "boolean"
    },
    {
      "id": "militaryYear",
      "ref": "$n.militaryYear",
      "type": "integer",
      "unit": "year"
    },
    {
      "id": "voteEligible",
      "ref": "$n.voteEligible",
      "type": "boolean"
    },
    {
      "id": "voteYear",
      "ref": "$n.voteYearTarget",
      "type": "integer",
      "unit": "year"
    },
    {
      "id": "voteMonth",
      "ref": "$n.vtMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "voteDay",
      "ref": "$n.vtDay",
      "type": "integer",
      "unit": "day"
    },
    {
      "id": "adultEligible",
      "ref": "$n.adultEligible",
      "type": "boolean"
    },
    {
      "id": "adultYear",
      "ref": "$n.adultYearTarget",
      "type": "integer",
      "unit": "year"
    },
    {
      "id": "adultMonth",
      "ref": "$n.adMonth",
      "type": "integer",
      "unit": "month"
    },
    {
      "id": "adultDay",
      "ref": "$n.adDay",
      "type": "integer",
      "unit": "day"
    },
    {
      "id": "yeonManDiff",
      "ref": "$n.yeonManDiff",
      "type": "integer",
      "unit": "yrs"
    },
    {
      "id": "koreanManDiff",
      "ref": "$n.koreanManDiff",
      "type": "integer",
      "unit": "yrs"
    },
    {
      "id": "zodiacStemIdx",
      "ref": "$n.zStemMod",
      "type": "integer"
    },
    {
      "id": "zodiacBranchIdx",
      "ref": "$n.zBranchMod",
      "type": "integer"
    },
    {
      "id": "zodiacPrevBranchIdx",
      "ref": "$n.zPrevMod",
      "type": "integer"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "manNai",
          "yeonNai",
          "koreanAge"
        ]
      },
      {
        "type": "compare",
        "refs": [
          "manNai",
          "yeonNai",
          "koreanAge"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "breakdown",
        "refs": [
          "alcoholEligible",
          "militaryEligible",
          "voteEligible",
          "adultEligible"
        ]
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "localOnly",
    "share": "allowlist",
    "shareFields": [
      "birthDate",
      "refDate"
    ],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "KR-AGE-CASE1-19YR-DIVERGENCE",
      "KR-AGE-CASE2A-LEAP2004-NONLEAP-FEB28",
      "KR-AGE-CASE2B-LEAP2004-NONLEAP-MAR01",
      "KR-AGE-CASE3A-LEAP2000-LEAP-FEB28",
      "KR-AGE-CASE3B-LEAP2000-LEAP-FEB29",
      "KR-AGE-CASE4A-INFANT-5M",
      "KR-AGE-CASE4B-INFANT-6M",
      "KR-AGE-CASE4C-INFANT-JAN31-FEB28",
      "KR-AGE-CASE4D-INFANT-JAN31-MAR01",
      "KR-AGE-CASE5A-DEC31-JAN01",
      "KR-AGE-CASE5B-JAN01-JAN01",
      "KR-AGE-CASE5C-PREBIRTH"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "deferredUiCapabilities": {
      "slider": "Covered by bespoke #yearSlider CDP/UI verification and R230-compatible screenshots"
    },
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
