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
// Generated: 2026-12-30 13:56
// Days: 31
// ═══════════════════════════════════════════════════════════
// REVIEW CHECKLIST:
//   [ ] Spot-check 5 random answers for accuracy
//   [ ] Verify no duplicate questions across days
//   [ ] Check difficulty feels balanced
//   [ ] Merge into your main questions.js CALENDAR object
// ═══════════════════════════════════════════════════════════

const GENERATED = {
    "2027-01-01": { //Friday
    event: "",
    questions: [
    { live: true, question: "What is the 49ers' record?", choices: [] },
    { question: "Who is the NFL's all-time career leader in total touchdowns?", choices: ["Emmitt Smith", "Randy Moss", "LaDainian Tomlinson", "Jerry Rice"], answer: 3 },
    { question: "True or False: The Carolina Panthers play their home games at Bank of America Stadium.", choices: ["True", "False"], answer: 0 },
    { question: "Guess the Career QB:\n- 32,942 Pass Yards\n- 165 Pass TDs\n- 141 INTs\n- 81.6 Passer Rating", choices: ["Troy Aikman", "Alex Smith", "Matt Schaub", "Carson Wentz"], answer: 0 },
    { question: "How many rushing TDs did LaDainian Tomlinson score in 2006?", choices: ["30", "28", "32", "27"], answer: 1 },
    ],
  },
    "2027-01-02": { //Saturday
    event: "",
    questions: [
    { question: "Who won Defensive Rookie of the Year in 2008?", choices: ["Troy Polamalu", "Champ Bailey", "Jerod Mayo", "Osi Umenyiora"], answer: 2 },
    { question: "OVER or UNDER: The Raiders have been located in O/U 3.5 cities.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Which NFL team plays their home games at MetLife Stadium?", choices: ["Cincinnati Bengals", "Washington Commanders", "Detroit Lions", "New York Giants"], answer: 3 },
    { question: "Guess the Career RB:\n- 3,701 Rush Yards\n- 13 Rush TDs\n- 4.4 Yards per Carry", choices: ["Michael Bennett", "Michael Turner", "Derrick Ward", "Mike Anderson"], answer: 0 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Lil'Jordan Finnenbaum", "Ezekiel Ashcastle", "Qwan'tez Stiggers", "Quandarious Dandridge"], answer: 2 },
    ],
  },
    "2027-01-03": { //Sunday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Stoney Case", "Davoin Shower-Handel", "Brayquan Crankshaw", "Johnson Goldsworth"], answer: 0 },
    { question: "What division do the Atlanta Falcons play in?", choices: ["AFC North", "AFC West", "NFC South", "AFC South"], answer: 2 },
    { question: "Which WR has more Career Receiving Yards?", choices: ["Anquan Boldin", "Terrell Owens", "Marvin Harrison", "Andre Johnson"], answer: 1 },
    { question: "What overall pick number was Tom Brady drafted at?", choices: ["187", "212", "192", "199"], answer: 3 },
    { question: "Which quarterback led the Jaguars to the AFC Championship Game during their second season in 1996?", choices: ["Stan Humphries", "Mark Brunell", "Gus Frerotte", "Blake Bortles"], answer: 1 },
    ],
  },
    "2027-01-04": { //Monday
    event: "",
    questions: [
    { question: "OVER or UNDER: The Packers have O/U 12.5 NFL championships (all-time).", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "True or False: Troy Aikman has won 3 Super Bowls.", choices: ["True", "False"], answer: 0 },
    { question: "Which RB has more Career Rushing Yards?", choices: ["Edgerrin James", "Derrick Henry", "Walter Payton", "Frank Gore"], answer: 2 },
    { question: "Who won Super Bowl LIII?", choices: ["Vikings", "Saints", "Raiders", "Patriots"], answer: 3 },
    { question: "Guess the Career QB:\n- 25,537 Pass Yards\n- 161 Pass TDs\n- 83 INTs\n- 87.6 Passer Rating", choices: ["Jeff Garcia", "Andrew Luck", "Trevor Lawrence", "Carson Wentz"], answer: 0 },
    ],
  },
    "2027-01-05": { //Tuesday
    event: "",
    questions: [
    { question: "Which NFL team plays their home games at Paycor Stadium?", choices: ["Cleveland Browns", "Cincinnati Bengals", "San Francisco 49ers", "Atlanta Falcons"], answer: 1 },
    { question: "Who had more passing TDs: Daunte Culpepper (2000) or Patrick Mahomes (2022)?", choices: ["Daunte Culpepper (2000)", "Patrick Mahomes (2022)"], answer: 1 },
    { question: "OVER or UNDER: Jaylen Warren has O/U 4,000 Career Rushing Yards.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "True or False: The Detroit Lions have won a Super Bowl.", choices: ["True", "False"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Markson Allen-Finn", "Bazzel Adderley", "Tyroil Smoochie-Wallace", "Trevontay Stormbreaker"], answer: 1 },
    ],
  },
    "2027-01-06": { //Wednesday
    event: "",
    questions: [
    { question: "Which player is associated with the \"Philly Special\"?", choices: ["Nick Foles", "Philip Rivers", "Derek Carr", "Sam Bradford"], answer: 0 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Bismarck Rutherford-Hayes", "Lil'Jordan Whistleblower", "Aeneas Williams", "Zackson Fairweather"], answer: 2 },
    { question: "Who led the NFL in Rushing TDs in 2002?", choices: ["Edgerrin James", "Ricky Williams", "Priest Holmes", "Marshall Faulk"], answer: 2 },
    { question: "Who is the Jacksonville Jaguars' all-time leader in passing yards?", choices: ["Trevor Lawrence", "Blake Bortles", "Mark Brunell", "David Garrard"], answer: 2 },
    { live: true, question: "Which team has allowed the fewest points?", choices: [] },
    ],
  },
    "2027-01-07": { //Thursday
    event: "",
    questions: [
    { question: "What division do the New England Patriots play in?", choices: ["AFC West", "NFC North", "AFC East", "AFC North"], answer: 2 },
    { question: "Guess the Career QB:\n- 63,978 Pass Yards\n- 425 Pass TDs\n- 212 INTs\n- 95.0 Passer Rating", choices: ["Kirk Cousins", "Philip Rivers", "Matthew Stafford", "Drew Brees"], answer: 1 },
    { question: "Who won Defensive Player of the Year in 2013?", choices: ["Jared Allen", "Luke Kuechly", "Andre Carter", "Shaun Phillips"], answer: 1 },
    { question: "True or False: The Denver Broncos play in the AFC West.", choices: ["True", "False"], answer: 0 },
    { live: true, question: "Which team has the best point differential?", choices: [] },
    ],
  },
    "2027-01-08": { //Friday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Ladel Picklesworth", "Sofia Henrich", "Johnson Goldsworth", "Ovie Mughelli"], answer: 3 },
    { question: "True or False: The Arizona Cardinals were originally called the Chicago Cardinals.", choices: ["True", "False"], answer: 0 },
    { question: "OVER or UNDER: The Steelers have O/U 6.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Guess the Career QB:\n- 28,209 Pass Yards\n- 161 Pass TDs\n- 156 INTs\n- 77.4 Passer Rating", choices: ["Carson Wentz", "Jameis Winston", "Jon Kitna", "Tony Romo"], answer: 2 },
    { question: "What year did the Cardinals relocate to Arizona?", choices: ["1984", "1985", "1988", "1990"], answer: 2 },
    ],
  },
    "2027-01-09": { //Saturday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Markson Blackenstein", "Javaris Jamar Javarison-Lamar", "Takkarist McKinley", "Zecharion Drakesworth"], answer: 2 },
    { question: "What overall pick number was Charles Woodson drafted at?", choices: ["10", "19", "4", "16"], answer: 2 },
    { question: "Which RB has more Career Rushing Yards?", choices: ["Edgerrin James", "Eric Dickerson", "Adrian Peterson", "LaDainian Tomlinson"], answer: 2 },
    { question: "OVER or UNDER: Edgerrin James has O/U 75 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Who is the San Francisco 49ers' all-time leader in passing yards?", choices: ["Joe Montana", "Steve Young", "Jeff Garcia", "John Brodie"], answer: 0 },
    ],
  },
    "2027-01-10": { //Sunday
    event: "",
    questions: [
    { question: "What year was the Titans' first season?", choices: ["1965", "1954", "1963", "1960"], answer: 3 },
    { question: "True or False: The Steelers have won 7 Super Bowls.", choices: ["True", "False"], answer: 1 },
    { question: "OVER or UNDER: T.J. Yeldon has O/U 4.5 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Guess the Career QB:\n- 15,828 Pass Yards\n- 96 Pass TDs\n- 52 INTs\n- 97.6 Passer Rating", choices: ["Jimmy Garoppolo", "Brian Griese", "Tua Tagovailoa", "Kyle Orton"], answer: 0 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Dequavious Boonclap", "La'Quarine Winterbottom", "Jakorious Johnson", "Frank Crum"], answer: 3 },
    ],
  },
    "2027-01-11": { //Monday
    event: "",
    questions: [
    { question: "Which WR has more Career Receiving TDs?", choices: ["Isaac Bruce", "Marvin Harrison", "DeAndre Hopkins", "Davante Adams"], answer: 1 },
    { question: "What year did the Oilers relocate to Tennessee?", choices: ["2003", "1997", "1992", "1995"], answer: 1 },
    { question: "OVER or UNDER: Josh Jacobs has O/U 85 Career Total TDs.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Guess the Career WR:\n- 13,295 Rec. Yards\n- 85 Rec. TDs\n- 1,006 Receptions", choices: ["Ted Ginn", "Robbie Chosen", "DeAndre Hopkins", "Sterling Shepard"], answer: 2 },
    { question: "What overall pick number was Tom Brady drafted at?", choices: ["194", "199", "195", "186"], answer: 1 },
    ],
  },
    "2027-01-12": { //Tuesday
    event: "",
    questions: [
    { question: "Who won Defensive Player of the Year in 2015?", choices: ["Asante Samuel", "J.J. Watt", "Shaun Phillips", "Aaron Schobel"], answer: 1 },
    { question: "Who had more rushing yards: LaDainian Tomlinson (2006) or Shaun Alexander (2005)?", choices: ["LaDainian Tomlinson (2006)", "Shaun Alexander (2005)"], answer: 1 },
    { question: "What year was the 49ers' first season?", choices: ["1953", "1951", "1944", "1946"], answer: 3 },
    { question: "OVER or UNDER: David Montgomery has O/U 6,500 Career Rushing Yards.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "True or False: The New York Giants play in the NFC East.", choices: ["True", "False"], answer: 0 },
    ],
  },
    "2027-01-13": { //Wednesday
    event: "",
    questions: [
    { question: "Guess the Career RB:\n- 37 Rush TDs\n- 4,979 Rush Yards\n- 40 Total TDs\n- 4.1 Yards per Carry", choices: ["Jaylen Warren", "Derrick Henry", "Cordarrelle Patterson", "Carlos Hyde"], answer: 3 },
    { question: "How many career receiving yards does Jerry Rice have (NFL all-time record)?", choices: ["21,314", "24,746", "24,176", "22,895"], answer: 3 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Trindon Holliday", "Devontarius Willowbrook", "Quandavious Bumbershoot", "Dequavious Hartfordshire"], answer: 0 },
    { question: "Which QB has more Career Passing Yards?", choices: ["Tom Brady", "Peyton Manning", "Matthew Stafford", "Eli Manning"], answer: 0 },
    { live: true, question: "Who leads the NFL in sacks?", choices: [] },
    ],
  },
    "2027-01-14": { //Thursday
    event: "",
    questions: [
    { question: "What division do the New Orleans Saints play in?", choices: ["AFC South", "NFC South", "AFC East", "NFC West"], answer: 1 },
    { question: "True or False: The Green Bay Packers play their home games at Lambeau Field.", choices: ["True", "False"], answer: 0 },
    { question: "Who led the NFL in Rushing Yards in 2014?", choices: ["DeAngelo Williams", "Maurice Jones-Drew", "DeMarco Murray", "LeSean McCoy"], answer: 2 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Russ Yeast", "Beezer Twelve Washingbeard", "A.A. Ron Balakay", "Peter Dunder"], answer: 0 },
    { question: "Guess the Career RB:\n- 3,286 Rush Yards\n- 26 Rush TDs\n- 4.0 Yards per Carry\n- 30 Total TDs", choices: ["Corey Dillon", "Dominic Rhodes", "Deuce McAllister", "Steven Jackson"], answer: 1 },
    ],
  },
    "2027-01-15": { //Friday
    event: "",
    questions: [
    { question: "OVER or UNDER: O.J. Simpson has O/U 9,500 Career Rushing Yards.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "What division do the Chicago Bears play in?", choices: ["AFC East", "AFC North", "NFC North", "NFC East"], answer: 2 },
    { question: "True or False: The Tampa Bay Buccaneers play their home games at EverBank Stadium.", choices: ["True", "False"], answer: 1 },
    { question: "Who holds the NFL record for most passing TDs in a single season?", choices: ["Matthew Stafford", "Josh Allen", "Peyton Manning", "Drew Brees"], answer: 2 },
    { question: "Guess the Career QB:\n- 15,182 Pass Yards\n- 75 Pass TDs\n- 47 INTs\n- 90.3 Passer Rating", choices: ["Teddy Bridgewater", "Jacoby Brissett", "Joey Harrington", "Brock Purdy"], answer: 0 },
    ],
  },
    "2027-01-16": { //Saturday
    event: "",
    questions: [
    { question: "OVER or UNDER: Carlos Hyde has O/U 5,100 Career Rushing Yards.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Which franchise originally drafted Russell Wilson?", choices: ["Dolphins", "Giants", "Texans", "Seahawks"], answer: 3 },
    { live: true, question: "Who leads the NFL in receptions?", choices: [] },
    { question: "Who holds the NFL record for most rushing yards in a single game?", choices: ["Barry Sanders", "Adrian Peterson", "Jamal Lewis", "Christian McCaffrey"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Ravioli Buccatini Sr.", "Trey'vor Henrich", "La'Zekiel Winterbottom", "Bud Dupree"], answer: 3 },
    ],
  },
    "2027-01-17": { //Sunday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Breshawn Feathers", "D'Onta Foreman", "Dequavious Brightwater", "Quandarious Dandridge"], answer: 1 },
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE rushing yards.", choices: [] },
    { question: "Who is the Atlanta Falcons' all-time leader in receiving yards?", choices: ["Terance Mathis", "Julio Jones", "Alfred Jenkins", "Roddy White"], answer: 1 },
    { question: "Which QB has more Career Passing TDs?", choices: ["Philip Rivers", "Matt Ryan", "Ben Roethlisberger", "Dan Marino"], answer: 0 },
    { question: "Guess the Career QB:\n- 23,676 Pass Yards\n- 136 Pass TDs\n- 91 INTs\n- 84.4 Passer Rating", choices: ["Joe Burrow", "Josh McCown", "Marcus Mariota", "Steve McNair"], answer: 3 },
    ],
  },
    "2027-01-18": { //Monday
    event: "",
    questions: [
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE rushing TDs.", choices: [] },
    { question: "Guess the Career RB:\n- 4,148 Rush Yards\n- 27 Rush TDs\n- 4.3 Yards per Carry\n- 29 Total TDs", choices: ["Donald Brown", "Ryan Grant", "Deuce McAllister", "Trent Richardson"], answer: 1 },
    { question: "Who led the NFL in Receiving Yards in 2005?", choices: ["Muhsin Muhammad", "Steve Smith", "Torry Holt", "Chad Johnson"], answer: 1 },
    { question: "Which coach led the Patriots to a Super Bowl victory?", choices: ["Matt LaFleur", "Bill Belichick", "Herm Edwards", "Marv Levy"], answer: 1 },
    { question: "OVER or UNDER: The Falcons have O/U 2.5 Super Bowl appearances all-time.", choices: ["OVER", "UNDER"], answer: 1 },
    ],
  },
    "2027-01-19": { //Tuesday
    event: "",
    questions: [
    { question: "Guess the Career QB:\n- 39,685 Pass Yards\n- 293 Pass TDs\n- 94 INTs\n- 100.3 Passer Rating", choices: ["Cam Newton", "Terry Bradshaw", "Patrick Mahomes", "Donovan McNabb"], answer: 2 },
    { question: "True or False: The Jets won a Super Bowl before the Giants did.", choices: ["True", "False"], answer: 0 },
    { question: "Who led the NFL in Rushing TDs in 2018?", choices: ["Ezekiel Elliott", "DeAngelo Williams", "Todd Gurley", "Adrian Peterson"], answer: 2 },
    { question: "OVER or UNDER: Byron Leftwich has O/U 9,500 Career Passing Yards.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Which NFL team plays their home games at Lumen Field?", choices: ["Atlanta Falcons", "Seattle Seahawks", "Cincinnati Bengals", "Carolina Panthers"], answer: 1 },
    ],
  },
    "2027-01-20": { //Wednesday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Barkevious Mingo", "Fredrick Picklesworth", "Montravius Drakesworth", "Brayquan Ashcastle"], answer: 0 },
    { question: "Guess the Career WR:\n- 12,291 Rec. Yards\n- 83 Rec. TDs\n- 928 Receptions", choices: ["George Pickens", "Antonio Brown", "Ja'Marr Chase", "DeAndre Hopkins"], answer: 1 },
    { question: "In what season did the \"28-3 Comeback\" occur?", choices: ["2017", "2013", "2016", "2015"], answer: 2 },
    { question: "How many Super Bowls have the Minnesota Vikings won?", choices: ["4", "0", "6", "1"], answer: 1 },
    { question: "True or False: A TE has led the league in receiving yards.", choices: ["True", "False"], answer: 1 },
    ],
  },
    "2027-01-21": { //Thursday
    event: "",
    questions: [
    { question: "OVER or UNDER: The Jets have O/U 0.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "True or False: The Cleveland Browns play in the AFC North.", choices: ["True", "False"], answer: 0 },
    { question: "Guess the Career QB:\n- 34,982 Pass Yards\n- 223 Pass TDs\n- 169 INTs\n- 82.3 Passer Rating", choices: ["Jeff Garcia", "Ryan Fitzpatrick", "Jared Goff", "Brett Favre"], answer: 1 },
    { question: "What overall pick number was David Carr drafted at?", choices: ["16", "4", "1", "9"], answer: 2 },
    { question: "Who is the Houston Texans' all-time leader in rushing yards?", choices: ["Lamar Miller", "Arian Foster", "Domanick Williams", "Alfred Blue"], answer: 1 },
    ],
  },
    "2027-01-22": { //Friday
    event: "",
    questions: [
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE receiving TDs.", choices: [] },
    { question: "How many career total touchdowns does Jerry Rice have (NFL all-time record)?", choices: ["208", "191", "222", "197"], answer: 0 },
    { question: "True or False: Steve Young made his first NFL starts for the Buccaneers.", choices: ["True", "False"], answer: 0 },
    { question: "Guess the Career RB:\n- 10,458 Yards from Scrimmage\n- 82 Rush TDs\n- 11,241 Rush Yards\n- 74 Total TDs", choices: ["Brandon Jacobs", "Corey Dillon", "Ray Rice", "Shawn Bryson"], answer: 1 },
    { question: "Who is the Cincinnati Bengals' all-time leader in passing yards?", choices: ["Ken Anderson", "Carson Palmer", "Boomer Esiason", "Andy Dalton"], answer: 0 },
    ],
  },
    "2027-01-23": { //Saturday
    event: "",
    questions: [
    { question: "True or False: Tom Brady has more division titles than the entire Jets franchise has in the Super Bowl era.", choices: ["True", "False"], answer: 0 },
    { question: "Which WR has more Career Receiving TDs?", choices: ["DeAndre Hopkins", "Davante Adams", "Terrell Owens", "Larry Fitzgerald"], answer: 2 },
    { live: true, question: "Who leads the NFL in passing TDs?", choices: [] },
    { question: "OVER or UNDER: The Cardinals have O/U 0.5 Super Bowl appearances all-time.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Who is the NFL's all-time career leader in receiving yards?", choices: ["Tony Gonzalez", "Larry Fitzgerald", "Jerry Rice", "Terrell Owens"], answer: 2 },
    ],
  },
    "2027-01-24": { //Sunday
    event: "",
    questions: [
    { question: "What year did the Rams relocate to Los Angeles?", choices: ["2018", "2016", "2020", "2014"], answer: 1 },
    { question: "How many rushing touchdowns did LaDainian Tomlinson record in their record-setting 2006 season?", choices: ["20", "33", "28", "34"], answer: 2 },
    { question: "OVER or UNDER: The Giants have O/U 4.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Guess the Career RB:\n- 4.5 Yards per Carry\n- 73 Rush TDs\n- 115 Total TDs\n- 8,435 Rush Yards", choices: ["Chris Johnson", "Christian McCaffrey", "Jordan Mason", "Todd Gurley"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Piggy Henrich", "Zecharion Beauregard-Jones", "La'Quarine Winterbottom", "Amen Ogbongbemiga"], answer: 3 },
    ],
  },
    "2027-01-25": { //Monday
    event: "",
    questions: [
    { question: "OVER or UNDER: The Saints have O/U 1.5 Super Bowl victories all-time.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Bresharius Thundergood", "Fredrick Weinstein", "D'Brickashaw Ferguson", "Peter Goldsworth"], answer: 2 },
    { question: "Which TE has more Career Receiving Yards?", choices: ["Rob Gronkowski", "Zach Ertz", "Greg Olsen", "Travis Kelce"], answer: 3 },
    { question: "Who was the head coach during Pittsburgh’s dynasty years of the 1970s?", choices: ["Bill Walsh", "Joe Gibbs", "Don Shula", "Chuck Noll"], answer: 3 },
    { live: true, question: "Who leads the NFL in field goals made?", choices: [] },
    ],
  },
    "2027-01-26": { //Tuesday
    event: "",
    questions: [
    { live: true, question: "What is the Bills' record?", choices: [] },
    { question: "Guess the Career WR:\n- 6,822 Rec. Yards\n- 36 Rec. TDs\n- 620 Receptions", choices: ["Demaryius Thomas", "Jerry Jeudy", "Julian Edelman", "Pierre Garcon"], answer: 2 },
    { question: "OVER or UNDER: Earnest Graham has O/U 14 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "True or False: The New York Jets play in the NFC North.", choices: ["True", "False"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Lil'Jordan Nickelstein", "Tavarius Gaultin", "Pig Prather", "Brayquan Ashcastle"], answer: 2 },
    ],
  },
    "2027-01-27": { //Wednesday
    event: "",
    questions: [
    { question: "In what season did the \"Fail Mary\" occur?", choices: ["2015", "2014", "2012", "2009"], answer: 2 },
    { question: "What division do the Minnesota Vikings play in?", choices: ["NFC North", "AFC East", "NFC East", "AFC North"], answer: 0 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Brayquan Ashcastle", "Jakorious Johnson", "Peter Goldsworth", "Pisa Tinoisamoa"], answer: 3 },
    { question: "Who led the NFL in Passing TDs in 2024?", choices: ["Lamar Jackson", "Patrick Mahomes", "Matthew Stafford", "Tua Tagovailoa"], answer: 0 },
    { question: "True or False: The Giants play their Home Games in the state of New York.", choices: ["True", "False"], answer: 1 },
    ],
  },
    "2027-01-28": { //Thursday
    event: "",
    questions: [
    { question: "Who is the Kansas City Chiefs' all-time leader in receiving yards?", choices: ["Otis Taylor", "Travis Kelce", "Dwayne Bowe", "Tony Gonzalez"], answer: 1 },
    { live: true, question: "Who leads the NFL in rushing TDs?", choices: [] },
    { question: "OVER or UNDER: The Vikings have O/U 1.5 Super Bowl losses all-time.", choices: ["OVER", "UNDER"], answer: 0 },
    { question: "Which QB has more Career Passing TDs?", choices: ["Matthew Stafford", "Eli Manning", "Ben Roethlisberger", "Philip Rivers"], answer: 0 },
    { question: "Guess the Career QB:\n- 21,130 Pass Yards\n- 123 Pass TDs\n- 70 INTs\n- 87.5 Passer Rating", choices: ["Brian Griese", "Blake Bortles", "Jalen Hurts", "Trevor Lawrence"], answer: 3 },
    ],
  },
    "2027-01-29": { //Friday
    event: "",
    questions: [
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Equanimeous St. Brown", "Cartwright Beauregard VII", "Rashontez Johnson", "Treqwan Boonclap"], answer: 0 },
    { question: "Guess the Career RB:\n- 8,949 Yards from Scrimmage\n- 6,956 Rush Yards\n- 41 Rush TDs\n- 48 Total TDs", choices: ["Sony Michel", "Matt Forte", "Marlon Mack", "Tony Pollard"], answer: 3 },
    { question: "Which coach led the Chiefs to a Super Bowl victory?", choices: ["Herm Edwards", "Andy Reid", "John Madden", "Bill Belichick"], answer: 1 },
    { live: true, question: "OVER or UNDER: PLAYER NAME has O/U LINE sacks.", choices: [] },
    { question: "True or False: 1928 was the Commanders' first season.", choices: ["True", "False"], answer: 1 },
    ],
  },
    "2027-01-30": { //Saturday
    event: "",
    questions: [
    { question: "Who won Super Bowl XIX?", choices: ["Bills", "49ers", "Panthers", "Redskins"], answer: 1 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Treqwan Allen-Finn", "Craphonso Thorpe", "Dequavious Brightwater", "Ruke Quarterstein"], answer: 1 },
    { question: "OVER or UNDER: Ahman Green has O/U 70 Career Rushing TDs.", choices: ["OVER", "UNDER"], answer: 1 },
    { question: "True or False: The Los Angeles Rams play in the NFC North.", choices: ["True", "False"], answer: 1 },
    { question: "Who is the Indianapolis Colts' all-time leader in receiving yards?", choices: ["Reggie Wayne", "Marvin Harrison", "T.Y. Hilton", "Raymond Berry"], answer: 1 },
    ],
  },
    "2027-01-31": { //Sunday
    event: "",
    questions: [
    { question: "What year was the Patriots' first season?", choices: ["1965", "1963", "1967", "1960"], answer: 3 },
    { question: "True or False: A kicker has won NFL MVP.", choices: ["True", "False"], answer: 0 },
    { question: "True or False: The Packers won the first three Super Bowls.", choices: ["True", "False"], answer: 1 },
    { question: "Guess the Career RB:\n- 4.3 Yards per Carry\n- 16,000 Rush Yards\n- 81 Rush TDs\n- 99 Total TDs", choices: ["DeAngelo Williams", "Joique Bell", "Frank Gore", "Saquon Barkley"], answer: 2 },
    { question: "Which of these was an ACTUAL NFL player?", choices: ["Traequan Quarterstein", "Cartwright Beauregard VII", "Ifeanyi Ohalete", "Devontarius Boonclap"], answer: 2 },
    ],
  },
};