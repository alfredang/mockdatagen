// ============================================
// Data Generation Engine
// ============================================

import { generateAIBatch } from './ai.js';

// --- Data Pools ---

const FIRST_NAMES = [
  'James','Mary','Robert','Patricia','John','Jennifer','Michael','Linda','David','Elizabeth',
  'William','Barbara','Richard','Susan','Joseph','Jessica','Thomas','Sarah','Christopher','Karen',
  'Charles','Lisa','Daniel','Nancy','Matthew','Betty','Anthony','Margaret','Mark','Sandra',
  'Donald','Ashley','Steven','Dorothy','Paul','Kimberly','Andrew','Emily','Joshua','Donna',
  'Kenneth','Michelle','Kevin','Carol','Brian','Amanda','George','Melissa','Timothy','Deborah',
  'Ronald','Stephanie','Edward','Rebecca','Jason','Sharon','Jeffrey','Laura','Ryan','Cynthia',
  'Jacob','Kathleen','Gary','Amy','Nicholas','Angela','Eric','Shirley','Jonathan','Anna',
  'Stephen','Brenda','Larry','Pamela','Justin','Emma','Scott','Nicole','Brandon','Helen',
  'Benjamin','Samantha','Samuel','Katherine','Raymond','Christine','Gregory','Debra','Frank','Rachel',
  'Alexander','Carolyn','Patrick','Janet','Jack','Catherine','Dennis','Maria','Jerry','Heather',
  'Tyler','Diane','Aaron','Ruth','Jose','Julie','Adam','Olivia','Nathan','Joyce',
  'Henry','Virginia','Douglas','Victoria','Peter','Kelly','Zachary','Lauren','Kyle','Christina',
  'Aiden','Joan','Ethan','Evelyn','Noah','Judith','Dylan','Megan','Logan','Andrea',
  'Liam','Cheryl','Mason','Hannah','Lucas','Jacqueline','Owen','Martha','Caleb','Gloria',
  'Adrian','Teresa','Sofia','Sophia','Isabella','Mia','Charlotte','Amelia','Harper','Aria',
];

const LAST_NAMES = [
  'Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez',
  'Hernandez','Lopez','Gonzalez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin',
  'Lee','Perez','Thompson','White','Harris','Sanchez','Clark','Ramirez','Lewis','Robinson',
  'Walker','Young','Allen','King','Wright','Scott','Torres','Nguyen','Hill','Flores',
  'Green','Adams','Nelson','Baker','Hall','Rivera','Campbell','Mitchell','Carter','Roberts',
  'Gomez','Phillips','Evans','Turner','Diaz','Parker','Cruz','Edwards','Collins','Reyes',
  'Stewart','Morris','Morales','Murphy','Cook','Rogers','Gutierrez','Ortiz','Morgan','Cooper',
  'Peterson','Bailey','Reed','Kelly','Howard','Ramos','Kim','Cox','Ward','Richardson',
  'Watson','Brooks','Chavez','Wood','James','Bennett','Gray','Mendoza','Ruiz','Hughes',
  'Price','Alvarez','Castillo','Sanders','Patel','Myers','Long','Ross','Foster','Jimenez',
  'Powell','Jenkins','Perry','Russell','Sullivan','Bell','Coleman','Butler','Henderson','Barnes',
  'Gonzales','Fisher','Vasquez','Simmons','Griffin','Fox','Walsh','Wagner','Burns','Marshall',
  'Owens','McDonald','Harrison','Stephens','Bishop','Hoffman','Weaver','Webb','Carpenter','Stone',
  'Freeman','Wells','Palmer','Hart','Day','Dean','Grant','Hawkins','Armstrong','Elliott',
  'Duncan','Lawrence','Pierce','Andrews','Schmidt','Weber','Mueller','Schneider','Fischer','Becker',
];

