export type EvidenceTag = "document" | "physical" | "testimony";

export type Evidence = {
  id: string;
  code: string;
  title: string;
  chapter: string;
  source: string;
  tag: EvidenceTag;
  body: string;
  means: string;
};

export type Chapter = {
  slug: string;
  number: number;
  title: string;
  kicker: string;
  standfirst: string;
  paragraphs: string[];
  exhibit?: { label: string; meta: string; lines: string[] };
  image?: { src: string; alt: string; caption: string };
  closing?: string;
};

export type Suspect = {
  id: string;
  name: string;
  initials: string;
  age: number;
  role: string;
  alibi: string;
  motive: string;
  suspicion: number;
  quote: string;
  verdict: string;
};

export const site = {
  title: "The Quiet Floor",
  ministry: "Ministry of Records",
  file: "41-K",
  tagline: "A murder at the Ministry of Records, told in eight chapters and thirteen exhibits.",
  promise:
    "On the ninth of November, the Undersecretary of Records was found at the bottom of the archive stair. The Ministry called it a fall before the ambulance had left the courtyard. You are the auditor from the Office of the Auditor General, and the file closes on Thursday.",
  facts: [
    { value: "08", label: "chapters" },
    { value: "13", label: "exhibits" },
    { value: "05", label: "suspects" },
    { value: "40", label: "minutes, missing" },
  ],
};

