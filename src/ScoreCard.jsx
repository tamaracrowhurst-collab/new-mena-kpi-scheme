import { useState, Fragment } from "react";

const YPO_NAVY   = "#002F6C";
const YPO_ORANGE = "#DB7C2E";
const YPO_GREEN  = "#1a7a3a";
const YPO_RED    = "#b82030";
const YPO_AMBER  = "#d4881a";
const YPO_PURPLE = "#6b21a8";
const YPO_BLUE   = "#1565C0";
const YPO_BG     = "#f4f6fb";

// Wording, order, points and notes follow the FY26-27 Regional Chapter KPI Scheme.
// `pts` is the base points, `max` the most a KPI can earn; `prefix` is the underlined
// "Y and Integrated Only:" / "Gold Only:" lead-in and `detail` the smaller sub-line.
const KPI_META = [
  {
    "key": "chapter_commitments_12_14",
    "code": "12C",
    "label": "12/14 Chapter Commitments Achieved",
    "detail": null,
    "pts": 3,
    "max": 3,
    "mandatory": true,
    "note": null,
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "mena_mastery_officers",
    "code": "MMA",
    "label": "2+ Officers Attended MENA Mastery",
    "detail": "Chapter Chair, Learning Officer, Assistant Learning Officer, Forum Officer, Membership Officer, Member Engagement Officer, Spouse / Partner Officer, Family Officer",
    "pts": 1,
    "max": 2,
    "mandatory": true,
    "note": "+1 Point for CM Attendance (with 2+ officers)",
    "appliesTo": null,
    "infoText": "MENA Mastery held 21 November 2026"
  },
  {
    "key": "elect_core_officer_training",
    "code": "ECO",
    "label": "Training Completed for all Elect Core Officer Positions",
    "detail": "Chapter Chair, Learning Officer, Assistant Learning Officer, Forum Officer, Membership Officer (Y and Integrated Chapters), Member Engagement Officer (Gold Chapters only), either in-person or virtually.",
    "pts": 2,
    "max": 2,
    "mandatory": true,
    "note": null,
    "appliesTo": null,
    "infoText": "GLC registration opens 1 Nov 2026 · GLC Bangkok: 15–17 March 2027 · GLC San Diego: 3–5 May 2027"
  },
  {
    "key": "playbook_signed",
    "code": "PBK",
    "label": "Chapter Chairs to Sign to Confirm Receipt of the YPO MENA Playbook",
    "detail": null,
    "pts": 2,
    "max": 2,
    "mandatory": true,
    "note": null,
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "cm_workshop_attendance",
    "code": "CMW",
    "label": "Chapter Managers to Attend Chapter Manager Workshop and Share Learnings with Chapter Board",
    "detail": null,
    "pts": 5,
    "max": 5,
    "mandatory": true,
    "note": null,
    "appliesTo": null,
    "infoText": "EMEA: 25–29 Jan 2027, Lisbon, Portugal · Americas: 1–5 Mar 2027, Cancun, Mexico · Asia/Pacific: 5–9 Apr 2027, Hanoi, Vietnam"
  },
  {
    "key": "forum_100pct_trained",
    "code": "FMT",
    "label": "100% of Members Forum Trained",
    "detail": null,
    "pts": 2,
    "max": 2,
    "mandatory": false,
    "note": null,
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "apeiron_80pct",
    "code": "APE",
    "label": "80% of New Members Attended Apeiron",
    "detail": "In-Person or Virtual",
    "pts": 1,
    "max": 2,
    "mandatory": false,
    "note": "1pt for virtual",
    "appliesTo": null,
    "infoText": "Apeiron Dubai: 18–19 November 2026"
  },
  {
    "key": "game_plan_submission",
    "code": "GPS",
    "label": "Submission of FY26-27 Chapter Game Plan",
    "detail": null,
    "pts": 1,
    "max": 1,
    "mandatory": false,
    "note": null,
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "engagement_70pct",
    "code": "ENG",
    "label": "70% Members 'Highly Engaged' and 'Engaged' combined",
    "detail": null,
    "pts": 1,
    "max": 2,
    "mandatory": false,
    "note": "+1 pt for 71%+",
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "rc_rd_chapter_visit",
    "code": "RCV",
    "label": "1 Regional Chair / Regional Director Chapter Visit Completed",
    "detail": "Game Plan / Strategic Planning Session, Virtual or In-Person Board Meeting",
    "pts": 1,
    "max": 1,
    "mandatory": false,
    "note": null,
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "open_chapter_event",
    "code": "OCE",
    "label": "1 Chapter Event Open to the Region",
    "detail": null,
    "pts": 1,
    "max": 2,
    "mandatory": false,
    "note": "+1 point for 2+ events",
    "appliesTo": null,
    "infoText": null
  },
  {
    "key": "new_members_under_40",
    "code": "U40",
    "prefix": "Y and Integrated Only:",
    "label": "40% of New Members under 40",
    "detail": null,
    "pts": 1,
    "max": 2,
    "mandatory": false,
    "note": "+1 pt for 41%+",
    "appliesTo": "Y_INTEGRATED",
    "infoText": null
  },
  {
    "key": "champion_positions_20pct",
    "code": "CHP",
    "prefix": "Gold Only:",
    "label": "20% of members with Champion positions",
    "detail": null,
    "pts": 1,
    "max": 2,
    "mandatory": false,
    "note": "+1 pt for 21%+",
    "appliesTo": "GOLD",
    "infoText": null
  }
];

// Potential total per the FY26-27 scheme (only one of U40 / CHP applies to a chapter).
const MAX_SCORE = 26;

// Shown in the header and on chapter exports; update whenever new data is loaded.
const LAST_UPDATED = "27/11/2026";