const COMPANIES = [
  'Acme Corp','Globex Inc','Initech','Umbrella Corp','Stark Industries','Wayne Enterprises',
  'Cyberdyne Systems','Soylent Corp','Massive Dynamic','Oscorp','LexCorp','Weyland-Yutani',
  'Aperture Science','Black Mesa','Vault-Tec','Abstergo Industries','Tyrell Corporation',
  'NextGen Solutions','Quantum Dynamics','Alpine Technologies','Vertex Software','Pinnacle Systems',
  'Horizon Labs','Meridian Corp','Cascade Analytics','Forge Digital','Pulse Networks',
  'Apex Innovations','Cirrus Data','Ember Technologies','Nebula Systems','Prism Analytics',
  'Radiant Software','Synapse Tech','Vanguard Solutions','Atlas Corp','Beacon Technologies',
  'Crestline Labs','Drift Analytics','Eclipse Software','Falcon Systems','Gateway Digital',
  'Haven Technologies','Ironclad Solutions','Juniper Networks','Keystone Labs','Lighthouse Data',
  'Momentum Corp','Nova Software','Orbital Systems','Pacific Technologies','Quest Analytics',
  'Ridge Solutions','Summit Digital','Titan Software','Unity Labs','Vector Technologies',
  'Wavelength Corp','Xenon Systems','Zenith Analytics','BlueShift Labs','CloudPeak Software',
  'DataForge Inc','EverGreen Tech','FlowState Labs','GreenField Systems','HyperDrive Corp',
];

const JOB_TITLES = [
  'Software Engineer','Senior Developer','Product Manager','Data Scientist','UX Designer',
  'DevOps Engineer','Frontend Developer','Backend Developer','Full Stack Developer','QA Engineer',
  'Project Manager','Business Analyst','Systems Architect','Database Administrator','Network Engineer',
  'Security Analyst','Cloud Architect','Machine Learning Engineer','Mobile Developer','Technical Writer',
  'Scrum Master','CTO','VP of Engineering','Engineering Manager','Director of Product',
  'Marketing Manager','Sales Representative','Account Executive','Customer Success Manager','HR Manager',
  'Financial Analyst','Operations Manager','Data Engineer','Site Reliability Engineer','Platform Engineer',
  'Research Scientist','UI Developer','Growth Engineer','Solutions Architect','Technical Lead',
  'Principal Engineer','Staff Engineer','Head of Design','Creative Director','Content Strategist',
  'Support Engineer','Release Manager','Compliance Officer','Legal Counsel','Chief Data Officer',
  'Accountant','Consultant','Office Manager','Executive Assistant','Recruiter',
  'Brand Manager','SEO Specialist','Social Media Manager','Copywriter','Graphic Designer',
];

const COUNTRIES = [
  'United States','Canada','United Kingdom','Germany','France','Australia','Japan','Brazil',
  'India','China','Mexico','Spain','Italy','Netherlands','Sweden','Norway','Denmark',
  'Switzerland','South Korea','Singapore','New Zealand','Ireland','Belgium','Austria',
  'Portugal','Finland','Poland','Czech Republic','Argentina','Chile','Colombia','Thailand',
  'Malaysia','Indonesia','Philippines','Vietnam','Turkey','South Africa','Nigeria','Egypt',
  'Israel','United Arab Emirates','Saudi Arabia','Russia','Ukraine','Romania','Hungary',
  'Greece','Croatia','Iceland',
];

const CITIES = [
  'New York','Los Angeles','Chicago','Houston','Phoenix','San Francisco','Seattle','Denver',
  'Boston','Atlanta','Miami','Dallas','Austin','Portland','Nashville','San Diego','Minneapolis',
  'Toronto','Vancouver','Montreal','London','Manchester','Edinburgh','Berlin','Munich','Hamburg',
  'Paris','Lyon','Marseille','Sydney','Melbourne','Brisbane','Tokyo','Osaka','Seoul','Singapore',
  'Mumbai','Bangalore','Delhi','São Paulo','Rio de Janeiro','Mexico City','Madrid','Barcelona',
  'Amsterdam','Stockholm','Copenhagen','Oslo','Zurich','Dublin','Brussels','Vienna','Lisbon',
  'Helsinki','Warsaw','Prague','Budapest','Rome','Milan','Taipei','Hong Kong','Shanghai',
  'Beijing','Bangkok','Jakarta','Manila','Ho Chi Minh City','Istanbul','Cairo','Lagos',
  'Johannesburg','Cape Town','Dubai','Tel Aviv','Santiago','Buenos Aires','Bogotá','Lima',
];

const STREETS = [
  'Main St','Oak Ave','Maple Dr','Cedar Ln','Pine Rd','Elm St','Washington Blvd',
  'Park Ave','Lake Dr','Hill Rd','Forest Ln','River Rd','Sunset Blvd','Broadway',
  'Highland Ave','Valley Rd','Meadow Ln','Spring St','Garden Way','Harbor Dr',
  'College Ave','Church St','Market St','School Rd','Union Ave','Center St',
  'Liberty St','Franklin Ave','Jefferson Blvd','Lincoln Way','Monroe Dr','Adams St',
  'Jackson Ave','Madison Blvd','Hamilton Rd','Kennedy Dr','Roosevelt Ave','Wilson St',
];