export const chapters: Chapter[] = [
  {
    slug: "the-seventh-floor",
    number: 1,
    title: "The Seventh Floor",
    kicker: "9 November · 23:40",
    standfirst:
      "The Ministry calls it a fall. The rain against the seventh-floor windows has no opinion, and the man at the bottom of the stair is past being asked.",
    paragraphs: [
      "At twenty minutes to midnight a junior archivist named Emil Rask walked into the Archive of Closed Cases with a cup of tea and found the Undersecretary of Records at the foot of the spiral stair, face down in a pool of ink where the ledger trolley had overturned.",
      "You were not in the building. You arrived at eight the next morning with a leather satchel and a letter from the Auditor General, and the seventh floor still smelled of wet wool and brass polish. Two constables were drinking the Ministry's coffee and agreeing with each other that the stair was steep.",
      "The Archive of Closed Cases occupies the whole of the seventh floor and has done for ninety-one years. The shelves roll on rails. Each case has a number, a ribbon, and a box, and every box is a life that the Ministry has finished with. Undersecretary Aurel Voss kept the keys. He was sixty-one, careful, and unpopular in the way that only honest men in old buildings become unpopular.",
      "The official account was complete before you asked for it. Doctor Hanna Lieb had signed the certificate at ten past one in the morning: injuries consistent with a fall from height; no evidence of third-party involvement. The word the Ministry used in three separate memos was misadventure.",
      "What the official account could not hold was this. Voss's wristwatch, a heavy thing his father had worn, had stopped at nineteen minutes past eleven. The archive door was locked from the inside. The key was in Voss's coat pocket. The only other key to that door hangs on the ring of the Head of Security, Tobias Kerr, who was on the ground floor all night and says so twice in his statement.",
      "And Voss's spectacles were not on his face. They were a turn above the archive floor, on the third landing, one lens cracked in a way that suggests they had been dropped while he was still standing.",
      "Emil Rask gave his statement with his hands flat on the table. He had heard nothing, he said. The archive is at the back of the seventh floor, past the map room, behind a second door that is always locked. He had come back into the building at twenty to twelve and gone up to walk the archive before midnight, the way the night rota asks. He had found the Undersecretary. He had called Mister Kerr.",
      "You have until Thursday, when the Ledger Audit closes before the Minister and the Auditor General and whichever clerks can still be persuaded to attend. Every closed case in this building would prefer to stay closed. One of them has just started to open.",
    ],
    exhibit: {
      label: "Exhibit EX-01 · Scene report",
      meta: "Drawn by Constable J. Halloran, 10 November, 08:55",
      lines: [
        "Location: Archive of Closed Cases, seventh floor, Ministry of Records.",
        "Deceased: Voss, Aurel. Undersecretary of Records. Aged 61.",
        "Position: face down at the base of the spiral stair, head to the east.",
        "Injuries: depressed fracture, left occiput. Abrasion, right temple.",
        "Door: locked from within. Key present in deceased's outer coat.",
        "Watch: stopped, 23:19. Trolley overturned. No sign of struggle.",
        "Note: the third landing rail carries a torn strip of canvas webbing.",
      ],
    },
    image: {
      src: "/images/archive.jpg",
      alt: "A dim ministry archive at night with rolling shelves of case files and one hanging bulb",
      caption: "The Archive of Closed Cases, seventh floor. Photographed for the file, 10 November.",
    },
    closing:
      "File the scene report and the watch. They will not convict anyone. They will only make the rest of the building nervous.",
  },
  {
    slug: "a-convenient-fall",
    number: 2,
    title: "A Convenient Fall",
    kicker: "10 November · 11:05",
    standfirst:
      "The Ministry's physician signed the certificate ninety minutes after the body was found. She has been avoiding your telephone ever since.",
    paragraphs: [
      "Doctor Hanna Lieb has a dispensary on the second floor between the post room and the stationery store, and she has been the Ministry's physician for fourteen years. She has treated paper cuts, a deputy director's angina, and, on one memorable occasion, a permanent secretary who had locked himself in a filing cabinet. She is not a fool and she is not a criminal, and those two facts are going to be difficult to hold at the same time.",
      "She kept her back to you while she counted iodine bottles. The certificate, she said, was straightforward. The stair is steep. The man was sixty-one. Old men fall.",
      "You asked about the bruising at the nape of the neck. Four points of pressure, in a line, under the collar. She stopped counting bottles.",
      "\"There are bruises from the fall,\" she said. \"There are bruises from the trolley. There are bruises from the two constables who turned him over without gloves, which I have mentioned in writing.\"",
      "You asked whether the bruises at the nape could have been made by a hand. She said that she was not obliged to speculate. Then she said, to the window rather than to you, that the Ministry could not survive a scandal in November, and that a great many people who had done nothing wrong would lose their positions if the Auditor General's office decided to be thorough.",
      "Her private notes were not in the certificate and were not in the file. They came to you the way most things come to an auditor: from a clerk who had been asked to type them twice and had kept the carbon. In the margin beside the bruise pattern she had written, in pencil, four words. Not consistent with fall.",
      "At half past eleven you walked the spiral stair yourself. The third landing sits two metres and forty centimetres above the ground floor of the archive. Voss's glasses were there. His skull was broken at the back of the head. You are not a physician, but you have read enough files to know that a man does not fall two and a half metres and land on the back of his head with his spectacles on a landing above the floor.",
      "Doctor Lieb was at the archive door by five past midnight. She was the second person to touch the body and the first to sign a document about it.",
    ],
    exhibit: {
      label: "Exhibit EX-03 · Certificate of death",
      meta: "Signed H. Lieb, M.D., 10 November, 01:10",
      lines: [
        "Cause of death: cerebral trauma, consequent to fall from height.",
        "Manner: accidental. No evidence of third-party involvement.",
        "External: abrasion right temple; contusion left occiput;",
        "four linear contusions at the nape, attributed to impact.",
        "Remarks: body released to Kestrel & Sons, 02:20.",
      ],
    },
  },
  {
    slug: "forty-missing-minutes",
    number: 3,
    title: "Forty Missing Minutes",
    kicker: "10 November · 16:30",
    standfirst:
      "The camera in the archive corridor recorded forty minutes of nothing between eleven and midnight. The nothing is not empty. It has been stitched.",
    paragraphs: [
      "The Ministry's security office is a windowless room on the ground floor with four monitors, a kettle, and a tape machine older than the man who operates it. Kerr was polite. He poured you a cup of tea you did not drink and explained that the tape runs out at about eleven, that nobody thinks to change it on a quiet night, and that he has asked for a new machine for three years in writing.",
      "The tape for the ninth of November ends at 23:02 and begins again at 23:42. Forty minutes. The corridor outside the archive, empty, the clock above the lift, the fire door at the far end. Nothing moves. Nothing at all.",
      "You have spent eleven years reading documents that people did not intend you to read, and the first thing you notice is that nothing happens for forty minutes in a ministry corridor, on a wet night, during a staffing shortage. No cleaner. No clerk. No porter with a bucket. Kerr said the building was empty except for him and Emil Rask, and the building is never empty.",
      "The second thing you notice is the clock. At 23:11 the minute hand jumps forward six minutes and then goes back.",
      "The tape is not blank. It is a loop. Somebody recorded the empty corridor earlier in the evening, while it was genuinely empty, and spliced it in over the hours that mattered. It takes two machines, a steady hand, and the kind of confidence that comes from having run that room for a long time.",
      "The tape change log — a clipboard, a pencil, a column of initials — shows a fresh tape loaded at 22:50. One hundred and eighty minutes of capacity. The machine did not run out. The machine was fed.",
      "Then there is the lift. The service lift at the back of the ground floor is the only lift that stops on seven without crossing the sixth-floor lobby, and it logs every call by badge. At 23:04 it went up. At 23:21 it came down. The badge was 014. Badge 014 belongs to the Head of Security.",
      "Kerr's statement, given freely, in his own words, reads: I was on the ground floor all night. The desk log will show you. The desk log shows him signing on at nine and signing off at twenty past midnight, and nothing in between, because in between he was not at the desk.",
    ],
    exhibit: {
      label: "Exhibit EX-06 · Service lift record, 9 Nov",
      meta: "Badge reader, ground floor service lift",
      lines: [
        "23:04  up     badge 014  (Kerr, T.)   seventh floor",
        "23:21  down   badge 014  (Kerr, T.)   ground floor",
        "23:38  up     badge 112  (Rask, E.)  seventh floor",
        "23:46  down   badge 014  (Kerr, T.)   ground floor",
        "23:52  down   badge 112  (Rask, E.)  ground floor",
      ],
    },
  },
  {
    slug: "the-man-who-found-him",
    number: 4,
    title: "The Man Who Found Him",
    kicker: "11 November · 09:20",
    standfirst:
      "Emil Rask is twenty-nine, eleven months into his post, and the Closed Cases ledger now carries a sentence in his name that he has never seen before.",
    paragraphs: [
      "Emil Rask is the kind of clerk a ministry produces by the hundred. Careful, quiet, a little unfinished. He came to the city from a town you have never heard of, he has no family here, and he takes the night rota because the night rota pays an extra allowance and the extra allowance pays for a room with a window.",
      "He found the body. He called security. He made a cup of tea and then did not drink it. When you asked him to write down everything he had done that evening he wrote, without prompting, that he had left the records library at ten to eleven with Tereza from the typing pool and walked with her as far as the tram stop, and that the porter on the east door had seen them and could confirm it. His handwriting is round and even. It leans back, slightly, like a man who has been told to mind his own business.",
      "The library sign-out slip is in the box with the rest of the night papers. Rask, E., out at 22:50. Tereza Vane signed the same slip at the same minute, because they left together.",
      "That is not why you asked to see him.",
      "The Closed Cases ledger is a single volume the size of a paving stone. On the page for entry 41-K — the Kestrel Quarter fire, fourteen March, nineteen seventy-four, forty-one dead — there is a marginal note in fresh blue ink added on the eighth of November. It reads: Transferred to basement stores, 8 Nov, E. Rask. Signature: E. Rask.",
      "Rask looked at it for a long time. Then he said, in the flat voice of a man who has just understood what is happening to him, that he had never written it, that the basement stores burned out in eighty-one and are full of broken furniture, and that there is no basement receipt because there is no basement.",
      "The hand in the margin is not his. Rask's letters lean back and close their loops. The margin hand is slanted and fast. Whoever wrote it wanted a junior archivist with no family in the city standing in front of an auditor with a confession-shaped note in his name.",
      "Who decided that Rask had the night rota on the ninth of November? The security office signs the rota on the last Friday of every month. The signature at the bottom of the sheet is Tobias Kerr's.",
    ],
    exhibit: {
      label: "Exhibit EX-07 · Entry 41-K, as amended",
      meta: "Closed Cases ledger, folio 41-K, annotation dated 8 November",
      lines: [
        "41-K  KESTREL QUARTER. Fire, 14 March 1974. 41 deceased.",
        "Original finding: cause undetermined. Liability not established.",
        "Amended, 1974: electrical fault. No ministry liability.",
        "Signed T. Kerr, fire warden, 19 March 1974.",
        "Marginal note, 8 Nov: transferred to basement stores, 8 Nov,",
        "E. Rask.  [hand does not match specimen. no receipt exists.]",
      ],
    },
  },
  {
    slug: "the-small-mercies-fund",
    number: 5,
    title: "The Small Mercies Fund",
    kicker: "11 November · 15:40",
    standfirst:
      "Two million three hundred thousand, over twenty-two years, from a discretionary fund that keeps no receipts. Every payment was signed by the Minister.",
    paragraphs: [
      "The Small Mercies Fund is on the fourth floor in the accounts department, in a green cabinet with a lock that has not worked since the eighties. It was established in nineteen seventy-four, in October, six months after the Kestrel Quarter fire, and its purpose in the founding memorandum is written in the rounded, optimistic hand of a civil servant who believed he was doing something kind: discretionary relief for persons affected by departmental misfortune, at the Minister's discretion, without prejudice.",
      "Two million three hundred thousand marks have left that fund in twenty-two years. There are no receipts, because the fund was written to keep no receipts. There are no names, because the fund was written to keep no names. There is only the Minister's signature, four hundred and six times, and a counterfoil book for the amounts.",
      "Four hundred and five of the counterfoils are for families. Kestrel Row, mostly, and two streets either side of it: a widow here, a pension here, a boy's school fees. The amounts are small and the years are long and the fund goes on paying, which is either mercy or hush money depending on the hour of the day you read it.",
      "The four hundred and sixth counterfoil is different. It is not for a family. It is for a consultant on fire safety, six thousand marks a year, every year since nineteen seventy-six, and the name on it is T. Kerr.",
      "Tobias Kerr was nineteen in nineteen seventy-four and a junior fire warden in the Kestrel Quarter, which is to say he was the boy who wrote down what the fire officer said after the fire was out. The original register records the cause as undetermined. The amended page, in the Closed Cases ledger, records it as electrical fault with no ministry liability, and it is signed in a young man's slanted hand: T. Kerr, fire warden, nineteen March, nineteen seventy-four.",
      "The Ministry's own electrical inspector had found the fault three weeks before the fire and written to the department about it. The department filed the letter. Forty-one people died in a building the Ministry had been warned about, and a boy of nineteen was given a pen and a sum of money and a future, and the state has been paying him six thousand a year ever since to remain the kind of man who does not remember.",
      "The Minister who approved the first settlement was a junior aide in the Minister's office named Odile Brandt. She has been the Minister herself for eleven years.",
    ],
    exhibit: {
      label: "Exhibit EX-09 · Small Mercies Fund, counterfoil 406",
      meta: "Discretionary ledger, folio 91, entries 1976–1996",
      lines: [
        "Payee: T. Kerr. Purpose: consultant, fire safety.",
        "Amount: 6,000 per annum. Authorised: O. Brandt.",
        "First payment: 04/1976.  Most recent: 03/1996.",
        "Total to payee: 126,000.",
        "Fund total disbursed 1974–1996: 2,300,000.",
        "Note: no receipts held. No receipts required by instrument.",
      ],
    },
  },
  {
    slug: "the-ministers-hour",
    number: 6,
    title: "The Minister's Hour",
    kicker: "12 November · 21:00",
    standfirst:
      "Odile Brandt keeps plum schnapps in her desk and one glass on the tray. She poured you one and told you, without being asked, that the Ministry cannot afford the truth.",
    paragraphs: [
      "The Minister's office is on the sixth floor and has a view of the courtyard where the cars come in. There is a photograph of her at a ribbon-cutting in nineteen eighty-four, younger, in a coat that was expensive and is now out of fashion. There is a bottle of plum schnapps in the bottom drawer and one glass on the tray, which tells you she drinks alone in this room and has done for some time.",
      "She did not pretend to be surprised. She had read the file, she said, and she had read your letter, and she had been expecting you since Monday. She poured two glasses and pushed one across the desk and you left it there.",
      "\"The fund is legal,\" she said. \"It is in the instrument. It is audited every twenty-five years and it has passed every audit because the instrument says what it says. You may not like it. You may not be able to do anything about it.\"",
      "You asked her about the Kestrel Quarter, and about the letter from the electrical inspector that her department filed, and about the boy with the pen. She looked at the window for a while. Then she said the thing that she had clearly been rehearsing, and she said it well: that a ministry which admits it killed forty-one people in a building it had been warned about does not survive the admission. That two thousand people work in this building. That the pensions, the registry, the land records, the school immunization cards, the death certificates of everyone in this city, are kept by people who would lose their positions if the Ministry fell, and that the truth is a luxury that is paid for by the poor.",
      "You asked her where she was at nineteen minutes past eleven on the ninth of November. She said, in this office, with the door closed and the schnapps open, and that you could check the car log because she had never once in eleven years been able to leave this building without a driver writing it down.",
      "The car log says the Minister's car left the east door at twenty-six minutes past eleven.",
      "Then she made her mistake, or her confession, depending on how you file these things. She said: \"Aurel came to me at ten that night. He stood where you are standing. He had a page in his hand and he wanted me to sign a statement before Thursday.\"",
      "At ten o'clock, Aurel Voss was alive. At ten o'clock he was in this room with a page in his hand, and the only person in the building who could have followed him down to the archive afterwards was someone who knew what that page said. Brandt will not say who she told. She will resign on Friday and call it a tragedy, and she will mean it.",
    ],
    exhibit: {
      label: "Exhibit EX-10 · Minister's car log, 9 Nov",
      meta: "Driver's book, east door. Entered by hand.",
      lines: [
        "21:58  Minister returns to building. No appointment in diary.",
        "23:26  Minister departs by east door. Destination: residence.",
        "23:44  Security calls residence re: incident on seventh floor.",
        "00:02  Minister returns. 00:40 departs.",
      ],
    },
  },
  {
    slug: "a-button-and-a-thread",
    number: 7,
    title: "A Button and a Thread",
    kicker: "13 November · 07:15",
    standfirst:
      "On the third landing, the brass rail still has a torn strip of canvas webbing. Caught in the tear: one grey wool thread and one button.",
    paragraphs: [
      "You went up the spiral stair at a quarter past seven, before the cleaners, with a torch and a pair of tweezers borrowed from the dispensary. The seventh floor in the early morning is the quietest place in the city. The shelves stand in their rails. The boxes hold their lives. Somewhere behind you a radiator ticked and the sound went down the stairwell like a coin.",
      "The third landing is two metres and forty centimetres above the archive floor. The rail there is brass, bolted to the stone in the nineteen-thirties, and it carries a strip of grey canvas webbing bound around the grip because a previous Undersecretary had complained about the cold. The webbing is torn, four inches, along a seam. It has not been repaired, because nobody looks at a handrail until somebody falls past it.",
      "Caught in the tear there is a single grey wool thread, and behind it, wedged under the brass bracket, a brass button stamped with the Ministry crest: the tower, the open book, the fourteen-line border.",
      "Fourteen lines is the security service pattern. Clerks wear eleven lines and a plain horn button. Kerr wears the fourteen-line coat, grey wool, tailored in the basement workshop, one button at the left cuff and four at the front.",
      "You asked to see the coat. Kerr brought it to the interview room himself, folded over his arm like a man returning a library book, and laid it on the table. The coat is grey wool with fourteen lines of border. The second button from the top does not match the others. It is brass, it carries the crest, and it has been sewn on with black thread. The workshop uses grey.",
      "\"Lost it in the summer,\" Kerr said. \"The tailor matched it. Ask the tailor.\" The tailor is a man named Bohdan who has been sewing for the Ministry for thirty years and who said, when asked, that he had not seen Mister Kerr's coat since March.",
      "There is a scrape on Kerr's right wrist, healing, two inches, the kind a man gets when his arm is dragged across a brass bracket. He says he caught it on a door. He says it cheerfully. Then he stops saying things, and the room gets very quiet, and he looks at the coat on the table for a while as if he is doing arithmetic.",
      "The button is in an evidence bag now. So is the thread. So are the spectacles from the third landing, one lens cracked, folded the way a careful man folds his spectacles when he takes them off to see something properly.",
    ],
    exhibit: {
      label: "Exhibit EX-12 · Button and thread",
      meta: "Recovered from rail webbing, third landing, 07:20",
      lines: [
        "Item A: brass button, ministry crest, fourteen-line border.",
        "Pattern: security service coat. Clerk pattern is eleven lines.",
        "Item B: grey wool thread, 3 cm, looped through webbing.",
        "Comparison: Kerr's coat, second button, brass, sewn in black.",
        "Workshop thread is grey. Coat was not presented for repair.",
        "Item C: spectacles, A. Voss, one lens cracked, folded.",
      ],
    },
    image: {
      src: "/images/stair.jpg",
      alt: "A stone spiral stairwell with a brass handrail and a torn strip of webbing on the landing",
      caption: "The third landing. The rail was photographed before the webbing was taken into evidence.",
    },
  },
  {
    slug: "name-the-hand",
    number: 8,
    title: "Name the Hand",
    kicker: "13 November · 18:00",
    standfirst:
      "Eight chapters. Thirteen exhibits. One man at the bottom of a stair. The Auditor General has asked you for a name.",
    paragraphs: [
      "The coat came back from the lab on Wednesday evening. Aurel Voss's overcoat, salt-stained at the hem, the pocket still holding a train timetable, a pencil stub, and a folded page torn from the Closed Cases ledger at the gutter.",
      "The page is 41-K. The amendment in the young man's hand. The fund counterfoil, copied out in Voss's careful pencil. And down the margin, in the same pencil, so lightly that it might have been a shopping list: 41-K. K signed in 74. B approved. Fund pays him still. Tell the Auditor before Thursday.",
      "That is the whole story, and it is smaller than it looks. A boy was paid to write the wrong cause in a register. A ministry was paid, in a sense, to keep the wrong cause in the register. A woman who has spent her life defending this building told herself that the lie was a kindness, and a man who has been paid for twenty-two years to be quiet discovered that the arithmetic of his life had one page left in it.",
      "Voss went to Brandt at ten with that page in his hand. Brandt, who will resign on Friday, told someone. At four minutes past eleven the service lift rose to the seventh floor with badge 014 in the reader. At nineteen minutes past eleven a watch stopped. At twenty-six minutes past eleven the Minister's car left the east door with the Minister in it, and by then it was already done.",
      "The Ministry will offer you a sentence for the file. The lawyer used the word misadventure again, and then, when you did not answer, he used the word closure, and then he offered you the seventh floor and a larger office.",
      "Kerr will not run. He has nowhere to run to; the fund was his whole life and the fund is a page in a box now. He sits in the ground-floor office with the four monitors and the kettle and waits to be asked. The building is full of people who know, and none of them will say it before Thursday, because on Thursday the Ledger Audit closes and the file either names a hand or files a fall.",
      "You have the watch. You have the tape that loops. You have the lift, the rota, the forged margin, the certificate, the counterfoil, the letter that was filed, the torn webbing, the thread, the button sewn in black.",
      "The file is open on the table in front of you. Name the hand.",
    ],
    closing:
      "The story is finished. The verdict is yours. Open the accusation page and name the person you believe pushed Aurel Voss.",
  },
];