const CHAPTERS = [
  {
    "name": "YPO Bahrain Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 1,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 2,
      "new_members_under_40": null
    },
    "totalScore": 8,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "5 officers attended · no CM attended",
      "elect_core_officer_training": "2/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "93% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2025",
      "engagement_70pct": "37.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit scheduled, not yet held",
      "open_chapter_event": "2 events open to the region held (8 Oct, 29 Oct)",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO Cairo Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 34,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 0,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 0
    },
    "totalScore": 7,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "1 officer attended · no CM attended",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · not yet registered · scored after the workshop",
      "forum_100pct_trained": "93% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/6/2026",
      "engagement_70pct": "45% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "0% under 40 (0 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Capital Pakistan Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 35,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 1,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 1,
      "new_members_under_40": 2
    },
    "totalScore": 10,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "7 officers attended · no CM attended",
      "elect_core_officer_training": "3/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "93% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 11/4/2026",
      "engagement_70pct": "56.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit not yet scheduled",
      "open_chapter_event": "1 event open to the region held (24 Oct)",
      "new_members_under_40": "50% under 40 (1 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO Dubai Downtown Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 2,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 2,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 1,
      "new_members_under_40": null
    },
    "totalScore": 14,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "8 officers attended · 2 CMs attended",
      "elect_core_officer_training": "4/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered | Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "100% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 7/22/2026",
      "engagement_70pct": "77.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "1 event open to the region held (4 Nov)",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO Dubai Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 0,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 2,
      "new_members_under_40": 0
    },
    "totalScore": 8,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "10 officers attended · 1 CM attended",
      "elect_core_officer_training": "4/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Playbook receipt not yet signed",
      "cm_workshop_attendance": "Lisbon 25–29 Jan: 2 CMs · 2 registered | Hanoi 5–9 Apr (outside region, Chair approved): 2 CMs · 2 registered · scored after the workshop",
      "forum_100pct_trained": "96% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 12/17/2025",
      "engagement_70pct": "66.1% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "3 events open to the region held (24 Oct, 25 Oct, 11 Nov)",
      "new_members_under_40": "0% under 40 (0 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Palestine Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 35,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 0,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": null
    },
    "totalScore": 6,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "1 officer attended · no CM attended",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "No CMW approval submitted yet · scored after the workshop",
      "forum_100pct_trained": "96% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 12/15/2025",
      "engagement_70pct": "39.1% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO Tunisia Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 33,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 2,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": null
    },
    "totalScore": 10,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "3 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "88% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2025",
      "engagement_70pct": "76.9% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO Gold Pakistan",
    "type": "Gold",
    "healthStatus": "Platinum",
    "healthScore": 33,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 1,
      "champion_positions_20pct": null
    },
    "totalScore": 10,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "2 officers attended · 1 CM attended",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · shared CM with YPO Pakistan · scored after the workshop",
      "forum_100pct_trained": "95% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2026",
      "engagement_70pct": "50.6% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "1 event open to the region held (25 Sep)"
    }
  },
  {
    "name": "YPO Gold Saudi",
    "type": "Gold",
    "healthStatus": "Platinum",
    "healthScore": 33,
    "kpis": {
      "chapter_commitments_12_14": 0,
      "mena_mastery_officers": 0,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 1,
      "champion_positions_20pct": null
    },
    "totalScore": 3,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "9 of 14 commitments met",
      "mena_mastery_officers": "1 officer attended · 1 CM attended (CM point needs 2+ officers)",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "94% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/2/2025",
      "engagement_70pct": "30% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit not yet scheduled",
      "open_chapter_event": "1 event open to the region held (27 Oct)"
    }
  },
  {
    "name": "YPO Indus Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 0,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 0,
      "new_members_under_40": 2
    },
    "totalScore": 7,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "1 officer attended · 1 CM attended (CM point needs 2+ officers)",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "94% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 3/17/2026",
      "engagement_70pct": "43.9% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit not yet scheduled",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "50% under 40 (1 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO Iraq Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 33,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 0,
      "new_members_under_40": 2
    },
    "totalScore": 9,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "3 officers attended · 1 CM attended",
      "elect_core_officer_training": "2/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "87% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 11/5/2025",
      "engagement_70pct": "39.1% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit scheduled, not yet held",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "100% under 40 (1 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Morocco Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 38,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 1,
      "elect_core_officer_training": null,
      "playbook_signed": 0,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 2
    },
    "totalScore": 7,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "2 officers attended · no CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Playbook receipt not yet signed",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "94% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/30/2025",
      "engagement_70pct": "35.2% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "100% under 40 (2 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO Khaleej Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 0
    },
    "totalScore": 9,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "5 officers attended · 1 CM attended",
      "elect_core_officer_training": "2/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "78% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 11/12/2026",
      "engagement_70pct": "66.7% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "33% under 40 (1 of 3 new members this FY)"
    }
  },
  {
    "name": "YPO Kuwait Integrated",
    "type": "Integrated",
    "healthStatus": "Silver",
    "healthScore": 29,
    "kpis": {
      "chapter_commitments_12_14": 0,
      "mena_mastery_officers": 1,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": 0,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 0,
      "new_members_under_40": 1
    },
    "totalScore": 4,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "11 of 14 commitments met",
      "mena_mastery_officers": "2 officers attended · no CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "CM not attending a CMW this year",
      "forum_100pct_trained": "84% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/18/2025",
      "engagement_70pct": "43.2% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit scheduled, not yet held",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "40% under 40 (2 of 5 new members this FY)"
    }
  },
  {
    "name": "YPO Lebanon",
    "type": "Y",
    "healthStatus": "Platinum",
    "healthScore": 36,
    "kpis": {
      "chapter_commitments_12_14": 0,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 0
    },
    "totalScore": 5,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "11 of 14 commitments met",
      "mena_mastery_officers": "5 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "98% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 7/1/2025",
      "engagement_70pct": "45.8% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet · 1 more approved (12 Jan)",
      "new_members_under_40": "0% under 40 (0 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Oman Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 34,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 0
    },
    "totalScore": 9,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "8 officers attended · 2 CMs attended",
      "elect_core_officer_training": "5/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan: 2 CMs · 2 registered · scored after the workshop",
      "forum_100pct_trained": "98% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 7/6/2026",
      "engagement_70pct": "47.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "33% under 40 (1 of 3 new members this FY)"
    }
  },
  {
    "name": "YPO Pakistan",
    "type": "Y",
    "healthStatus": "Platinum",
    "healthScore": 38,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 0,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 1,
      "new_members_under_40": 2
    },
    "totalScore": 10,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "1 officer attended · 1 CM attended (CM point needs 2+ officers)",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "96% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2026",
      "engagement_70pct": "52.9% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "1 event open to the region held (25 Sep)",
      "new_members_under_40": "100% under 40 (2 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO MENA One Regional Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 38,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 0,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 2,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 2
    },
    "totalScore": 11,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "8 officers attended · 2 CMs attended",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Playbook receipt not yet signed",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · not yet registered | Hanoi 5–9 Apr (outside region, Chair approved): 2 CMs · 1 registered, 1 not yet registered · scored after the workshop",
      "forum_100pct_trained": "99% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 10/20/2026",
      "engagement_70pct": "78.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet · 1 more approved (29 Jan)",
      "new_members_under_40": "100% under 40 (1 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Emirates Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 37,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 2,
      "new_members_under_40": 2
    },
    "totalScore": 13,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "6 officers attended · 1 CM attended",
      "elect_core_officer_training": "3/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered | 1 CM not approved by Chair · scored after the workshop",
      "forum_100pct_trained": "96% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 11/3/2026",
      "engagement_70pct": "69.8% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "3 events open to the region held (3 Oct, 21 Nov, 24 Nov)",
      "new_members_under_40": "50% under 40 (1 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO Gold Lebanon",
    "type": "Gold",
    "healthStatus": "Platinum",
    "healthScore": 37,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 2,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "champion_positions_20pct": null
    },
    "totalScore": 10,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "4 officers attended · 1 CM attended",
      "elect_core_officer_training": "0/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · shared CM with YPO Lebanon · scored after the workshop",
      "forum_100pct_trained": "100% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 7/1/2025",
      "engagement_70pct": "49.1% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet · 1 more approved (12 Jan)"
    }
  },
  {
    "name": "YPO Jordan Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 33,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 1,
      "new_members_under_40": 0
    },
    "totalScore": 9,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "5 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "No CMW approval submitted yet · scored after the workshop",
      "forum_100pct_trained": "95% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 7/9/2026",
      "engagement_70pct": "45.2% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit not yet scheduled",
      "open_chapter_event": "1 event open to the region held (16 Nov) · 2 more approved (30 Nov, 12 Dec)",
      "new_members_under_40": "0% under 40 (0 of 1 new member this FY)"
    }
  },
  {
    "name": "YPO Levant Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 37,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 2,
      "rc_rd_chapter_visit": null,
      "open_chapter_event": 2,
      "new_members_under_40": null
    },
    "totalScore": 12,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "4 officers attended · 1 CM attended",
      "elect_core_officer_training": "2/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "95% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/29/2026",
      "engagement_70pct": "73.8% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "Visit scheduled, not yet held",
      "open_chapter_event": "3 events open to the region held (28 Sep, 30 Oct, 17 Nov) · 1 more approved (30 Nov)",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO MENA Gulf Regional Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 32,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 1,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 1,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 1,
      "new_members_under_40": 2
    },
    "totalScore": 11,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "9 officers attended · no CM attended",
      "elect_core_officer_training": "3/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "No CMW approval submitted yet · scored after the workshop",
      "forum_100pct_trained": "97% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 5/16/2025",
      "engagement_70pct": "70.6% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "1 event open to the region held (10 Oct) · 6 more approved (5 Dec, 8 Dec, 12 Dec, 23 Jan, 5 Feb, 3 Apr)",
      "new_members_under_40": "50% under 40 (2 of 4 new members this FY)"
    }
  },
  {
    "name": "YPO Qatar Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 30,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 0,
      "new_members_under_40": 0
    },
    "totalScore": 8,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "3 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan · registered · scored after the workshop",
      "forum_100pct_trained": "74% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2025",
      "engagement_70pct": "44.4% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "No event open to the region held yet",
      "new_members_under_40": "0% under 40 (0 of 2 new members this FY)"
    }
  },
  {
    "name": "YPO Saudi",
    "type": "Y",
    "healthStatus": "Platinum",
    "healthScore": 32,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 0,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 1,
      "new_members_under_40": null
    },
    "totalScore": 9,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "12 of 14 commitments met",
      "mena_mastery_officers": "3 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered for Lisbon, moving to Hanoi · scored after the workshop",
      "forum_100pct_trained": "86% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 1/20/2026",
      "engagement_70pct": "35.4% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "1 event open to the region held (27 Oct)",
      "new_members_under_40": "No new members joined yet this FY (as of 27 Nov)"
    }
  },
  {
    "name": "YPO Olive MENA Regional Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 35,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 0,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 2,
      "new_members_under_40": 2
    },
    "totalScore": 13,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "14 of 14 commitments met",
      "mena_mastery_officers": "4 officers attended · 1 CM attended",
      "elect_core_officer_training": "1/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Lisbon 25–29 Jan: 2 CMs · 1 registered, 1 not yet registered · scored after the workshop",
      "forum_100pct_trained": "97% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 6/8/2026",
      "engagement_70pct": "55.2% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "5 events open to the region held (18 Sep, 24 Sep, 24 Sep, 4 Oct, 15 Nov)",
      "new_members_under_40": "50% under 40 (2 of 4 new members this FY)"
    }
  },
  {
    "name": "YPO UAE Integrated",
    "type": "Integrated",
    "healthStatus": "Platinum",
    "healthScore": 39,
    "kpis": {
      "chapter_commitments_12_14": 3,
      "mena_mastery_officers": 2,
      "elect_core_officer_training": null,
      "playbook_signed": 2,
      "cm_workshop_attendance": null,
      "forum_100pct_trained": 0,
      "apeiron_80pct": null,
      "game_plan_submission": 1,
      "engagement_70pct": 2,
      "rc_rd_chapter_visit": 1,
      "open_chapter_event": 2,
      "new_members_under_40": 0
    },
    "totalScore": 13,
    "mandatoryMet": "No",
    "tier": "In Progress",
    "status": "scored",
    "statusNote": null,
    "raw": {
      "chapter_commitments_12_14": "13 of 14 commitments met",
      "mena_mastery_officers": "6 officers attended · 2 CMs attended",
      "elect_core_officer_training": "5/5 core roles registered for GLC 2027 (as of 23 Nov) · GLC Bangkok 15–17 Mar, San Diego 3–5 May 2027",
      "playbook_signed": "Chapter Chair signed receipt of playbook",
      "cm_workshop_attendance": "Hanoi 5–9 Apr (outside region, Chair approved) · registered · scored after the workshop",
      "forum_100pct_trained": "97% of members forum trained",
      "game_plan_submission": "Strategic plan last updated 9/24/2026",
      "engagement_70pct": "76.5% Highly Engaged + Engaged combined",
      "rc_rd_chapter_visit": "RC / RD chapter visit completed",
      "open_chapter_event": "3 events open to the region held (8 Oct, 16 Oct, 21 Nov) · 2 more approved (11 Dec, 15 Jan)",
      "new_members_under_40": "0% under 40 (0 of 1 new member this FY)"
    }
  }
];