const EMAIL_DOMAINS = [
  'gmail.com','yahoo.com','outlook.com','hotmail.com','protonmail.com','icloud.com',
  'mail.com','fastmail.com','zoho.com','aol.com','yandex.com','tutanota.com',
  'gmx.com','live.com','inbox.com',
];

const SENTENCE_SUBJECTS = [
  'The system','The application','The server','The database','The algorithm',
  'The framework','The module','The component','The service','The platform',
  'The interface','The workflow','The pipeline','The API','The engine',
];

const SENTENCE_VERBS = [
  'processes','handles','manages','generates','validates',
  'transforms','optimizes','analyzes','monitors','distributes',
  'aggregates','synchronizes','authenticates','renders','compiles',
];

const SENTENCE_OBJECTS = [
  'incoming requests efficiently','large datasets in real-time','user authentication tokens',
  'complex business logic','distributed workloads across nodes',
  'structured data for analysis','configuration parameters dynamically',
  'event-driven notifications','encrypted communication channels',
  'resource allocation policies','automated deployment pipelines',
  'cross-platform compatibility layers','high-throughput message queues',
  'incremental backup snapshots','multi-tenant access controls',
];

// --- Utility ---

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min, max, precision) {
  const val = Math.random() * (max - min) + min;
  return parseFloat(val.toFixed(precision));
}

function padZero(n) {
  return n < 10 ? '0' + n : '' + n;
}

// --- Per-type Generators ---

function generateFirstName() {
  return pick(FIRST_NAMES);
}

function generateLastName() {
  return pick(LAST_NAMES);
}

function generateFullName() {
  return generateFirstName() + ' ' + generateLastName();
}

function generateEmail(row) {
  // Try to correlate with name fields in the same row
  let local;
  const firstName = row._firstName || generateFirstName();
  const lastName = row._lastName || generateLastName();
  const rand = randInt(1, 999);
  const formats = [
    () => firstName.toLowerCase() + '.' + lastName.toLowerCase(),
    () => firstName.toLowerCase() + lastName.toLowerCase().charAt(0),
    () => firstName.toLowerCase().charAt(0) + lastName.toLowerCase(),
    () => firstName.toLowerCase() + rand,
    () => firstName.toLowerCase() + '.' + lastName.toLowerCase() + rand,
  ];
  local = pick(formats)();
  return local.replace(/[^a-z0-9.]/g, '') + '@' + pick(EMAIL_DOMAINS);
}