export const evidence: Evidence[] = [
  {
    id: "e1",
    code: "EX-01",
    title: "Scene Report, Seventh Floor",
    chapter: "the-seventh-floor",
    source: "Constable J. Halloran, 10 November, 08:55",
    tag: "document",
    body: "Voss was found face down at the base of the spiral stair, head to the east, at the foot of an overturned ledger trolley. The archive door was locked from within and the key was in his own coat pocket. A depressed fracture at the left occiput. No sign of struggle in the archive itself. The constables noted a torn strip of canvas webbing on the third landing but did not collect it.",
    means:
      "A locked door and a key in the dead man's pocket make a tidy accident — unless the only other key in the building belongs to the man who was supposedly downstairs all night.",
  },
  {
    id: "e2",
    code: "EX-02",
    title: "The Stopped Watch",
    chapter: "the-seventh-floor",
    source: "Property book, seventh floor",
    tag: "physical",
    body: "Aurel Voss's wristwatch, a heavy manual-wind piece, stopped at 23:19. The crown was found pulled out, which stops the movement. The glass was unbroken. The watch was on his left wrist when the body was turned; his left cuff was torn at the seam.",
    means:
      "The Ministry's timeline begins with the body found at 23:40. The watch says the man was dead, or falling, twenty-one minutes earlier — while the Head of Security was on the seventh floor.",
  },
  {
    id: "e3",
    code: "EX-03",
    title: "Certificate of Death",
    chapter: "a-convenient-fall",
    source: "H. Lieb, M.D., 10 November, 01:10",
    tag: "document",
    body: "Cause of death: cerebral trauma consequent to a fall from height. Manner: accidental. No evidence of third-party involvement. Injuries: abrasion at the right temple, contusion at the left occiput, four linear contusions at the nape attributed to impact. The body was released to Kestrel & Sons at 02:20, ninety minutes after the certificate was signed.",
    means:
      "The certificate was written before the scene was photographed, before the stair was measured, and before anyone had asked what the dead man was doing on the third landing with his spectacles off.",
  },
  {
    id: "e4",
    code: "EX-04",
    title: "The Physician's Private Notes",
    chapter: "a-convenient-fall",
    source: "Carbon copy, dispensary waste file",
    tag: "document",
    body: "In the margin beside the description of the nape contusions, in pencil: \"Not consistent with fall. Four points, even spacing, 2 cm apart. Consistent with grip.\" The notes were typed twice at the physician's request and the second copy was never destroyed. Below the margin line, in the same pencil: \"Asked to keep it simple.\"",
    means:
      "Someone with a hand large enough to span a man's neck held Aurel Voss before he went over the rail. Doctor Lieb knows it, wrote it down, and signed something else.",
  },
  {
    id: "e5",
    code: "EX-05",
    title: "The Tape Log",
    chapter: "forty-missing-minutes",
    source: "Security tape, corridor camera, 9 November",
    tag: "document",
    body: "Recording ends at 23:02 and resumes at 23:42. The forty minutes between contain the same empty corridor, but the clock above the lift jumps forward six minutes at 23:11 and then back. A fresh tape was loaded at 22:50, capacity one hundred and eighty minutes. The machine did not run out.",
    means:
      "The gap was manufactured on the machine, by someone who knew how to splice and who had thirty minutes of genuinely empty corridor to work with. That is a security officer's skill, not a clerk's.",
  },
  {
    id: "e6",
    code: "EX-06",
    title: "Service Lift Record",
    chapter: "forty-missing-minutes",
    source: "Badge reader, ground floor service lift",
    tag: "document",
    body: "23:04 — up to the seventh floor, badge 014 (Kerr, T.). 23:21 — down to the ground floor, badge 014. Rask's badge, 112, goes up at 23:38, two minutes before the body was found, and comes down at 23:52 with the constables. The lift places Kerr on the seventh floor for seventeen minutes, from four minutes past eleven to twenty-one minutes past.",
    means:
      "Kerr's written statement places him on the ground floor all night. The lift places him on the seventh floor for seventeen minutes, from four minutes past eleven to twenty-one minutes past.",
  },
  {
    id: "e7",
    code: "EX-07",
    title: "Entry 41-K, Amended",
    chapter: "the-man-who-found-him",
    source: "Closed Cases ledger, folio 41-K",
    tag: "document",
    body: "Kestrel Quarter fire, 14 March 1974, forty-one dead. Original finding: cause undetermined. Amended 19 March 1974: electrical fault, no ministry liability, signed T. Kerr, fire warden. A marginal note added 8 November 1996 in blue ink reads \"Transferred to basement stores, 8 Nov, E. Rask\" in a slanted hand that does not match Rask's specimen. No basement receipt exists, and the basement stores were destroyed in 1981.",
    means:
      "Two crimes on one page. A nineteen-year-old fire warden was paid to change the cause of a fire that killed forty-one people. And somebody tried to hang the whole file on the one clerk who would be alone on the seventh floor that night.",
  },
  {
    id: "e8",
    code: "EX-08",
    title: "The Library Slip",
    chapter: "the-man-who-found-him",
    source: "Records library, night papers",
    tag: "testimony",
    body: "Rask, E., signed out at 22:50. Tereza Vane signed the same slip at the same minute. The east door porter saw them cross the courtyard together at 23:10 and remembers Rask carrying an umbrella he did not need. Rask returned to the building at 23:38.",
    means:
      "Rask was not on the seventh floor when Voss went over the rail. He was walking a typist to a tram stop, which is the sort of alibi a ministry cannot invent and a murderer cannot plan for.",
  },
  {
    id: "e9",
    code: "EX-09",
    title: "The Small Mercies Ledger",
    chapter: "the-small-mercies-fund",
    source: "Discretionary fund, folio 91",
    tag: "document",
    body: "Two million three hundred thousand disbursed between 1974 and 1996 with no receipts and no names, authorised four hundred and six times by O. Brandt. Four hundred and five counterfoils are family relief on Kestrel Row and the two streets beside it. Counterfoil 406 is a consultant on fire safety: T. Kerr, six thousand a year, every year since 1976.",
    means:
      "Twenty-two years of payment to a man who signed a false finding. It is not a pension. It is a subscription, and someone has been paying it to keep the page closed.",
  },
  {
    id: "e10",
    code: "EX-10",
    title: "Signature Card",
    chapter: "the-ministers-hour",
    source: "Accounts department, specimen file",
    tag: "document",
    body: "Specimen signatures for Odile Brandt, 1974 to present. The 1974 card — signed when she was a junior aide with authority to settle departmental claims — matches the authorisation on the Kestrel Quarter settlement. The 1996 card matches counterfoil 406. She has known what the fund pays for since before she had a carpet.",
    means:
      "The Minister is guilty of twenty-two years of concealment and of telling someone what was in Voss's hand. She is not necessarily guilty of the push. Her car left at 23:26, after the watch had stopped.",
  },
  {
    id: "e11",
    code: "EX-11",
    title: "Torn Webbing, Third Landing",
    chapter: "a-button-and-a-thread",
    source: "Recovered 13 November, 07:20",
    tag: "physical",
    body: "The canvas webbing on the third-landing rail is torn four inches along a seam, at grip height, in the direction of a body moving past it. The tear holds a grey wool thread. Voss's spectacles were recovered from the same landing, one lens cracked, folded closed.",
    means:
      "Voss stopped on the landing, took off his spectacles to see, and was still standing there when someone came down the stair after him. The tear is where a hand closed on the rail — or where an arm was dragged across it.",
  },
  {
    id: "e12",
    code: "EX-12",
    title: "The Missing Button",
    chapter: "a-button-and-a-thread",
    source: "Evidence bag 14; coat of T. Kerr",
    tag: "physical",
    body: "A brass button stamped with the Ministry crest and a fourteen-line border, wedged beneath the brass bracket of the third-landing rail. Security service pattern; clerk coats carry eleven lines. Kerr's own coat is missing its second button and has been sewn with a non-issue brass button in black thread — the workshop uses grey. The tailor has not seen the coat since March. Kerr has a healing two-inch scrape on his right wrist.",
    means:
      "Kerr was on that landing with his coat against the rail. The coat he produced as a defence is the thing that convicts him: the mended button is not issue, the thread is wrong, and no tailor in this building has touched it.",
  },
  {
    id: "e13",
    code: "EX-13",
    title: "Voss's Last Note",
    chapter: "name-the-hand",
    source: "Overcoat lining, 13 November, 18:00",
    tag: "document",
    body: "A page torn from the Closed Cases ledger at the gutter, folded into the lining of Voss's overcoat. On it, in his pencil: \"41-K. K signed in 74. B approved. Fund pays him still. Tell the Auditor before Thursday.\" The page had been removed from the ledger before the ledger was amended on 8 November.",
    means:
      "The dead man had already assembled the case. He was carrying it to the Auditor General on Thursday. On Monday night he took it to the Minister instead, and by eleven o'clock somebody knew he had it.",
  },
];

