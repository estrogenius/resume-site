export const HEADSHOT_SRC = `${import.meta.env.BASE_URL}headshot.jpg`

export const profile = {
  name: 'Naomi Nelson',
  title: 'Product Manager',
  location: 'Philadelphia, PA',
  email: 'hirenaomi@naynelson.com',
  phone: '215-378-2948',
  linkedin: 'https://www.linkedin.com/in/naomi-nelson-341b40102/',
  summary:
    'Product manager with 4+ years using business data to drive sensible, on-trend product development, from competitive intelligence to sales forecasting. I mix technical skills with economic and business acumen.',
}

export const stats = [
  { value: '$16M+', label: 'Revenue from 7 new product families in two years' },
  { value: '20+', label: 'Product families released or enhanced' },
  { value: '4 years', label: 'Of straight sales growth despite economic headwinds' },
  { value: '80%', label: 'Less time on weekly sales comparisons' },
]

export const experience = [
  {
    company: 'Global Furniture Group',
    place: 'Marlton, NJ',
    role: 'Competitive Data Analyst, Product Management Team',
    dates: 'Sep 2022 - Present',
    points: [
      'Pitch new product ideas monthly to the international product development committee. Led the creation of 7 product families that earned over $16M in two years, with 6 more in development or prototyping.',
      'Advise senior national and international leaders on portfolio gaps, pricing, and positioning, leading to the release or enhancement of 20+ product families and a revenue increase of over 20%.',
      'Designed and maintain a competitive pricing and features MySQL database that automates internal sales "cheat cards", cutting weekly comparison work by over 80%.',
      'Scale and maintain an agentic AI that scans competitor sources for new products and price increases. I clean and confirm its findings before they reach senior management.',
      'Build Power BI dashboards for product-level and regional sales, and track every release against its tooling and design investment.',
      'Forecast sales for upcoming releases with Python, R, Excel, and SQL, and design Voice of Customer, Voice of Partner, and economic sentiment surveys.',
      'Act as the subject matter expert on major competitors, and gather intelligence at trade and expo shows.',
      'Designed and ran the departmental summer internship program, managing the intern day to day.',
    ],
  },
  {
    company: 'Grim, Biehn, and Thatcher',
    place: 'Perkasie, PA',
    role: 'Office Assistant',
    dates: 'May 2021 - May 2022',
    points: [
      'Developed a system to digitize estate planning and corporation files, and trained employees on the new process.',
      'Assisted attorneys with municipal land development and governance, drafting and filing deeds, easements, ordinances, and resolutions.',
    ],
  },
  {
    company: 'New Britain Township',
    place: 'Doylestown, PA',
    role: 'Intern',
    dates: 'May 2017 - Aug 2019',
    points: [
      'Resolved resident issues, and analyzed phone-response data to help the Supervisors.',
      'Used Python, SQL, and Excel to support the Treasurer with data cleaning, financial reports, and the township budget.',
    ],
  },
]

export const work = [
  {
    tag: 'Automation',
    title: 'Competitive pricing and features database',
    body: 'Planned, designed, and implemented a MySQL database that feeds auto-generated sales "cheat cards" comparing our products with competitors.',
    result: '80% less time on weekly comparisons',
    tools: ['MySQL', 'Python', 'Excel', 'Claude API'],
  },
  {
    tag: 'AI',
    title: 'Agentic competitor-news scanner',
    body: 'An agentic AI that scans competitor sources for new products, price increases, and other news, then cleans and confirms what it finds before management sees it.',
    result: 'Always-on market watch',
    tools: ['Claude API', 'Python'],
  },
  {
    tag: 'Analytics',
    title: 'Sales performance dashboards',
    body: 'Product-level and regional dashboards that track release performance across categories and keep resources aligned with sales goals.',
    result: 'Release tracking at scale',
    tools: ['Power BI', 'Microsoft CEC'],
  },
  {
    tag: 'Research',
    title: 'Voice of Customer and Partner surveys',
    body: 'Customer, dealer partner, and economic sentiment surveys that feed directly into product development and match what users and partners ask for.',
    result: '7 new product families led',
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
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'VBA'] },
  { group: 'Programs', items: ['Power BI', 'Excel', 'Tableau', 'Snowflake', 'Qualtrics', 'Alteryx', 'MySQL', 'R Studio', 'STATA', 'Microsoft Copilot'] },
  { group: 'Python libraries', items: ['Pandas', 'NumPy', 'Polars', 'Matplotlib', 'yFinance'] },
  { group: 'AI', items: ['Claude', 'Claude Code', 'Claude API', 'Agentic coding and querying'] },
]

export const education = {
  school: 'University of Wisconsin-Madison',
  degree: 'B.S. Economics, Math Emphasis. Computer Science Minor.',
  date: 'May 2021',
  courses: ['Econometrics', 'Macro/Microeconomics', 'Data Structures', 'Algorithms', 'Optimization', 'Artificial Intelligence', 'International Trade and Finance'],
}