function generatePhone(settings) {
  const format = settings.format || '(###) ###-####';
  return format.replace(/#/g, () => randInt(0, 9));
}

function generateCompany() {
  return pick(COMPANIES);
}

function generateJobTitle() {
  return pick(JOB_TITLES);
}

function generateCountry() {
  return pick(COUNTRIES);
}

function generateCity() {
  return pick(CITIES);
}

function generateAddress() {
  return randInt(100, 9999) + ' ' + pick(STREETS);
}

function generateInteger(settings) {
  const min = settings.min ?? 1;
  const max = settings.max ?? 1000;
  return randInt(min, max);
}

function generateDecimal(settings) {
  const min = settings.min ?? 0;
  const max = settings.max ?? 100;
  const precision = settings.precision ?? 2;
  return randFloat(min, max, precision);
}

function generateBoolean(settings) {
  const trueLabel = settings.trueLabel || 'true';
  const falseLabel = settings.falseLabel || 'false';
  return Math.random() > 0.5 ? trueLabel : falseLabel;
}

function generateDate(settings) {
  const min = new Date(settings.minDate || '2020-01-01').getTime();
  const max = new Date(settings.maxDate || '2025-12-31').getTime();
  const ts = min + Math.random() * (max - min);
  const d = new Date(ts);
  return d.getFullYear() + '-' + padZero(d.getMonth() + 1) + '-' + padZero(d.getDate());
}

function generateDatetime(settings) {
  const min = new Date(settings.minDate || '2020-01-01').getTime();
  const max = new Date(settings.maxDate || '2025-12-31').getTime();
  const ts = min + Math.random() * (max - min);
  const d = new Date(ts);
  return d.getFullYear() + '-' + padZero(d.getMonth() + 1) + '-' + padZero(d.getDate()) +
    'T' + padZero(d.getHours()) + ':' + padZero(d.getMinutes()) + ':' + padZero(d.getSeconds());
}

function generateSentence() {
  return pick(SENTENCE_SUBJECTS) + ' ' + pick(SENTENCE_VERBS) + ' ' + pick(SENTENCE_OBJECTS) + '.';
}

function generateParagraph() {
  const count = randInt(3, 6);
  const sentences = [];
  for (let i = 0; i < count; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(' ');
}

function generateUUID() {
  return crypto.randomUUID();
}

function generateSequence(settings, rowIndex) {
  const start = settings.start ?? 1;
  const step = settings.step ?? 1;
  const prefix = settings.prefix || '';
  return prefix + (start + rowIndex * step);
}

function generateCategory(settings) {
  const values = (settings.values || '').split(',').map(v => v.trim()).filter(Boolean);
  if (values.length === 0) return '';
  return pick(values);
}

// --- Main Generator ---

function generateValue(type, settings, rowIndex, row) {
  switch (type) {
    case 'full_name': return generateFullName();
    case 'first_name': {
      const name = generateFirstName();
      row._firstName = name;
      return name;
    }
    case 'last_name': {
      const name = generateLastName();
      row._lastName = name;
      return name;
    }
    case 'email': return generateEmail(row);
    case 'phone': return generatePhone(settings);
    case 'company': return generateCompany();
    case 'job_title': return generateJobTitle();
    case 'country': return generateCountry();
    case 'city': return generateCity();
    case 'address': return generateAddress();
    case 'integer': return generateInteger(settings);
    case 'decimal': return generateDecimal(settings);
    case 'boolean': return generateBoolean(settings);
    case 'date': return generateDate(settings);
    case 'datetime': return generateDatetime(settings);
    case 'sentence': return generateSentence();
    case 'paragraph': return generateParagraph();
    case 'uuid': return generateUUID();
    case 'sequence': return generateSequence(settings, rowIndex);
    case 'category': return generateCategory(settings);
    default: return '';
  }
}

/**
 * Generate full dataset
 * @param {Array} fields - Array of field definitions
 * @param {number} rowCount - Number of rows to generate
 * @param {function} onProgress - Progress callback (0-1)
 * @returns {Promise<Array<Object>>}
 */
export async function generateDataset(fields, rowCount, onProgress) {
  const data = [];

  // Identify AI fields and non-AI fields
  const aiFields = fields.filter(f => f.type === 'ai_generated');
  const regularFields = fields.filter(f => f.type !== 'ai_generated');

  // Generate AI data first (batched)
  const aiData = {};
  if (aiFields.length > 0) {
    for (const field of aiFields) {
      try {
        const values = await generateAIBatch(
          field.settings.prompt || 'Generate random data',
          field.settings.tone || '',
          field.settings.constraints || '',
          rowCount,
          (progress) => {
            if (onProgress) onProgress(progress * 0.5); // AI is first half of progress
          }
        );
        aiData[field.id] = values;
      } catch (e) {
        // Fill with fallback
        aiData[field.id] = Array(rowCount).fill('[AI unavailable]');
      }
    }
  }

  // Generate regular data
  for (let i = 0; i < rowCount; i++) {
    const row = {};

    // Generate first_name and last_name before email so email can correlate
    for (const field of regularFields) {
      if (field.type === 'first_name' || field.type === 'last_name') {
        row[field.name] = generateValue(field.type, field.settings, i, row);
      }
    }

    for (const field of regularFields) {
      if (field.type === 'first_name' || field.type === 'last_name') continue;
      row[field.name] = generateValue(field.type, field.settings, i, row);
    }

    // Add AI field values
    for (const field of aiFields) {
      row[field.name] = aiData[field.id]?.[i] || '[AI unavailable]';
    }

    // Apply missing data
    for (const field of fields) {
      const missing = field.missingPercent || 0;
      if (missing > 0 && Math.random() * 100 < missing) {
        row[field.name] = null;
      }
    }

    // Clean internal properties
    delete row._firstName;
    delete row._lastName;

    data.push(row);

    // Progress update for regular generation
    if (onProgress && i % 500 === 0) {
      const regularProgress = aiFields.length > 0 ? 0.5 : 0;
      onProgress(regularProgress + ((i / rowCount) * (aiFields.length > 0 ? 0.5 : 1)));
    }
  }

  if (onProgress) onProgress(1);
  return data;
}