export const suspects: Suspect[] = [
  {
    id: "kerr",
    name: "Tobias Kerr",
    initials: "TK",
    age: 41,
    role: "Head of Security",
    alibi: "On the ground floor all night. The desk log will show you.",
    motive:
      "Twenty years of payments from a fund that only survives while entry 41-K stays closed.",
    suspicion: 4,
    quote: "I lost that button in the summer. The tailor matched it. Ask the tailor.",
    verdict: "",
  },
  {
    id: "brandt",
    name: "Odile Brandt",
    initials: "OB",
    age: 58,
    role: "Minister of Records",
    alibi: "In her office until 23:26; the car log records her departure.",
    motive:
      "A ministry that admits what happened at Kestrel Quarter closes, and she has spent her career making sure it does not.",
    suspicion: 4,
    quote: "The truth is a luxury, and it is paid for by the poor.",
    verdict:
      "She approved four hundred and six payments and told someone what was in Voss's hand, and she will resign by Friday. But her car left the east door at 23:26 — seven minutes after the watch stopped — and she never went above the sixth floor.",
  },
  {
    id: "lieb",
    name: "Doctor Hanna Lieb",
    initials: "HL",
    age: 47,
    role: "Ministry physician",
    alibi: "Dispensary, second floor; called to the archive at 00:05.",
    motive:
      "None that survives an hour's thought. She signed a false certificate because she was told the building could not survive the truth.",
    suspicion: 2,
    quote: "There are bruises from the fall. There are bruises from the trolley.",
    verdict:
      "She falsified a certificate and should lose her post for it. She was not on the seventh floor, she has no connection to the fund, and the bruise pattern in her own notes is the reason the file is still open.",
  },
  {
    id: "rask",
    name: "Emil Rask",
    initials: "ER",
    age: 29,
    role: "Junior archivist, night duty",
    alibi:
      "Left the records library at 22:50 with Tereza Vane; seen crossing the courtyard at 23:10.",
    motive:
      "The Ministry's version: a forged transfer note in his name, and a clerk alone on the seventh floor.",
    suspicion: 4,
    quote: "I never wrote that. There is no basement receipt because there is no basement.",
    verdict:
      "The margin entry is in a hand that leans forward and runs; his specimen leans back. He was on the pavement with an unnecessary umbrella when Voss went over the rail. He is the Ministry's convenient man, not its murderer.",
  },
  {
    id: "margit",
    name: "Margit Voss",
    initials: "MV",
    age: 54,
    role: "Keeper of the Minister's diary",
    alibi: "In the chapel with the porter from 22:30 until 00:10.",
    motive:
      "The house on Kestrel Row, and forty years of a brother who did not speak to her.",
    suspicion: 2,
    quote: "He was a careful man. Careful men are the easiest to hate.",
    verdict:
      "The porter sat beside her from half past ten until ten past midnight, and the chapel has one door. She is a hard sister and a poor mourner. She is not a killer.",
  },
];