function kpiStatus(value, max) {
  if (value === null || value === undefined) return "missing";
  if (value >= max) return "full";
  if (value > 0) return "partial";
  return "zero";
}

const TIER_BADGE_STYLE = {
  Elite:          { bg: "#FBF1DD", color: "#9a6800" },
  Master:         { bg: "#E8EDF7", color: YPO_NAVY },
  Advanced:       { bg: "#E6F1EB", color: YPO_GREEN },
  "In Progress":  { bg: "#EDEBF7", color: YPO_PURPLE },
};

const HEALTH_BADGE_STYLE = {
  Platinum: { bg: "#E6F1EB", color: YPO_GREEN },
  Silver:   { bg: "#FBF1DD", color: YPO_AMBER },
  Gold:     { bg: "#FBF1DD", color: "#9a6800" },
  Bronze:   { bg: "#F6EBE1", color: "#9a5a2c" },
};

function HealthBadge({ status, score }) {
  if (!status) return <span style={{ color: "#c7cbe0", fontSize: 12 }}>{"—"}</span>;
  const s = HEALTH_BADGE_STYLE[status] || { bg: "#eeebe2", color: "#5a6282" };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5, background: s.bg, color: s.color,
      fontSize: 10.5, fontWeight: 800, letterSpacing: "0.03em", textTransform: "uppercase",
      padding: "3px 10px", borderRadius: 5, whiteSpace: "nowrap",
    }}>
      {status}{score != null ? ` · ${score}` : ""}
    </span>
  );
}

