// Englische Texte der Funktionsbereiche, je Slug (Gegenstück zu features.ts).
// Herkunft: maschinell aus dem Deutschen vorübersetzt (2026-12-16), menschlich
// zu prüfen, bevor die englische Seite veröffentlicht wird. Reihenfolge und
// Anzahl von features, highlights und callouts folgen dem Deutschen; der Bau
// bricht ab, wenn sie auseinanderlaufen (kategorien() in features.ts).

export interface KategorieText {
  claim: string;
  title: string;
  subtitle: string;
  features: string[];
  /** Muss eine Teilmenge von features sein (gleiche Texte). */
  onpremFeatures?: string[];
  intro: string;
  highlights: { title: string; text: string }[];
  /** Texte der Hinweis-Chips in der Reihenfolge von visual.callouts. */
  callouts?: string[];
}

export const FEATURES_EN: Record<string, KategorieText> = {
  kalender: {
    claim: "All of your family's appointments at a glance.",
    callouts: ['Everyone in their own colour', 'Training every Tuesday – created once'],
    title: 'Calendar & Planning', subtitle: 'Never miss an appointment again',
    features: ['Family calendar with a colour per person', 'Recurring appointments', 'Polls & appointment templates', 'Reminders & push notifications'],
    intro: "Football practice, parents' evening, the dentist, Grandma's birthday: the family calendar keeps every appointment in one place. Everyone sees who needs to be where and when, and nobody has to ask whether it was Tuesday or Wednesday.",
    highlights: [
      { title: 'One calendar for everyone', text: "Appointments can be assigned to individual family members, so you can see at a glance who is busy." },
      { title: 'Recurring appointments', text: 'Training every Tuesday, bin collection every other week: set it up once and you are done.' },
      { title: 'Decide together', text: 'Where should the Sunday outing go? Everyone votes and the result is settled – no group chat needed.' },
      { title: 'Reminders', text: 'Push notifications make sure no appointment slips through.' },
    ],
  },
  aufgaben: {
    claim: 'Nothing slips through any more.',
    callouts: ['Reminds you of deadlines in time', 'Important things first'],
    title: 'Tasks & To-dos', subtitle: 'Get more done together',
    features: ['Task lists for everyone', 'Subtasks & projects', 'Priorities & Eisenhower matrix', 'Follow-ups & recurring tasks'],
    intro: '"Who is actually taking care of …?" That question is gone. Tasks get an owner, a due date and a priority, and big plans can be broken down into small steps.',
    highlights: [
      { title: 'Clearly assigned', text: 'Every task has an owner. Everyone sees their own list, and parents keep the overall picture.' },
      { title: 'Subtasks & projects', text: 'Break big plans like "paint the nursery" into steps, group them as a project and follow the progress.' },
      { title: 'Follow-ups', text: 'Notice periods, warranties, appeal deadlines: LunaFamily reminds you in good time.' },
      { title: 'First things first', text: 'Priorities, categories and the Eisenhower matrix bring order to long lists.' },
    ],
  },
  dokumente: {
    claim: 'Find any document again in seconds.',
    title: 'Documents', subtitle: 'Paperwork, finally digital',
    features: ['Inbox & folder structure', 'Text recognition (OCR) & AI filing', 'Fast full-text search', 'Share securely by link'],
    intro: 'Invoices, official letters, school reports, receipts: upload them or scan them straight in, let them be recognised automatically and find them again in seconds. Every file is checked for malware before it is stored.',
    highlights: [
      { title: 'Text recognition (OCR)', text: 'Scanned documents become searchable, even photos taken with your phone.' },
      { title: 'Filed automatically', text: 'Sender, document type and tags are suggested – you confirm with one click.' },
      { title: 'Full-text search', text: 'The electricity bill from 2023? One search term is enough.' },
      { title: 'Shared securely', text: 'Pass documents on with a share link and revoke it at any time. Deleted items go to the bin first.' },
    ],
  },
  paperless: {
    claim: 'Paperless-ngx and LunaFamily work hand in hand.',
    title: 'Paperless-ngx integration', subtitle: 'Your archive, seamlessly connected',
    features: ['Sync in both directions', 'Tags, document types & fields in sync', 'Retention periods per document type', 'Preview & download right in LunaFamily'],
    intro: 'Already using Paperless-ngx? Then LunaFamily connects your existing archive instead of replacing it. Documents, tags and document types stay up to date in both systems.',
    highlights: [
      { title: 'Sync in both directions', text: 'New documents move back and forth automatically. Conflicts are shown and can be resolved one by one.' },
      { title: 'Everything stays sorted', text: 'Tags, document types, storage paths and custom fields are synced too, and correspondents are carried over.' },
      { title: 'Retention under control', text: 'Set a period for each document type – expired documents are deleted automatically, with a log entry.' },
      { title: 'Move any time', text: 'Existing documents can be transferred to Paperless-ngx or taken over from it.' },
    ],
  },
  familie: {
    claim: "Everyone on board – and children's data stays protected.",
    callouts: ['Children without their own login – parents decide', 'Adults with their own login'],
    title: 'Family & Contacts', subtitle: 'All your connections in one place',
    features: ['Family members & roles', 'Family tree', 'Address book & companies', 'Diary & success journal'],
    intro: 'Each family member has their own profile with the right permissions, from parents to Grandma with read-only access. Add to that the family tree, the address book, companies, the family diary and the success journal.',
    highlights: [
      { title: 'Roles & permissions', text: 'Parents, children, grandparents: everyone sees what they should see. Private areas stay private.' },
      { title: 'Address book', text: 'Addresses, phone numbers and birthdays – plus companies such as your GP, tradespeople or landlord.' },
      { title: 'Family tree', text: 'Who is related to whom? The family tree shows the whole family across generations.' },
      { title: 'Diary & achievements', text: 'Capture lovely moments and celebrate achievements, from the first swimming badge to the half marathon.' },
    ],
  },
  einkauf: {
    claim: 'One list. Everyone ticks off.',
    callouts: ['Everyone sees what is missing', 'Ticked off together'],
    title: 'Shopping list', subtitle: 'Never buy the same thing twice',
    features: ['Shared lists for everyone', 'Several lists at once', 'Shops and templates', 'Tick off in real time'],
    intro: '"Can you grab some milk?" – "It\'s already on the list." On the shared shopping list everyone sees right away what is missing. Whoever is in the shop ticks it off, and everyone else sees it – in a family, a flatshare or living solo.',
    highlights: [
      { title: 'One list for everyone', text: 'Everyone adds what is missing – from phone, tablet or computer.' },
      { title: 'Several lists', text: 'Supermarket, chemist, DIY store: a separate list for every trip.' },
      { title: 'Shops and templates', text: 'Save your favourite shop and keep recurring shopping trips as templates.' },
      { title: 'Tick off together', text: 'Whoever is in the shop ticks things off, and everyone else sees it straight away.' },
    ],
  },
  vertraege: {
    claim: 'Never miss a notice period again.',
    callouts: ['Costs and term at a glance', 'Reminds you before the deadline'],
    title: 'Contracts', subtitle: "All of the family's contracts under control",
    features: ['Costs, terms & notice periods', 'Reminder before the deadline', 'Cancellation letter with the calculated date', 'Documents per contract & CSV export'],
    intro: 'Rent, electricity, mobile phone, insurance, streaming subscriptions: every contract is in one place with its costs, term and contact person. LunaFamily works out the notice period and reminds you before a contract quietly renews.',
    highlights: [
      { title: 'What does it cost us?', text: 'Monthly and yearly costs of all contracts at a glance – ideal for finding savings.' },
      { title: 'Reminded in time', text: 'You decide how many days before the deadline you are reminded. Automatic renewals are taken into account.' },
      { title: 'Cancel in minutes', text: 'Cancellation, change of address after a move or contract transfer: the letter is created with the right date, signature included.' },
      { title: 'All in one place', text: 'Contract documents are attached directly to the contract. Contracts can be imported and exported as CSV.' },
    ],
  },
  gesundheit: {
    claim: "The family's doctor's appointments, medication and vaccinations in one place.",
    title: 'Health', subtitle: 'Well organised, safely kept',
    features: ["Doctor's appointments", 'Medication & reminders', 'Vaccinations', 'Allergies & emergency contacts'],
    intro: "When is the next check-up, who takes which medication, when is the booster due? LunaFamily keeps track for the whole family. Health data deserves special protection: it is only recorded with your explicit consent, stored encrypted – and only in the On-Premise version on your own server.",
    highlights: [
      { title: "Doctor's appointments", text: 'Appointments with doctors for every family member, with notes on the visit.' },
      { title: 'Medication at a glance', text: 'What is taken when? Reminders help you not to forget anything.' },
      { title: 'Vaccinations', text: 'All vaccinations with their date – and a reminder in time when a booster is due.' },
      { title: 'For emergencies', text: 'Allergies and emergency contacts close at hand when it matters.' },
    ],
  },
  kommunikation: {
    claim: 'Everything important, without chat chaos.',
    title: 'Communication', subtitle: 'Always connected, wherever you are',
    features: ['Built-in email client', 'Announcements & polls', 'Call log & letters'],
    intro: 'Important announcements and the inbox for the family emails. One click turns an email into a task or a follow-up. Some features can already be used, more will follow step by step.',
    highlights: [
      { title: 'Email client', text: 'Read and answer family mailboxes right in LunaFamily, and file attachments straight into documents.' },
      { title: 'Announcements & polls', text: 'Important news for everyone with read receipts – and quick polls when the family needs to decide.' },
      { title: 'From email to task', text: 'An invoice by email? Create a follow-up with a deadline straight away.' },
    ],
  },
  ki: {
    claim: 'The small stuff takes care of itself.',
    title: 'AI assistant', subtitle: 'Smart help in everyday life',
    features: ['Free choice of provider – local too', 'File documents automatically', 'Let it write emails', 'Data sharing per category'],
    intro: 'Artificial intelligence takes the small stuff off your hands: filing documents, writing emails, answering questions in the assistant chat. You decide which AI provider is used and which data it may see. More features will follow step by step.',
    highlights: [
      { title: 'Free choice of provider', text: 'OpenAI, Anthropic, Google, Mistral and others – or a self-hosted model via Ollama.' },
      { title: 'You stay in control', text: 'You decide per category which data the AI may see. Particularly sensitive data needs its own approval.' },
      { title: 'Sorted automatically', text: 'Documents and emails are pre-sorted. You confirm or discard the suggestions in the AI dashboard – with a swipe.' },
      { title: 'Writing help', text: 'Have emails improved or drafted, including a subject line.' },
    ],
  },
  caldav: {
    claim: 'Your appointments and contacts on every device.',
    title: 'CalDAV & CardDAV', subtitle: 'In sync with phone, PC and more',
    features: ['Calendar & tasks on phone and PC', 'Address book sync (CardDAV)', 'Google Calendar & external servers', 'Calendar subscription, import & export (ICS)'],
    intro: 'LunaFamily speaks the open standards CalDAV and CardDAV. Calendars, tasks and contacts show up in the apps you already use – on the iPhone, on Android, in Thunderbird or Outlook. Some connections can already be used, more will follow.',
    highlights: [
      { title: 'In your favourite apps', text: 'Appointments and tasks go straight into the calendar app on your phone and PC via CalDAV – with their own app passwords.' },
      { title: 'Contacts everywhere', text: 'The address book syncs via CardDAV. You decide for each contact whether it is synced.' },
      { title: 'Connect existing calendars', text: 'Add Google Calendar and other CalDAV servers and sync them regularly.' },
      { title: 'Subscribe, import, export', text: 'Share calendars as a subscription link and import or export ICS files with a preview.' },
    ],
  },
  kueche: {
    claim: 'Plan on Sunday, eat relaxed all week.',
    callouts: ['Breakfast to dinner, all planned', 'Close at hand on the go'],
    title: 'Kitchen & Nutrition', subtitle: 'Cooking becomes a joy again',
    features: ['Recipe collection', 'Meal planning', 'Automatic shopping lists', 'Calorie tracking'],
    onpremFeatures: ['Calorie tracking'],
    intro: 'The daily question "What are we eating today?" is answered by the meal plan on Sunday. Recipes, weekly plan and shopping list work together, and in the supermarket everyone ticks things off the same list.',
    highlights: [
      { title: 'Recipe collection', text: 'Family favourites with ingredients, steps, preparation time and ratings, all in one place instead of scattered on scraps of paper.' },
      { title: 'Meal plan', text: 'Plan breakfast, lunch and dinner for the week and adjust the portions to your family.' },
      { title: 'Shopping lists', text: 'Ingredients from the meal plan land on the list. Several lists at once, for the chemist or the DIY store, for example.' },
      { title: 'Tick off together', text: 'Whoever is in the shop ticks things off, and everyone else sees it straight away.' },
    ],
  },
  mobile: {
    claim: 'Always with you – even without a connection.',
    title: 'Mobile app', subtitle: 'Always with you, even without internet',
    features: ['Android app on Google Play', 'iOS app coming soon', 'Offline-first architecture', 'Automatic sync', 'Biometric protection'],
    intro: 'Shopping list in a dead zone, calendar on the plane: the mobile app works without a connection too and syncs changes automatically as soon as you are back online.',
    highlights: [
      { title: 'Offline first', text: 'All important data is stored encrypted on the device.' },
      { title: 'Automatic sync', text: 'Changes are synchronised in the background.' },
      { title: 'Biometric protection', text: 'Unlock with your fingerprint or face recognition.' },
    ],
  },
  haushalt: {
    claim: 'Housework as a team game.',
    callouts: ['15 points for cleaned windows', 'Recurring – plans itself'],
    title: 'Household', subtitle: 'The household almost runs itself',
    features: ['Chores with points', 'Manage your inventory', 'User manuals', 'Household planner'],
    intro: 'Emptying the dishwasher, taking out the rubbish, watering the plants: chores repeat automatically and earn points. That motivates the children and takes the load off the parents. The inventory knows what you own and when a warranty expires.',
    highlights: [
      { title: 'Chores with points', text: 'Every completed chore earns points that can be exchanged for rewards.' },
      { title: 'Recurring', text: 'Daily, weekly or monthly: the plan creates itself.' },
      { title: 'Inventory', text: 'What is in which room? With purchase price, retailer and warranty date.' },
      { title: 'User manuals', text: 'The washing machine manual is where you look for it: with the appliance.' },
    ],
  },
  finanzen: {
    claim: 'Finally know where the family money goes.',
    callouts: ['Monthly comparison, automatically', 'Pocket money included'],
    title: 'Finances', subtitle: 'Full control over the family budget',
    features: ['Cash & household kitty', 'Expenses & budgets', 'Loans within the family', 'Open Banking'],
    intro: 'Where does the money go? The household kitty, wallets and piggy banks are recorded, and contracts and loans come together in one overview per family member.',
    highlights: [
      { title: 'Cash & kitties', text: 'Wallet, household kitty, pocket money: every expense with a category.' },
      { title: 'Overview per person', text: 'Income, expenses, contracts and loans for every family member at a glance.' },
      { title: 'Loans within the family', text: "The loan to your daughter for her bike, with a repayment plan instead of a note on the fridge." },
      { title: 'Open Banking', text: 'Fetch account transactions securely and categorise them automatically.' },
    ],
  },
  schule: {
    claim: 'Homework, grades, dates – kept in view together.',
    title: 'School & Education', subtitle: 'Learning progress at a glance',
    features: ['School dates & homework', 'Grades & reports', 'Study plans', 'University management'],
    intro: 'Timetable, homework, tests and grades: parents and children keep track together. Children\'s data is specially protected.',
    highlights: [
      { title: 'Homework & dates', text: 'What is due when, and when is the next test?' },
      { title: 'Grades & reports', text: 'Follow learning progress across the school years.' },
      { title: "Children's data protected", text: 'Processing is bound to parental consent (Art. 8 GDPR).' },
    ],
  },
  statistiken: {
    claim: 'One look in the morning, and the day is clear.',
    callouts: ["Everyone's next appointments"],
    title: 'Statistics & Insights', subtitle: 'Data that really helps',
    features: ['Family dashboard', 'Activity reports', 'Spending trends', 'Productivity insights'],
    intro: 'In the morning the dashboard shows what is coming up today. The statistics show how spending develops, who was busiest around the house and which tasks are left undone.',
    highlights: [
      { title: 'Family dashboard', text: 'Appointments, open tasks and news at a glance.' },
      { title: 'Spending trends', text: 'Monthly comparisons by category, so you can see where saving pays off.' },
      { title: 'Activity', text: 'Who completed which tasks this week?' },
    ],
  },
  kfz: {
    claim: 'Inspections, servicing and costs of every car at a glance.',
    title: 'Vehicles', subtitle: "All of the family's vehicles",
    features: ["The family's vehicles", 'Inspection & service dates', 'Fuel & garage costs', 'Insurance & vehicle tax'],
    intro: 'Family car, second car, scooter: each vehicle gets its own profile with roadworthiness test, service, tyre change and all costs.',
    highlights: [
      { title: 'Dates under control', text: 'Roadworthiness test, service and tyre change in the family calendar in good time.' },
      { title: 'What does the car cost?', text: 'Fuel, garage, insurance and tax added up.' },
      { title: 'Papers included', text: 'Registration document, insurance policy and invoices right with the vehicle.' },
    ],
  },
  haustiere: {
    claim: "Well looked after – from the vaccination record to the vet's appointment.",
    title: 'Pets', subtitle: 'The four-legged ones are family too',
    features: ['Pet profiles with chip number', "Vaccinations & vet's appointments", 'Medication & parasite protection', 'Weight history & reminders'],
    intro: "Dog, cat, rabbit: each animal gets a profile with breed, chip number and insurance. Nobody forgets vaccinations, worming treatments or vet's appointments any more.",
    highlights: [
      { title: 'Digital vaccination record', text: 'All vaccinations with their date and the next booster.' },
      { title: 'Vet & medication', text: 'Appointments, medication and flea, tick and worm protection in one place.' },
      { title: 'Reminded automatically', text: 'The next booster or worming treatment announces itself.' },
    ],
  },
  events: {
    claim: "From children's birthday parties to weddings – planned without stress.",
    callouts: ['Guests, budget and to-dos in one place'],
    title: 'Events', subtitle: 'Celebrate instead of juggling lists',
    features: ['Guest list with replies', 'Budget & expenses', 'Checklists & to-dos', 'Gift ideas'],
    intro: "Children's birthday, first day of school, summer party: the guest list, budget, to-dos and gift ideas for every event are in one place.",
    highlights: [
      { title: 'Guest list', text: 'Who is coming, who has declined? Replies at a glance, even for large groups.' },
      { title: 'Budget', text: 'All event expenses with a summary – no nasty surprises.' },
      { title: 'Gift ideas', text: 'Collect ideas and tick off what has already been bought.' },
    ],
  },
};

