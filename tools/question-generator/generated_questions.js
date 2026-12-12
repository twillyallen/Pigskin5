// ╔═══════════════════════════════════════════════════════════════════════╗
// ║ LIVE QUESTION TEMPLATES ── START                                      ║
// ║ The generator keeps everything between START and END exactly as it   ║
// ║ is (including your edits) every time it rewrites this file.          ║
// ╚═══════════════════════════════════════════════════════════════════════╝
//
// HOW TO USE
//   Copy a line into questions.js under a date. Replace PLAYER NAME and
//   TEAM; leave LINE as-is. Leave `answer` OUT. That's what makes it live.
//   choices: []     → filled with 4 choices automatically
//   choices: [...]  → your choices kept, only the answer is filled
//   Stats count every game finished by fill day (the day before the quiz).
//   Check before pushing:  py fill_live_questions.py --check
//
    "2026-11-03": { //Tuesday
    event: "",
    questions: [
// ── 1. NFL LEADER (anyone in the league) ─────────────────────────────────
{ live: true, question: "Who leads the NFL in passing yards?", choices: [] },
{ live: true, question: "Who leads the NFL in passing TDs?", choices: [] },
{ live: true, question: "Who leads the NFL in interceptions thrown?", choices: [] },
{ live: true, question: "Who leads the NFL in rushing yards?", choices: [] },
{ live: true, question: "Who leads the NFL in rushing TDs?", choices: [] },
{ live: true, question: "Who leads the NFL in receptions?", choices: [] },
{ live: true, question: "Who leads the NFL in receiving yards?", choices: [] },
{ live: true, question: "Who leads the NFL in receiving TDs?", choices: [] },
{ live: true, question: "Who leads the NFL in scrimmage yards?", choices: [] },
{ live: true, question: "Who leads the NFL in sacks?", choices: [] },
{ live: true, question: "Who leads the NFL in interceptions?", choices: [] },
{ live: true, question: "Who leads the NFL in tackles?", choices: [] },
{ live: true, question: "Who leads the NFL in field goals made?", choices: [] },
//
// ── 2. POSITION LEADER (only that position) ──────────────────────────────
{ live: true, question: "Which QB has the most rushing yards?", choices: [] },
{ live: true, question: "Which QB has the most rushing TDs?", choices: [] },
{ live: true, question: "Which running back has the most receptions?", choices: [] },
{ live: true, question: "Which running back has the most receiving yards?", choices: [] },
{ live: true, question: "Which wide receiver has the most rushing yards?", choices: [] },
{ live: true, question: "Which tight end has the most receptions?", choices: [] },
{ live: true, question: "Which tight end has the most receiving yards?", choices: [] },
{ live: true, question: "Which tight end has the most receiving TDs?", choices: [] },
//
// ── 3. ROOKIE LEADER (this season's rookies only) ────────────────────────
{ live: true, question: "Which rookie QB has the most passing yards?", choices: [] },
{ live: true, question: "Which rookie QB has the most passing TDs?", choices: [] },
{ live: true, question: "Which rookie running back has the most rushing yards?", choices: [] },
{ live: true, question: "Which rookie running back has the most scrimmage yards?", choices: [] },
{ live: true, question: "Which rookie wide receiver has the most receptions?", choices: [] },
{ live: true, question: "Which rookie wide receiver has the most receiving yards?", choices: [] },
{ live: true, question: "Which rookie tight end has the most receiving yards?", choices: [] },
{ live: true, question: "Which rookie defender has the most sacks?", choices: [] },
{ live: true, question: "Which rookie defender has the most tackles?", choices: [] },
{ live: true, question: "Which rookie has the most scrimmage yards?", choices: [] },
//
// ── 4. LEADER, YOUR CHOICES (if the real leader isn't listed on fill day,
//       it replaces your lowest choice) ────────────────────────────────────
{ live: true, question: "Who leads the NFL in sacks?", choices: ["PLAYER NAME", "PLAYER NAME", "PLAYER NAME", "PLAYER NAME"] },
//
// ── 5. HEAD-TO-HEAD (choices REQUIRED: 2 to 4 players) ───────────────────
{ live: true, question: "Which player has more passing yards?", choices: ["PLAYER NAME", "PLAYER NAME", "PLAYER NAME", "PLAYER NAME"] },
{ live: true, question: "Which player has more rushing yards?", choices: ["PLAYER NAME", "PLAYER NAME", "PLAYER NAME", "PLAYER NAME"] },
{ live: true, question: "Which player has more receiving yards?", choices: ["PLAYER NAME", "PLAYER NAME", "PLAYER NAME", "PLAYER NAME"] },
{ live: true, question: "Which player has more sacks?", choices: ["PLAYER NAME", "PLAYER NAME"] },
//
// ── 6. EXACT NUMBER (one player) ─────────────────────────────────────────
{ live: true, question: "How many passing yards does PLAYER NAME have?", choices: [] },
{ live: true, question: "How many passing TDs does PLAYER NAME have?", choices: [] },
{ live: true, question: "How many rushing yards does PLAYER NAME have?", choices: [] },
{ live: true, question: "How many receiving yards does PLAYER NAME have?", choices: [] },
{ live: true, question: "How many receptions does PLAYER NAME have?", choices: [] },
{ live: true, question: "How many sacks does PLAYER NAME have?", choices: [] },
//
// ── 7. OVER / UNDER (LINE is set from real stats on fill day, 10-25% above
//       or below the real total. Or type your own number, ending in .5)
{ live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE passing yards.", choices: [] },
{ live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE passing TDs.", choices: [] },
{ live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE rushing yards.", choices: [] },
{ live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE receiving yards.", choices: [] },
{ live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE sacks.", choices: [] },
//
// ── 8. TEAMS (TEAM = nickname: Cowboys, 49ers, Chiefs...) ────────────────
{ live: true, question: "What is the TEAM' record?", choices: [] },
{ live: true, question: "Which team has scored the most points?", choices: [] },
{ live: true, question: "Which team has allowed the fewest points?", choices: [] },
{ live: true, question: "Which team has the best point differential?", choices: [] },
// "best record" / "worst record" work too, but ties for first are common
// and a tie can't be filled. Use them late in the season, if at all:
{ live: true, question: "Which team has the best record?", choices: [] },
    
//
// ╔═══════════════════════════════════════════════════════════════════════╗
// ║ LIVE QUESTION TEMPLATES ── END                                        ║
// ╚═══════════════════════════════════════════════════════════════════════╝

// ═══════════════════════════════════════════════════════════
// AUTO-GENERATED by Pigskin5 Question Generator
// Generated: 2026-12-12 06:35
// Days: 18
// ═══════════════════════════════════════════════════════════
// REVIEW CHECKLIST:
//   [ ] Spot-check 5 random answers for accuracy
//   [ ] Verify no duplicate questions across days
//   [ ] Check difficulty feels balanced
//   [ ] Merge into your main questions.js CALENDAR object
// ═══════════════════════════════════════════════════════════

const GENERATED = {
    "2026-12-14": { //Monday
    event: "",
    questions: [
    { question: "OVER or UNDER: The Vikings have O/U 4.5 Super Bowl losses all-time.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Guess the Career QB:\n- 19,449 Pass Yards\n- 103 Pass TDs\n- 61 INTs\n- 84.5 Passer Rating", choices: ["Tua Tagovailoa", "Josh McCown", "Sam Bradford", "Kyle Orton"], answer: 2 },
    { live: true, question: "Who leads the NFL in rushing yards?", choices: [] },
    { question: "What is the name of the Ravens’ mascot inspired by a famous poet?", choices: ["Poe", "Spooky Bird", "Ray Ray the Raven", "Special Ed"], answer: 0 },
    { question: "How many rushing yards did Eric Dickerson record in their record-setting 1984 season?", choices: ["1,915", "2,105", "2,257", "1,906"], answer: 1 },
    ],
  },
    "2026-12-15": { //Tuesday
    event: "",
    questions: [
    { question: "True or False: 1966 was the Dolphins' first season.", choices: ["True", "False"], answer: 0 },
    { question: "Which team did the Steelers defeat in Super Bowl X?", choices: ["Cowboys", "Titans", "Rams", "Ravens"], answer: 0 },
    { live: true, question: "What is the Bills' record?", choices: [] },
    { question: "Who had more receiving yards: Julio Jones (2015) or Calvin Johnson (2011)?", choices: ["Julio Jones (2015)", "Calvin Johnson (2011)"], answer: 0 },
    { question: "OVER or UNDER: Mike Alstott has O/U 30 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    ],
  },
    "2026-12-16": { //Wednesday
    event: "",
    questions: [
    { question: "Who is the New York Giants' all-time leader in passing yards?", choices: ["Phil Simms", "Kerry Collins", "Charlie Conerly", "Eli Manning"], answer: 3 },
    { question: "Who won Comeback Player of the Year in 2023?", choices: ["Joe Flacco", "Bilal Powell", "Jalen Hurts", "C.J. Stroud"], answer: 0 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Traequan Picklesworth", "La'Quarine McNeail", "Jaiveon Whistleblower", "Russ Yeast"], answer: 3 },
    { question: "Which receiver caught Joe Montana’s game-winning touchdown in “The Catch”?", choices: ["Dwight Clark", "Earl Cooper", "Ricky Patton", "Mike Wilson"], answer: 0 },
    { question: "OVER or UNDER: Donald Driver has O/U 50 Career Receiving TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    ],
  },
    "2026-12-17": { //Thursday
    event: "",
    questions: [
    { question: "Who led the NFL in Receiving Yards in 2024?", choices: ["Justin Jefferson", "Ja'Marr Chase", "Cooper Kupp", "Tyreek Hill"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Dick Butkus", "Adolfo Boonclap", "Quandarious Hammersmith", "Ruke Quartermaine"], answer: 0 },
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE interceptions.", choices: [] },
    { question: "Guess the Career RB:\n- 2,536 Rush Yards\n- 9 Rush TDs\n- 4.9 Yards per Carry", choices: ["Robert Smith", "Lamar Smith", "Jerome Bettis", "Ricky Watters"], answer: 0 },
    { question: "Who holds the NFL single-season record for points scored?", choices: ["Dalvin Cook", "LaDainian Tomlinson", "Felix Jones", "Willie Parker"], answer: 1 },
    ],
  },
    "2026-12-18": { //Friday
    event: "",
    questions: [
    { question: "OVER or UNDER: Miles Sanders has O/U 4,700 Career Rushing Yards.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Stoney Case", "Quantrell Willowbrook", "Lil'Jordan Gaultin", "D'Markus Martin III"], answer: 0 },
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE rushing TDs.", choices: [] },
    { question: "True or False: The Tennessee Titans play their home games at Mercedes-Benz Stadium.", choices: ["True", "False"], answer: 1 },
    { question: "How many Super Bowls have the Indianapolis Colts won?", choices: ["2", "4", "0", "6"], answer: 0 },
    ],
  },
    "2026-12-19": { //Saturday
    event: "",
    questions: [
    { question: "Which player is associated with the \"The Tackle\"?", choices: ["Michael Irvin", "Kurt Warner", "Roger Craig", "Kevin Dyson"], answer: 3 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["La'Dain Beauregard-Jones", "Quantrell Fairweather", "Devontarius Willowbrook", "Tashard Choice"], answer: 3 },
    { question: "Guess the Career TE:\n- 8,683 Rec. Yards\n- 60 Rec. TDs\n- 742 Receptions", choices: ["Mike Gesicki", "Jordan Reed", "Greg Olsen", "Sam LaPorta"], answer: 2 },
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE rushing yards.", choices: [] },
    { question: "OVER or UNDER: The Dolphins have O/U 1.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 0 },
    ],
  },
    "2026-12-20": { //Sunday
    event: "",
    questions: [
    { question: "Guess the Career QB:\n- 89,216 Pass Yards\n- 649 Pass TDs\n- 212 INTs\n- 97.2 Passer Rating", choices: ["Tom Brady", "Drew Brees", "Peyton Manning", "Ben Roethlisberger"], answer: 0 },
    { question: "Who won Offensive Player of the Year in 2001?", choices: ["T.J. Houshmandzadeh", "Dennis Northcutt", "Mark Clayton", "Marshall Faulk"], answer: 3 },
    { question: "What year was the Cowboys' first season?", choices: ["1958", "1963", "1967", "1960"], answer: 3 },
    { question: "OVER or UNDER: Le'Veon Bell has O/U 55 Career Total TDs.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "True or False: 1996 was the Ravens' first season.", choices: ["True", "False"], answer: 0 },
    ],
  },
    "2026-12-21": { //Monday
    event: "",
    questions: [
    { question: "True or False: Walter Payton never scored a rushing touchdown in a Super Bowl.", choices: ["True", "False"], answer: 0 },
    { question: "Which coach led the Patriots to a Super Bowl victory?", choices: ["John Madden", "Bill Belichick", "Mike Ditka", "Jim Mora"], answer: 1 },
    { question: "Guess the Career WR:\n- 11,060 Rec. Yards\n- 67 Rec. TDs\n- 766 Receptions", choices: ["Chad Johnson", "James Jones", "Jabar Gaffney", "Ashley Lelie"], answer: 0 },
    { question: "Which Quarterback famously guaranteed a Super Bowl win, and won?", choices: ["Ken Stabler", "Bobby Layne", "Joe Namath", "Roger Staubach"], answer: 2 },
    { question: "What division do the New Orleans Saints play in?", choices: ["NFC East", "AFC South", "NFC South", "NFC West"], answer: 2 },
    ],
  },
    "2026-12-22": { //Tuesday
    event: "",
    questions: [
    { question: "OVER or UNDER: The Raiders have O/U 1.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Which WR has more Career Receiving Yards?", choices: ["Julio Jones", "Reggie Wayne", "Andre Johnson", "Anquan Boldin"], answer: 1 },
    { question: "How many rushing yards did Eric Dickerson record in their record-setting 1984 season?", choices: ["1,965", "2,285", "2,264", "2,105"], answer: 3 },
    { question: "Which wide receiver was famous for his one-handed catch on Sunday Night Football in 2014?", choices: ["Antonio Brown", "Odell Beckham Jr", "Mike Evans", "Julio Jones"], answer: 1 },
    { question: "How many Super Bowls have the Seattle Seahawks won?", choices: ["5", "0", "1", "6"], answer: 2 },
    ],
  },
    "2026-12-23": { //Wednesday
    event: "",
    questions: [
    { question: "What year did the Cardinals relocate to Arizona?", choices: ["1990", "1988", "1992", "1994"], answer: 1 },
    { question: "Which RB has more Career Rushing TDs?", choices: ["Barry Sanders", "Walter Payton", "Shaun Alexander", "Eric Dickerson"], answer: 1 },
    { question: "Guess the Career WR:\n- 4,928 Rec. Yards\n- 31 Rec. TDs\n- 370 Receptions", choices: ["Randall Cobb", "Jaxon Smith-Njigba", "Jeremy Kerley", "Josh Gordon"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Traequan Picklesworth", "Bresharius Henrich", "Wonderful Monds", "Davoin Shower-Handel"], answer: 2 },
    { question: "In what season did the \"Butt Fumble\" occur?", choices: ["2011", "2009", "2012", "2015"], answer: 2 },
    ],
  },
    "2026-12-24": { //Thursday
    event: "",
    questions: [
    { question: "Guess the Career QB:\n- 39,137 Pass Yards\n- 289 Pass TDs\n- 91 INTs\n- 100.8 Passer Rating", choices: ["Ryan Fitzpatrick", "Cam Newton", "Patrick Mahomes", "Josh Allen"], answer: 2 },
    { live: true, question: "Which team has scored the most points?", choices: [] },
    { question: "Who won Super Bowl VI?", choices: ["Broncos", "Cowboys", "Raiders", "Panthers"], answer: 1 },
    { question: "Which RB has more Career Rushing TDs?", choices: ["Eric Dickerson", "Walter Payton", "Barry Sanders", "Priest Holmes"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Jaqwellius Quarterstein", "Jermissy Fender", "Rashaan Salaam", "Jermaine Johnson"], answer: 2 },
    ],
  },
    "2026-12-25": { //Friday
    event: "",
    questions: [
    { live: true, question: "How many passing yards does Bryce Young have?", choices: [] },
    { question: "True or False: The Rams have won 3 Super Bowls.", choices: ["True", "False"], answer: 1 },
    { question: "OVER or UNDER: Brian Griese has O/U 75 Career Interceptions Thrown.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Who won Super Bowl XLVI?", choices: ["Giants", "Bills", "Eagles", "49ers"], answer: 0 },
    { question: "Guess the Career QB:\n- 14,458 Pass Yards\n- 65 Pass TDs\n- 71 INTs\n- 74.9 Passer Rating", choices: ["David Carr", "Joey Harrington", "Marcus Mariota", "Byron Leftwich"], answer: 0 },
    ],
  },
    "2026-12-26": { //Saturday
    event: "",
    questions: [
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE passing yards.", choices: [] },
    { question: "True or False: The Detroit Lions play their home games at MetLife Stadium.", choices: ["True", "False"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Ziggy Ansah", "Ja'Quan Johnson", "Desharious Van Der Berg", "Devontarius Henrich"], answer: 0 },
    { question: "What overall pick number was Russell Wilson drafted at?", choices: ["66", "80", "88", "75"], answer: 3 },
    { question: "Which TE has more Career Receiving Yards?", choices: ["Rob Gronkowski", "Jason Witten", "Greg Olsen", "Tony Gonzalez"], answer: 3 },
    ],
  },
    "2026-12-27": { //Sunday
    event: "",
    questions: [
    { question: "OVER or UNDER: Isaiah Crowell has O/U 20 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "What year did the Lions last win an NFL Championship before the Super Bowl era?", choices: ["1957", "1965", "1932", "1862"], answer: 0 },
    { live: true, question: "How many rushing yards does Kenneth Walker III have?", choices: [] },
    { question: "What division do the Kansas City Chiefs play in?", choices: ["NFC North", "AFC West", "AFC East", "AFC South"], answer: 1 },
    { question: "Guess the Career QB:\n- 89,216 Pass Yards\n- 649 Pass TDs\n- 212 INTs\n- 97.2 Passer Rating", choices: ["Ben Roethlisberger", "Aaron Rodgers", "Matt Ryan", "Tom Brady"], answer: 3 },
    ],
  },
    "2026-12-28": { //Monday
    event: "",
    questions: [
    { question: "Who led the NFL in Receptions in 2024?", choices: ["Trey McBride", "Cooper Kupp", "Ja'Marr Chase", "Justin Jefferson"], answer: 2 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Ja'Vontavious Dandridge", "Qwan'tez Stiggers", "Grunthaven Wollstonecraft", "Ruke Bumbleton"], answer: 1 },
    { question: "True or False: The Pittsburgh Steelers were originally called the Pittsburgh Pirates.", choices: ["True", "False"], answer: 0 },
    { question: "Guess the Career RB:\n- 2,188 Rush Yards\n- 21 Rush TDs\n- 4.6 Yards per Carry\n- 21 Total TDs", choices: ["Damien Harris", "Jerick McKinnon", "Jay Ajayi", "De'Von Achane"], answer: 0 },
    { question: "Who is the New York Giants' all-time leader in rushing yards?", choices: ["Tiki Barber", "Saquon Barkley", "Rodney Hampton", "Joe Morris"], answer: 0 },
    ],
  },
    "2026-12-29": { //Tuesday
    event: "",
    questions: [
    { question: "What division do the Kansas City Chiefs play in?", choices: ["AFC West", "AFC South", "AFC North", "AFC East"], answer: 0 },
    { question: "How many points scored did LaDainian Tomlinson record in their record-setting 2006 season?", choices: ["186", "173", "175", "204"], answer: 0 },
    { question: "Guess the Career RB:\n- 4.4 Yards per Carry\n- 5,502 Rush Yards\n- 7,866 Yards from Scrimmage\n- 49 Rush TDs", choices: ["Dion Lewis", "Reggie Bush", "David Johnson", "D'Andre Swift"], answer: 3 },
    { question: "OVER or UNDER: Reggie Bush has O/U 70 Career Total TDs.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Devontarius Stormbreaker", "D'Markus Martin III", "Treshon Feathers", "J.J. Jansen"], answer: 3 },
    ],
  },
    "2026-12-30": { //Wednesday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Hingle McCringleberry", "Fair Hooker", "Treshon Beauregard-Jones", "Jakorious Johnson"], answer: 1 },
    { question: "Which NFL team plays their home games at Northwest Stadium?", choices: ["Tennessee Titans", "Cincinnati Bengals", "Jacksonville Jaguars", "Washington Commanders"], answer: 3 },
    { question: "Which coach said the famous quote \"They are who we thought they were!\"?", choices: ["Matt LaFleur", "John Madden", "Bill Belichick", "Dennis Green"], answer: 3 },
    { live: true, question: "Who leads the NFL in total tackles?", choices: [] },
    { question: "Who had more rushing yards: Edgerrin James (1999) or Adrian Peterson (2015)?", choices: ["Edgerrin James (1999)", "Adrian Peterson (2015)"], answer: 0 },
    ],
  },
    "2026-12-31": { //Thursday
    event: "",
    questions: [
    { live: true, question: "Which team has the best point differential?", choices: [] },
    { question: "Who led the NFL in Rushing TDs in 2014?", choices: ["DeMarco Murray", "LeSean McCoy", "Marshawn Lynch", "DeAngelo Williams"], answer: 2 },
    { question: "Guess the Career RB:\n- 3,286 Rush Yards\n- 26 Rush TDs\n- 4.0 Yards per Carry\n- 30 Total TDs", choices: ["LenDale White", "Steven Jackson", "Julius Jones", "Dominic Rhodes"], answer: 3 },
    { question: "Which NFL team plays their home games at Cleveland Browns Stadium?", choices: ["Pittsburgh Steelers", "Houston Texans", "Cleveland Browns", "Las Vegas Raiders"], answer: 2 },
    { question: "True or False: Steve Young made his first NFL starts for the Buccaneers.", choices: ["True", "False"], answer: 0 },
    ],
  },
};