function TierBadge({ tier }) {
  const s = TIER_BADGE_STYLE[tier] || TIER_BADGE_STYLE["In Progress"];
  return (
    <span style={{
      background: s.bg, color: s.color, fontSize: 10.5, fontWeight: 800,
      letterSpacing: "0.04em", textTransform: "uppercase", padding: "3px 9px", borderRadius: 5,
      whiteSpace: "nowrap",
    }}>
      {tier}
    </span>
  );
}

function applicableKpis(chapter) {
  return KPI_META.filter(k => {
    if (!k.appliesTo) return true;
    if (k.appliesTo === "GOLD") return chapter.type === "Gold";
    if (k.appliesTo === "Y_INTEGRATED") return chapter.type === "Y" || chapter.type === "Integrated";
    return true;
  });
}

// Comments added on the dashboard are kept only in this browser's localStorage,
// as { [chapter name]: { [kpi key]: text } }.
const USER_COMMENTS_KEY = "ypoMenaKpiComments:v1";

function loadUserComments() {
  try {
    return JSON.parse(localStorage.getItem(USER_COMMENTS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveUserComment(chapterName, kpiKey, text) {
  const all = loadUserComments();
  const forChapter = { ...(all[chapterName] || {}) };
  if (text) forChapter[kpiKey] = text; else delete forChapter[kpiKey];
  all[chapterName] = forChapter;
  try {
    localStorage.setItem(USER_COMMENTS_KEY, JSON.stringify(all));
  } catch {
    // Storage unavailable (private mode, blocked site data): keep it for this visit only.
  }
  return forChapter;
}

function kpiComment(chapter, k) {
  const raw = chapter.raw && chapter.raw[k.key];
  if (raw) return raw;
  if (k.infoText) return k.infoText;
  return "";
}

const STATUS_LABEL = { full: "Met", partial: "Partial", zero: "Not met", missing: "Pending" };
const STATUS_COLOR = { full: YPO_GREEN, partial: YPO_AMBER, zero: YPO_RED, missing: YPO_PURPLE };

// Colours of the FY26-27 Regional Chapter KPI Scheme table.
const SCHEME_BLUE   = "#0061A8";
const SCHEME_ORANGE = "#E87511";
const SCHEME_GOLD   = "#D4A024";
const SCHEME_INK    = "#0B3A6E";
const SCHEME_LINE   = "#1d2433";

// Mandatory KPIs are orange, chapter-type KPIs gold, everything else white.
function kpiRowColors(k) {
  if (k.mandatory) return { bg: SCHEME_ORANGE, fg: "#ffffff" };
  if (k.appliesTo) return { bg: SCHEME_GOLD, fg: "#ffffff" };
  return { bg: "#ffffff", fg: SCHEME_INK };
}

function kpiTitle(k) {
  return `${k.prefix ? `${k.prefix} ` : ""}${k.label}${k.mandatory ? "*" : ""}`;
}

function totalsSummary(chapter) {
  return `Tier: ${chapter.tier} · Mandatory met: ${chapter.mandatoryMet === "Yes" ? "Yes" : "No"}`;
}

const hex = (c) => c.replace("#", "");

async function downloadChapterDocx(chapter, userComments = {}) {
  const d = await import("docx");
  const {
    Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
    AlignmentType, VerticalAlign, BorderStyle, Footer, PageNumber,
  } = d;

  const FONT = "Arial";
  const line = { style: BorderStyle.SINGLE, size: 6, color: hex(SCHEME_LINE) };
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const allLines = { top: line, bottom: line, left: line, right: line, insideHorizontal: line, insideVertical: line };
  const noLines = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };

  const run = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size || 18, bold: o.bold, italics: o.italics,
    color: hex(o.color || SCHEME_INK), underline: o.underline ? {} : undefined });
  const para = (children, align = AlignmentType.CENTER, o = {}) =>
    new Paragraph({ alignment: align, spacing: { before: o.before || 0, after: o.after || 0 }, children });
  const cell = (children, width, o = {}) => new TableCell({
    children, width: { size: width, type: WidthType.DXA }, columnSpan: o.span,
    verticalAlign: VerticalAlign.CENTER,
    shading: o.fill ? { type: ShadingType.CLEAR, color: "auto", fill: hex(o.fill) } : undefined,
    margins: { top: 90, bottom: 90, left: 110, right: 110 },
  });

  // Page: A4 with 0.5" margins → 10466 twips of usable width.
  const FULL = 10466;

  // Header band: title and date
  const header = new Table({
    width: { size: FULL, type: WidthType.DXA }, columnWidths: [FULL], borders: noLines,
    rows: [new TableRow({ children: [
      cell([
        para([run("MENA FY26-27 KPI Scorecard", { size: 34, bold: true, color: "#ffffff" })], AlignmentType.LEFT),
        para([run(`Last Updated: ${LAST_UPDATED}  ·  Not live — data is manually updated`, { size: 16, color: "#d6e4f3" })], AlignmentType.LEFT, { before: 80 }),
      ], FULL, { fill: SCHEME_BLUE }),
    ] })],
  });

  // Summary tiles
  const tiles = [
    ["Health Status", chapter.healthStatus ? `${chapter.healthStatus}${chapter.healthScore != null ? ` · ${chapter.healthScore}` : ""}` : "—", SCHEME_INK],
    ["Total Score", `${chapter.totalScore} / ${MAX_SCORE}`, SCHEME_INK],
    ["Mandatory Met", chapter.mandatoryMet === "Yes" ? "Yes" : "No", chapter.mandatoryMet === "Yes" ? YPO_GREEN : YPO_RED],
    ["Tier", chapter.tier, SCHEME_INK],
  ];
  const tileW = Math.floor(FULL / 4);
  const summary = new Table({
    width: { size: tileW * 4, type: WidthType.DXA }, columnWidths: tiles.map(() => tileW), borders: allLines,
    rows: [new TableRow({ children: tiles.map(([label, value, color]) => cell([
      para([run(label.toUpperCase(), { size: 14, bold: true, color: SCHEME_BLUE })]),
      para([run(value, { size: 24, bold: true, color })], AlignmentType.CENTER, { before: 60 }),
    ], tileW)) })],
  });

  // KPI table, laid out like the scheme document
  const W = [3800, 720, 720, 1100, FULL - 3800 - 720 - 720 - 1100];
  const kpis = applicableKpis(chapter);
  const headCell = (text, i) => cell([para([run(text, { size: 20, bold: true, color: SCHEME_BLUE })])], W[i]);
  const rows = [
    new TableRow({ tableHeader: true, children: [
      cell([para([run(`${chapter.name} — KPI Scorecard`, { size: 28, bold: true, color: "#ffffff" })])], FULL, { fill: SCHEME_BLUE, span: 5 }),
    ] }),
    new TableRow({ tableHeader: true, children: [
      cell([
        para([run("Key Performance Indicator", { size: 20, bold: true, color: SCHEME_BLUE })]),
        para([run("*Mandatory for reward highlighted in ", { size: 15, color: SCHEME_BLUE }), run("orange", { size: 15, bold: true, color: SCHEME_ORANGE }), run(".", { size: 15, color: SCHEME_BLUE })]),
      ], W[0]),
      headCell("Pts", 1), headCell("Max", 2), headCell("Score", 3), headCell("Comments", 4),
    ] }),
    ...kpis.map(k => {
      const c = kpiRowColors(k);
      const val = chapter.kpis[k.key];
      const st = kpiStatus(val, k.max);
      const title = [];
      if (k.prefix) title.push(run(k.prefix, { size: 18, bold: true, color: c.fg, underline: true }), run(" ", { size: 18, color: c.fg }));
      title.push(run(`${k.label}${k.mandatory ? "*" : ""}`, { size: 18, bold: true, color: c.fg }));
      const kpiCell = [para(title)];
      if (k.detail) kpiCell.push(para([run(k.detail, { size: 14, color: c.fg })], AlignmentType.CENTER, { before: 40 }));
      if (k.note) kpiCell.push(para([run(k.note, { size: 14, italics: true, bold: true, color: c.fg })], AlignmentType.CENTER, { before: 40 }));
      const comments = [kpiComment(chapter, k), userComments[k.key] && `Comment: ${userComments[k.key]}`].filter(Boolean);
      return new TableRow({ children: [
        cell(kpiCell, W[0], { fill: c.bg }),
        cell([para([run(String(k.pts), { size: 20, bold: true, color: c.fg })])], W[1], { fill: c.bg }),
        cell([para([run(String(k.max), { size: 20, bold: true, color: c.fg })])], W[2], { fill: c.bg }),
        cell([
          para([run(val === null || val === undefined ? "–" : `${val} / ${k.max}`, { size: 20, bold: true, color: STATUS_COLOR[st] })]),
          para([run(STATUS_LABEL[st].toUpperCase(), { size: 12, bold: true, color: STATUS_COLOR[st] })]),
        ], W[3], { fill: "#ffffff" }),
        cell((comments.length ? comments : [""]).map((t, i) =>
          para([run(t, { size: 15, color: c.fg, bold: i > 0 })], AlignmentType.LEFT, { before: i ? 60 : 0 })), W[4], { fill: c.bg }),
      ] });
    }),
    new TableRow({ children: [
      cell([para([run("Total Score", { size: 22, bold: true, color: "#ffffff" })])], W[0], { fill: SCHEME_BLUE }),
      cell([para([])], W[1]),
      cell([para([run(String(MAX_SCORE), { size: 20, bold: true })])], W[2]),
      cell([para([run(String(chapter.totalScore), { size: 26, bold: true })])], W[3]),
      cell([para([run(totalsSummary(chapter), { size: 16, bold: true })], AlignmentType.LEFT)], W[4]),
    ] }),
  ];
  const kpiTable = new Table({ width: { size: FULL, type: WidthType.DXA }, columnWidths: W, borders: allLines, rows });

  const footer = new Footer({ children: [para([
    run("Chapter Rewards: Advanced 20–22 pts · Master 23–24 pts · Elite 25–26 pts (all mandatory KPIs required)    ", { size: 14, color: "#6b7591" }),
    new TextRun({ font: FONT, size: 14, color: "6b7591", children: ["Page ", PageNumber.CURRENT, " of ", PageNumber.TOTAL_PAGES] }),
  ], AlignmentType.LEFT)] });

  const doc = new Document({
    creator: "YPO MENA", title: `${chapter.name} - KPI Scorecard`,
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 720, bottom: 720, left: 720, right: 720 } } },
      footers: { default: footer },
      children: [header, para([], AlignmentType.LEFT, { after: 200 }), summary, para([], AlignmentType.LEFT, { after: 200 }), kpiTable],
    }],
  });

  const blob = await Packer.toBlob(doc);
  await saveBlob(blob, `${chapter.name} - KPI Scorecard ${LAST_UPDATED.replace(/\//g, "-")}.docx`);
}

