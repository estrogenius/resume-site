export const HEADSHOT_SRC = `${import.meta.env.BASE_URL}headshot.jpg`

export const profile = {
  name: 'Naomi Nelson',
  title: 'Product Manager',
  location: 'Philadelphia, PA',
  email: 'hirenaomi@naynelson.com',
  phone: '215-378-2948',
  linkedin: 'https://www.linkedin.com/in/naomi-nelson-341b40102/',
  summary:
    'I turn messy business data into sensible, on-trend product decisions, from competitive intelligence to sales forecasting.',
}

export const stats = [
  { value: '4', label: 'Years in Product' },
  { value: '10+', label: 'Hrs / week saved' },
  { value: '20+', label: 'Product families shaped' },
  { value: '5', label: 'New families led' },
]

export const experience = [
  {
    company: 'Global Furniture Group',
    place: 'Marlton, NJ',
    role: 'Junior Product Manager, Competitive Intelligence',
    dates: 'Sep 2022 - Present',
    points: [
      'Built and maintain a competitive pricing and features database that automates internal sales "cheat cards", saving 10+ hours a week.',
      'Present findings to senior national and international leadership, guiding pricing and positioning for 20+ product families.',
      'Pitch new product ideas monthly to the international development committee; led creation of 5 new product families.',
      'Forecast sales for upcoming releases and track past launches with Python, R, Excel and SQL to ensure tooling and design spend is recouped.',
      'Designed and ran the departmental summer internship program, managing the intern day to day.',
    ],
  },
  {
    company: 'Grim, Biehn, and Thatcher',
    place: 'Perkasie, PA',
    role: 'Pre Law Office Assistant',
    dates: 'May 2021 - May 2022',
    points: [
      'Developed a system to digitize estate planning and corporation files, and trained staff on the new process.',
      'Supported attorneys on municipal land development and governance, drafting and filing deeds, easements and ordinances.',
    ],
  },
  {
    company: 'New Britain Township',
    place: 'Doylestown, PA',
    role: 'Intern',
    dates: 'May 2017 - Aug 2019',
    points: [
      'Analyzed resident phone-response data to help supervisors prioritize issues.',
      'Used Python, SQL and Excel to support the Treasurer with data cleaning, financial reports and budget review.',
    ],
  },
]

export const work = [
  {
    tag: 'Automation',
    title: 'Competitive pricing & features database',
    body: 'Planned, designed and shipped a database that feeds auto-generated sales "cheat cards" comparing our products with competitors.',
    result: '10+ hrs / week saved',
    tools: ['Python', 'SQL', 'Excel', 'Claude API'],
  },
  {
    tag: 'AI',
    title: 'Agentic competitor-news scanner',
    body: 'Scaled an agentic AI that scans competitor sources for new products and price increases, then cleans and confirms findings before they reach management.',
    result: 'Always-on market watch',
    tools: ['Claude API', 'Python'],
  },
  {
    tag: 'Analytics',
    title: 'Sales performance dashboards',
    body: 'Product and region level dashboards tracking release performance across categories to keep resources aligned with sales goals.',
    result: 'Release tracking at scale',
    tools: ['Power BI', 'Microsoft CEC'],
  },
  {
    tag: 'Research',
    title: 'Voice of Customer & Partner surveys',
    body: 'Designed customer, dealer partner and economic sentiment surveys that feed directly into product development and enhancement.',
    result: 'Roadmap tied to demand',
    tools: ['Qualtrics', 'Survey design'],
  },
  {
    tag: 'Leadership',
    title: 'Summer internship program',
    body: 'Designed and run the departmental summer internship program end to end, from project scoping to managing the intern day to day.',
    result: 'Program built from scratch',
    tools: ['Mentoring', 'Program design'],
  },
]

export const skills = [
  { group: 'Methods', items: ['Survey Design', 'Forecasting', 'Visualization', 'A/B Testing'] },
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'AI Querying'] },
  { group: 'Programs', items: ['Power BI', 'Excel', 'Tableau', 'Snowflake', 'Qualtrics', 'STATA', 'Claude', 'Microsoft Copilot'] },
  { group: 'Python libraries', items: ['Pandas', 'NumPy', 'Polars', 'Matplotlib', 'yFinance', 'Claude API'] },
]

export const education = {
  school: 'University of Wisconsin-Madison',
  degree: 'B.S. Economics, Math Emphasis - Computer Science Minor',
  date: 'May 2021',
  courses: ['Econometrics', 'Macro/Microeconomics', 'Data Structures', 'Algorithms', 'Optimization', 'Artificial Intelligence', 'International Trade and Finance'],
}