export const timeline = [
  {
    time: "18:40",
    title: "Voss stays late",
    body: "The Undersecretary asks the registry for the Closed Cases key and signs for it himself. He has not signed for that key in nine years.",
    kind: "fact" as const,
  },
  {
    time: "20:15",
    title: "The Minister returns",
    body: "Odile Brandt comes back to the building by the east door. There is no appointment in her diary and her driver logs the return without comment.",
    kind: "fact" as const,
  },
  {
    time: "21:58",
    title: "Kerr clocks on",
    body: "Tobias Kerr signs the night desk. The rota for November, which he signed on the last Friday of October, puts Emil Rask alone on the seventh floor at twenty to midnight.",
    kind: "fact" as const,
  },
  {
    time: "22:00",
    title: "The page in his hand",
    body: "Voss stands in the Minister's office with a page torn from the Closed Cases ledger and asks her to sign a statement before Thursday. She will admit this later, without being asked.",
    kind: "fact" as const,
  },
  {
    time: "22:50",
    title: "Rask leaves the building",
    body: "Emil Rask and Tereza Vane sign out of the records library together. The east door porter sees them cross the courtyard at 23:10.",
    kind: "alibi" as const,
  },
  {
    time: "23:02",
    title: "The tape ends",
    body: "The corridor camera stops recording. The forty minutes that follow are not empty; they are a loop of an earlier, genuinely empty evening, spliced by someone who knew the machine.",
    kind: "gap" as const,
  },
  {
    time: "23:04",
    title: "The service lift rises",
    body: "Badge 014, Tobias Kerr, calls the service lift to the seventh floor. It returns to the ground floor at 23:21, seventeen minutes later.",
    kind: "fact" as const,
  },
  {
    time: "23:19",
    title: "The watch stops",
    body: "Aurel Voss's watch stops with the crown pulled out. On the third landing his spectacles come off, one lens cracking against the stone.",
    kind: "gap" as const,
  },
  {
    time: "23:26",
    title: "The car leaves",
    body: "The Minister's car departs by the east door. The driver writes the time down because the driver always writes the time down.",
    kind: "fact" as const,
  },
  {
    time: "23:40",
    title: "The body is found",
    body: "Emil Rask makes his night check, finds the Undersecretary at the foot of the stair, and calls the security desk. Kerr arrives three minutes later, without his coat.",
    kind: "fact" as const,
  },
  {
    time: "23:42",
    title: "The tape resumes",
    body: "The corridor camera begins recording again. The tape log shows a fresh tape loaded at 22:50 with one hundred and eighty minutes of capacity still on it.",
    kind: "gap" as const,
  },
  {
    time: "01:10",
    title: "The certificate is signed",
    body: "Doctor Lieb signs the death certificate in the dispensary. The body is released to Kestrel & Sons at 02:20, and the Ministry begins drafting the word misadventure.",
    kind: "fact" as const,
  },
];