// Inside a claude.ai artifact the page cannot start downloads itself; the viewer's
// `downloads` capability offers the file instead. Everywhere else, a normal download.
async function saveBlob(blob, filename) {
  const downloads = window.claude?.use ? await window.claude.use("downloads") : null;
  if (!downloads) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  try {
    await downloads.save({ filename, data: blob });
  } catch (err) {
    if (err?.code === "declined") return;
    throw err;
  }
}

function ExportButton({ chapter, userComments }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const onClick = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await downloadChapterDocx(chapter, userComments);
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };
  return (
    <button
      onClick={onClick}
      disabled={busy}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        background: SCHEME_ORANGE, color: "#fff", border: "1px solid rgba(255,255,255,0.55)", borderRadius: 6,
        padding: "6px 14px", fontSize: 11.5, fontWeight: 800, letterSpacing: "0.02em",
        cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1, fontFamily: "inherit", whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: 13 }}>{"⤓"}</span>
      {busy ? "Preparing Word…" : failed ? "Export failed — try again" : "Download Word"}
    </button>
  );
}

function ScorePill({ val, max }) {
  const st = kpiStatus(val, max);
  const color = STATUS_COLOR[st];
  return (
    <span style={{
      display: "inline-flex", flexDirection: "column", alignItems: "center", minWidth: 62,
      background: "#fff", border: `1.5px solid ${color}`, borderRadius: 6, padding: "4px 8px", color,
    }}>
      <span style={{ fontSize: 14, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
        {val === null || val === undefined ? "–" : `${val} / ${max}`}
      </span>
      <span style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase" }}>
        {STATUS_LABEL[st]}
      </span>
    </span>
  );
}

const SCHEME_CELL = { border: `1px solid ${SCHEME_LINE}`, padding: "10px 12px", textAlign: "center", verticalAlign: "middle" };

const COMMENT_BUTTON = {
  background: "rgba(255,255,255,0.85)", color: SCHEME_INK, border: `1px solid ${SCHEME_LINE}33`, borderRadius: 4,
  padding: "2px 8px", fontSize: 10.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
};

function CommentCell({ base, value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value || "");
  const start = () => { setDraft(value || ""); setEditing(true); };
  const save = () => { onSave(draft.trim()); setEditing(false); };
  return (
    <div>
      {base && <div>{base}</div>}
      {value && !editing && (
        <div style={{ marginTop: base ? 6 : 0, paddingLeft: 8, borderLeft: "3px solid currentColor", fontWeight: 600, whiteSpace: "pre-wrap" }}>
          {value}
        </div>
      )}
      {editing ? (
        <div style={{ marginTop: 6 }}>
          <textarea
            autoFocus
            rows={3}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
              if (e.key === "Escape") setEditing(false);
            }}
            placeholder={"Add a comment…"}
            style={{
              width: "100%", boxSizing: "border-box", resize: "vertical", border: `1px solid ${SCHEME_LINE}`, borderRadius: 4,
              padding: "6px 8px", fontSize: 12, fontFamily: "inherit", color: SCHEME_INK, background: "#fff",
            }}
          />
          <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
            <button onClick={save} style={{ ...COMMENT_BUTTON, background: SCHEME_BLUE, color: "#fff" }}>Save</button>
            <button onClick={() => setEditing(false)} style={COMMENT_BUTTON}>Cancel</button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
          <button onClick={start} style={COMMENT_BUTTON}>{value ? "Edit comment" : "+ Add comment"}</button>
          {value && <button onClick={() => onSave("")} style={COMMENT_BUTTON}>Remove</button>}
        </div>
      )}
    </div>
  );
}

