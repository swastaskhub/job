// // =====================================================
// EMAIL DATABASE — 300 entries
// 7 from Kenya (shuffled into random positions), 293 from USA
// Dates updated from 20/05/2026 to today
// Codes are validated in app.js — never exposed in DOM
// =====================================================

const EMAIL_DB = (function () {

  const firstNames = [
    "James","John","Robert","Michael","William","David","Richard","Joseph","Thomas","Charles",
    "Christopher","Daniel","Matthew","Anthony","Donald","Mark","Paul","Steven","Andrew","Kenneth",
    "Joshua","George","Kevin","Brian","Edward","Ronald","Timothy","Jason","Jeffrey","Ryan",
    "Jacob","Gary","Nicholas","Eric","Jonathan","Stephen","Larry","Justin","Scott","Brandon",
    "Benjamin","Samuel","Raymond","Gregory","Frank","Alexander","Patrick","Jack","Dennis","Jerry",
    "Tyler","Aaron","Jose","Henry","Adam","Douglas","Nathan","Peter","Zachary","Kyle",
    "Walter","Harold","Jeremy","Ethan","Carl","Keith","Roger","Gerald","Christian","Terry",
    "Sean","Arthur","Austin","Noah","Lawrence","Jesse","Joe","Bryan","Billy","Jordan",
    "Albert","Dylan","Bruce","Willie","Gabriel","Alan","Juan","Logan","Wayne","Ralph",
    "Roy","Eugene","Randy","Vincent","Russell","Louis","Philip","Bobby","Johnny","Bradley"
  ];

  const lastNames = [
    "Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez","Martinez",
    "Hernandez","Lopez","Gonzalez","Wilson","Anderson","Thomas","Taylor","Moore","Jackson","Martin",
    "Lee","Perez","Thompson","White","Harris","Sanchez","Clark","Ramirez","Lewis","Robinson",
    "Walker","Young","Allen","King","Wright","Scott","Torres","Nguyen","Hill","Flores",
    "Green","Adams","Nelson","Baker","Hall","Rivera","Campbell","Mitchell","Carter","Roberts",
    "Phillips","Evans","Turner","Torres","Parker","Collins","Edwards","Stewart","Flores","Morris",
    "Nguyen","Murphy","Rivera","Cook","Rogers","Morgan","Peterson","Cooper","Reed","Bailey",
    "Bell","Gomez","Kelly","Howard","Ward","Cox","Diaz","Richardson","Wood","Watson",
    "Brooks","Bennett","Gray","James","Reyes","Hughes","Price","Myers","Long","Foster",
    "Sanders","Ross","Morales","Powell","Sullivan","Russell","Ortiz","Jenkins","Gutierrez","Perry"
  ];

  const subjects = [
    "Application for Software Engineer Position",
    "Interview Confirmation — Senior Developer Role",
    "Re: Your Job Application — Data Analyst",
    "Invitation to Interview — Project Manager",
    "Application: Full Stack Developer",
    "Your Application Has Been Received",
    "Interview Scheduled: DevOps Engineer",
    "Re: Application for UX Designer",
    "Job Application — Business Analyst",
    "Follow-up: Marketing Coordinator Role",
    "Application Submission — QA Engineer",
    "Interview Request: Systems Administrator",
    "Application for Cloud Architect Position",
    "Re: Product Manager Application",
    "Invitation: Machine Learning Engineer Interview",
    "Application — Network Engineer",
    "Interview Details: Cybersecurity Analyst",
    "Application for Database Administrator",
    "Confirmation: Technical Interview — Backend Dev",
    "Application Received: Mobile Developer"
  ];

  const usStates = [
    "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
    "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky",
    "Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri",
    "Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York",
    "North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island",
    "South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia",
    "Washington","West Virginia","Wisconsin","Wyoming"
  ];

  // Seeded deterministic random
  function seededRand(seed) {
    let s = seed;
    return function () {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      return (s >>> 0) / 0xffffffff;
    };
  }

  const rand = seededRand(42);

  // Updated latest dates from 20/05/2026 to today
  function stableDate(seed) {

    const start = new Date(2026, 4, 20); // 20 May 2026
    const end = new Date();

    const diffDays = Math.floor((end - start) / 86400000);

    const offset = Math.floor(
      ((((seed * 1664525 + 1013904223) & 0xffffffff) >>> 0) % (diffDays + 1))
    );

    const d = new Date(start.getTime() + offset * 86400000);

    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  function maskEmail(email) {

    const atIdx = email.indexOf('@');

    const local = email.slice(0, atIdx);

    const rest = email.slice(atIdx + 1);

    const dotIdx = rest.indexOf('.');

    const domainName = rest.slice(0, dotIdx);

    const tld = rest.slice(dotIdx + 1);

    const maskedLocal =
      local.slice(0, 3) + '***' + local.slice(-2);

    const maskedDomain =
      domainName.slice(0, 2) + '***';

    return `${maskedLocal}@${maskedDomain}.${tld}`;
  }

  // ── 7 KENYAN ENTRIES ──

  const kenyanEntries = [

    {
      name: "Omondi Eric Kouma",
      email: "omondierickouma001@gmail.com",
      subject: "Application for Senior Software Engineer Role",
      date: "27/05/2026",
      status: "pending",
      special: true,
      key: "oe001"
    },

    {
      name: "Mtm Applicant",
      email: "mtm78152@gmail.com",
      subject: "Interview Confirmation — Full Stack Developer",
      date: "27/05/2026",
      status: "pending",
      special: true,
      key: "mt002"
    },

    {
      name: "Wanjiku Achieng",
      email: "wanjiku.achieng77@gmail.com",
      subject: "Application for Data Analyst Position",
      date: "23/05/2026",
      status: "reviewed",
      special: false,
      key: null
    },

    {
      name: "Kipchoge Mutai",
      email: "kipchoge.mutai44@yahoo.com",
      subject: "Re: Junior Backend Developer Role",
      date: "24/05/2026",
      status: "pending",
      special: false,
      key: null
    },

    {
      name: "Amina Njoroge",
      email: "amina.njoroge20@gmail.com",
      subject: "Application: UX/UI Designer",
      date: "25/05/2026",
      status: "reviewed",
      special: false,
      key: null
    },

    {
      name: "Brian Otieno",
      email: "brian.otieno88@outlook.com",
      subject: "Interview Request — Cloud Engineer",
      date: "27/05/2026",
      status: "pending",
      special: false,
      key: null
    },

    {
      name: "Faith Kamau",
      email: "faith.kamau55@gmail.com",
      subject: "Application Received: Mobile Developer",
      date: "29/05/2026",
      status: "reviewed",
      special: false,
      key: null
    }
  ];

  // ── BUILD 293 USA ENTRIES ──

  const domains = [
    "gmail.com",
    "yahoo.com",
    "outlook.com",
    "hotmail.com",
    "icloud.com",
    "proton.me",
    "aol.com",
    "mail.com"
  ];

  const usaPool = [];

  for (let i = 0; i < 293; i++) {

    const fn =
      firstNames[(i * 7 + 3) % firstNames.length];

    const ln =
      lastNames[(i * 13 + 5) % lastNames.length];

    const dom =
      domains[i % domains.length];

    const suffix =
      Math.floor(100 + (i * 37 + 11) % 900);

    const raw =
      `${fn.toLowerCase()}.${ln.toLowerCase()}${suffix}@${dom}`;

    const state =
      usStates[i % usStates.length];

    usaPool.push({

      name: `${fn} ${ln}`,

      email: raw,

      subject: subjects[i % subjects.length],

      country: `USA — ${state}`,

      date: stableDate(i + 100),

      status: i % 3 === 0
        ? "pending"
        : "reviewed",

      special: false,

      key: null
    });
  }

  // ── INSERT KENYAN ENTRIES INTO RANDOM POSITIONS ──

  const totalSlots = 300;

  const kenyanSlots = [];

  const usedSlots = new Set();

  while (kenyanSlots.length < 7) {

    const pos = Math.floor(rand() * totalSlots);

    if (!usedSlots.has(pos)) {

      usedSlots.add(pos);

      kenyanSlots.push(pos);
    }
  }

  kenyanSlots.sort((a, b) => a - b);

  // ── FINAL MERGED ARRAY ──

  const finalList = [];

  let usaIdx = 0;

  let kenIdx = 0;

  for (let slot = 0; slot < totalSlots; slot++) {

    if (
      kenyanSlots.includes(slot) &&
      kenIdx < kenyanEntries.length
    ) {

      const ke = kenyanEntries[kenIdx++];

      finalList.push({

        id: slot + 1,

        name: ke.name,

        email: ke.email,

        maskedEmail: maskEmail(ke.email),

        subject: ke.subject,

        country: "Kenya",

        date: ke.date,

        status: ke.status,

        special: ke.special,

        key: ke.key
      });

    } else {

      const ue = usaPool[usaIdx++];

      finalList.push({

        id: slot + 1,

        name: ue.name,

        email: ue.email,

        maskedEmail: maskEmail(ue.email),

        subject: ue.subject,

        country: ue.country,

        date: ue.date,

        status: ue.status,

        special: false,

        key: null
      });
    }
  }

  return finalList;

})();