/** Bildunterschriften und Alternativtexte der Aufnahmen, je deutschem Text (screenshots.json). */
export const BESCHRIFTUNG_EN: Record<string, string> = {
  'Das Familien-Dashboard: der Tag, die Woche und offene Aufgaben auf einen Blick': 'The family dashboard: the day, the week and open tasks at a glance',
  'Heute auf einen Blick: der nächste Termin und die offenen Aufgaben': 'Today at a glance: the next appointment and open tasks',
  'Die Woche der ganzen Familie – wie viele Termine an welchem Tag': "The whole family's week – how many appointments on which day",
  'Der Familienkalender: alle Termine der Familie in einem Kalender': "The family calendar: all of the family's appointments in one calendar",
  'Elternabend, Training, Zahnarzt – die ganze Woche im Blick': "Parents' evening, training, dentist – the whole week at a glance",
  'Aufgaben mit Prioritäten, Zuständigen und Fälligkeiten': 'Tasks with priorities, owners and due dates',
  'Offen, in Arbeit, heute fällig, erledigt: der Stand auf einen Blick': 'Open, in progress, due today, done: the status at a glance',
  'Wiedervorlagen: Fristen und Kündigungstermine rechtzeitig im Blick': 'Follow-ups: deadlines and cancellation dates in view in good time',
  'Fristen und Kündigungstermine mit Priorität – rechtzeitig erinnert': 'Deadlines and cancellation dates with priority – reminded in time',
  'Alle Dokumente der Familie mit Vorschau': "All of the family's documents with a preview",
  'Abrechnungen, Versicherungsscheine, Garantien – mit Vorschau': 'Statements, insurance policies, warranties – with a preview',
  'Der Essensplan für die ganze Woche': 'The meal plan for the whole week',
  'Frühstück bis Abendessen – für jeden Tag der Woche': 'Breakfast to dinner – for every day of the week',
  'Gemeinsame Einkaufslisten – abhaken in Echtzeit': 'Shared shopping lists – ticked off in real time',
  'Artikel mit Menge – abgehakt wird gemeinsam': 'Items with quantities – ticked off together',
  'Die Rezeptsammlung der Familie': "The family's recipe collection",
  'Alle Familienmitglieder mit eigenen Profilen': 'All family members with their own profiles',
  'Eltern, Kinder und Zugänge auf einen Blick': 'Parents, children and logins at a glance',
  'Das Kontaktbuch mit Geburtstagen und Adressen': 'The address book with birthdays and addresses',
  'Kontakte mit Typ, Telefon, E-Mail und Adresse': 'Contacts with type, phone, email and address',
  'Verträge und Versicherungen mit Kosten und Laufzeiten': 'Contracts and insurance with costs and terms',
  'Alle Vertragskosten im Monat und im Jahr': 'All contract costs per month and per year',
  'Jeder Vertrag mit Kosten, Laufzeit und Anbieter': 'Every contract with costs, term and provider',
  'Haushaltsaufgaben mit Punkten für jede erledigte Aufgabe': 'Chores with points for every completed task',
  'Jede erledigte Aufgabe bringt Punkte': 'Every completed chore earns points',
  'Das Inventar: Was steht wo, und wann läuft die Garantie ab?': 'The inventory: what is where, and when does the warranty expire?',
  'Alles nach Räumen sortiert, mit Gesamtwert': 'Everything sorted by room, with total value',
  'Bargeld und Haushaltskasse im Überblick': 'Cash and household kitty at a glance',
  'Portemonnaie, Haushaltskasse und Sparschwein mit Monatsvergleich': 'Wallet, household kitty and piggy bank with a monthly comparison',
  'Die Finanzübersicht: Einnahmen, Ausgaben und Verträge je Familienmitglied': 'The finance overview: income, expenses and contracts per family member',
  'Einnahmen und Ausgaben je Familienmitglied': 'Income and expenses per family member',
  'Das Dashboard fasst den Tag der Familie zusammen': "The dashboard sums up the family's day",
  'Der Essensplan auf dem Handy': 'The meal plan on the phone',
  'Das Dashboard auf dem Handy': 'The dashboard on the phone',
  'Der Kalender auf dem Handy': 'The calendar on the phone',
  'Die Aufgaben auf dem Handy': 'Tasks on the phone',
  'Events planen – mit Gästeliste, Budget und To-dos': 'Plan events – with guest list, budget and to-dos',
  'Events mit Datum, Ort, Gästen und Budget': 'Events with date, place, guests and budget',
};