export const solution = {
  killer: "kerr",
  proof: "e12",
  title: "The Ministry's Answer",
  lead: "Tobias Kerr pushed Aurel Voss down the archive stair at nineteen minutes past eleven on the ninth of November, and then spent four days making the building agree that it had not happened.",
  paragraphs: [
    "It began with a page. Voss had removed entry 41-K from the Closed Cases ledger and carried it to the Minister at ten o'clock, and what he asked for was a signature. Brandt did not give it. She gave something else instead: a telephone call, or a word in a corridor, to the man who had been paid six thousand a year since 1976 to keep the Kestrel Quarter closed.",
    "Kerr took the service lift up at four minutes past eleven. He was wearing the grey security coat with the fourteen-line border, which is a detail that will matter in a moment. He met Voss on the stair. The Undersecretary stopped on the third landing and took off his spectacles to see who had come down behind him, which is why they were found there, folded, one lens cracked.",
    "There was a hand at the back of the neck — four points of pressure, two centimetres apart, exactly as Doctor Lieb wrote in the margin of notes she was told to keep simple. There was a brass rail with a strip of canvas webbing bound around it. There was a coat that caught, and a button that came away, and a thread that stayed behind when the coat was pulled back.",
    "Voss went over the rail at 23:19. Kerr went back up, took the ledger page out of the coat, and locked the archive behind him with the security key. Then he cut forty minutes of tape and spliced in an empty corridor, because he had spent nine years in that room and knew exactly which hour of the evening the building holds its breath.",
    "The forged margin in Rask's name was not cleverness. It was habit. A man who has spent his life writing down the wrong cause in the right register will always reach for a clerk to blame.",
    "The Ministry will survive this, probably. Brandt will resign on Friday and call it a tragedy, the fund will be closed quietly and replaced with an instrument that keeps receipts, and the families on Kestrel Row will receive a letter that uses the word regret. But the file will not say misadventure. The file will say Kerr, and the seventh floor will be quiet for a different reason.",
  ],
  verdict: "Case 41-K: the hand was Tobias Kerr's.",
};

export const chapterIndex = (slug: string) =>
  chapters.findIndex((chapter) => chapter.slug === slug);

export const chapterBySlug = (slug: string) =>
  chapters.find((chapter) => chapter.slug === slug);

export const evidenceForChapter = (slug: string) =>
  evidence.filter((item) => item.chapter === slug);

export const evidenceById = (id: string) => evidence.find((item) => item.id === id);

export const suspectById = (id: string) => suspects.find((item) => item.id === id);