function KpiVerticalPanel({ chapter }) {
  const rows = applicableKpis(chapter);
  const [userComments, setUserComments] = useState(() => loadUserComments()[chapter.name] || {});
  const setComment = (kpiKey, text) => setUserComments(saveUserComment(chapter.name, kpiKey, text));
  return (
    <div style={{ padding: "16px 24px 22px", overflowX: "auto" }}>
      <table style={{
        width: "100%", minWidth: 900, maxWidth: 1180, margin: "0 auto", borderCollapse: "collapse",
        fontFamily: "'Montserrat','Plus Jakarta Sans',system-ui,sans-serif", border: `2px solid ${SCHEME_LINE}`,
      }}>
        <thead>
          <tr>
            <th colSpan={5} style={{ ...SCHEME_CELL, background: SCHEME_BLUE, color: "#fff", padding: "12px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                <span style={{ width: 130 }} />
                <span style={{ fontSize: 22, fontWeight: 800 }}>{chapter.name} {"—"} KPI Scorecard</span>
                <span style={{ width: 130, display: "flex", justifyContent: "flex-end" }}><ExportButton chapter={chapter} userComments={userComments} /></span>
              </div>
            </th>
          </tr>
          <tr style={{ background: "#fff", color: SCHEME_BLUE }}>
            <th style={{ ...SCHEME_CELL, width: "38%" }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>Key Performance Indicator</div>
              <div style={{ fontSize: 11.5, fontWeight: 600 }}>
                *Mandatory for reward highlighted in <span style={{ color: SCHEME_ORANGE, fontWeight: 800 }}>orange</span>.
              </div>
            </th>
            <th style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 800, width: "6%" }}>Pts</th>
            <th style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 800, width: "6%" }}>Max</th>
            <th style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 800, width: "10%" }}>Score</th>
            <th style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 800 }}>Comments</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(k => {
            const c = kpiRowColors(k);
            return (
              <tr key={k.key} style={{ background: c.bg, color: c.fg }}>
                <td style={SCHEME_CELL}>
                  <div style={{ fontSize: 14.5, fontWeight: 800, lineHeight: 1.3 }}>
                    {k.prefix && <span style={{ textDecoration: "underline" }}>{k.prefix}</span>}
                    {k.prefix && " "}
                    {k.label}{k.mandatory ? "*" : ""}
                  </div>
                  {k.detail && (
                    <div style={{ fontSize: 11.5, fontWeight: 500, marginTop: 3, lineHeight: 1.4 }}>{k.detail}</div>
                  )}
                  {k.note && (
                    <div style={{ fontSize: 11.5, fontWeight: 600, fontStyle: "italic", marginTop: 4 }}>{k.note}</div>
                  )}
                </td>
                <td style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 600 }}>{k.pts}</td>
                <td style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 600 }}>{k.max}</td>
                <td style={SCHEME_CELL}><ScorePill val={chapter.kpis[k.key]} max={k.max} /></td>
                <td style={{ ...SCHEME_CELL, textAlign: "left", fontSize: 11.5, fontWeight: 500 }}>
                  <CommentCell
                    base={kpiComment(chapter, k)}
                    value={userComments[k.key]}
                    onSave={text => setComment(k.key, text)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr style={{ background: "#fff", color: SCHEME_INK }}>
            <td style={{ ...SCHEME_CELL, background: SCHEME_BLUE, color: "#fff", fontSize: 16, fontWeight: 800 }}>Total Score</td>
            <td style={SCHEME_CELL} />
            <td style={{ ...SCHEME_CELL, fontSize: 15, fontWeight: 700 }}>{MAX_SCORE}</td>
            <td style={{ ...SCHEME_CELL, fontSize: 18, fontWeight: 800 }}>{chapter.totalScore}</td>
            <td style={{ ...SCHEME_CELL, textAlign: "left", fontSize: 12, fontWeight: 700 }}>{totalsSummary(chapter)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function ScorecardView({ displayed, displayedMissing, expanded, setExpanded }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{
        borderCollapse: "collapse", width: "100%", background: "#fff", borderRadius: 10,
        overflow: "hidden", boxShadow: "0 1px 3px rgba(0,47,108,0.06),0 4px 16px rgba(0,47,108,0.08)",
      }}>
        <thead>
          <tr style={{ background: YPO_NAVY }}>
            <th style={{
              textAlign: "left", padding: "12px 20px", fontSize: 10, fontWeight: 700,
              color: "rgba(255,255,255,0.55)", letterSpacing: "0.1em", textTransform: "uppercase",
              minWidth: 260, borderRight: "1px solid rgba(255,255,255,0.1)",
            }}>Chapter</th>
            <th style={{
              padding: "12px 16px", textAlign: "center", fontSize: 10, fontWeight: 800,
              color: YPO_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase",
              minWidth: 130, borderRight: "1px solid rgba(255,255,255,0.1)",
            }}>Health Status</th>
            <th style={{
              padding: "12px 16px", textAlign: "center", fontSize: 10, fontWeight: 800,
              color: YPO_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase",
              minWidth: 100, borderRight: "1px solid rgba(255,255,255,0.1)",
            }}>Total Score</th>
            <th style={{
              padding: "12px 16px", textAlign: "center", fontSize: 10, fontWeight: 800,
              color: YPO_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase",
              minWidth: 120, borderRight: "1px solid rgba(255,255,255,0.1)",
            }}>Mandatory Met</th>
            <th style={{
              padding: "12px 16px", textAlign: "center", fontSize: 10, fontWeight: 800,
              color: YPO_ORANGE, letterSpacing: "0.1em", textTransform: "uppercase",
              minWidth: 110,
            }}>Tier</th>
          </tr>
        </thead>
        <tbody>
          {displayed.map((c, i) => (
            <Fragment key={c.name}>
              <tr
                className="ch-row"
                onClick={() => setExpanded(expanded === c.name ? null : c.name)}
                style={{ cursor: "pointer", borderTop: i === 0 ? "none" : "1px solid #eef0f6" }}
              >
                <td className="ch-cell" style={{
                  padding: "11px 20px", fontSize: 12.5, fontWeight: 600, color: "#fff",
                  background: YPO_NAVY, borderRight: "1px solid rgba(255,255,255,0.12)",
                  whiteSpace: "nowrap", transition: "background 0.12s ease",
                }}>
                  <span style={{
                    display: "inline-block", width: 14, marginRight: 8, color: "#aab4d4", fontSize: 10,
                    transform: expanded === c.name ? "rotate(90deg)" : "none", transition: "transform .15s",
                  }}>{"▶"}</span>
                  {c.name}
                </td>
                <td className="data-cell" style={{ padding: "11px 16px", textAlign: "center" }}>
                  <HealthBadge status={c.healthStatus} score={c.healthScore} />
                </td>
                <td className="data-cell" style={{ padding: "11px 16px", textAlign: "center", fontSize: 13, fontWeight: 800, color: YPO_NAVY, fontVariantNumeric: "tabular-nums" }}>
                  {c.totalScore} / {MAX_SCORE}
                </td>
                <td className="data-cell" style={{ padding: "11px 16px", textAlign: "center" }}>
                  <span style={{
                    fontSize: 11, fontWeight: 800,
                    color: c.mandatoryMet === "Yes" ? YPO_GREEN : YPO_RED,
                  }}>
                    {c.mandatoryMet === "Yes" ? "✓ Yes" : "✗ No"}
                  </span>
                </td>
                <td className="data-cell" style={{ padding: "11px 16px", textAlign: "center" }}>
                  <TierBadge tier={c.tier} />
                </td>
              </tr>
              {expanded === c.name && (
                <tr>
                  <td colSpan={5} style={{ padding: 0, background: "#fbfaf7" }}>
                    <KpiVerticalPanel chapter={c} />
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>

      {displayed.length === 0 && (
        <div style={{ padding: 40, textAlign: "center", color: "#9aa0b4", fontSize: 12.5, background: "#fff", borderRadius: 10, marginTop: 12 }}>
          No scored chapters match this filter.
        </div>
      )}

      {displayedMissing.length > 0 && (
        <div style={{ marginTop: 22 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: YPO_PURPLE, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 8 }}>
            Not Yet Scored — FY26-27 ({displayedMissing.length})
          </div>
          <table style={{
            borderCollapse: "collapse", width: "100%", background: "#fff", borderRadius: 10,
            overflow: "hidden", boxShadow: "0 1px 3px rgba(0,47,108,0.06)",
          }}>
            <tbody>
              {displayedMissing.map((c, i) => (
                <Fragment key={c.name}>
                  <tr
                    className="pending-row"
                    onClick={() => setExpanded(expanded === c.name ? null : c.name)}
                    style={{ cursor: "pointer", borderTop: i === 0 ? "none" : "1px solid #f1e2bb", background: "#FBF3DE" }}
                  >
                    <td style={{
                      padding: "10px 20px", fontSize: 12.5, fontWeight: 700, color: "#8a6a1e",
                      whiteSpace: "nowrap", width: "1%",
                    }}>
                      <span style={{
                        display: "inline-block", width: 14, marginRight: 8, color: "#c7a75a", fontSize: 10,
                        transform: expanded === c.name ? "rotate(90deg)" : "none", transition: "transform .15s",
                      }}>{"▶"}</span>
                      {c.name}
                    </td>
                    <td style={{ padding: "10px 20px", fontSize: 11.5, color: "#8a6a1e", textAlign: "right" }}>
                      {c.statusNote}
                    </td>
                  </tr>
                  {expanded === c.name && (
                    <tr>
                      <td colSpan={2} style={{ padding: 0, background: "#fbfaf7" }}>
                        <KpiVerticalPanel chapter={c} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


export default function YpoMenaKpiScorecard() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [chapterSearch, setChapterSearch] = useState("");
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [sortMode, setSortMode] = useState("az");
  const [expanded, setExpanded] = useState(null);

  const scored = CHAPTERS.filter(c => c.status === "scored");
  const missing = CHAPTERS.filter(c => c.status === "missing");

  const allNames = CHAPTERS.map(c => c.name);
  const filteredOptions = allNames.filter(n => n.toLowerCase().includes(chapterSearch.toLowerCase()));

  const toggleChapter = (name) => setSelectedChapters(s => s.includes(name) ? s.filter(x => x !== name) : [...s, name]);
  const clearFilter = () => setSelectedChapters([]);

  let displayed = selectedChapters.length ? scored.filter(c => selectedChapters.includes(c.name)) : scored;
  displayed = [...displayed].sort((a, b) => {
    if (sortMode === "az") return a.name.localeCompare(b.name);
    if (sortMode === "scoreDesc") return b.totalScore - a.totalScore;
    return a.totalScore - b.totalScore;
  });

  const displayedMissing = selectedChapters.length ? missing.filter(c => selectedChapters.includes(c.name)) : missing;

  const eligibleCount = scored.filter(c => c.mandatoryMet === "Yes").length;

  return (
    <div
      onClick={(e) => { if (!e.target.closest(".chapter-filter")) setDropdownOpen(false); }}
      style={{ fontFamily: "'Neue Montreal','Plus Jakarta Sans','DM Sans',system-ui,sans-serif", background: YPO_BG, minHeight: "100vh" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Montserrat:wght@500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #e2e6f0; }
        ::-webkit-scrollbar-thumb { background: #b0b8d4; border-radius: 2px; }
        tbody tr.ch-row:hover td.ch-cell { background: #003a82 !important; }
        tbody tr.ch-row:hover td.data-cell { background: #e8eef8 !important; }
        tbody tr.pending-row:hover td { background: #f7e6bd !important; }
      `}</style>

      {/* Header */}
      <div style={{ background: YPO_NAVY, padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 72 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>MENA</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: "-0.3px" }}>FY26-27 KPI Scorecard</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 10.5, color: "rgba(255,255,255,0.55)", fontWeight: 600, letterSpacing: "0.03em" }}>
            <span style={{
              display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: YPO_AMBER,
            }} />
            Not live {"—"} data is manually updated · Last Updated: {LAST_UPDATED}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Chapter filter dropdown */}
            <div className="chapter-filter" style={{ position: "relative" }}>
              <button onClick={() => setDropdownOpen(o => !o)} style={{
                background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: 5, color: "#fff", padding: "5px 14px", fontSize: 11,
                fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.04em",
                display: "flex", alignItems: "center", gap: 8, minWidth: 170,
              }}>
                <span style={{ flex: 1, textAlign: "left" }}>
                  {selectedChapters.length === 0 ? "Filter by Chapter" : `${selectedChapters.length} selected`}
                </span>
                {selectedChapters.length > 0 && (
                  <span onClick={(e) => { e.stopPropagation(); clearFilter(); }} style={{ fontSize: 13, opacity: 0.7, lineHeight: 1, cursor: "pointer" }}>{"✕"}</span>
                )}
                <span style={{ fontSize: 9, opacity: 0.7 }}>{dropdownOpen ? "▲" : "▼"}</span>
              </button>
              {dropdownOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 6px)", right: 0,
                  background: "#fff", borderRadius: 8, boxShadow: "0 8px 32px rgba(0,47,108,0.18)",
                  width: 280, zIndex: 100, overflow: "hidden",
                }}>
                  <div style={{ padding: "8px 10px", borderBottom: "1px solid #eee" }}>
                    <input
                      autoFocus
                      placeholder="Search chapters..."
                      value={chapterSearch}
                      onChange={e => setChapterSearch(e.target.value)}
                      style={{ width: "100%", border: "1px solid #dde2ef", borderRadius: 5, padding: "5px 10px", fontSize: 11, fontFamily: "inherit", color: YPO_NAVY, outline: "none" }}
                    />
                  </div>
                  <div style={{ maxHeight: 280, overflowY: "auto", padding: "4px 0" }}>
                    {filteredOptions.map(name => (
                      <div
                        key={name}
                        onClick={() => toggleChapter(name)}
                        style={{
                          padding: "7px 12px", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                          background: selectedChapters.includes(name) ? "#eef2fb" : "transparent",
                          color: YPO_NAVY, fontWeight: selectedChapters.includes(name) ? 600 : 400,
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = selectedChapters.includes(name) ? "#e0e8f7" : "#f5f7fc"}
                        onMouseLeave={e => e.currentTarget.style.background = selectedChapters.includes(name) ? "#eef2fb" : "transparent"}
                      >
                        <div style={{
                          width: 14, height: 14, borderRadius: 3, flexShrink: 0,
                          border: selectedChapters.includes(name) ? "none" : "1.5px solid #b0b8d4",
                          background: selectedChapters.includes(name) ? YPO_NAVY : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {selectedChapters.includes(name) && <span style={{ color: "#fff", fontSize: 9, fontWeight: 800 }}>{"✓"}</span>}
                        </div>
                        {name}
                      </div>
                    ))}
                    {filteredOptions.length === 0 && (
                      <div style={{ padding: "10px 12px", fontSize: 11, color: "#9aa0b4" }}>No chapters found</div>
                    )}
                  </div>
                  {selectedChapters.length > 0 && (
                    <div style={{ borderTop: "1px solid #eee", padding: "6px 12px" }}>
                      <button onClick={clearFilter} style={{ background: "none", border: "none", color: YPO_RED, fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
                        Clear selection
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sort */}
            <button
              onClick={() => setSortMode(m => m === "az" ? "scoreDesc" : m === "scoreDesc" ? "scoreAsc" : "az")}
              style={{
                background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)",
                borderRadius: 5, color: "#fff", padding: "5px 14px", fontSize: 11,
                fontWeight: 600, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.05em",
                display: "flex", alignItems: "center", gap: 6,
              }}
            >
              {sortMode === "az" && <>{"A→Z"}</>}
              {sortMode === "scoreDesc" && <>{"▼"} High {"→"} Low</>}
              {sortMode === "scoreAsc" && <>{"▲"} Low {"→"} High</>}
            </button>
          </div>
        </div>
      </div>

      {/* Reference bar */}
      <div style={{ background: "#FCEFE2", borderBottom: "1px solid #F0DCC2", padding: "12px 32px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <span style={{ fontSize: 12.5, color: "#5a4530", fontWeight: 600 }}>
          Full scoring rules for every KPI on this page:
        </span>
        <a
          href="https://www.canva.com/design/DAHOnJuQgNI/Fy-VjdkzplEFItmKzbqaQQ/view?utm_content=DAHOnJuQgNI&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h25d08f2483"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={(e) => { e.currentTarget.style.background = "#B8631C"; e.currentTarget.style.boxShadow = "0 3px 10px rgba(219,124,46,0.45)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = YPO_ORANGE; e.currentTarget.style.boxShadow = "0 2px 6px rgba(219,124,46,0.35)"; }}
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: YPO_ORANGE, color: "#fff", fontWeight: 800, fontSize: 12.5,
            padding: "10px 20px", borderRadius: 8, textDecoration: "none",
            letterSpacing: "0.02em", boxShadow: "0 2px 6px rgba(219,124,46,0.35)",
            transition: "background 0.15s, box-shadow 0.15s", whiteSpace: "nowrap",
          }}
        >
          View FY26-27 Regional Chapter KPI Scheme
          <span style={{ fontSize: 14, fontWeight: 800 }}>{"↗"}</span>
        </a>
      </div>

      {/* Stats bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #dde2ef", display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 32px" }}>
          <span style={{ fontSize: 11, color: "#8892b0", fontWeight: 500 }}>
            <span style={{ color: YPO_NAVY, fontWeight: 700 }}>{CHAPTERS.length}</span> chapters
          </span>
          <span style={{ fontSize: 11, color: "#8892b0", fontWeight: 500 }}>
            <span style={{ color: YPO_GREEN, fontWeight: 700 }}>{eligibleCount}</span> reward-eligible
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "24px 32px 32px" }}>
        <ScorecardView
          displayed={displayed}
          displayedMissing={displayedMissing}
          expanded={expanded}
          setExpanded={setExpanded}
        />
      </div>
    </div>
  );
}
