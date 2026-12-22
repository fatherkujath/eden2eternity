/* From Eden to Eternity: question cards (part 1: Bible history and first-time readers).
   Fields: id, topic, book, year (negative = BC), q, short (HTML), tags, places (map ids),
   body (HTML), differ {views:[[title,text]], unity} (optional), verses [{t,r}] (NKJV, short),
   timeline [[date,text]], why, sources [[title,site,url]], visual + cap (optional). */
window.QA1 = [
{
  id:"who-wrote-joshua", topic:"history", book:"Joshua", year:-1400,
  q:"Who wrote the book of Joshua?",
  short:`The book doesn't name its author, but the Jewish tradition preserved in the Talmud holds that <mark>Joshua himself wrote it</mark>, and that <mark>Eleazar and Phinehas</mark> added the account of his death and the closing verses.`,
  tags:["authorship","Talmud","Eleazar","Phinehas","Rahab","eyewitness"],
  places:["shittim","jericho","shechem","timnath-serah"],
  body:`<p>The Babylonian Talmud (Bava Batra 14b–15a) lists who wrote each book of the Hebrew Bible. It says Joshua wrote his own book, plus the last eight verses of Deuteronomy, which record Moses' death. Eleazar the priest, Aaron's son, then recorded Joshua's death, and Phinehas, Eleazar's son, recorded Eleazar's death in the final verse.</p>
  <p>The book itself bears the marks of an eyewitness:</p>
  <div class="views">
    <div class="view"><b>Joshua wrote at Shechem</b><span>At the covenant renewal he "wrote these words in the Book of the Law of God" (24:26).</span></div>
    <div class="view"><b>"We" crossed over</b><span>Joshua 5:1 describes the Jordan drying up "until we had crossed over", in the words of someone who was there.</span></div>
    <div class="view"><b>Rahab was still alive</b><span>Joshua 6:25 says Rahab "dwells in Israel to this day", so the line was written in her lifetime.</span></div>
  </div>
  <p><b>An objection answered.</b> Some point to the account of Joshua's death (24:29–33) as proof that he couldn't have written the book. But no one writes his own obituary. That faithful priests completed the record under the Spirit's leading is exactly what the tradition says. Deuteronomy ends the same way, with Moses' death written by Joshua. Both books are equally God's Word, "for prophecy never came by the will of man, but holy men of God spoke as they were moved by the Holy Spirit" (2 Peter 1:21).</p>`,
  verses:[{t:"Joshua wrote these words in the Book of the Law of God.",r:"Joshua 24:26"},{t:"After these things … Joshua the son of Nun, the servant of the LORD, died, being one hundred and ten years old.",r:"Joshua 24:29"}],
  timeline:[["c. 1406 BC","Israel crosses the Jordan from Shittim to Gilgal (Joshua 3–4)"],["c. 1406–1390 BC","Campaigns in Canaan; the land is divided among the tribes"],["c. 1385 BC","Joshua renews the covenant at Shechem and writes it down"],["Soon after","Joshua dies at 110 and is buried at Timnath Serah; Eleazar's death follows"],["c. AD 500","The Talmud records the Jewish tradition of Joshua's authorship"]],
  why:"Joshua picks up exactly where Deuteronomy ends. One leader dies, the next takes up the pen, and God's promises keep moving forward: \"Not a word failed of any good thing which the LORD had spoken\" (Joshua 21:45).",
  sources:[["Bava Batra 14b","Sefaria (the Talmud passage itself)","https://www.sefaria.org/Bava_Batra.14b"],["Book of Joshua: authorship and date","BiblicalTraining.org","https://www.biblicaltraining.org/library/book-joshua"],["Joshua 24 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Joshua%2024&version=NKJV"]]
},
{
  id:"eden-geography", topic:"history", book:"Genesis", year:-4004,
  q:"Where was the Garden of Eden in relation to today's map? (Genesis 2:10)",
  short:`Genesis names four rivers, and two of them still carry their names today: the <mark>Tigris and the Euphrates</mark>, in what is now <mark>Iraq, eastern Turkey and western Iran</mark>. The exact spot can't be pinned down, and many Bible teachers believe the Flood reshaped that first world.`,
  tags:["Eden","Tigris","Euphrates","Pishon","Gihon","Havilah","Cush","Mesopotamia","Iraq"],
  places:["qurna","babylon","ur","ararat"],
  visual:"<svg viewBox=\"0 0 480 450\" role=\"img\" aria-label=\"Map of the Middle East today with the Tigris, Euphrates and the rivers proposed as the Pishon and Gihon\">\n<rect width=\"480\" height=\"450\" fill=\"#f8ebd3\"/>\n<path d=\"M0 0 H195 V14 C150 20 80 18 0 22 Z\" fill=\"#cdd0c4\"/>\n<path d=\"M0 60 C40 70 90 62 112 70 C108 110 104 140 96 176 C70 172 30 176 0 182 Z\" fill=\"#cdd0c4\"/>\n<path d=\"M60 182 C80 230 150 330 222 440 L232 450 L214 450 C150 360 90 270 52 186 Z\" fill=\"#cdd0c4\"/>\n<path d=\"M322 0 H380 C390 30 384 60 356 76 C338 74 326 66 322 52 C318 36 320 20 322 0 Z\" fill=\"#cdd0c4\"/>\n<path d=\"M300 182 C320 190 350 214 392 222 C410 224 424 226 430 236 C418 250 398 248 376 240 C340 230 312 218 296 196 Z\" fill=\"#cdd0c4\"/>\n<path d=\"M430 236 C440 250 470 262 480 266 V300 C460 290 440 270 424 246 Z\" fill=\"#cdd0c4\"/>\n<text class=\"w\" x=\"18\" y=\"120\">Mediterranean</text><text class=\"w\" x=\"120\" y=\"300\" transform=\"rotate(58 120 300)\">Red Sea</text>\n<text class=\"w\" x=\"334\" y=\"34\">Caspian</text><text class=\"w\" x=\"330\" y=\"246\" transform=\"rotate(20 330 246)\">Persian Gulf</text>\n<text class=\"c\" x=\"70\" y=\"46\">TURKEY</text><text class=\"c\" x=\"140\" y=\"128\">SYRIA</text><text class=\"c\" x=\"196\" y=\"150\">IRAQ</text>\n<text class=\"c\" x=\"372\" y=\"130\">IRAN</text><text class=\"c\" x=\"200\" y=\"330\">SAUDI ARABIA</text><text class=\"c\" x=\"10\" y=\"250\">EGYPT</text>\n<text class=\"c\" x=\"270\" y=\"206\">KUWAIT</text>\n<ellipse cx=\"205\" cy=\"42\" rx=\"58\" ry=\"30\" fill=\"#a8322622\" stroke=\"#a83226\" stroke-dasharray=\"4 3\"/>\n<ellipse cx=\"296\" cy=\"186\" rx=\"46\" ry=\"30\" fill=\"#3f6a8a22\" stroke=\"#3f6a8a\" stroke-dasharray=\"4 3\"/>\n<path d=\"M172 52 C200 66 220 76 226 85 C236 104 240 118 246 130 C254 136 262 140 267 142 C278 152 284 160 291 165\" fill=\"none\" stroke=\"#4a7590\" stroke-width=\"2.5\"/>\n<path d=\"M200 31 C182 36 168 42 162 48 C152 58 148 66 150 75 C156 84 160 88 165 91 C172 95 176 98 181 100 C194 106 202 110 210 114 C222 120 230 126 237 130 C252 144 264 156 274 165 C280 166 286 166 291 165\" fill=\"none\" stroke=\"#4a7590\" stroke-width=\"2.5\"/>\n<path d=\"M291 165 C298 170 303 175 307 182\" fill=\"none\" stroke=\"#4a7590\" stroke-width=\"2.5\"/>\n<path d=\"M332 140 C322 150 314 156 310 162 C307 170 306 174 305 178\" fill=\"none\" stroke=\"#3f6a8a\" stroke-width=\"2\"/>\n<path d=\"M174 262 C196 252 214 246 225 240 C240 230 250 222 256 217 C270 204 282 194 292 187\" fill=\"none\" stroke=\"#3f6a8a\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/>\n<path d=\"M202 28 C222 28 238 32 248 34 C258 38 264 43 270 45 C286 42 298 38 320 40\" fill=\"none\" stroke=\"#a83226\" stroke-width=\"2\"/>\n<path d=\"M285 90 C294 84 300 80 307 75 C314 72 318 70 324 68\" fill=\"none\" stroke=\"#a83226\" stroke-width=\"2\"/>\n<path d=\"M45 182 C56 220 62 250 67 270 C72 310 76 340 72 365 C70 380 68 390 67 398 C88 412 110 428 136 450\" fill=\"none\" stroke=\"#a3582a\" stroke-width=\"2\"/>\n<g><polygon points=\"245,28 251,38 239,38\" fill=\"#fff\"/><text x=\"254\" y=\"26\">Mt Ararat</text></g>\n<text x=\"104\" y=\"98\" style=\"fill:#2f5573\">Euphrates</text>\n<text x=\"250\" y=\"122\" style=\"fill:#2f5573\">Tigris (Hiddekel)</text>\n<text x=\"313\" y=\"150\" style=\"fill:#2f5573\">Karun = Gihon?</text>\n<text x=\"176\" y=\"276\" style=\"fill:#2f5573\">Wadi al-Batin = Pishon? (dry bed)</text>\n<text x=\"252\" y=\"58\" style=\"fill:#a83226\">Aras = Gihon?</text>\n<text x=\"252\" y=\"98\" style=\"fill:#a83226\">Qezel Ozan = Pishon?</text>\n<text x=\"80\" y=\"384\" style=\"fill:#8a4a1c\">Nile = Gihon?</text>\n<text class=\"v\" x=\"128\" y=\"12\" style=\"fill:#a83226\">Highlands view</text>\n<text class=\"v\" x=\"316\" y=\"200\" style=\"fill:#2f5573\">Gulf-head view</text>\n<circle cx=\"291\" cy=\"165\" r=\"3.5\" fill=\"#fff\"/><text x=\"214\" y=\"186\">Qurna: rivers join</text>\n</svg>",
  cap:"Today's Middle East, showing the two named rivers (blue) and the main candidates for the other two. A simplified sketch; positions are approximate.",
  body:`<p>Genesis 2:10–14 says one river flowed out of Eden to water the garden, then divided into four "riverheads": the <b>Pishon</b>, around Havilah (with its gold, bdellium and onyx); the <b>Gihon</b>, around Cush; the <b>Hiddekel</b> (Tigris), east of Assyria; and the <b>Euphrates</b>. Verse 8 adds that the garden was planted "eastward in Eden", so Eden was a wider region and the garden one part of it.</p>
  <p>Today the Tigris and Euphrates rise separately in eastern Turkey and run <i>together</i>, meeting near Qurna in southern Iraq. They don't divide from one source, and no one has identified the Pishon or Gihon for certain. "Gihon" is also the name of Jerusalem's spring (2 Chronicles 32:30), and "Havilah" appears later as a region of Arabia (Genesis 25:18).</p>`,
  differ:{views:[
    ["Erased by the Flood","The global Flood reshaped the earth, and today's rivers flow over layers laid down by it. Noah's family likely named the new rivers after the ones they had known, so the garden's site can't be found today."],
    ["The Armenian highlands","Both great rivers begin near Mount Ararat in eastern Turkey and northwest Iran. Some identify the Gihon with the Aras and the Pishon with the Qezel Ozan."],
    ["The head of the Persian Gulf","Some place Eden in southern Iraq or Kuwait, with the Pishon as the dry Wadi al-Batin and the Gihon as Iran's Karun River. Critics note that this has the rivers flowing into Eden rather than out of it."],
    ["The Gihon as the Nile","From Augustine to the Reformation, most teachers read Cush as Ethiopia and so took the Gihon to be the Nile."]],
    unity:"Every one of these views takes Eden as a real place in real history. Believers can hold the map loosely while holding the Word firmly. The garden we lost is promised back in Christ, with the river of life and the tree of life (Revelation 22:1–2). Whatever map we draw, we stay “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."},
  verses:[{t:"The LORD God planted a garden eastward in Eden.",r:"Genesis 2:8"},{t:"A river went out of Eden to water the garden, and from there it parted and became four riverheads.",r:"Genesis 2:10"}],
  timeline:[["c. 4004 BC","God plants the garden in Eden"],["c. 2348 BC","The Flood reshapes the earth's surface"],["c. 2242 BC","Noah's descendants settle the plain of Shinar, between the Tigris and Euphrates"],["AD 400s","Augustine and others identify the Gihon with the Nile"],["AD 1554","Calvin notes that Genesis 2 doesn't fit the present rivers"]],
  why:"Eden isn't a fable. It's humanity's first home, and Scripture ends with its blessings restored: a river \"proceeding from the throne of God and of the Lamb\" (Revelation 22:1).",
  sources:[["Where Was the Garden of Eden?","Ligonier Ministries","https://learn.ligonier.org/articles/where-was-the-garden-of-eden"],["Where Was the Garden of Eden Located?","Answers in Genesis","https://answersingenesis.org/genesis/garden-of-eden/where-was-the-garden-of-eden-located/"],["Response to a young-earth critique","Reasons to Believe (an old-earth view)","https://reasons.org/christianity/bible/my-response-to-a-young-earth-critique-of-navigating-genesis"],["Genesis 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%202&version=NKJV"]]
},
{
  id:"cains-wife", topic:"first", book:"Genesis", year:-3874,
  q:"Where did Cain get his wife?",
  short:`She was almost certainly <mark>a sister or a niece</mark>. Genesis names only three sons of Adam and Eve, but Adam also had <mark>"sons and daughters"</mark> (5:4). Marrying a close relative wasn't forbidden until the Law of Moses, many centuries later.`,
  tags:["Cain","Adam","Eve","Seth","Nod","family"],places:[],
  body:`<p>Genesis 4:17 mentions Cain's wife without introducing her. Scripture gives the answer in pieces:</p>
  <div class="views">
    <div class="view"><b>Adam and Eve had many children</b><span>Genesis traces only the sons who carry the story. Seth was born when Adam was 130 (5:3), and Adam lived 800 more years and "had sons and daughters" (5:4).</span></div>
    <div class="view"><b>Everyone came from one family</b><span>Eve is "the mother of all living" (3:20), and God "has made from one blood every nation of men" (Acts 17:26). So Cain's wife was family.</span></div>
    <div class="view"><b>Cain feared other people</b><span>"Anyone who finds me will kill me" (4:14) shows that relatives were already spreading out.</span></div>
    <div class="view"><b>The Law came later</b><span>God forbade marrying a sister at Sinai (Leviticus 18:9), around 1445 BC. Abraham married his half-sister Sarah (Genesis 20:12) without rebuke. Near creation, human genes carried far fewer harmful mutations, so the reason behind that later law didn't yet apply.</span></div>
  </div>
  <p>Ancient Jewish tradition agrees: the Book of Jubilees (not Scripture) names her Awan, Cain's sister.</p>`,
  verses:[{t:"And Adam called his wife’s name Eve, because she was the mother of all living.",r:"Genesis 3:20"},{t:"After he begot Seth, the days of Adam were eight hundred years; and he had sons and daughters.",r:"Genesis 5:4"}],
  timeline:[["c. 4004 BC","Adam and Eve created"],["Before 3874 BC","Cain kills Abel and settles in Nod with his wife"],["c. 3874 BC","Seth born, when Adam is 130"],["c. 1445 BC","The Law at Sinai forbids marrying a sister"]],
  why:"Every person on earth comes from the same first family. That shared origin is the root of human dignity and equality (Acts 17:26), and the reason the gospel is for every nation.",
  sources:[["Who Was Cain's Wife?","Ligonier Ministries","https://learn.ligonier.org/articles/cains-wife"],["Where Did Cain Get His Wife?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/faq/don_stewart/don_stewart_717.cfm"],["Genesis 4–5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%204-5&version=NKJV"]]
},
{
  id:"long-lifespans", topic:"first", book:"Genesis", year:-3074,
  q:"Did people in Genesis really live more than 900 years?",
  short:`Genesis records ages as real history: <mark>Adam 930, Methuselah 969, Noah 950</mark>. After the Flood the ages fall steadily, to Moses at 120. Scripture shows death tightening its grip on a fallen world, just as God warned.`,
  tags:["Methuselah","Adam","Noah","genealogy","Flood","death"],places:[],
  body:`<p>Genesis 5 lists ten generations from Adam to Noah, and nearly every man lives more than 900 years. After the Flood the numbers drop: Shem 600, Abraham 175, Isaac 180, Jacob 147, Joseph 110, Moses 120. Psalm 90, a prayer of Moses, puts a normal life at 70 to 80.</p>
  <div class="views">
    <div class="view"><b>A different world before the Flood</b><span>Creation was still close to "very good" (Genesis 1:31). The human body carried far fewer inherited defects, and the earth itself was transformed by the Flood.</span></div>
    <div class="view"><b>God set a limit</b><span>"His days shall be one hundred and twenty years" (Genesis 6:3). After the Flood, lifespans fell toward that mark.</span></div>
    <div class="view"><b>Death spreads after the fall</b><span>Genesis 5 repeats the refrain "and he died." "Through one man sin entered the world, and death through sin" (Romans 5:12).</span></div>
  </div>
  <p><b>An objection answered.</b> Some suggest the ages are symbolic. But Genesis gives them as precise numbers inside a genealogy that Luke traces all the way to Jesus (Luke 3:36–38), and they read as history. Enoch stands out: he "walked with God; and he was not, for God took him" (5:24), an early sign that death won't have the last word.</p>`,
  verses:[{t:"So all the days of Methuselah were nine hundred and sixty-nine years; and he died.",r:"Genesis 5:27"},{t:"The days of our lives are seventy years; and if by reason of strength they are eighty years, yet their boast is only labor and sorrow.",r:"Psalm 90:10"}],
  timeline:[["c. 3074 BC","Adam dies at 930"],["c. 3017 BC","Enoch is taken by God"],["c. 2348 BC","Methuselah dies in the year of the Flood"],["c. 1991 BC","Lifespans near 175 by Abraham's time"],["c. 1406 BC","Moses dies at 120 (Deuteronomy 34:7)"]],
  why:"The shrinking ages are a slow picture of what sin costs. God's answer is resurrection: \"as in Adam all die, even so in Christ all shall be made alive\" (1 Corinthians 15:22).",
  sources:[["Why Did the First Humans Live for So Long?","Desiring God","https://desiringgod.org/interviews/why-did-the-first-humans-live-for-so-long"],["Did Adam Live Over 900 Years?","Answers in Genesis","https://answersingenesis.org/articles/nab2/adam-and-noah-live"],["Genesis 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%205&version=NKJV"]]
},
{
  id:"nephilim", topic:"first", book:"Genesis", year:-2468,
  q:"Who were the \"sons of God\" and the Nephilim in Genesis 6?",
  short:`It's one of the hardest passages in Scripture, and faithful believers read it in more than one way. Every reading agrees on the point: <mark>wickedness was spreading fast</mark>, and God was patient for <mark>120 years</mark> before the Flood.`,
  tags:["Nephilim","giants","angels","Seth","Flood","Anak"],places:[],
  body:`<p>In four short verses, "the sons of God" take wives from "the daughters of men," God sets a limit of 120 years, and the Nephilim appear (the NKJV calls them "giants"), "mighty men who were of old, men of renown." Then the Flood comes. The Nephilim show up again in Numbers 13:33, where Israel's spies see the sons of Anak and feel "like grasshoppers."</p>`,
  differ:{views:[
    ["Fallen angels (the oldest view)","Elsewhere \"sons of God\" means angels (Job 1:6; 2:1), and many read Jude 6–7 and 1 Peter 3:19–20 as pointing back to this event. The question this view must answer: Jesus says angels don't marry (Matthew 22:30)."],
    ["The line of Seth","Augustine and many Reformers held that Seth's godly line (Genesis 5) married into Cain's ungodly line (Genesis 4), the two families just traced. The question here: \"daughters of men\" seems to mean all women."],
    ["Royal tyrants","Ancient kings called themselves sons of a god, and Scripture calls rulers \"gods\" (Psalm 82:6). On this view, violent rulers took whatever women they wanted, as Cain's descendant Lamech did (4:19–24)."]],
    unity:"Godly scholars have held each of these views, and none of them touches the gospel. What the passage makes plain is God's holiness, His patience, and His grace: \"Noah found grace in the eyes of the LORD\" (6:8). Let's hold our view with humility and keep \"the unity of the Spirit in the bond of peace\" (Ephesians 4:3)."},
  verses:[{t:"The sons of God saw the daughters of men, that they were beautiful; and they took wives for themselves of all whom they chose.",r:"Genesis 6:2"},{t:"Noah found grace in the eyes of the LORD.",r:"Genesis 6:8"}],
  timeline:[["c. 2468 BC","God sets a 120-year limit before judgment (Genesis 6:3)"],["c. 2348 BC","The Flood"],["c. 1445 BC","The spies see the Nephilim, the sons of Anak (Numbers 13:33)"],["AD 400s","Augustine argues for the line of Seth"]],
  why:"Genesis 6 shows how fast life unravels when God's boundaries are ignored, and how God still makes a way of rescue.",
  sources:[["Who Were the Nephilim and the Sons of God?","Crossway","https://www.crossway.org/articles/who-were-the-nephilim-and-the-sons-of-god-and-daughters-of-man-genesis-6/"],["Who Are the Sons of God, Daughters of Man, and Nephilim?","Southern Seminary (Equip)","https://equip.sbts.edu/article/who-are-the-sons-of-god-daughters-of-man-and-nephilim/"],["Who Were the Nephilim?","Ligonier","https://learn.ligonier.org/podcasts/ask-ligonier/who-were-the-nephilim"],["Genesis 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%206&version=NKJV"]]
},
{
  id:"global-flood", topic:"first", book:"Genesis", year:-2348,
  q:"Was Noah's Flood really global?",
  short:`Genesis describes a <mark>worldwide Flood</mark> that covered "all the high hills under the whole heaven" and destroyed all air-breathing life outside the ark. Jesus and the apostles spoke of it as real history.`,
  tags:["Noah","ark","Flood","Ararat","judgment","2 Peter 3"],places:["ararat"],
  body:`<p>Genesis 6–9 keeps stressing how far the Flood reached:</p>
  <div class="views">
    <div class="view"><b>Universal words</b><span>"All flesh," "all living things," and "all the high hills under the whole heaven were covered" (7:19–23), with the waters 15 cubits above the mountains (7:20).</span></div>
    <div class="view"><b>A year-long event</b><span>The Flood is dated to the day across more than a year of Noah's life (7:11; 8:14). Local floods don't last a year.</span></div>
    <div class="view"><b>The ark makes no sense otherwise</b><span>If the flood were local, Noah could have moved, and the birds could have flown away. The ark carried every kind of land animal to keep them alive "on the face of all the earth" (7:3).</span></div>
    <div class="view"><b>God's promise</b><span>God promised never again to flood the earth (9:11). There have been many local floods since, so the promise only holds if the Flood was global.</span></div>
  </div>
  <p>Jesus compared His coming to "the days of Noah," when "the flood came and took them all away" (Matthew 24:37–39). Peter set the Flood beside creation and the final judgment as events on a worldwide scale (2 Peter 3:5–7). Flood stories in cultures around the world echo the same event.</p>`,
  verses:[{t:"The waters prevailed exceedingly on the earth, and all the high hills under the whole heaven were covered.",r:"Genesis 7:19"},{t:"As the days of Noah were, so also will the coming of the Son of Man be.",r:"Matthew 24:37"}],
  timeline:[["c. 2468 BC","God warns of judgment and gives 120 years"],["c. 2348 BC","The Flood begins in Noah's 600th year"],["c. 2347 BC","The ark rests on the mountains of Ararat; Noah leaves the ark"],["c. AD 30","Jesus compares His return to the days of Noah"],["c. AD 66","Peter writes of the world that \"perished, being flooded\" (2 Peter 3:6)"]],
  why:"The Flood is a warning and a promise. God judges sin, and God provides an ark. Today that ark is Christ, and \"in Him\" we are safe (1 Peter 3:20–21).",
  sources:[["Was Noah's Flood Local or Global?","Ken Ham, Answers in Genesis","https://answersingenesis.org/blogs/ken-ham/2024/04/12/was-noahs-flood-local-or-global/"],["Was Noah's flood global or local?","GotQuestions","https://www.gotquestions.org/global-flood.html"],["Noah's Flood: a historical, global catastrophe","Answers in Genesis","https://answersingenesis.org/noahs-flood/"],["Genesis 6–9 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%206-9&version=NKJV"]]
},
{
  id:"two-creation-accounts", topic:"first", book:"Genesis", year:-4004.5,
  q:"Why does Genesis seem to have two creation accounts?",
  short:`Genesis 1 and 2 <mark>work together</mark>. Chapter 1 is the wide shot of all six days. Chapter 2 zooms in on <mark>day six</mark>: how God formed Adam, planted the garden and made Eve.`,
  tags:["creation","Genesis 1","Genesis 2","Adam","Eve","contradiction"],places:[],
  body:`<p>New readers notice that Genesis 2 seems to tell creation again, in a different order. A closer look shows two views of one event:</p>
  <div class="views">
    <div class="view"><b>Wide shot, then close-up</b><span>Genesis 1:1–2:3 moves day by day through all of creation. Genesis 2:4–25 slows down on day six to show the creation of man and woman and their home.</span></div>
    <div class="view"><b>"Plants not yet grown"</b><span>Genesis 2:5 refers to cultivated plants of the field, which needed a man "to till the ground." It doesn't contradict the plants made on day three.</span></div>
    <div class="view"><b>The animals</b><span>Genesis 2:19 can be read "the LORD God <i>had</i> formed every beast," as several translations put it. It recalls animals made earlier and brings them to Adam to name.</span></div>
    <div class="view"><b>Two names for God</b><span>Chapter 1 uses Elohim, the mighty Creator. Chapter 2 adds YHWH (the LORD), the covenant name, because now God is relating personally to the man He made.</span></div>
  </div>
  <p>Jesus quoted both chapters together as one teaching: "He who made them at the beginning 'made them male and female'" (Genesis 1:27) and "'the two shall become one flesh'" (Genesis 2:24), in Matthew 19:4–5.</p>`,
  verses:[{t:"In the beginning God created the heavens and the earth.",r:"Genesis 1:1"},{t:"The LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life.",r:"Genesis 2:7"}],
  timeline:[["c. 4004 BC, days 1–5","God creates light, sky, land and seas, plants, lights in the sky, and sea creatures and birds"],["Day 6","Land animals; then Adam formed and placed in the garden; Eve made (Genesis 2)"],["Day 7","God rests and blesses the seventh day"],["c. AD 30","Jesus quotes Genesis 1 and 2 together (Matthew 19:4–5)"]],
  why:"The God of all the galaxies is also the God who stoops to breathe life into one man and walks with him in a garden. He is both great and near.",
  sources:[["Are There Two Creation Accounts?","Ligonier Ministries","https://learn.ligonier.org/articles/creation-accounts"],["Why are there two different creation accounts?","GotQuestions","https://www.gotquestions.org/two-creation-accounts.html"],["Do Genesis 1 and 2 contain contradictory accounts?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/faq/don_stewart/don_stewart_694.cfm"]]
},
{
  id:"pharaohs-heart", topic:"first", book:"Exodus", year:-1446,
  q:"If God hardened Pharaoh's heart, was it fair to punish him?",
  short:`Exodus says <mark>both</mark>: Pharaoh hardened his own heart, and God hardened it. Pharaoh had already defied God and was crushing Israel. From the <mark>sixth plague</mark> on, God confirmed the choice Pharaoh kept making.`,
  tags:["Pharaoh","plagues","Moses","sovereignty","free will","Romans 9"],places:["rameses","pithom","memphis"],
  body:`<p>Before any plague, Pharaoh had already said, "Who is the LORD, that I should obey His voice?" (5:2). He was enslaving Israel and had ordered Hebrew baby boys killed (1:22). Then follow the wording plague by plague:</p>
  <div class="views">
    <div class="view"><b>Plagues 1–5: Pharaoh's own choice</b><span>His heart "grew hard" (7:22; 8:19; 9:7), or "he hardened his heart" (8:15, 32).</span></div>
    <div class="view"><b>Plague 6 onward: God's judgment</b><span>"The LORD hardened the heart of Pharaoh" (9:12; 10:20, 27; 11:10). Even then, Pharaoh "sinned yet more" and hardened himself again (9:34).</span></div>
  </div>
  <p>This is judicial hardening: God gives a person over to the path they insist on (Romans 1:24). God's purpose was never hidden: "the Egyptians shall know that I am the LORD" (7:5). He was also judging the gods of Egypt (12:12). Pharaoh was guilty, not a helpless victim.</p>`,
  differ:{views:[
    ["God's sovereignty emphasized","Many, following Paul in Romans 9:17–18, stress that God freely raised up Pharaoh to display His power, and that He has mercy on whom He wills."],
    ["Human responsibility emphasized","Others stress that Pharaoh hardened himself first and repeatedly, and that God's hardening was His just response to that settled rebellion."]],
    unity:"Scripture holds both truths together: God is sovereign, and people are accountable. Believers who weigh them differently still worship the same just and merciful God, and they can receive one another \"but not to disputes over doubtful things\" (Romans 14:1)."},
  verses:[{t:"When Pharaoh saw that there was relief, he hardened his heart and did not heed them.",r:"Exodus 8:15"},{t:"The LORD hardened the heart of Pharaoh; and he did not heed them.",r:"Exodus 9:12"}],
  timeline:[["c. 1526 BC","Pharaoh orders Hebrew baby boys killed; Moses is born"],["c. 1446 BC","Pharaoh refuses: \"Who is the LORD?\""],["c. 1446 BC","The ten plagues, the Passover and the Exodus"],["c. AD 57","Paul cites Pharaoh in Romans 9:17–18"]],
  why:"A heart grows hard one refusal at a time. \"Today, if you will hear His voice, do not harden your hearts\" (Hebrews 3:15).",
  sources:[["If God Hardened Pharaoh's Heart, Did God Cause the Evil?","BibleProject","https://bibleproject.com/articles/pharaohs-heart-grew-harder/"],["Why Did God Harden Pharaoh's Heart?","Crosswalk","https://www.crosswalk.com/faith/bible-study/why-did-god-harden-pharaohs-heart.html"],["Exodus 7–11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Exodus%207-11&version=NKJV"]]
},
{
  id:"animal-sacrifices", topic:"first", book:"Leviticus", year:-1444,
  q:"Why did God require animal sacrifices?",
  short:`Sacrifices taught that <mark>sin brings death</mark> and that God accepts a <mark>substitute</mark>. Every lamb pointed ahead to Jesus, "the Lamb of God who takes away the sin of the world" (John 1:29), whose one sacrifice ended the need for any other.`,
  tags:["sacrifice","blood","atonement","Leviticus","Passover","Hebrews"],places:["mount-sinai","jerusalem"],
  body:`<p>To modern readers the altar can seem harsh. But it shows what sin really costs and what God's mercy really gives:</p>
  <div class="views">
    <div class="view"><b>Sin is deadly serious</b><span>"The wages of sin is death" (Romans 6:23). Blood was the visible sign of a life given: "the life of the flesh is in the blood… it is the blood that makes atonement for the soul" (Leviticus 17:11).</span></div>
    <div class="view"><b>A substitute takes the place</b><span>From the animal skins God made in Eden (Genesis 3:21) to the ram in Isaac's place (Genesis 22:13) and the Passover lamb (Exodus 12), God provided a life in place of the sinner's.</span></div>
    <div class="view"><b>A shadow of something better</b><span>"It is not possible that the blood of bulls and goats could take away sins" (Hebrews 10:4). The offerings were repeated year after year, pointing to a final sacrifice still to come.</span></div>
    <div class="view"><b>Fulfilled in Christ</b><span>Jesus "offered one sacrifice for sins forever" (Hebrews 10:12). That's why Christians don't offer animals today.</span></div>
  </div>`,
  verses:[{t:"The life of the flesh is in the blood … for it is the blood that makes atonement for the soul.",r:"Leviticus 17:11"},{t:"Without shedding of blood there is no remission.",r:"Hebrews 9:22"}],
  timeline:[["c. 4004 BC","God clothes Adam and Eve with skins"],["c. 2066–2050 BC","God provides a ram in Isaac's place on Mount Moriah"],["c. 1446 BC","The Passover lamb in Egypt"],["c. 1445 BC","The sacrificial system is given at Sinai"],["AD 30","Christ's once-for-all sacrifice"],["AD 70","The temple is destroyed and the sacrifices end"]],
  why:"Every altar in the Old Testament is a signpost to the cross. The more seriously we take the cost of sin, the more precious the blood of Christ becomes.",
  sources:[["Why did God require animal sacrifices?","GotQuestions","https://www.gotquestions.org/animal-sacrifices.html"],["The Blood of the Lamb","Ligonier Ministries","https://learn.ligonier.org/articles/blood-lamb"],["Is the Shedding of Blood Necessary for Forgiveness?","Christian Research Institute","https://www.equip.org/articles/is-the-shedding-of-blood-necessary-for-forgiveness/"],["Hebrews 9–10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Hebrews%209-10&version=NKJV"]]
},
{
  id:"law-today", topic:"first", book:"Leviticus", year:-1445,
  q:"Why don't Christians keep all the Old Testament laws, like food laws?",
  short:`The Law was God's covenant with <mark>Israel at Sinai</mark>. Jesus came to <mark>fulfill</mark> it and began a new covenant. The sacrifices and purity laws pointed to Him. The moral heart of the Law, love for God and neighbor, still stands and is written on our hearts.`,
  tags:["Law","Leviticus","covenant","food laws","Jerusalem Council","new covenant"],places:["mount-sinai","jerusalem"],
  body:`<p>Leviticus can feel strange: shellfish, mixed fabrics, skin diseases. A helpful framework sorts the Law into three kinds:</p>
  <div class="views">
    <div class="view"><b>Moral law: still in force</b><span>Commands that reflect God's own character, like the Ten Commandments and "love your neighbor as yourself" (Leviticus 19:18). Jesus and the apostles repeat them.</span></div>
    <div class="view"><b>Ceremonial law: fulfilled in Christ</b><span>Sacrifices, priesthood, food and purity laws. Jesus declared all foods clean (Mark 7:19), Peter's vision confirmed it (Acts 10), and Christ's sacrifice completed the system (Hebrews 10).</span></div>
    <div class="view"><b>Civil law: for Israel's nation</b><span>Courts and penalties for ancient Israel as a nation under God. The justice behind them still teaches us, but the church is not a nation-state.</span></div>
  </div>
  <p>The apostles settled the question at the Jerusalem Council (Acts 15): Gentile believers didn't need circumcision or the whole Law of Moses. Instead, believers walk by the Spirit, who writes God's law on their hearts (Jeremiah 31:33; Galatians 5:16).</p>`,
  verses:[{t:"Do not think that I came to destroy the Law or the Prophets. I did not come to destroy but to fulfill.",r:"Matthew 5:17"},{t:"In that He says, “A new covenant,” He has made the first obsolete.",r:"Hebrews 8:13"}],
  timeline:[["c. 1445 BC","The Law is given at Sinai"],["c. 600 BC","Jeremiah promises a new covenant"],["AD 30","Jesus' death and resurrection; the temple veil is torn"],["c. AD 37","Peter's vision of clean and unclean animals (Acts 10)"],["AD 49","The Jerusalem Council"],["1646","The Westminster Confession sets out the three kinds of law"]],
  why:"Read Leviticus through Hebrews: every priest, feast and offering points to Jesus. We don't throw away the Old Testament. We read it with Christ at the center.",
  sources:[["Learning to Love Leviticus","Christianity Today (Christopher Wright)","https://christianitytoday.com/ct/2013/july-august/learning-to-love-leviticus.html"],["Does the Mosaic Law Still Apply to Christians?","The Gospel Coalition Canada","https://ca.thegospelcoalition.org/columns/detrinitate/does-the-mosaic-law-still-apply-to-christians/"],["What Do Christians Obey from the Old Testament?","9Marks","https://www.9marks.org/article/what-do-christians-obey-from-the-old-testament-and-why/"]]
},
{
  id:"canaanites", topic:"first", book:"Joshua", year:-1406,
  q:"Why did God command Israel to destroy the Canaanites?",
  short:`Scripture presents it as <mark>God's judgment</mark> on nations whose sin, including burning children as offerings, had ripened over four centuries of patience. It was limited to one land and one time, never a pattern for today, and <mark>anyone who turned to God, like Rahab, was spared</mark>.`,
  tags:["Canaanites","herem","Jericho","Rahab","judgment","mercy"],places:["jericho","ai","gibeon"],
  body:`<p>The Hebrew word is <i>herem</i>: something "devoted" to God, which in war meant "doomed by the LORD to destruction" (Joshua 6:17). Scripture gives the reasons plainly:</p>
  <div class="views">
    <div class="view"><b>Judgment after long patience</b><span>God told Abraham He would wait about 400 years, "for the iniquity of the Amorites is not yet complete" (Genesis 15:16). Leviticus 18 and Deuteronomy 12:31 name the sins, including child sacrifice. God warned that Israel would be judged the same way if it did the same (Leviticus 18:28), and it was, in the exile.</span></div>
    <div class="view"><b>Limited and unrepeatable</b><span>The command applied to particular peoples, in one land and one period, by God's direct word. It's no license for any later war, and the New Testament gives the church no such command.</span></div>
    <div class="view"><b>Mercy for all who turned</b><span>Rahab and her family were saved (Joshua 2; 6:25), and so were the Gibeonites (Joshua 9). Rahab became part of Jesus' family line (Matthew 1:5).</span></div>
    <div class="view"><b>Driving out, not just destroying</b><span>The repeated aim was to "drive out" the nations and end their idolatry (Exodus 23:28–30). Judges 1 shows many Canaanites still living there.</span></div>
  </div>
  <p><b>An objection answered.</b> "How can a loving God do this?" The same God who judged Canaan waited centuries for it to repent, rescued every Canaanite who turned to Him, and later sent His own Son to bear judgment for sinners from every nation. His justice and His love aren't opposites. They meet at the cross (Romans 3:26).</p>`,
  verses:[{t:"The iniquity of the Amorites is not yet complete.",r:"Genesis 15:16"},{t:"Because of the wickedness of these nations … the LORD your God drives them out from before you.",r:"Deuteronomy 9:5"}],
  timeline:[["c. 2081 BC","God tells Abraham the Amorites' sin is not yet full"],["c. 1445 BC","Leviticus 18 warns that the land \"vomits out its inhabitants\""],["c. 1406 BC","Jericho falls; Rahab and her family are spared"],["c. 1400 BC","The Gibeonites make peace and live"],["586 BC","Judah is exiled for the same sins"]],
  why:"Joshua shows that God is patient, that He is just, and that He saves anyone who turns to Him, even a Canaanite woman in Jericho.",
  sources:[["Destruction and Dispossession of the Canaanites in Joshua","Themelios (David M. Howard Jr.)","https://www.thegospelcoalition.org/themelios/article/destruction-and-dispossession-of-the-canaanites-in-the-book-of-joshua/"],["How Are We to Think About a God Who Commands Genocide?","Talbot Magazine, Biola","https://www.biola.edu/blogs/talbot-magazine/2017/yhwh-and-genocide"],["Why did God command the destruction of the Canaanites?","GotQuestions","https://gotquestions.org/Canaanites-extermination.html"],["Joshua 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Joshua%206&version=NKJV"]]
},
{
  id:"job-suffering", topic:"first", book:"Job", year:-2000,
  q:"Why does God allow good people to suffer, as He did with Job?",
  short:`Job never learns why he suffered, but he learns <mark>who God is</mark>. The book teaches that <mark>suffering isn't always punishment</mark>, and it calls us to trust God's wisdom when we can't see His reasons.`,
  tags:["Job","suffering","Satan","faith","trust","wisdom"],places:[],
  body:`<p>Job is "blameless and upright" (1:1). In one day he loses his children and his wealth, and then his health.</p>
  <div class="views">
    <div class="view"><b>The reader sees what Job can't</b><span>Chapters 1–2 show a scene in heaven: Satan claims Job serves God only for what he gets. Job never hears this conversation, but his faithfulness proves Satan wrong.</span></div>
    <div class="view"><b>The friends get it wrong</b><span>For 30 chapters they insist that suffering proves sin. God says they have "not spoken of Me what is right" (42:7).</span></div>
    <div class="view"><b>God answers with Himself</b><span>Out of the whirlwind (chapters 38–41), God shows Job the wonders of creation. Job's reply: "now my eye sees You" (42:5).</span></div>
    <div class="view"><b>The full answer comes in Christ</b><span>God doesn't stay distant from suffering. He enters it at the cross, and He promises a day with no more tears (Revelation 21:4). James holds up "the perseverance of Job" and "the end intended by the Lord" (James 5:11).</span></div>
  </div>`,
  verses:[{t:"The LORD gave, and the LORD has taken away; blessed be the name of the LORD.",r:"Job 1:21"},{t:"I have heard of You by the hearing of the ear, but now my eye sees You.",r:"Job 42:5"}],
  timeline:[["c. 2000 BC","Job's life in the land of Uz, in the era of the patriarchs"],["c. 1440 BC","Moses writes Job, according to ancient Jewish tradition"],["AD 30","Christ, the innocent sufferer, dies and rises"],["c. AD 46","James 5:11 points to Job's perseverance"]],
  why:"Job gives us honest words for pain. He laments, questions and wrestles, and he still speaks to God, never away from Him.",
  sources:[["Book of Job overview","BibleProject","https://bibleproject.com/guides/book-of-job/"],["Five Truths for Sufferers from the Book of Job","Themelios","https://www.thegospelcoalition.org/themelios/article/five-truths-for-sufferers-from-the-book-of-job/"],["Why Did God Let Job Suffer? (Christopher Ash)","Crossway","https://www.crossway.org/articles/podcast-why-did-god-let-job-suffer-christopher-ash/"]]
},
{
  id:"gospels-differ", topic:"first", book:"Matthew", year:30.6,
  q:"Why do the four Gospels tell some stories differently?",
  short:`They are <mark>four witnesses writing for four audiences</mark>. They agree completely on the core: Jesus' ministry, His trial under Pilate, the cross, the empty tomb and the risen Lord. Differences in detail are <mark>what honest eyewitness testimony looks like</mark>.`,
  tags:["Gospels","Matthew","Mark","Luke","John","harmony","eyewitness"],places:["bethlehem","nazareth","capernaum","jerusalem"],
  body:`<p>New readers notice that Matthew mentions two men freed from demons at Gadara while Mark and Luke mention one, that the lists of women at the tomb vary, and that the sign on the cross is worded four ways. Here's why:</p>
  <div class="views">
    <div class="view"><b>Mentioning one isn't saying "only one"</b><span>If there were two men, a writer who focuses on the one who spoke isn't wrong.</span></div>
    <div class="view"><b>Translation and summary</b><span>Jesus mostly spoke Aramaic, and the Gospels are written in Greek. The writers give the true sense of His words; they weren't making recordings.</span></div>
    <div class="view"><b>Different purposes</b><span>Matthew writes for Jewish readers, Mark for Romans, Luke for Theophilus "an orderly account," and John so readers "may believe" (20:31). Each one selects and arranges events to make his point.</span></div>
    <div class="view"><b>Independent witnesses</b><span>Identical accounts would suggest copying or collusion. Agreement on everything that matters, with variety in small details, is what real eyewitness testimony looks like.</span></div>
  </div>
  <p>Christians have harmonized the four since Tatian's <i>Diatessaron</i> (c. AD 170) and Augustine's <i>Harmony of the Gospels</i> (c. AD 400). Read side by side, the Gospels fill in each other's details.</p>`,
  verses:[{t:"It seemed good to me also … to write to you an orderly account.",r:"Luke 1:3"},{t:"These are written that you may believe that Jesus is the Christ, the Son of God.",r:"John 20:31"}],
  timeline:[["AD 30","Jesus' death and resurrection"],["c. AD 55–60","Matthew and Mark written"],["c. AD 60","Luke investigates and writes"],["c. AD 90","John writes his Gospel"],["c. AD 170","Tatian's Diatessaron combines the four"],["c. AD 400","Augustine's Harmony of the Gospels"]],
  why:"Four portraits show more of Jesus than one could. Each one fills in what the others leave out.",
  sources:[["Harmony of the Gospels","The Gospel Coalition","https://www.thegospelcoalition.org/essay/harmony-of-the-gospels/"],["How Should We Think About Apparent Contradictions in the Gospels?","Crossway","https://crossway.org/articles/how-should-we-think-about-apparent-contradictions-in-the-gospels/"],["4 Reasons the Gospels \"Disagree\"","Zondervan Academic","https://zondervanacademic.com/blog/bible-contradictions-explained"]]
},
{
  id:"trinity", topic:"first", book:"Matthew", year:27,
  q:"What is the Trinity?",
  short:`The Bible teaches that there is <mark>one God</mark>, who exists eternally as <mark>three persons</mark>: the Father, the Son and the Holy Spirit. Each is fully God, and they are not three gods. The word "Trinity" isn't in the Bible, but the truth it names runs all through it.`,
  tags:["Trinity","Father","Son","Holy Spirit","God","baptism of Jesus"],places:["jordan-river"],
  body:`<p>The Trinity is a mystery, but it isn't a contradiction. It rests on three plain teachings of Scripture held together:</p>
  <div class="views">
    <div class="view"><b>There is one God</b><span>"Hear, O Israel: The LORD our God, the LORD is one!" (Deuteronomy 6:4; see also Isaiah 45:5; 1 Corinthians 8:4).</span></div>
    <div class="view"><b>The Father, the Son and the Spirit are each God</b><span>The Father is God (1 Corinthians 8:6). The Son: "the Word was God" (John 1:1); Thomas called Him "my Lord and my God" (John 20:28). The Spirit: lying to the Spirit is lying "to God" (Acts 5:3–4).</span></div>
    <div class="view"><b>The three are distinct persons</b><span>At Jesus' baptism the Son is in the water, the Spirit descends like a dove, and the Father speaks from heaven (Matthew 3:16–17). Jesus sends His disciples to baptize "in the name (singular) of the Father and of the Son and of the Holy Spirit" (Matthew 28:19).</span></div>
  </div>
  <p>Hints appear in the Old Testament ("Let <i>Us</i> make man," Genesis 1:26), and the full picture comes in the New. The church put this teaching into words at Nicaea (325) and Constantinople (381) to guard it against errors. No analogy captures it perfectly, and that's what we should expect of the infinite God.</p>`,
  verses:[{t:"Hear, O Israel: The LORD our God, the LORD is one.",r:"Deuteronomy 6:4"},{t:"The grace of the Lord Jesus Christ, and the love of God, and the communion of the Holy Spirit be with you all.",r:"2 Corinthians 13:14"}],
  timeline:[["c. 4004 BC","\"Let Us make man in Our image\" (Genesis 1:26)"],["c. AD 27","Jesus' baptism: the Father speaks, the Spirit descends"],["c. AD 30","The Great Commission: baptize in the one name of the Father, Son and Spirit"],["AD 325","The Council of Nicaea affirms the Son is fully God"],["AD 381","The Council of Constantinople affirms the deity of the Spirit"]],
  why:"God is love because He has always been a relationship: the Father loving the Son in the Spirit. Salvation brings us into that love (John 17:23–26).",
  sources:[["The Trinity","Ligonier Ministries","https://learn.ligonier.org/guides/the-trinity"],["What does the Bible teach about the Trinity?","GotQuestions","https://gotquestions.org/Trinity-Bible.html"],["What Is the Trinity?","Bible Gateway","https://www.biblegateway.com/learn/topics-themes/explainers/what-is-trinity/"]]
},
{
  id:"why-jesus-died", topic:"first", book:"Matthew", year:30,
  q:"Why did Jesus have to die?",
  short:`Because <mark>sin separates us from a holy God</mark> and earns death, and we couldn't pay that debt ourselves. Jesus, the sinless Son of God, <mark>died in our place</mark>, bearing the penalty we deserved, so that we could be forgiven and made right with God.`,
  tags:["cross","atonement","substitution","gospel","sin","resurrection"],places:["jerusalem","golgotha","gethsemane"],
  body:`<p>The cross was not an accident or a tragedy outside God's plan. Jesus said He came "to give His life a ransom for many" (Mark 10:45). Scripture explains why:</p>
  <div class="views">
    <div class="view"><b>Our problem: sin</b><span>"All have sinned and fall short of the glory of God" (Romans 3:23), and "the wages of sin is death" (6:23). A just God can't simply overlook evil.</span></div>
    <div class="view"><b>God's answer: a substitute</b><span>"He was wounded for our transgressions… the LORD has laid on Him the iniquity of us all" (Isaiah 53:5–6). "He made Him who knew no sin to be sin for us, that we might become the righteousness of God in Him" (2 Corinthians 5:21).</span></div>
    <div class="view"><b>Justice and mercy meet</b><span>At the cross God is "just and the justifier of the one who has faith in Jesus" (Romans 3:26). Sin is punished, and sinners are pardoned.</span></div>
    <div class="view"><b>Victory over death</b><span>Jesus rose on the third day, defeating sin, death and Satan (1 Corinthians 15:3–4, 54–57; Colossians 2:15).</span></div>
  </div>`,
  verses:[{t:"For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.",r:"John 3:16"},{t:"He was wounded for our transgressions, He was bruised for our iniquities.",r:"Isaiah 53:5"}],
  timeline:[["c. 4004 BC","The first promise of a Redeemer who crushes the serpent (Genesis 3:15)"],["c. 1446 BC","The Passover lamb's blood saves Israel"],["c. 700 BC","Isaiah foretells the suffering Servant (Isaiah 53)"],["AD 30","Jesus is crucified under Pontius Pilate"],["AD 30, the third day","Jesus rises from the dead"]],
  why:"The cross shows both how serious our sin is and how great God's love is. \"While we were still sinners, Christ died for us\" (Romans 5:8).",
  sources:[["The Death of Christ","The Gospel Coalition","https://thegospelcoalition.org/essay/the-death-of-christ"],["Penal Substitutionary Atonement","Ligonier (Simply Put)","https://learn.ligonier.org/podcasts/simply-put/penal-substitutionary-atonement"],["Isaiah 53 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Isaiah%2053&version=NKJV"]]
},
{
  id:"only-way", topic:"first", book:"John", year:30.1,
  q:"Is Jesus really the only way to God?",
  short:`Yes. Jesus said, <mark>"No one comes to the Father except through Me"</mark> (John 14:6), and the apostles preached that there is <mark>"no other name under heaven"</mark> by which we must be saved (Acts 4:12). It isn't arrogance; it's the claim of the One who rose from the dead.`,
  tags:["salvation","exclusivity","John 14:6","Acts 4:12","gospel","mediator"],places:["jerusalem"],
  body:`<p>The claim comes from Jesus Himself, not from the church:</p>
  <div class="views">
    <div class="view"><b>Jesus' own words</b><span>"I am the way, the truth, and the life. No one comes to the Father except through Me" (John 14:6).</span></div>
    <div class="view"><b>The apostles' preaching</b><span>"Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved" (Acts 4:12). "There is one God and one Mediator between God and men, the Man Christ Jesus" (1 Timothy 2:5).</span></div>
    <div class="view"><b>Why only one way?</b><span>Every other path depends on human effort, and no amount of effort can erase sin. Only Jesus lived a sinless life, died for sinners and rose again. If there were another way to be saved, the cross wouldn't have been necessary (Galatians 2:21).</span></div>
    <div class="view"><b>A wide-open door</b><span>The way is narrow, but it's open to everyone: "whoever calls on the name of the LORD shall be saved" (Romans 10:13), from every tribe and nation (Revelation 7:9).</span></div>
  </div>
  <p>As R.C. Sproul observed, if Jesus were lying when He said He is the only way, He couldn't be a way at all.</p>`,
  verses:[{t:"I am the way, the truth, and the life. No one comes to the Father except through Me.",r:"John 14:6"},{t:"There is no other name under heaven given among men by which we must be saved.",r:"Acts 4:12"}],
  timeline:[["c. AD 30","Jesus says \"I am the way\" in the upper room (John 14)"],["c. AD 30","Peter declares \"no other name\" before the Sanhedrin (Acts 4)"],["c. AD 63","Paul writes of the \"one Mediator\" (1 Timothy 2:5)"]],
  why:"Because there is only one way, the gospel is urgent. And because the way is open to all, it's good news worth sharing with everyone.",
  sources:[["No Other Name (sermon)","R.C. Sproul, Ligonier","https://learn.ligonier.org/sermons/no-other-name"],["Is Jesus the Only Way to Be Saved?","Desiring God","https://www.desiringgod.org/interviews/is-jesus-the-only-way-to-be-saved"],["One Way of Salvation","Ligonier","https://learn.ligonier.org/devotionals/one-way-of-salvation"]]
},
{
  id:"saved-before-jesus", topic:"first", book:"Genesis", year:-2081,
  q:"How were people saved before Jesus came?",
  short:`The same way we are: <mark>by grace, through faith</mark> in God's promise. Abraham "believed in the LORD, and He accounted it to him for righteousness" (Genesis 15:6). Old Testament believers looked <mark>forward</mark> to the Redeemer; we look <mark>back</mark> to Him.`,
  tags:["salvation","faith","Abraham","Hebrews 11","grace","Old Testament"],places:["ur","haran","hebron"],
  body:`<p>Some assume people in the Old Testament were saved by keeping the Law. Paul says otherwise:</p>
  <div class="views">
    <div class="view"><b>Abraham was saved by faith</b><span>He was declared righteous in Genesis 15, more than 400 years before the Law was given (Romans 4:1–3; Galatians 3:17).</span></div>
    <div class="view"><b>David was saved by grace</b><span>"Blessed is the man to whom the LORD shall not impute sin" (Psalm 32:2; Romans 4:6–8).</span></div>
    <div class="view"><b>Sacrifices pointed ahead</b><span>The offerings never took away sin themselves (Hebrews 10:4). They expressed faith in God's coming provision. Christ's death covered "sins that were previously committed" (Romans 3:25).</span></div>
    <div class="view"><b>The hall of faith</b><span>Hebrews 11 commends Abel, Enoch, Noah, Abraham, Moses and Rahab: "by faith." They "died in faith, not having received the promises, but having seen them afar off" (11:13).</span></div>
  </div>
  <p>Jesus said, "Abraham rejoiced to see My day, and he saw it and was glad" (John 8:56).</p>`,
  verses:[{t:"He believed in the LORD, and He accounted it to him for righteousness.",r:"Genesis 15:6"},{t:"Without faith it is impossible to please Him.",r:"Hebrews 11:6"}],
  timeline:[["c. 2091 BC","Abram leaves Haran in faith"],["c. 2081 BC","God counts Abram's faith as righteousness (Genesis 15:6)"],["c. 1445 BC","The Law is given, 430 years after the promise (Galatians 3:17)"],["AD 30","Christ's death covers sins past and future"],["c. AD 57","Paul explains Abraham's faith in Romans 4"]],
  why:"God has only ever had one way of salvation, and it has always been grace. The whole Bible is one story pointing to one Savior.",
  sources:[["How were people saved in the Old Testament?","GotQuestions","https://gotquestions.org/Old-Testament-salvation.html"],["How were people saved in the Old Testament?","Ligonier","https://www.ligonier.org/learn/qas/how-were-people-saved-in-the-old-testament"],["How Were People Saved Before Jesus Came?","Answers in Genesis","https://answersingenesis.org/gospel/salvation/how-were-people-saved-before-jesus-came-in-the-flesh/"]]
},
{
  id:"who-wrote-hebrews", topic:"first", book:"Hebrews", year:67,
  q:"Who wrote the book of Hebrews?",
  short:`No one knows for sure. Many in the early church credited <mark>Paul</mark>; others suggested <mark>Barnabas, Apollos or Luke</mark>. As the church father Origen put it, "who wrote the epistle, God only knows." Its authority never depended on knowing the human writer.`,
  tags:["Hebrews","authorship","Paul","Apollos","Barnabas","canon"],places:["rome","jerusalem"],
  body:`<p>Hebrews is the only New Testament letter that doesn't name its writer. The clues: he knew Timothy (13:23), wrote polished Greek, knew the Old Testament priesthood thoroughly, and heard the gospel from those who heard Jesus (2:3).</p>`,
  differ:{views:[
    ["Paul","Long held in the East and, after Augustine, in the West. For 1,500 years most Christians believed Paul wrote it. Clement of Alexandria suggested Paul wrote it in Hebrew and Luke translated it."],
    ["Barnabas","Suggested by Tertullian. Barnabas was a Levite (Acts 4:36), which fits the book's focus on the priesthood, and Hebrews calls itself a \"word of exhortation\" (13:22) from the \"Son of Encouragement.\""],
    ["Apollos","Martin Luther's suggestion. Apollos was \"an eloquent man and mighty in the Scriptures\" from Alexandria (Acts 18:24)."],
    ["Luke or Clement","Mentioned by Origen as possibilities."]],
    unity:"Believers have disagreed about the writer for 1,800 years and agreed on the book. The church received Hebrews as Scripture because it carries the apostolic message about Christ, our great High Priest. However the question of authorship is answered, the Author behind it is the Holy Spirit (Hebrews 3:7). So we welcome one another without disputes over doubtful things (Romans 14:1), one in Christ as He prayed (John 17:21)."},
  verses:[{t:"God, who at various times and in various ways spoke in time past to the fathers by the prophets, has in these last days spoken to us by His Son.",r:"Hebrews 1:1–2"},{t:"Jesus Christ is the same yesterday, today, and forever.",r:"Hebrews 13:8"}],
  timeline:[["c. AD 60s","Hebrews written, before the temple's fall in AD 70"],["c. AD 95","Clement of Rome quotes Hebrews"],["c. AD 200","Tertullian names Barnabas; Clement of Alexandria names Paul"],["c. AD 240","Origen: \"God only knows\""],["1520s","Luther proposes Apollos"]],
  why:"Hebrews shows that Jesus is better than the angels, Moses, the priests and the sacrifices. That message matters far more than the name of the writer.",
  sources:[["Who Wrote Hebrews?","Desiring God","https://www.desiringgod.org/articles/who-wrote-hebrews"],["Who Wrote the Book of Hebrews?","Bible Gateway Blog","https://www.biblegateway.com/blog/?p=67617"],["Who Wrote Hebrews?","Thomas Schreiner, Logos","https://www.logos.com/grow/who-wrote-hebrews/"]]
}
];

/* From Eden to Eternity: question cards (part 2: the Holy Spirit, end times, reliability of Scripture). Same fields as qa.js. */
window.QA2 = [
{
  id:"who-is-holy-spirit", topic:"spirit", book:"John", year:30.05,
  q:"Who is the Holy Spirit?",
  short:`The Holy Spirit is <mark>God</mark>, the third person of the Trinity, not an impersonal force. He <mark>speaks, teaches, guides and can be grieved</mark>. Jesus called Him "another Helper" who would live in every believer.`,
  tags:["Holy Spirit","Trinity","Helper","Comforter","personhood","deity"],places:["jerusalem"],
  body:`<div class="views">
    <div class="view"><b>He is a person</b><span>He teaches (John 14:26), guides (16:13), speaks (Acts 13:2), intercedes (Romans 8:26), distributes gifts "as He wills" (1 Corinthians 12:11), and can be grieved (Ephesians 4:30). A force can't do those things.</span></div>
    <div class="view"><b>He is God</b><span>Peter told Ananias that lying to the Holy Spirit was lying "to God" (Acts 5:3–4). The Spirit is eternal (Hebrews 9:14), all-knowing (1 Corinthians 2:10), and everywhere present (Psalm 139:7).</span></div>
    <div class="view"><b>His work</b><span>He convicts the world of sin (John 16:8), gives new birth (John 3:5–6), lives in believers (1 Corinthians 6:19), produces fruit (Galatians 5:22–23), empowers witness (Acts 1:8), and always points to Jesus (John 15:26).</span></div>
  </div>
  <p>Jesus said it was better for His disciples that He go away, so the Helper could come (John 16:7). On the day of Pentecost the Spirit was poured out, and the church was born.</p>`,
  verses:[{t:"I will pray the Father, and He will give you another Helper, that He may abide with you forever.",r:"John 14:16"},{t:"Do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption.",r:"Ephesians 4:30"}],
  timeline:[["c. 4004 BC","The Spirit hovers over the waters at creation (Genesis 1:2)"],["c. AD 27","The Spirit descends on Jesus at His baptism"],["AD 30","Jesus promises the Helper in the upper room (John 14–16)"],["AD 30","Pentecost: the Spirit is poured out (Acts 2)"],["AD 381","The Nicene Creed confesses \"the Lord and Giver of life\""]],
  why:"The Christian life isn't lived in our own strength. The same Spirit who raised Jesus from the dead lives in every believer (Romans 8:11).",
  sources:[["Who Is the Holy Spirit?","Ligonier Ministries","https://learn.ligonier.org/articles/who-is-the-holy-spirit"],["Who Is the Holy Spirit?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/Comm/stewart_don/faq/the-identity-of-the-holy-spirit/04-who-is-the-holy-spirit.cfm"],["John 14–16 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%2014-16&version=NKJV"]]
},
{
  id:"baptism-holy-spirit", topic:"spirit", book:"Acts", year:30.15,
  q:"What is the baptism in the Holy Spirit?",
  short:`Jesus promised His followers would be <mark>"baptized with the Holy Spirit"</mark> and receive <mark>power to be His witnesses</mark> (Acts 1:5, 8). Pentecostal and charismatic churches teach that this is an empowering experience <mark>distinct from salvation</mark>. They differ on whether speaking in tongues is its necessary first sign.`,
  tags:["baptism in the Spirit","Pentecost","tongues","power","Acts","Foursquare","Calvary Chapel"],places:["jerusalem","samaria","caesarea","ephesus"],
  body:`<p>In Acts, believers repeatedly receive an empowering of the Spirit: at Pentecost (Acts 2), in Samaria (8:14–17), at Cornelius' house in Caesarea (10:44–46), and in Ephesus (19:1–7). In Samaria and Ephesus, it came after people had believed. Its purpose is power for witness and service (Acts 1:8).</p>`,
  differ:{views:[
    ["Tongues as the initial evidence","Foursquare's Declaration of Faith, like the Assemblies of God, teaches that the baptism with the Holy Spirit is received after salvation, and that speaking in tongues is its initial sign, following the pattern of Acts 2, 10 and 19."],
    ["Empowerment without a required sign","Calvary Chapel also teaches an empowering experience distinct from conversion, but doesn't require tongues as its evidence. Chuck Smith pointed to love, the fruit of the Spirit, as the surer mark."],
    ["Received at conversion","Many other evangelicals hold that every believer is baptized by the Spirit into Christ's body at conversion (1 Corinthians 12:13), and they speak of later experiences as being \"filled\" with the Spirit (Ephesians 5:18)."]],
    unity:"All three agree on what matters most: every believer needs the Spirit's power, and we should earnestly seek to be filled. Chuck Smith put it this way: we can agree to disagree and still keep a spirit of unity and love. \"There is one body and one Spirit… one Lord, one faith, one baptism\" (Ephesians 4:4–5)."},
  verses:[{t:"You shall receive power when the Holy Spirit has come upon you; and you shall be witnesses to Me.",r:"Acts 1:8"},{t:"They were all filled with the Holy Spirit and began to speak with other tongues, as the Spirit gave them utterance.",r:"Acts 2:4"}],
  timeline:[["c. AD 27","John the Baptist: \"He will baptize you with the Holy Spirit\""],["AD 30","Pentecost in Jerusalem (Acts 2)"],["c. AD 35","Samaritan believers receive the Spirit (Acts 8)"],["c. AD 40","Cornelius' household in Caesarea (Acts 10)"],["c. AD 53","Disciples in Ephesus (Acts 19)"],["1906","The Azusa Street revival"],["1923","The Foursquare Church is founded"],["1965","Calvary Chapel Costa Mesa begins"]],
  why:"Jesus didn't send His church out powerless. Whatever we call it, every believer is invited to ask: \"how much more will your heavenly Father give the Holy Spirit to those who ask Him!\" (Luke 11:13).",
  sources:[["Declaration of Faith","The Foursquare Church","https://resources.foursquare.org/wp-content/uploads/sites/2/2024/08/Statement-of-Faith-ENG.pdf"],["Calvary Chapel Distinctives, Part 1","Calvary Chapel Magazine","https://www.calvarychapelmagazine.org/calvary-chapel-distinctives-part-1-r"],["Striking the Balance","Chuck Smith, Calvary Chapel Magazine","https://calvarychapelmagazine.org/articles/striking-the-balance-part-1"],["Acts 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%202&version=NKJV"]]
},
{
  id:"tongues-today", topic:"spirit", book:"1 Corinthians", year:55,
  q:"Is speaking in tongues for today?",
  short:`Scripture gives no date when the gifts would end, and Paul says plainly, <mark>"do not forbid to speak with tongues"</mark> (1 Corinthians 14:39). He also gives careful rules: in church, tongues need <mark>interpretation</mark>, and everything must be done "decently and in order."`,
  tags:["tongues","spiritual gifts","1 Corinthians 14","interpretation","prayer language","continuation"],places:["corinth","jerusalem"],
  body:`<p>Tongues appear in Acts as known languages (Acts 2) and in 1 Corinthians 12–14 as a gift used in prayer and worship. Paul's teaching:</p>
  <div class="views">
    <div class="view"><b>A real gift of the Spirit</b><span>Listed among the Spirit's gifts (1 Corinthians 12:10). "I wish you all spoke with tongues" (14:5); "I thank my God I speak with tongues more than you all" (14:18).</span></div>
    <div class="view"><b>Speaking to God</b><span>"He who speaks in a tongue does not speak to men but to God" (14:2), and it builds up the person praying (14:4).</span></div>
    <div class="view"><b>Order in the church</b><span>In public, two or three at most, one at a time, and only with interpretation (14:27–28), because the goal is to build up the church (14:12).</span></div>
    <div class="view"><b>Love is greater</b><span>Without love, tongues are just "sounding brass" (13:1).</span></div>
  </div>`,
  differ:{views:[
    ["Continuationist (Foursquare, Calvary Chapel and others)","The gifts continue until Christ returns, when \"that which is perfect\" comes (13:10). Paul's rules regulate the gift; they don't end it."],
    ["Cessationist","Some godly believers hold that the sign gifts ceased with the apostles once Scripture was complete, and that much of what's called tongues today differs from the New Testament gift."]],
    unity:"Paul wrote these chapters to a divided church, and he put 1 Corinthians 13 (\"the greatest of these is love\") right in the middle of them. The gifts were given to build up the body, never to divide it. Believers on both sides can honor Christ by \"endeavoring to keep the unity of the Spirit in the bond of peace\" (Ephesians 4:3)."},
  verses:[{t:"Therefore, brethren, desire earnestly to prophesy, and do not forbid to speak with tongues. Let all things be done decently and in order.",r:"1 Corinthians 14:39–40"},{t:"Though I speak with the tongues of men and of angels, but have not love, I have become sounding brass or a clanging cymbal.",r:"1 Corinthians 13:1"}],
  timeline:[["AD 30","Pentecost: the apostles speak in languages they never learned"],["c. AD 55","Paul writes 1 Corinthians 12–14"],["1906","The Azusa Street revival"],["1960s–70s","The charismatic renewal and the Jesus Movement"]],
  why:"Seek the gifts, and seek love more. The test of any gift is whether it builds up the church and glorifies Jesus.",
  sources:[["Arguments that the gift of tongues has not ceased","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/Comm/stewart_don/faq/speaking-in-tongues/04-what-are-the-arguments-that-the-gift-of-tongues-has-not-ceased-but-is-still-to-be-used.cfm"],["Charisma, not charismania","CalvaryChapel.com","https://calvarychapel.com/?p=36644"],["Using Tongues and Prophecy in Worship","Ligonier","https://learn.ligonier.org/devotionals/using-tongues-and-prophecy-in-worship"],["1 Corinthians 14 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Corinthians%2014&version=NKJV"]]
},
{
  id:"prophecy-today", topic:"spirit", book:"1 Thessalonians", year:51,
  q:"What is prophecy today, and how do we test it?",
  short:`New Testament prophecy is the Spirit prompting a believer to speak for <mark>"edification and exhortation and comfort"</mark> (1 Corinthians 14:3). Scripture commands both: <mark>"Do not despise prophecies. Test all things; hold fast what is good"</mark> (1 Thessalonians 5:20–21).`,
  tags:["prophecy","discernment","testing","spiritual gifts","Scripture","order"],places:["thessalonica","corinth"],
  body:`<p>Prophecy today never adds to Scripture, which is complete (Jude 3; Revelation 22:18). Every prophetic word must be weighed (1 Corinthians 14:29). Scripture gives the tests:</p>
  <div class="views">
    <div class="view"><b>Does it agree with Scripture?</b><span>Any word that contradicts the written Word is false, even if it comes from "an angel from heaven" (Galatians 1:8).</span></div>
    <div class="view"><b>Does it exalt Jesus?</b><span>"The testimony of Jesus is the spirit of prophecy" (Revelation 19:10). The Spirit confesses that Jesus Christ has come in the flesh (1 John 4:1–3).</span></div>
    <div class="view"><b>Does it build up?</b><span>True prophecy strengthens, encourages and comforts (1 Corinthians 14:3). It doesn't manipulate, frighten or divide.</span></div>
    <div class="view"><b>Does it come true, with good fruit?</b><span>"By their fruits you will know them" (Matthew 7:20). A prediction that fails wasn't from the Lord (Deuteronomy 18:22).</span></div>
    <div class="view"><b>Is it weighed by others?</b><span>"Let two or three prophets speak, and let the others judge" (1 Corinthians 14:29), with humility and accountability to church leadership.</span></div>
  </div>`,
  verses:[{t:"Do not quench the Spirit. Do not despise prophecies. Test all things; hold fast what is good.",r:"1 Thessalonians 5:19–21"},{t:"He who prophesies speaks edification and exhortation and comfort to men.",r:"1 Corinthians 14:3"}],
  timeline:[["c. 1406 BC","Moses gives the test of a true prophet (Deuteronomy 18)"],["AD 30","Peter: \"your sons and your daughters shall prophesy\" (Acts 2:17)"],["c. AD 51","Paul: \"test all things\" (1 Thessalonians 5)"],["c. AD 55","Paul's rules for prophecy in church (1 Corinthians 14)"],["c. AD 90","John: \"test the spirits\" (1 John 4:1)"]],
  why:"Two errors are possible: despising what God is saying, and believing everything anyone says. The Bible's way is open hearts with Bibles open.",
  sources:[["How can modern prophetic utterances be tested?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/Comm/stewart_don/faq/the-various-gifts-of-the-holy-spirit/13-if-there-are-modern-day-prophetic-utterances-then-how-can-they-be-tested.cfm"],["10 Things You Should Know about Judging Prophetic Words","Sam Storms","https://www.samstorms.org/enjoying-god-blog/post/10-things-you-should-know-about-judging-prophetic-words"],["Prophecies and Discernment","Ligonier","https://learn.ligonier.org/devotionals/prophecies-and-discernment"]]
},
{
  id:"spiritual-gifts", topic:"spirit", book:"1 Corinthians", year:55.1,
  q:"What are the spiritual gifts for?",
  short:`The Spirit gives every believer gifts <mark>"for the profit of all"</mark> (1 Corinthians 12:7): to <mark>build up the church</mark>, serve others and glorify God. No gift makes anyone more spiritual, and no gift works without love.`,
  tags:["spiritual gifts","body of Christ","service","love","edification","1 Corinthians 12"],places:["corinth","rome","ephesus"],
  body:`<p>The New Testament lists gifts in four places: 1 Corinthians 12, Romans 12, Ephesians 4 and 1 Peter 4. They range from the miraculous (healings, miracles, prophecy, tongues) to the everyday (serving, teaching, giving, leading, mercy).</p>
  <div class="views">
    <div class="view"><b>Every believer has a gift</b><span>"The manifestation of the Spirit is given to each one" (1 Corinthians 12:7), "distributing to each one individually as He wills" (12:11).</span></div>
    <div class="view"><b>One body, many parts</b><span>The eye can't say to the hand, "I have no need of you" (12:21). Every member matters, especially the ones who seem weaker (12:22).</span></div>
    <div class="view"><b>To build up the church</b><span>"Let it be for the edification of the church that you seek to excel" (14:12). The gifts equip "the saints for the work of ministry… till we all come to the unity of the faith" (Ephesians 4:12–13).</span></div>
    <div class="view"><b>Governed by love</b><span>Paul places the love chapter (1 Corinthians 13) between the chapters on gifts. Gifts without love profit nothing (13:2–3).</span></div>
  </div>`,
  verses:[{t:"The manifestation of the Spirit is given to each one for the profit of all.",r:"1 Corinthians 12:7"},{t:"As each one has received a gift, minister it to one another, as good stewards of the manifold grace of God.",r:"1 Peter 4:10"}],
  timeline:[["AD 30","The Spirit is poured out at Pentecost"],["c. AD 55","1 Corinthians 12–14"],["c. AD 57","Romans 12"],["c. AD 61","Ephesians 4"],["c. AD 64","1 Peter 4"]],
  why:"Your gift isn't for you. It's God's grace passing through you to someone else. Ask: who could be built up by what God has given me?",
  sources:[["What is the purpose of spiritual gifts?","GotQuestions","https://www.gotquestions.org/purpose-of-spiritual-gifts.html"],["What is the purpose of spiritual gifts?","Don Stewart, Blue Letter Bible","https://blueletterbible.org/Comm/stewart_don/faq/introduction-to-the-gifts-of-the-holy-spirit/11-what-is-the-purpose-of-spiritual-gifts.cfm"],["1 Corinthians 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Corinthians%2012&version=NKJV"]]
},
{
  id:"healing-today", topic:"spirit", book:"James", year:46,
  q:"Does God still heal today?",
  short:`Yes. God is <mark>"the LORD who heals you"</mark> (Exodus 15:26), Jesus "is the same yesterday, today, and forever" (Hebrews 13:8), and James tells the sick to <mark>call the elders to pray and anoint with oil</mark>. God heals in His wisdom and timing, and every believer's final healing is the resurrection.`,
  tags:["healing","James 5","prayer","anointing","faith","Foursquare"],places:["jerusalem","lystra"],
  body:`<p>"Jesus Christ the Healer" is one of the four parts of the Foursquare Gospel, and Christians across the church pray for the sick with expectation.</p>
  <div class="views">
    <div class="view"><b>God's character</b><span>"I am the LORD who heals you" (Exodus 15:26). "Bless the LORD, O my soul… who heals all your diseases" (Psalm 103:2–3).</span></div>
    <div class="view"><b>Jesus' ministry</b><span>He healed "all kinds of sickness and all kinds of disease among the people" (Matthew 4:23), and He sent His disciples to do the same (Luke 9:1–2).</span></div>
    <div class="view"><b>The church's practice</b><span>"Is anyone among you sick? Let him call for the elders… and the prayer of faith will save the sick" (James 5:14–15). The Spirit gives "gifts of healings" (1 Corinthians 12:9).</span></div>
    <div class="view"><b>Trusting God when healing doesn't come</b><span>Paul left Trophimus sick (2 Timothy 4:20) and told Timothy to take some wine for his stomach (1 Timothy 5:23), and Paul's own "thorn" remained (2 Corinthians 12:7–9). God also heals through doctors and medicine; Luke was "the beloved physician" (Colossians 4:14).</span></div>
  </div>`,
  verses:[{t:"Is anyone among you sick? Let him call for the elders of the church, and let them pray over him, anointing him with oil in the name of the Lord.",r:"James 5:14"},{t:"Jesus Christ is the same yesterday, today, and forever.",r:"Hebrews 13:8"}],
  timeline:[["c. 1446 BC","\"I am the LORD who heals you\" at Marah (Exodus 15:26)"],["c. AD 27–30","Jesus heals throughout Galilee and Judea"],["c. AD 30","A lame man is healed at the temple gate (Acts 3)"],["c. AD 46","James writes about praying for the sick"],["1923","Foursquare proclaims Jesus as Savior, Baptizer, Healer and Coming King"]],
  why:"Pray boldly for healing, and trust God fully with the answer. His grace is sufficient either way (2 Corinthians 12:9).",
  sources:[["Should a person who is sick seek supernatural healing?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/Comm/stewart_don/faq/divine-reading/17-should-a-person-who-is-sick-seek-to-supernatural-healing.cfm"],["Declaration of Faith: Divine Healing","The Foursquare Church","https://resources.foursquare.org/wp-content/uploads/sites/2/2024/08/Statement-of-Faith-ENG.pdf"],["James 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=James%205&version=NKJV"]]
},
{
  id:"rapture", topic:"end", book:"1 Thessalonians", year:51.2,
  q:"What is the rapture?",
  short:`It's the moment Jesus comes for His church: the <mark>dead in Christ rise first</mark>, and believers who are alive are <mark>"caught up"</mark> to meet Him in the air. "Rapture" comes from the Latin translation of the Greek word <i>harpazo</i>, "to snatch away."`,
  tags:["rapture","second coming","resurrection","1 Thessalonians 4","harpazo","blessed hope"],places:["thessalonica","corinth"],
  body:`<p>The Thessalonian believers grieved that some of their number had died before Jesus returned. Paul comforted them with this:</p>
  <div class="views">
    <div class="view"><b>The Lord Himself descends</b><span>"With a shout, with the voice of an archangel, and with the trumpet of God" (1 Thessalonians 4:16).</span></div>
    <div class="view"><b>The dead rise first</b><span>Believers who have died are raised with new, incorruptible bodies (1 Corinthians 15:52).</span></div>
    <div class="view"><b>The living are caught up</b><span>"Caught up together with them in the clouds to meet the Lord in the air" (4:17), changed "in a moment, in the twinkling of an eye" (1 Corinthians 15:51–52).</span></div>
    <div class="view"><b>Forever with the Lord</b><span>"And thus we shall always be with the Lord. Therefore comfort one another with these words" (4:17–18).</span></div>
  </div>
  <p>Jesus also promised, "I will come again and receive you to Myself; that where I am, there you may be also" (John 14:3).</p>`,
  verses:[{t:"We who are alive and remain shall be caught up together with them in the clouds to meet the Lord in the air.",r:"1 Thessalonians 4:17"},{t:"I will come again and receive you to Myself.",r:"John 14:3"}],
  timeline:[["AD 30","Jesus promises to come again (John 14:3)"],["AD 30","The angels at the ascension: \"this same Jesus… will so come\" (Acts 1:11)"],["c. AD 51","Paul writes 1 Thessalonians 4"],["c. AD 55","Paul: \"we shall all be changed\" (1 Corinthians 15)"],["Future","The Lord descends; the dead in Christ rise"]],
  why:"The rapture is meant to bring comfort and readiness, not fear: \"looking for the blessed hope\" (Titus 2:13).",
  sources:[["What does it mean that we will meet the Lord in the air?","GotQuestions","https://www.gotquestions.org/meet-the-Lord-in-the-air.html"],["What Is the Rapture?","Ligonier","https://learn.ligonier.org/articles/what-is-the-rapture"],["1 Thessalonians 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Thessalonians%204&version=NKJV"]]
},
{
  id:"rapture-timing", topic:"end", book:"Revelation", year:95,
  q:"Why do some churches teach a pre-tribulation rapture and others don't?",
  short:`Believers agree that <mark>Jesus is coming again</mark>. They differ on <mark>when the church is caught up</mark> in relation to the coming seven-year tribulation: before it, in the middle, or at the end. Calvary Chapel and many Pentecostal churches teach that it comes before.`,
  tags:["rapture","tribulation","pre-tribulation","post-tribulation","Daniel's 70th week","imminence"],places:["thessalonica","patmos"],
  body:`<p>Many link the tribulation to Daniel's 70th week (Daniel 9:27), a seven-year period of judgment before Christ returns to reign.</p>`,
  differ:{views:[
    ["Pre-tribulation","The church is taken before the tribulation begins. Reasons given: \"God did not appoint us to wrath\" (1 Thessalonians 5:9); Jesus promised to keep believers \"from the hour of trial\" (Revelation 3:10); the church isn't mentioned on earth in Revelation 4–18; and Christ's return can happen at any moment. This is the view of Calvary Chapel and many Pentecostal churches."],
    ["Mid-tribulation and pre-wrath","The church goes through part of the tribulation and is taken before God's wrath is poured out in its second half."],
    ["Post-tribulation","The rapture and the visible second coming are one event at the end of the tribulation (Matthew 24:29–31). Believers are kept through the trial rather than taken out of it."]],
    unity:"These positions concern timing, not the gospel. Every view agrees that Jesus will return bodily, that the dead will be raised, and that we must be ready. Respected teachers have held each one. Let's \"comfort one another with these words\" (1 Thessalonians 4:18) rather than divide over them, and live as people who expect Him any day. Jesus prayed that His people “all may be one” (John 17:21)."},
  verses:[{t:"God did not appoint us to wrath, but to obtain salvation through our Lord Jesus Christ.",r:"1 Thessalonians 5:9"},{t:"I also will keep you from the hour of trial which shall come upon the whole world.",r:"Revelation 3:10"}],
  timeline:[["c. 538 BC","Daniel receives the prophecy of the 70 weeks"],["c. AD 30","Jesus' Olivet Discourse on the end of the age (Matthew 24)"],["c. AD 51","Paul writes 1 Thessalonians 4–5"],["c. AD 95","John's Revelation on Patmos"],["1800s–1900s","Pre-tribulation teaching spreads through Bible conferences"]],
  why:"Whatever the timing, Jesus' command is the same: \"Watch therefore, for you do not know what hour your Lord is coming\" (Matthew 24:42).",
  sources:[["Definitions and observations concerning the Second Coming","Desiring God","https://www.desiringgod.org/articles/definitions-and-observations-concerning-the-second-coming-of-christ"],["Four Views on the Rapture","John Ankerberg Show","https://jashow.org/articles/wp-content/uploads/2024/01/Four-Views-on-the-Rapture.pdf"],["Is a Pretribulation Rapture Biblical?","Crosswalk","https://www.crosswalk.com/faith/bible-study/is-a-pretribulation-rapture-biblical.html"]]
},
{
  id:"seventy-weeks", topic:"end", book:"Daniel", year:-538,
  q:"What are Daniel's \"seventy weeks\"?",
  short:`In Daniel 9, the angel Gabriel announced <mark>70 "sevens" (490 years)</mark> for Israel and Jerusalem. From the decree to rebuild Jerusalem until <mark>"Messiah the Prince"</mark> would be 69 sevens (483 years). Then the Messiah would be "cut off," centuries before Jesus was born.`,
  tags:["Daniel 9","seventy weeks","Messiah","Artaxerxes","prophecy","tribulation"],places:["babylon","jerusalem","susa"],
  body:`<p>Daniel was praying in Babylon about the end of the 70-year exile (9:2). Gabriel answered with a far longer timeline:</p>
  <div class="views">
    <div class="view"><b>Six goals</b><span>"To finish the transgression, to make an end of sins, to make reconciliation for iniquity, to bring in everlasting righteousness, to seal up vision and prophecy, and to anoint the Most Holy" (9:24).</span></div>
    <div class="view"><b>The countdown starts</b><span>"From the going forth of the command to restore and build Jerusalem" (9:25). Most connect this to Artaxerxes' decree, either to Ezra (457 BC) or to Nehemiah (445/444 BC).</span></div>
    <div class="view"><b>69 sevens to the Messiah</b><span>Counted from 457 BC, 483 years lands on about AD 27, when Jesus was baptized and began His ministry. Counted from 445 BC with 360-day prophetic years, the reckoning lands on His triumphal entry in AD 32–33 (Sir Robert Anderson's calculation).</span></div>
    <div class="view"><b>"Messiah shall be cut off"</b><span>Then the city and the sanctuary would be destroyed (9:26). Jesus was crucified, and Jerusalem and the temple fell in AD 70.</span></div>
  </div>`,
  differ:{views:[
    ["A future 70th week","Dispensational premillennialists, including Calvary Chapel and many Pentecostals, see a gap after the 69th week. The 70th week is the future seven-year tribulation, when \"he\" (the Antichrist) makes and breaks a covenant (9:27)."],
    ["The 70th week fulfilled in Christ","Others read \"he\" in 9:27 as the Messiah confirming the new covenant, with the 70th week fulfilled in Jesus' ministry, death and the years right after."]],
    unity:"Both readings agree on the astonishing heart of the prophecy: God fixed the time of the Messiah's coming and death centuries in advance, and Jesus fulfilled it. That's a reason to marvel at God's Word together, not to argue over it. Jesus prayed that His people “all may be one” (John 17:21)."},
  verses:[{t:"Seventy weeks are determined for your people and for your holy city.",r:"Daniel 9:24"},{t:"After the sixty-two weeks Messiah shall be cut off, but not for Himself.",r:"Daniel 9:26"}],
  timeline:[["c. 538 BC","Gabriel gives Daniel the prophecy"],["457 BC","Artaxerxes' decree to Ezra"],["445/444 BC","Artaxerxes' decree to Nehemiah to rebuild the walls"],["c. AD 27","Jesus is baptized and begins His ministry"],["AD 30–33","The Messiah is \"cut off\""],["AD 70","Jerusalem and the temple are destroyed"]],
  why:"Daniel 9 is one of the strongest evidences that the Bible is God's Word. Only God can write history before it happens.",
  sources:[["What are the seventy weeks of Daniel?","GotQuestions","https://gotquestions.org/seventy-weeks.html"],["What Are the Seventy Weeks of Daniel?","Crossway","https://www.crossway.org/articles/what-are-the-seventy-weeks-of-daniel-daniel-9"],["Daniel 9: The Seventy Weeks","David Guzik, Enduring Word","https://enduringword.com/?p=3263"],["Seventy Weeks","BiblicalTraining.org","https://www.biblicaltraining.org/library/seventy-weeks"]]
},
{
  id:"millennium", topic:"end", book:"Revelation", year:95.3,
  q:"What is the millennium?",
  short:`Revelation 20 describes a <mark>thousand-year reign of Christ</mark> while Satan is bound. Premillennialists, including Calvary Chapel and Foursquare, believe Jesus returns <mark>before</mark> it to rule on earth. Other believers understand the thousand years differently.`,
  tags:["millennium","Revelation 20","premillennial","amillennial","postmillennial","kingdom"],places:["patmos","jerusalem"],
  body:`<p>"Millennium" is Latin for "a thousand years," a phrase that appears six times in Revelation 20:1–7. Satan is bound, the martyrs reign with Christ, and after the thousand years comes the final judgment and the new heaven and new earth.</p>`,
  differ:{views:[
    ["Premillennial","Christ returns before the millennium and reigns on earth for a literal thousand years, fulfilling the promises to Israel (Isaiah 11; Zechariah 14). This was the view of many early church fathers (Papias, Justin Martyr, Irenaeus) and of Calvary Chapel and Foursquare."],
    ["Amillennial","The thousand years symbolize the present age, in which Christ reigns from heaven and Satan is restrained by the gospel's spread. Christ's single return brings the final judgment and new creation."],
    ["Postmillennial","Through the spread of the gospel, the world will enter a long golden age of righteousness, after which Christ returns."]],
    unity:"All three agree that Jesus reigns now, that He will return bodily, and that He will judge the living and the dead and make all things new. As one teacher noted, believers sadly let this one chapter divide them. Hold your view with humility: \"we know in part\" (1 Corinthians 13:9). Let us “pursue the things which make for peace and the things by which one may edify another” (Romans 14:19) and stay one in Christ (John 17:21)."},
  verses:[{t:"They lived and reigned with Christ for a thousand years.",r:"Revelation 20:4"},{t:"I saw a new heaven and a new earth.",r:"Revelation 21:1"}],
  timeline:[["c. AD 95","John records the vision of Revelation 20 on Patmos"],["c. AD 150","Justin Martyr teaches an earthly millennial reign"],["c. AD 180","Irenaeus expects a future kingdom on earth"],["c. AD 420","Augustine popularizes the amillennial view"],["Future","Christ reigns; then the new heaven and new earth"]],
  why:"However you read Revelation 20, history is heading somewhere: to the visible reign of King Jesus.",
  sources:[["Views of the Millennium","The Gospel Coalition","https://www.thegospelcoalition.org/essay/views-of-the-millennium/"],["The Millennial Maze","Ligonier","https://learn.ligonier.org/articles/millennial-maze"],["The Millennium, Part I","Ligonier","https://learn.ligonier.org/devotionals/millennium-part-i"],["Revelation 20 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Revelation%2020&version=NKJV"]]
},
{
  id:"antichrist", topic:"end", book:"2 Thessalonians", year:51.5,
  q:"Who is the Antichrist?",
  short:`Scripture warns of a final <mark>"man of sin"</mark> who will oppose God, claim to be God and deceive the world before Christ returns. John adds that <mark>"many antichrists"</mark> are already at work. Christ will destroy him "with the brightness of His coming."`,
  tags:["Antichrist","man of sin","beast","2 Thessalonians 2","Revelation 13","deception"],places:["thessalonica","patmos"],
  body:`<p>The word "antichrist" appears only in John's letters, but the figure is described in several places:</p>
  <div class="views">
    <div class="view"><b>The man of sin</b><span>He "opposes and exalts himself above all that is called God," sits in God's temple claiming to be God, and comes "with all power, signs, and lying wonders" (2 Thessalonians 2:3–4, 9).</span></div>
    <div class="view"><b>The beast</b><span>He rises with authority from the dragon, blasphemes God, makes war on the saints, and demands worship, with the number 666 (Revelation 13).</span></div>
    <div class="view"><b>Daniel's little horn</b><span>Daniel 7–8 and 9:27 describe a king who speaks against the Most High and breaks a covenant.</span></div>
    <div class="view"><b>A spirit already at work</b><span>"Even now many antichrists have come" (1 John 2:18): anyone who denies that Jesus is the Christ come in the flesh (1 John 4:3; 2 John 7).</span></div>
  </div>
  <p>Many readers, especially premillennialists, expect a future individual. Through history, others identified him with Rome, emperors, or false religious powers. Scripture's focus isn't guessing names but staying faithful: the man of sin's end is certain (2 Thessalonians 2:8).</p>`,
  verses:[{t:"Let no one deceive you by any means; for that Day will not come unless the falling away comes first, and the man of sin is revealed, the son of perdition.",r:"2 Thessalonians 2:3"},{t:"Little children, it is the last hour; and as you have heard that the Antichrist is coming, even now many antichrists have come.",r:"1 John 2:18"}],
  timeline:[["c. 550 BC","Daniel's vision of the little horn (Daniel 7)"],["167 BC","Antiochus IV desecrates the temple, a preview of the abomination"],["c. AD 51","Paul writes about the man of sin"],["c. AD 90","John warns of many antichrists"],["c. AD 95","Revelation 13: the beast"]],
  why:"The best protection against deception is knowing the real Christ well and loving the truth (2 Thessalonians 2:10).",
  sources:[["Who Is the Antichrist?","Ligonier","https://learn.ligonier.org/devotionals/who-is-the-antichrist"],["Who is the antichrist?","Bible Hub","https://biblehub.com/q/who_is_the_antichrist.htm"],["Antichrist","Encyclopedia of the Bible, Bible Gateway","https://www.biblegateway.com/resources/encyclopedia-of-the-bible/Antichrist"]]
},
{
  id:"israel-prophecy", topic:"end", book:"Romans", year:1948,
  q:"What is Israel's place in Bible prophecy?",
  short:`God made <mark>unconditional promises</mark> to Abraham's descendants about land, nation and Messiah, and Paul insists "the gifts and the calling of God are irrevocable" (Romans 11:29). Many see Israel's <mark>rebirth in 1948</mark> as God beginning to regather His people, with a future turning to their Messiah still ahead.`,
  tags:["Israel","Romans 11","Ezekiel 37","1948","regathering","covenant"],places:["jerusalem"],
  body:`<div class="views">
    <div class="view"><b>Promises that stand</b><span>God promised Abraham the land "forever" (Genesis 13:15), David an everlasting throne (2 Samuel 7:16), and Israel a new covenant (Jeremiah 31:31–37), saying Israel would cease as a nation only if the sun and moon stopped shining.</span></div>
    <div class="view"><b>Scattered and regathered</b><span>Moses foresaw both the scattering and the return (Deuteronomy 30:3–5). Ezekiel saw dry bones come together first and receive breath afterward (Ezekiel 37), a return to the land in unbelief, then spiritual life.</span></div>
    <div class="view"><b>A future salvation</b><span>"Blindness in part has happened to Israel until the fullness of the Gentiles has come in. And so all Israel will be saved" (Romans 11:25–26). "They will look on Me whom they pierced" (Zechariah 12:10).</span></div>
    <div class="view"><b>Gentiles grafted in</b><span>Gentile believers are wild branches grafted into Israel's olive tree, and must not boast against the natural branches (Romans 11:17–21).</span></div>
  </div>`,
  differ:{views:[
    ["A distinct future for national Israel","Premillennial churches, including Calvary Chapel and Foursquare, hold that the prophecies of land and kingdom will be literally fulfilled for ethnic Israel, and that modern Israel is part of God's unfolding plan."],
    ["Promises fulfilled in Christ and the church","Others read many of these promises as fulfilled in Christ and shared by all believers, Jew and Gentile, while still expecting a future turning of many Jewish people to Jesus (Romans 11)."]],
    unity:"Every faithful reading agrees that God keeps His word, that salvation for Jew and Gentile is only in Jesus the Messiah, and that we should \"pray for the peace of Jerusalem\" (Psalm 122:6) and share the gospel \"for the Jew first and also for the Greek\" (Romans 1:16). Whatever our reading, we stay “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."},
  verses:[{t:"The gifts and the calling of God are irrevocable.",r:"Romans 11:29"},{t:"I will take you from among the nations, gather you out of all countries, and bring you into your own land.",r:"Ezekiel 36:24"}],
  timeline:[["c. 2091 BC","God promises the land to Abram"],["c. 1406 BC","Moses foretells scattering and regathering (Deuteronomy 30)"],["c. 586 BC","Ezekiel's vision of the dry bones"],["AD 70","Jerusalem falls and the Jewish people are scattered"],["c. AD 57","Paul writes Romans 11"],["1948","The State of Israel is founded"],["1967","Jerusalem comes under Israeli control"]],
  why:"Israel's story shows God's faithfulness. If He keeps His promises to Abraham's family, He will keep every promise He has made to you.",
  sources:[["What is the significance of Israel becoming a nation in 1948?","GotQuestions","https://www.gotquestions.org/Israel-nation-1948.html"],["Is Romans 11:26 about Israel's future?","Bible Hub","https://biblehub.com/q/Is_Romans_11_26_about_Israel_s_future.htm"],["Romans 11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Romans%2011&version=NKJV"]]
},
{
  id:"canon", topic:"reliable", book:"2 Timothy", year:367,
  q:"How did we get the books of the Bible? Who chose them?",
  short:`The church didn't create the canon; it <mark>recognized</mark> the books God had inspired. The Old Testament canon was received from Israel, the canon Jesus affirmed. The 27 New Testament books were recognized by their <mark>apostolic origin, faithful teaching and wide use</mark>, and listed exactly in AD 367.`,
  tags:["canon","New Testament","Old Testament","Athanasius","apostolic","inspiration"],places:["alexandria","rome"],
  body:`<div class="views">
    <div class="view"><b>The Old Testament</b><span>Jesus spoke of "the Law of Moses and the Prophets and the Psalms" (Luke 24:44) and of the martyrs "from the blood of Abel to the blood of Zechariah" (Luke 11:51), first to last in the Hebrew order. He received Israel's Scriptures as the Word of God.</span></div>
    <div class="view"><b>Apostolic origin</b><span>Was the book written by an apostle or a close associate (Mark with Peter, Luke with Paul)? Peter already counted Paul's letters as "Scriptures" (2 Peter 3:16).</span></div>
    <div class="view"><b>Faithful teaching</b><span>Does it agree with the apostolic gospel? Books that denied Christ's true humanity or deity were rejected.</span></div>
    <div class="view"><b>Recognized by the churches</b><span>Was it read and received widely across the churches from early on? Most of the New Testament was accepted by the mid-100s. Heretics like Marcion (c. 144), who cut down the Bible, pushed the church to state clearly what it already used.</span></div>
  </div>
  <p>Athanasius of Alexandria's Easter letter of 367 lists exactly our 27 books. The councils of Hippo (393) and Carthage (397) confirmed them. They were affirming God's choice, not making their own.</p>`,
  verses:[{t:"All Scripture is given by inspiration of God.",r:"2 Timothy 3:16"},{t:"As also in all his epistles … which untaught and unstable people twist to their own destruction, as they do also the rest of the Scriptures.",r:"2 Peter 3:16"}],
  timeline:[["c. 430 BC","Malachi, the last Old Testament prophet"],["c. AD 30","Jesus affirms the Law, the Prophets and the Psalms"],["c. AD 66","Peter calls Paul's letters Scripture"],["c. AD 144","Marcion's shortened canon prompts a response"],["AD 367","Athanasius lists the 27 New Testament books"],["AD 397","The Council of Carthage confirms the canon"]],
  why:"You can open your Bible with confidence. The books in it were recognized by the earliest Christians as God's voice, and they have proven it in every generation since.",
  sources:[["Establishing the New Testament Canon","Lifeway","https://www.lifeway.com/en/articles/bible-study-establishing-new-testament-canon"],["367: Athanasius Defines the New Testament","Christianity Today","https://www.christianitytoday.com/?p=83721"],["The New Testament: How Do We Know for Sure?","Christianity Today","https://christianitytoday.com/1988/02/new-testament-how-do-we-know-for-sure"]]
},
{
  id:"manuscripts", topic:"reliable", book:"Isaiah", year:125,
  q:"Can we trust that the Bible we have is what was originally written?",
  short:`Yes. The New Testament is the <mark>best-attested book of the ancient world</mark>: more than <mark>5,800 Greek manuscripts</mark>, over 20,000 in other languages, and thousands of quotations by early Christians. The Dead Sea Scrolls showed the Old Testament was copied with remarkable care for 1,000 years.`,
  tags:["manuscripts","textual criticism","Dead Sea Scrolls","Isaiah Scroll","reliability","preservation"],places:["qumran","alexandria","jerusalem"],
  body:`<div class="views">
    <div class="view"><b>A mountain of copies</b><span>Over 5,800 Greek manuscripts of the New Testament survive, from small fragments to complete Bibles. The next best-attested ancient work, Homer's <i>Iliad</i>, has fewer than 2,000. Some histories of Rome survive in just a handful of copies.</span></div>
    <div class="view"><b>Close to the originals</b><span>A fragment of John (P52) dates to around AD 125. Whole books survive from around AD 200, and complete Bibles such as Codex Sinaiticus from the 300s.</span></div>
    <div class="view"><b>Copying differences explained</b><span>Most differences are spelling, word order or skipped words. Comparing thousands of copies lets scholars identify the original wording with great confidence, and no teaching of the Christian faith depends on a disputed reading.</span></div>
    <div class="view"><b>The Dead Sea Scrolls</b><span>Found in caves at Qumran in 1947, they include a complete Isaiah scroll about 1,000 years older than the earliest Hebrew copy known before it, and it is essentially the same text.</span></div>
  </div>`,
  verses:[{t:"The grass withers, the flower fades, but the word of our God stands forever.",r:"Isaiah 40:8"},{t:"Heaven and earth will pass away, but My words will by no means pass away.",r:"Matthew 24:35"}],
  timeline:[["c. 150–100 BC","The Great Isaiah Scroll is copied"],["c. AD 125","P52, a fragment of John's Gospel"],["c. AD 200","Papyri of Paul's letters and the Gospels"],["c. AD 350","Codex Sinaiticus and Codex Vaticanus"],["1947","The Dead Sea Scrolls are discovered at Qumran"]],
  why:"God didn't just inspire His Word. He preserved it, so that what you read today is what He spoke.",
  sources:[["How Do We Know That the New Testament Is Reliable?","Christianity.com","https://www.christianity.com/bible/apologetics/how-do-we-know-that-the-new-testament-is-reliable.html"],["The Reliability of the New Testament Text","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/Comm/stewart_don/the-case-for-christianity/04-the-reliability-of-the-new-testament-text.cfm"],["New Testament reliability","Logos","https://www.logos.com/grow/witw-new-testament-reliability/"]]
},
{
  id:"archaeology", topic:"reliable", book:"2 Kings", year:-840,
  q:"Has archaeology confirmed the Bible?",
  short:`Again and again. Discoveries have confirmed <mark>people, places and events</mark> the Bible describes: the <mark>"House of David"</mark> on the Tel Dan Stele, <mark>Pontius Pilate</mark>'s name in Caesarea, Hezekiah's tunnel, and the Pool of Siloam, among many others.`,
  tags:["archaeology","Tel Dan","Pilate Stone","Siloam","Hezekiah","Cyrus Cylinder"],places:["dan","caesarea","jerusalem","nineveh","babylon"],
  body:`<p>Archaeology can't prove faith, but it keeps confirming that the Bible describes real history:</p>
  <div class="views">
    <div class="view"><b>Tel Dan Stele (found 1993)</b><span>A 9th-century BC inscription naming the "House of David," the first evidence outside the Bible that David's dynasty existed.</span></div>
    <div class="view"><b>Hezekiah's Tunnel and the Siloam inscription</b><span>The water tunnel described in 2 Kings 20:20, carved through rock under Jerusalem, with an inscription from the workers.</span></div>
    <div class="view"><b>The Pool of Siloam (found 2004)</b><span>The pool where Jesus sent the blind man to wash (John 9:7).</span></div>
    <div class="view"><b>The Pilate Stone (found 1961)</b><span>An inscription in Caesarea naming "Pontius Pilate, Prefect of Judea," the governor at Jesus' trial.</span></div>
    <div class="view"><b>Many more</b><span>The Merneptah Stele (the first mention of "Israel"), the Mesha Stele, Sennacherib's Prism, the Cyrus Cylinder, the Pool of Bethesda (John 5), and the ossuary of the high priest Caiaphas.</span></div>
  </div>
  <p>Many times critics said a person or place never existed, until the spade proved the Bible right.</p>`,
  verses:[{t:"The rest of the acts of Hezekiah … and how he made a pool and a tunnel and brought water into the city…",r:"2 Kings 20:20"},{t:"Go, wash in the pool of Siloam.",r:"John 9:7"}],
  timeline:[["c. 1208 BC","The Merneptah Stele names Israel"],["c. 840 BC","The Tel Dan Stele: \"House of David\""],["c. 701 BC","Hezekiah's Tunnel; Sennacherib's Prism"],["539 BC","The Cyrus Cylinder"],["c. AD 26–36","The Pilate Stone"],["1961 / 1993 / 2004","Pilate Stone, Tel Dan Stele and Pool of Siloam discovered"]],
  why:"Christianity is rooted in real places and real events. \"We did not follow cunningly devised fables\" (2 Peter 1:16).",
  sources:[["10 Crucial Archaeological Discoveries Related to the Bible","Crossway","https://crossway.org/articles/10-crucial-archaeological-discoveries-related-to-the-bible"],["How Archaeology Confirms the Bible","Bible Hub","https://www.biblehub.com/articles/How_Archaeology_Confirms_the_Bible.htm"],["Artifacts with Bible connections","History.com","https://www.history.com/articles/artifacts-bible-connections"]]
},
{
  id:"inspired-inerrant", topic:"reliable", book:"2 Timothy", year:67.2,
  q:"What do \"inspired\" and \"inerrant\" mean?",
  short:`<mark>Inspired</mark> means "God-breathed": God is the ultimate author of Scripture, working through human writers. <mark>Inerrant</mark> means that because God cannot lie, Scripture is <mark>true and without error</mark> in everything it affirms.`,
  tags:["inspiration","inerrancy","2 Timothy 3:16","Chicago Statement","authority","God-breathed"],places:[],
  body:`<div class="views">
    <div class="view"><b>God-breathed</b><span>"All Scripture is given by inspiration of God" (2 Timothy 3:16). The Greek word <i>theopneustos</i> means "breathed out by God."</span></div>
    <div class="view"><b>Through human writers</b><span>"Holy men of God spoke as they were moved by the Holy Spirit" (2 Peter 1:21). God used their personalities, languages and styles, yet the words are His.</span></div>
    <div class="view"><b>True in all it affirms</b><span>"Your word is truth" (John 17:17). God "cannot lie" (Titus 1:2), so His Word is trustworthy in history and science as well as faith. The Chicago Statement on Biblical Inerrancy (1978), signed by hundreds of evangelical leaders, set this out carefully.</span></div>
    <div class="view"><b>Read rightly</b><span>Inerrancy applies to the original writings, read according to their genre and intent. Poetry is poetry, round numbers are round numbers, and the writers describe things as they appear, as we still say "sunrise."</span></div>
  </div>
  <p>Jesus Himself treated Scripture this way: "the Scripture cannot be broken" (John 10:35), and not one jot or tittle will pass from the law (Matthew 5:18).</p>`,
  verses:[{t:"All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.",r:"2 Timothy 3:16"},{t:"Sanctify them by Your truth. Your word is truth.",r:"John 17:17"}],
  timeline:[["c. 1446–1406 BC","Moses writes at God's command"],["c. AD 30","Jesus: \"the Scripture cannot be broken\""],["c. AD 66","Peter: men \"moved by the Holy Spirit\""],["c. AD 67","Paul: \"All Scripture is God-breathed\""],["1978","The Chicago Statement on Biblical Inerrancy"]],
  why:"If the Bible is God's own Word, it's the one voice in your life that will never mislead you. That's why it has the final word.",
  sources:[["The Chicago Statement on Biblical Inerrancy","Ligonier","https://learn.ligonier.org/articles/chicago-statement"],["Doctrine of Scripture: Defining Our Terms","Ligonier","https://www.ligonier.org/blog/doctrine-scripture-defining-our-terms/"],["What is the Chicago Statement on Biblical Inerrancy?","GotQuestions","https://www.gotquestions.org/Chicago-Statement-Biblical-Inerrancy.html"]]
},
{
  id:"apocrypha", topic:"reliable", book:"Malachi", year:-200,
  q:"Why isn't the Apocrypha in Protestant Bibles?",
  short:`The Apocrypha is a group of Jewish books written between the Testaments. Protestants <mark>value them as history</mark> but don't count them as Scripture, because <mark>Israel never received them</mark> as part of its Bible and <mark>Jesus and the apostles never quoted them</mark> as Scripture.`,
  tags:["Apocrypha","deuterocanonical","Maccabees","canon","Septuagint","Jerome"],places:["alexandria","jerusalem"],
  body:`<p>Books like Tobit, Judith, Wisdom, Sirach and 1–2 Maccabees appear in Catholic and Orthodox Bibles. Reasons Protestants have given for not including them:</p>
  <div class="views">
    <div class="view"><b>Not in the Hebrew Bible</b><span>To the Jews were "committed the oracles of God" (Romans 3:2), and Israel's Scriptures never included these books.</span></div>
    <div class="view"><b>Never quoted as Scripture</b><span>The New Testament quotes the Old Testament hundreds of times, but never quotes the Apocrypha as Scripture.</span></div>
    <div class="view"><b>They don't claim prophetic authority</b><span>1 Maccabees itself mentions a time "when prophets ceased to appear" (9:27). Some books also contain historical errors or teachings that conflict with Scripture.</span></div>
    <div class="view"><b>Early hesitation</b><span>Jerome (c. 400), who translated the Latin Bible, said they could be read for edification but not for establishing doctrine.</span></div>
  </div>
  <p>Luther's Bible and the original 1611 King James Version printed the Apocrypha in a separate section between the Testaments, as books "useful and good to read" but not equal to Scripture. Later printings dropped them.</p>`,
  verses:[{t:"What advantage then has the Jew? … Much in every way! Chiefly because to them were committed the oracles of God.",r:"Romans 3:1–2"},{t:"Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD.",r:"Malachi 4:5"}],
  timeline:[["c. 430 BC","Malachi closes the Old Testament prophets"],["c. 250–50 BC","Most apocryphal books are written"],["c. AD 400","Jerome distinguishes them from Scripture"],["1534","Luther's Bible places them in a separate section"],["1611","The King James Version includes them between the Testaments"],["1820s","Bible societies begin printing without them"]],
  why:"Reading the Apocrypha can help you understand the world between Malachi and Matthew. But only Scripture carries the authority of \"Thus says the LORD.\"",
  sources:[["Why do Protestants reject the Apocrypha?","Don Stewart, Blue Letter Bible","https://www.blueletterbible.org/faq/don_stewart/don_stewart_395.cfm"],["Apocrypha","Ligonier (Simply Put)","https://learn.ligonier.org/podcasts/simply-put/apocrypha"],["Why We Reject the Apocrypha","Faith Pulpit","https://faith.edu/faith-pulpit/?p=632"]]
},
{
  id:"joseph-egypt",
  topic:"history",
  book:"Genesis",
  year:-1859,
  q:"How did his brothers’ betrayal of Joseph help save his family?",
  short:"<mark>God used their evil deed to preserve many lives.</mark>",
  tags:["Joseph","brothers","famine"],
  places:["shechem"],
  body:"<p>Joseph’s brothers sold him after he went looking for them near Shechem (Genesis 37:12–28). Years later the men who had stripped him of his robe came to him in Egypt for grain.</p><p>God had enabled Joseph to interpret Pharaoh’s dreams and store food before the famine (Genesis 41). After Jacob died, Joseph refused revenge and promised to feed even his brothers’ children (50:15–21).</p>",
  verses:[{"t":"God meant it for good.","r":"Genesis 50:20"}],
  timeline:[["c. 1859 BC","Jacob dies in Egypt"],["Then","Joseph reassures his frightened brothers"]],
  why:"Joseph could name the wrong plainly and still entrust judgment to God.",
  sources:[["Genesis 50 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%2050&version=NKJV"],["Genesis 50 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/genesis-50/"]]
},
{
  id:"passover-night",
  topic:"history",
  book:"Exodus",
  year:-1446,
  q:"What happened on the first Passover night?",
  short:"<mark>The Lord spared the households marked by the blood of the lamb.</mark>",
  tags:["Passover","lamb","Exodus"],
  places:["rameses"],
  body:"<p>Before the final plague, Israelite families put blood on the doorposts and lintel and ate dressed for travel (Exodus 12:1–13). God gave them His promise before they heard a single cry in Egypt.</p><p>At midnight the firstborn died throughout Egypt. Pharaoh summoned Moses and Aaron and ordered Israel to leave. Each generation was to explain the meal to its children (12:24–37).</p>",
  verses:[{"t":"When I see the blood, I will pass over you.","r":"Exodus 12:13"}],
  timeline:[["c. 1446 BC","Families eat the Passover"],["Then","Israel sets out from Rameses"]],
  why:"Paul calls Christ our Passover in 1 Corinthians 5:7. Remembering the rescue helps us understand that name.",
  sources:[["Exodus 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Exodus%2012&version=NKJV"],["Exodus 12 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/exodus-12/"]]
},
{
  id:"jordan-stones",
  topic:"history",
  book:"Joshua",
  year:-1406,
  q:"Why did Israel carry twelve stones out of the Jordan?",
  short:"<mark>One stone for each tribe gave children a reason to ask how Israel crossed.</mark>",
  tags:["stones","Jordan","children"],
  places:["jordan-river","gilgal"],
  body:"<p>Twelve men lifted stones from the place where the priests stood with the ark. Once the priests stepped out, the river flooded its banks again (Joshua 4:1–18).</p><p>Joshua set the stones up at Gilgal. Parents were to tell how God dried up the Jordan just as He had dried up the Red Sea (4:19–24).</p>",
  verses:[{"t":"What do these stones mean to you?","r":"Joshua 4:6"}],
  timeline:[["c. 1406 BC","Israel crosses on dry ground"],["Then","Joshua sets up the stones at Gilgal"]],
  why:"A child’s question was part of God’s plan for passing on the story.",
  sources:[["Joshua 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Joshua%204&version=NKJV"],["Joshua 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/joshua-4/"]]
},
{
  id:"judges-cycle",
  topic:"history",
  book:"Judges",
  year:-1350,
  q:"Why did Israel keep needing new judges?",
  short:"<mark>After each judge died, Israel went back to serving other gods.</mark>",
  tags:["judges","Israel","idolatry"],
  places:["shiloh"],
  body:"<p>A generation grew up that did not know the Lord or His works for Israel. When they served the Baals, the Lord gave them over to enemies (Judges 2:10–15).</p><p>The Lord heard their groaning and raised up leaders to rescue them. Yet relief lasted only as long as the judge lived. Even the people who gathered at Shiloh later faced civil war (Judges 2:16–19, 21:12–19).</p>",
  verses:[{"t":"The LORD raised up judges.","r":"Judges 2:16"}],
  timeline:[["c. 1350 BC","The early generations turn to idols"],["Then","God raises up deliverers repeatedly"]],
  why:"Relief from trouble can leave the heart unchanged. Israel needed a lasting deliverer.",
  sources:[["Judges 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Judges%202&version=NKJV"],["Judges 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/judges-2/"]]
},
{
  id:"ruth-david",
  topic:"history",
  book:"Ruth",
  year:-1100,
  q:"How did Ruth become part of King David’s family?",
  short:"<mark>Ruth and Boaz had a son named Obed, David’s grandfather.</mark>",
  tags:["Ruth","Naomi","Boaz","David"],
  places:["bethlehem"],
  body:"<p>Ruth came from Moab with her widowed mother-in-law Naomi. In Bethlehem she gathered leftover grain in a field belonging to Boaz, a relative of Naomi’s husband (Ruth 1–2).</p><p>Boaz settled the family’s redemption publicly at the gate. The women who had heard Naomi describe her emptiness now saw her cradle Obed, the father of Jesse (4:9–22).</p>",
  verses:[{"t":"He is the father of Jesse, the father of David.","r":"Ruth 4:17"}],
  timeline:[["c. 1100 BC","Boaz marries Ruth"],["Then","The Lord gives them Obed"]],
  why:"Matthew 1:5–6 names Ruth in the family line of Jesus. Her loyalty to Naomi mattered across generations.",
  sources:[["Ruth 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Ruth%204&version=NKJV"],["Ruth 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/ruth-4/"]]
},
{
  id:"samuel-call",
  topic:"history",
  book:"1 Samuel",
  year:-1093,
  q:"How did Samuel learn who was calling him at Shiloh?",
  short:"<mark>Eli realized the Lord was calling and taught Samuel how to answer.</mark>",
  tags:["Samuel","Eli","prophet"],
  places:["shiloh"],
  body:"<p>Samuel heard his name at night and ran to Eli three times. Though he served at the sanctuary, he had never yet received the Lord’s word this way (1 Samuel 3:1–9).</p><p>His first message announced judgment on Eli’s own house. Samuel was afraid, yet he told Eli everything. In time all Israel recognized him as the Lord’s prophet (3:11–21).</p>",
  verses:[{"t":"Speak, for your servant hears.","r":"1 Samuel 3:10"}],
  timeline:[["c. 1093 BC","Samuel hears his name"],["Then","He tells Eli the whole message"]],
  why:"Listening to God included faithfully repeating even the words Samuel wished he could leave out.",
  sources:[["1 Samuel 3 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Samuel%203&version=NKJV"],["1 Samuel 3 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-samuel-3/"]]
},
{
  id:"israel-king",
  topic:"history",
  book:"1 Samuel",
  year:-1050,
  q:"Why did Israel ask Samuel for a king?",
  short:"<mark>The elders wanted a ruler like those of the surrounding nations to lead their battles.</mark>",
  tags:["Samuel","Saul","monarchy"],
  places:["ramah"],
  body:"<p>Samuel’s sons took bribes and twisted justice. The elders brought a real grievance to Ramah, but God saw a deeper rejection of His own reign (1 Samuel 8:1–9).</p><p>Samuel warned that a king would take sons, daughters, fields and flocks. The people insisted anyway. God granted their request and later identified Saul (8:10–22, 9:15–17).</p>",
  verses:[{"t":"They have not rejected you, but they have rejected Me, that I should not reign over them.","r":"1 Samuel 8:7"}],
  timeline:[["c. 1050 BC","The elders assemble at Ramah"],["Then","The people insist on a king"]],
  why:"Deuteronomy 17:14–20 already made provision for kings. The danger lay in placing Israel’s trust in a human ruler.",
  sources:[["1 Samuel 8 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Samuel%208&version=NKJV"],["1 Samuel 8 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-samuel-8/"]]
},
{
  id:"david-capital",
  topic:"history",
  book:"2 Samuel",
  year:-1003,
  q:"How did Jerusalem become the City of David?",
  short:"<mark>David captured the stronghold of Zion from the Jebusites and made it his home.</mark>",
  tags:["David","Zion","Jebusites"],
  places:["hebron","jerusalem"],
  body:"<p>David first ruled Judah from Hebron. The other tribes came there and acknowledged that he had led Israel even while Saul was king (2 Samuel 5:1–5).</p><p>After they anointed him, David took the fortress whose defenders thought it impregnable. He built around it and later brought the ark into the city (5:6–10, 6:12–17).</p>",
  verses:[{"t":"David took the stronghold of Zion.","r":"2 Samuel 5:7"}],
  timeline:[["c. 1003 BC","All Israel recognizes David"],["Then","David takes Jerusalem"]],
  why:"The city came to hold both the king’s throne and the ark of God’s covenant.",
  sources:[["2 Samuel 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Samuel%205&version=NKJV"],["2 Samuel 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-samuel-5/"]]
},
{
  id:"solomon-prayer",
  topic:"history",
  book:"1 Kings",
  year:-959,
  q:"If heaven cannot contain God, why did Solomon build a temple?",
  short:"<mark>The Lord put His name there and promised to hear His people from heaven.</mark>",
  tags:["Solomon","temple","prayer"],
  places:["jerusalem"],
  body:"<p>At the dedication, a cloud filled the house so completely that the priests could no longer minister (1 Kings 8:10–13). Solomon then asked how any building could contain its Maker.</p><p>Listen for the repeated appeal to hear from heaven. Solomon prayed even for a foreigner who would come because of God’s great name (8:27–30, 41–43, 9:3).</p>",
  verses:[{"t":"Will God indeed dwell on the earth?","r":"1 Kings 8:27"}],
  timeline:[["c. 959 BC","The ark enters the temple"],["Then","Solomon prays before Israel"]],
  why:"Solomon’s prayer makes room for people far beyond Israel to know and fear the Lord.",
  sources:[["1 Kings 8 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Kings%208&version=NKJV"],["1 Kings 8 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-kings-8/"]]
},
{
  id:"divided-kingdom",
  topic:"history",
  book:"1 Kings",
  year:-931,
  q:"Why did Israel split into two kingdoms?",
  short:"<mark>Rehoboam’s harsh reply brought about the division God had announced because of Solomon’s idolatry.</mark>",
  tags:["Rehoboam","Jeroboam","Solomon"],
  places:["shechem","bethel","dan"],
  body:"<p>At Shechem the people offered to serve Solomon’s son if he eased their workload. Rehoboam ignored the elders and threatened heavier burdens (1 Kings 12:1–15).</p><p>The northern tribes chose Jeroboam. Judah remained under David’s house, with Benjamin joining Judah’s forces. Jeroboam set up calves at Bethel and Dan to keep his people from Jerusalem (12:16–33).</p>",
  verses:[{"t":"What share have we in David?","r":"1 Kings 12:16"}],
  timeline:[["c. 931 BC","Rehoboam rejects the petition"],["Then","Jeroboam becomes king in the north"]],
  why:"From here on, watch whether a prophet addresses northern Israel or southern Judah. They have different kings.",
  sources:[["1 Kings 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Kings%2012&version=NKJV"],["1 Kings 12 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-kings-12/"]]
},
{
  id:"samaria-exile",
  topic:"history",
  book:"2 Kings",
  year:-722,
  q:"Why did Samaria fall to Assyria?",
  short:"<mark>Israel persisted in idolatry despite repeated warnings from God’s prophets.</mark>",
  tags:["Assyria","Hoshea","exile"],
  places:["samaria"],
  body:"<p>Hoshea stopped paying tribute and sought help from Egypt. Assyria besieged Samaria for three years and deported Israelites from their land (2 Kings 17:1–6).</p><p>The narrator spends far longer explaining Israel’s breach of covenant. The people worshiped the gods of the nations after the Lord had freed them from Egypt (17:7–23).</p>",
  verses:[{"t":"The children of Israel had sinned against the LORD their God.","r":"2 Kings 17:7"}],
  timeline:[["c. 722 BC","Samaria falls"],["Then","Assyria resettles the region"]],
  why:"Judah survived the siege in the north, yet verse 19 warns that Judah was following the same path.",
  sources:[["2 Kings 17 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Kings%2017&version=NKJV"],["2 Kings 17 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-kings-17/"]]
},
{
  id:"judah-exile",
  topic:"history",
  book:"2 Kings",
  year:-586,
  q:"What happened to Jerusalem when Babylon conquered Judah?",
  short:"<mark>Babylon burned the temple, broke down the walls and carried more of Judah into exile.</mark>",
  tags:["Nebuchadnezzar","Judah","exile"],
  places:["jerusalem","babylon"],
  body:"<p>An earlier deportation had already taken King Jehoiachin to Babylon. After Zedekiah rebelled, famine overtook Jerusalem and its defenders fled through a gate at night (2 Kings 24:10–25:7).</p><p>The invaders stripped the temple of bronze and left some of the poorest people to tend vineyards and fields (25:8–17). The book closes with Jehoiachin alive and given a seat at the royal table (25:27–30).</p>",
  verses:[{"t":"He burned the house of the LORD and the king’s house; all the houses of Jerusalem.","r":"2 Kings 25:9"}],
  timeline:[["c. 586 BC","The city falls"],["Then","Survivors are led to Babylon"]],
  why:"Even in exile the family of David survived. Matthew 1:11–16 traces that line to Jesus.",
  sources:[["2 Kings 25 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Kings%2025&version=NKJV"],["2 Kings 25 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-kings-25/"]]
},
{
  id:"cyrus-return",
  topic:"history",
  book:"Ezra",
  year:-538,
  q:"How did the Jewish exiles get permission to return home?",
  short:"<mark>The Lord moved Cyrus of Persia to authorize the rebuilding of His house in Jerusalem.</mark>",
  tags:["Cyrus","Persia","temple"],
  places:["babylon","jerusalem"],
  body:"<p>Jeremiah had promised that God would visit His people in Babylon (Jeremiah 29:10). Ezra opens with a royal proclamation that puts their return within reach.</p><p>God stirred family leaders to go. Neighbors supplied goods, and Cyrus released the temple vessels Nebuchadnezzar had taken (Ezra 1:5–11). Those vessels would make the journey back too.</p>",
  verses:[{"t":"The LORD stirred up the spirit of Cyrus king of Persia.","r":"Ezra 1:1"}],
  timeline:[["c. 538 BC","Cyrus issues a proclamation"],["Then","Families prepare for the journey"]],
  why:"A Persian king, willing neighbors and returning worshipers all served the promise God had made.",
  sources:[["Ezra 1 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Ezra%201&version=NKJV"],["Ezra 1 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/ezra-1/"]]
},
{
  id:"bethlehem-birth",
  topic:"gospels",
  book:"Luke",
  year:-5,
  q:"Why was Jesus born in Bethlehem if His family lived in Nazareth?",
  short:"<mark>A census took Joseph to David’s town, where Mary gave birth to the promised Savior.</mark>",
  tags:["Mary","Joseph","census"],
  places:["nazareth","bethlehem"],
  body:"<p>Luke follows Joseph from Galilee to Judea because he belonged to David’s family (Luke 2:1–7). The angel then used the very name City of David to tell shepherds where to find the child.</p><p>When Herod asked where the Christ would be born, the answer came from Micah 5:2. Bethlehem was the town from which God promised a ruler (Matthew 2:3–6).</p>",
  verses:[{"t":"A Savior, who is Christ the Lord.","r":"Luke 2:11"}],
  timeline:[["c. 5 BC","Joseph and Mary travel south"],["Then","Shepherds find the child"]],
  why:"The shepherds heard royal news and found a baby lying in a feeding trough.",
  sources:[["Luke 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%202&version=NKJV"],["Luke 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-2/"]]
},
{
  id:"simeon",
  topic:"gospels",
  book:"Luke",
  year:-5,
  q:"What did Simeon recognize in the infant Jesus?",
  short:"<mark>In this child Simeon saw God’s salvation for Israel and the Gentiles.</mark>",
  tags:["Simeon","Anna","temple"],
  places:["jerusalem"],
  body:"<p>The Spirit had promised Simeon he would see the Messiah before he died. He entered the temple as Jesus’ parents brought Him in and took the child into his arms (Luke 2:22–32).</p><p>His blessing included a painful word for Mary. Her Son would face opposition and expose people’s hearts. Anna also spoke of Him to those awaiting redemption (2:33–38).</p>",
  verses:[{"t":"My eyes have seen your salvation.","r":"Luke 2:30"}],
  timeline:[["c. 5 BC","Mary and Joseph present Jesus"],["Then","Simeon blesses God and Anna gives thanks"]],
  why:"Simeon could face death in peace because of the child he held.",
  sources:[["Luke 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%202&version=NKJV"],["Luke 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-2/"]]
},
{
  id:"boy-temple",
  topic:"gospels",
  book:"Luke",
  year:8,
  q:"Why did twelve-year-old Jesus stay behind in the temple?",
  short:"<mark>Jesus understood that He must be in His Father’s house.</mark>",
  tags:["Passover","teachers","childhood"],
  places:["jerusalem","nazareth"],
  body:"<p>After Passover His parents searched anxiously. They found Him among the teachers, listening and asking questions. His understanding astonished the people there (Luke 2:41–48).</p><p>Mary spoke of Joseph as His father. Jesus answered by speaking of His heavenly Father. Luke then tells us He returned to Nazareth and submitted to His parents (2:49–52).</p>",
  verses:[{"t":"Did you not know that I must be about My Father’s business?","r":"Luke 2:49"}],
  timeline:[["c. AD 8","His parents search Jerusalem"],["Then","Jesus goes home with them"]],
  why:"Luke lets us see both the Son’s unique relationship with God and His everyday obedience at home.",
  sources:[["Luke 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%202&version=NKJV"],["Luke 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-2/"]]
},
{
  id:"jesus-baptism",
  topic:"gospels",
  book:"Matthew",
  year:27,
  q:"Why was Jesus baptized if He had no sin?",
  short:"<mark>Jesus said His baptism would fulfill all righteousness.</mark>",
  tags:["John","baptism","righteousness"],
  places:["jordan-river"],
  body:"<p>John had been baptizing people who confessed sins. When Jesus approached, John wanted their roles reversed. Jesus asked him to proceed in obedience to God’s purpose (Matthew 3:5–6, 13–15).</p><p>The Spirit descended like a dove and the Father declared His delight in His Son (3:16–17). Hebrews 4:15 confirms that Jesus Himself was without sin.</p>",
  verses:[{"t":"Thus it is fitting for us to fulfill all righteousness.","r":"Matthew 3:15"}],
  timeline:[["c. AD 27","John baptizes Jesus"],["Then","The Father speaks from heaven"]],
  why:"The Father’s declaration prepares us for the tempter’s challenge to the Son in the next chapter.",
  sources:[["Matthew 3 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%203&version=NKJV"],["Matthew 3 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-3/"]]
},
{
  id:"wilderness-test",
  topic:"gospels",
  book:"Matthew",
  year:27,
  q:"How did Jesus answer Satan in the wilderness?",
  short:"<mark>Jesus answered each temptation with Scripture and obeyed His Father under pressure.</mark>",
  tags:["temptation","Satan","Deuteronomy"],
  places:[],
  body:"<p>Hungry after forty days, Jesus answered the demand for bread with Deuteronomy 8:3, a lesson Israel had learned through manna. Trusting the Father mattered even when food was scarce.</p><p>Satan quoted a psalm to urge a dangerous leap. Jesus answered with the command against testing God. He also refused to gain kingdoms by worshiping the devil (Matthew 4:5–11).</p>",
  verses:[{"t":"It is written.","r":"Matthew 4:4"}],
  timeline:[["c. AD 27","Jesus fasts forty days"],["Then","The devil leaves and angels minister to Jesus"]],
  why:"Even a true verse can be misused. Jesus shows how one passage guards our reading of another.",
  sources:[["Matthew 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%204&version=NKJV"],["Matthew 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-4/"]]
},
{
  id:"cana-sign",
  topic:"gospels",
  book:"John",
  year:27,
  q:"What did turning water into wine at Cana reveal about Jesus?",
  short:"<mark>John calls it a sign that revealed Jesus’ glory and strengthened His disciples’ faith.</mark>",
  tags:["wine","wedding","signs"],
  places:["cana"],
  body:"<p>When the wine ran out, Mary told the servants to follow Jesus’ instructions. They filled six stone jars used for purification, then drew out a sample for the master of the feast (John 2:1–8).</p><p>The master praised the quality without knowing its source. The servants knew where it came from, and the disciples saw the glory of the One who supplied it (2:9–11).</p>",
  verses:[{"t":"His disciples believed in Him.","r":"John 2:11"}],
  timeline:[["c. AD 27","Servants fill the jars"],["Then","The master tastes the wine"]],
  why:"John 20:30–31 explains why John selected signs like this one. He wants readers to believe in Jesus and have life.",
  sources:[["John 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%202&version=NKJV"],["John 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-2/"]]
},
{
  id:"sychar-well",
  topic:"gospels",
  book:"John",
  year:27,
  q:"Why did Jesus ask a Samaritan woman for a drink?",
  short:"<mark>Jesus was weary, and His request opened a conversation about the life only He can give.</mark>",
  tags:["Samaritan","living water","worship"],
  places:["sychar","mount-gerizim"],
  body:"<p>The woman was surprised that a Jewish man would ask to share her water. Soon the traveler who needed a drink was offering her water springing up into everlasting life (John 4:6–15).</p><p>Jesus knew her history and answered her question about worship. He identified Himself as Messiah. Many townspeople first believed through her testimony and then heard Him themselves (4:16–42).</p>",
  verses:[{"t":"I who speak to you am He.","r":"John 4:26"}],
  timeline:[["c. AD 27","Jesus rests by the well"],["Then","The Samaritans invite Him to stay"]],
  why:"Someone who began by asking why Jesus would speak to her ended up inviting a town to meet Him.",
  sources:[["John 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%204&version=NKJV"],["John 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-4/"]]
},
{
  id:"roof-healing",
  topic:"gospels",
  book:"Mark",
  year:28,
  q:"Why did Jesus forgive the paralyzed man before healing him?",
  short:"<mark>The visible healing showed that the Son of Man had authority to forgive sins.</mark>",
  tags:["paralytic","forgiveness","roof"],
  places:["capernaum"],
  body:"<p>Four men opened a roof to lower their friend into a crowded house. Jesus saw their faith and spoke forgiveness. The scribes silently charged Him with blasphemy because only God can forgive sins (Mark 2:1–7).</p><p>Anyone could pronounce forgiveness without the crowd seeing the result. Jesus gave a command everyone could test. The man rose, picked up his bed and walked out before them (2:8–12).</p>",
  verses:[{"t":"Son, your sins are forgiven.","r":"Mark 2:5"}],
  timeline:[["c. AD 28","Friends lower the man"],["Then","He carries his own bed home"]],
  why:"The crowd could see strong legs. Jesus wanted them to grasp His authority over guilt as well.",
  sources:[["Mark 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%202&version=NKJV"],["Mark 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-2/"]]
},
{
  id:"storm",
  topic:"gospels",
  book:"Mark",
  year:28,
  q:"Why were the disciples still afraid after Jesus calmed the storm?",
  short:"<mark>Once the wind stopped, they had to reckon with the identity of the One it obeyed.</mark>",
  tags:["storm","faith","disciples"],
  places:["sea-of-galilee"],
  body:"<p>Waves were filling the boat while Jesus slept on a cushion. The disciples woke Him with a question about whether He cared if they died (Mark 4:35–38).</p><p>At His word the sea grew calm. Their new question concerned His identity (4:39–41). Read Psalm 107:23–30 beside it and notice who stills the waves for desperate sailors.</p>",
  verses:[{"t":"Peace, be still!","r":"Mark 4:39"}],
  timeline:[["c. AD 28","A storm fills the boat"],["Then","Jesus commands the sea and questions their fear"]],
  why:"Mark lets the disciples’ question linger. What does this rescue tell us about Jesus?",
  sources:[["Mark 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%204&version=NKJV"],["Mark 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-4/"]]
},
{
  id:"nain-widow",
  topic:"gospels",
  book:"Luke",
  year:28,
  q:"Why did Jesus stop a funeral procession at Nain?",
  short:"<mark>He saw a widow burying her only son and had compassion on her.</mark>",
  tags:["widow","compassion","resurrection"],
  places:["nain"],
  body:"<p>Two crowds met at the gate. One followed Jesus into town and the other accompanied the grieving mother out. Luke records no request before Jesus approached her (Luke 7:11–13).</p><p>Jesus touched the open coffin, spoke to the young man and gave him back to his mother alive. The witnesses praised God for visiting His people (7:14–17).</p>",
  verses:[{"t":"Do not weep.","r":"Luke 7:13"}],
  timeline:[["c. AD 28","Jesus meets the widow"],["Then","Her son sits up and speaks"]],
  why:"The command to stop weeping came from the One who could give her son back. We can sit with mourners without demanding they stop grieving.",
  sources:[["Luke 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%207&version=NKJV"],["Luke 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-7/"]]
},
{
  id:"lazarus-tears",
  topic:"gospels",
  book:"John",
  year:30,
  q:"Why did Jesus weep if He knew He would raise Lazarus?",
  short:"<mark>Jesus knew the outcome and still entered into the sorrow of those He loved.</mark>",
  tags:["Lazarus","Martha","Mary","grief"],
  places:["bethany"],
  body:"<p>Before reaching Bethany, Jesus told His disciples He would wake Lazarus. He told Martha that He Himself is the resurrection and the life (John 11:11–15, 23–27).</p><p>When Mary fell at His feet and others wept around her, Jesus was deeply troubled. He wept, went to the tomb and called Lazarus out by name (11:32–44).</p>",
  verses:[{"t":"Jesus wept.","r":"John 11:35"}],
  timeline:[["c. AD 30","Jesus joins the mourners"],["Then","Lazarus comes out alive"]],
  why:"Tears at a graveside are compatible with strong faith in the resurrection.",
  sources:[["John 11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%2011&version=NKJV"],["John 11 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-11/"]]
},
{
  id:"footwashing",
  topic:"gospels",
  book:"John",
  year:30,
  q:"Why did Jesus wash His disciples’ feet?",
  short:"<mark>Their Lord knelt to serve them and told them to follow His example.</mark>",
  tags:["Peter","servanthood","feet"],
  places:["jerusalem"],
  body:"<p>John begins with what Jesus knew about His authority and His return to God. Then Jesus took a towel. Peter objected until Jesus explained that Peter needed to receive His washing (John 13:1–10).</p><p>After returning to the table Jesus affirmed their titles for Him, Teacher and Lord. If their Master washed feet, no servant could claim to be above such work (13:12–17).</p>",
  differ:{"views":[["A continuing practice","Some churches regularly wash feet together in obedience to John 13:14."],["A pattern of service","Others understand verse 15 to call for equivalent acts of humble care in each setting."]],"unity":"We all receive cleansing from Jesus and owe each other humble service. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"You also ought to wash one another's feet.","r":"John 13:14"}],
  timeline:[["c. AD 30","Jesus takes up a towel"],["Then","He explains His example"]],
  why:"Whose inconvenient need have I quietly decided is someone else’s job?",
  sources:[["John 13 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%2013&version=NKJV"],["John 13 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-13/"]]
},
{
  id:"emmaus-road",
  topic:"gospels",
  book:"Luke",
  year:30,
  q:"What did Jesus teach the two travelers on the road to Emmaus?",
  short:"<mark>The Messiah’s suffering and glory belonged together in God’s plan all along.</mark>",
  tags:["Cleopas","resurrection","prophecy"],
  places:["jerusalem","emmaus"],
  body:"<p>Cleopas and his companion knew about the crucifixion and the report of an empty tomb. Yet they spoke of their hope for Israel’s redemption in the past tense (Luke 24:13–24).</p><p>Beginning with Moses and the Prophets, Jesus showed how Scripture spoke about Him. They recognized Him as He broke bread and hurried back to Jerusalem that night (24:25–35).</p>",
  verses:[{"t":"He expounded to them in all the Scriptures the things concerning Himself.","r":"Luke 24:27"}],
  timeline:[["c. AD 30","Jesus explains the Scriptures"],["Then","The travelers return to the disciples"]],
  why:"The cross that seemed to end their hope was part of the very redemption they longed for.",
  sources:[["Luke 24 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%2024&version=NKJV"],["Luke 24 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-24/"]]
},
{
  id:"justification",
  topic:"doctrine",
  book:"Romans",
  year:57,
  q:"What does it mean to be justified by faith?",
  short:"<mark>God declares those who trust Jesus righteous on the basis of Christ’s work.</mark>",
  tags:["justification","faith","peace"],
  places:["rome"],
  body:"<p>Paul puts Abraham beside a worker collecting wages. A worker receives what is owed. Abraham believed God, who counted his faith for righteousness (Romans 4:1–8).</p><p>Jesus was delivered up for our offenses and raised for our justification. Paul names one immediate result for believers, peace with God through our Lord (4:23–5:2).</p>",
  verses:[{"t":"We have peace with God through our Lord Jesus Christ.","r":"Romans 5:1"}],
  timeline:[["c. AD 57","Paul writes to believers in Rome"],["Then","He explains why they can rejoice even in trials"]],
  why:"When conscience brings up a real sin, confess it and look to Christ’s finished work for your standing with God.",
  sources:[["Romans 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Romans%205&version=NKJV"],["Romans 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/romans-5/"]]
},
{
  id:"adoption",
  topic:"doctrine",
  book:"Romans",
  year:57,
  q:"What does it mean that God adopts us?",
  short:"<mark>God gives believers the standing of beloved children and makes them heirs with Christ.</mark>",
  tags:["adoption","heirs","prayer"],
  places:["rome"],
  body:"<p>Paul contrasts the fear of a slave with the freedom of children calling on their Father. The Spirit bears witness that we belong to God (Romans 8:14–17).</p><p>Why then do adopted children still groan? Paul says we await the redemption of our bodies. The family relationship is real now, and its full inheritance still lies ahead (8:18–25).</p>",
  verses:[{"t":"Abba, Father.","r":"Romans 8:15"}],
  timeline:[["c. AD 57","Paul describes life in the Spirit"],["Then","He looks ahead to bodily redemption"]],
  why:"A suffering Christian can still approach God with the confidence of a child who belongs at home.",
  sources:[["Romans 8 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Romans%208&version=NKJV"],["Romans 8 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/romans-8/"]]
},
{
  id:"sanctification",
  topic:"doctrine",
  book:"1 Thessalonians",
  year:51,
  q:"What is sanctification?",
  short:"<mark>God sets His people apart for Himself and teaches them to live in holiness.</mark>",
  tags:["sanctification","holiness","growth"],
  places:["thessalonica"],
  body:"<p>Paul tells believers already pleasing God to keep growing. He gets specific about sexual purity, self-control and refusing to take advantage of another person (1 Thessalonians 4:1–8).</p><p>He also urges growth in brotherly love and faithful work (4:9–12). At the close he prays that God Himself will sanctify them completely and points to His faithfulness (5:23–24).</p>",
  verses:[{"t":"This is the will of God, your sanctification.","r":"1 Thessalonians 4:3"}],
  timeline:[["c. AD 51","Paul urges the church to grow"],["Then","He prays for God to complete His work"]],
  why:"The way we treat another person’s body, time and trust belongs to our worship of God.",
  sources:[["1 Thessalonians 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Thessalonians%204&version=NKJV"],["1 Thessalonians 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-thessalonians-4/"]]
},
{
  id:"incarnation",
  topic:"doctrine",
  book:"John",
  year:-5,
  q:"How can Jesus be both God and man?",
  short:"<mark>The eternal Son took a real human nature while remaining fully God.</mark>",
  tags:["Word","incarnation","humanity"],
  places:["bethlehem"],
  body:"<p>John says the Word was with God, was God and made all created things (John 1:1–3). When the Word became flesh, the Creator entered the world He made.</p><p>Jesus experienced hunger and fatigue (Matthew 4:2, John 4:6). Hebrews 2:14–18 explains why sharing our flesh and blood mattered. He could die for us and help us when tempted.</p>",
  verses:[{"t":"The Word became flesh and dwelt among us.","r":"John 1:14"}],
  timeline:[["c. 5 BC","Jesus is born in Bethlehem"],["Then","His disciples witness His glory"]],
  why:"The One we approach for mercy knows human weakness from experience and has never sinned (Hebrews 4:15–16).",
  sources:[["John 1 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%201&version=NKJV"],["John 1 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-1/"]]
},
{
  id:"grace-works",
  topic:"doctrine",
  book:"Ephesians",
  year:61,
  q:"If salvation is a gift, why do good works matter?",
  short:"<mark>God saves us by grace through faith and creates us in Christ to do good.</mark>",
  tags:["grace","faith","good works"],
  places:["ephesus"],
  body:"<p>Paul begins with people dead in sin. God makes them alive with Christ because He is rich in mercy (Ephesians 2:1–7). No one can claim credit for that rescue.</p><p>Read verses 8–10 together. Works cannot purchase salvation, yet God has already prepared good works for His people. Later Paul gives an example, working honestly so we can share with someone in need (4:28).</p>",
  verses:[{"t":"We are His workmanship.","r":"Ephesians 2:10"}],
  timeline:[["c. AD 61","Paul reminds the Ephesians of grace"],["Then","He describes a changed walk"]],
  why:"We can help a neighbor freely when we have nothing left to prove to God.",
  sources:[["Ephesians 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Ephesians%202&version=NKJV"],["Ephesians 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/ephesians-2/"]]
},
{
  id:"repentance",
  topic:"doctrine",
  book:"2 Corinthians",
  year:56,
  q:"How is repentance different from feeling guilty?",
  short:"<mark>Godly sorrow leads us to turn from sin toward God.</mark>",
  tags:["repentance","sorrow","sin"],
  places:["corinth"],
  body:"<p>Paul regretted causing pain with a letter until he heard what came of it. His joy came from the Corinthians’ repentance (2 Corinthians 7:8–10).</p><p>Verse 11 names what changed. They took the matter seriously and wanted to put it right. Zacchaeus likewise put a price on making restitution when he welcomed Jesus (Luke 19:1–10).</p>",
  verses:[{"t":"For godly sorrow produces repentance leading to salvation, not to be regretted.","r":"2 Corinthians 7:10"}],
  timeline:[["c. AD 56","Titus reports the church’s response"],["Then","Paul rejoices over their changed conduct"]],
  why:"After an apology, ask what harm can be repaired and what obedience looks like today.",
  sources:[["2 Corinthians 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Corinthians%207&version=NKJV"],["2 Corinthians 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-corinthians-7/"]]
},
{
  id:"new-birth",
  topic:"doctrine",
  book:"John",
  year:27,
  q:"What did Jesus mean by being born again?",
  short:"<mark>Entering God’s kingdom requires new life from the Holy Spirit.</mark>",
  tags:["Nicodemus","new birth","regeneration"],
  places:["jerusalem"],
  body:"<p>Nicodemus came with religious learning and respect for Jesus’ signs. Jesus told this teacher of Israel he needed a birth no human parent could give (John 3:1–8).</p><p>Jesus compared the Spirit’s work to wind. We hear its sound even when we cannot trace its path. He then directed Nicodemus to believe in the Son lifted up for sinners (3:9–18).</p>",
  differ:{"views":[["Cleansing and renewal","Many hear in water and Spirit an echo of God’s promise to cleanse and renew His people in Ezekiel 36:25–27."],["Baptism","Others understand the water as a reference to baptism joined to the work of the Spirit."]],"unity":"We depend on the Spirit for life and look to the same Savior. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"Unless one is born again, he cannot see the kingdom of God.","r":"John 3:3"}],
  timeline:[["c. AD 27","Nicodemus visits at night"],["Then","Jesus points him to the Son"]],
  why:"A long religious résumé cannot give life. Jesus invites even a teacher to come to Him in faith.",
  sources:[["John 3 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%203&version=NKJV"],["John 3 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-3/"]]
},
{
  id:"intercession",
  topic:"doctrine",
  book:"Hebrews",
  year:67,
  q:"What is Jesus doing for us now as High Priest?",
  short:"<mark>The risen Jesus lives forever to intercede for those who come to God through Him.</mark>",
  tags:["priest","intercession","prayer"],
  places:[],
  body:"<p>Death interrupted every earthly priest’s ministry. Jesus holds His priesthood permanently because He lives forever (Hebrews 7:23–25).</p><p>His intercession requires no fresh sacrifice. He offered Himself once for all and now appears in God’s presence for us (7:26–28, 9:24–28).</p>",
  verses:[{"t":"He always lives to make intercession for them.","r":"Hebrews 7:25"}],
  timeline:[["c. AD 67","Hebrews explains Christ’s lasting priesthood"],["Then","The writer invites believers to draw near in Hebrews 10:19–22"]],
  why:"When you struggle to find words for prayer, remember who already represents you before the Father.",
  sources:[["Hebrews 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Hebrews%207&version=NKJV"],["Hebrews 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/hebrews-7/"]]
},
{
  id:"church-body",
  topic:"doctrine",
  book:"1 Corinthians",
  year:55,
  q:"Why does Paul call the church the body of Christ?",
  short:"<mark>Christ unites different people so that each belongs and each needs the others.</mark>",
  tags:["church","body","belonging"],
  places:["corinth"],
  body:"<p>Paul gives a voice to a foot that feels inferior to a hand. Its complaint cannot remove it from the body. Then he addresses the eye that thinks it can dispense with the hand (1 Corinthians 12:14–21).</p><p>God gives special honor to members others may overlook. The test comes when one member suffers or receives honor. The whole body is meant to share the occasion (12:22–27).</p>",
  verses:[{"t":"Now you are the body of Christ, and members individually.","r":"1 Corinthians 12:27"}],
  timeline:[["c. AD 55","Paul addresses divisions at Corinth"],["Then","He shows the church the way of love in chapter 13"]],
  why:"Think of someone whose quiet work you would miss. Paul gives us reason to honor that person now.",
  sources:[["1 Corinthians 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Corinthians%2012&version=NKJV"],["1 Corinthians 12 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-corinthians-12/"]]
},
{
  id:"lords-supper",
  topic:"doctrine",
  book:"1 Corinthians",
  year:55,
  q:"What do Christians proclaim at the Lord’s Supper?",
  short:"<mark>By sharing the bread and cup we proclaim the Lord’s death until He comes.</mark>",
  tags:["communion","bread","cup"],
  places:["corinth"],
  body:"<p>Some Corinthians were eating well while others went hungry. Paul took them back to the night Jesus was betrayed, when He gave thanks and spoke of His body given for them (1 Corinthians 11:17–25).</p><p>The meal looks back to the cross and forward to Christ’s return. Paul calls each participant to examine himself and the gathered church to wait for one another (11:26–34).</p>",
  differ:{"views":[["Remembrance","Some emphasize the bread and cup as signs through which the church remembers Christ in faith."],["Christ’s presence","Some emphasize spiritual participation in Christ (1 Corinthians 10:16). Others affirm His bodily presence with the bread and wine."]],"unity":"We gather in gratitude to the one Lord who gave Himself for us. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"You proclaim the Lord’s death till He comes.","r":"1 Corinthians 11:26"}],
  timeline:[["c. AD 55","Paul recalls Jesus’ words at supper"],["Then","He corrects the way Corinth gathers"]],
  why:"Remembering a Savior who gave Himself rules out humiliating a poorer believer at His table.",
  sources:[["1 Corinthians 11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Corinthians%2011&version=NKJV"],["1 Corinthians 11 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-corinthians-11/"]]
},
{
  id:"resurrection-body",
  topic:"doctrine",
  book:"1 Corinthians",
  year:55,
  q:"Will our resurrection bodies be physical?",
  short:"<mark>Yes. God will raise His people bodily, free from decay and death.</mark>",
  tags:["resurrection","body","eternity"],
  places:["corinth"],
  body:"<p>Paul answers a question about the body by asking readers to picture a seed. What grows looks different from what was planted, yet God gives each seed its own body (1 Corinthians 15:35–44).</p><p>A spiritual body is fitted for life by the Spirit. The risen Jesus invited His disciples to touch Him and ate fish in front of them (Luke 24:36–43). Paul calls Him the firstfruits of those who have died (1 Corinthians 15:20).</p>",
  verses:[{"t":"The body is sown in corruption, it is raised in incorruption.","r":"1 Corinthians 15:42"}],
  timeline:[["c. AD 55","Paul answers objections in Corinth"],["Then","He describes the change at the last trumpet"]],
  why:"Paul ends with a reason to keep serving. Because Christ rose, our labor in Him has a future.",
  sources:[["1 Corinthians 15 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Corinthians%2015&version=NKJV"],["1 Corinthians 15 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-corinthians-15/"]]
},
{
  id:"forgiveness",
  topic:"doctrine",
  book:"Ephesians",
  year:61,
  q:"What does it mean to forgive as God forgave us?",
  short:"<mark>God’s mercy in Christ gives us the reason and pattern for releasing a personal debt.</mark>",
  tags:["forgiveness","anger","kindness"],
  places:["ephesus"],
  body:"<p>Paul tells people who know anger to put away bitterness, slander and malice. In their place he calls for kindness and tenderhearted forgiveness (Ephesians 4:26–32).</p><p>Forgiveness leaves vengeance with God (Romans 12:19). Jesus also instructs disciples to confront sin and involve others when needed (Matthew 18:15–17). Telling the truth and seeking protection are consistent with mercy.</p>",
  verses:[{"t":"Forgiving one another.","r":"Ephesians 4:32"}],
  timeline:[["c. AD 61","Paul addresses anger and harmful speech"],["Then","He calls the church to walk in love in Ephesians 5:1–2"]],
  why:"You can surrender revenge without pretending trust has already been restored.",
  sources:[["Ephesians 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Ephesians%204&version=NKJV"],["Ephesians 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/ephesians-4/"]]
},
{
  id:"abraham-isaac",
  topic:"hard",
  book:"Genesis",
  year:-2050,
  q:"Why did God ask Abraham to offer Isaac?",
  short:"<mark>Genesis calls it a test of faith, and God Himself stopped Abraham and supplied a ram.</mark>",
  tags:["Abraham","Isaac","Moriah"],
  places:[],
  body:"<p>The tension is especially sharp because God had promised descendants through Isaac (Genesis 21:12). Hebrews 11:17–19 says Abraham reasoned that God could even raise the dead.</p><p>The angel ordered Abraham to lay no hand on Isaac. Abraham saw the ram and offered it in his son’s place (Genesis 22:9–14). God explicitly forbids child sacrifice in Deuteronomy 12:31.</p>",
  verses:[{"t":"God will provide for Himself the lamb for a burnt offering.","r":"Genesis 22:8"}],
  timeline:[["c. 2050 BC","Abraham and Isaac climb the mountain"],["Then","God spares Isaac and provides a ram"]],
  why:"No one may use this unique test to justify harming a child.",
  sources:[["Genesis 22 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%2022&version=NKJV"],["Genesis 22 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/genesis-22/"]]
},
{
  id:"uzzah-ark",
  topic:"hard",
  book:"2 Samuel",
  year:-1003,
  q:"Why did Uzzah die when he tried to steady the ark?",
  short:"<mark>Touching the holy ark violated an explicit warning, and David later acknowledged a wider failure.</mark>",
  tags:["Uzzah","ark","holiness"],
  places:["jerusalem"],
  body:"<p>The oxen stumbled as the ark rode on a new cart. Uzzah reached out and died beside it. David himself reacted with anger and fear (2 Samuel 6:1–10).</p><p>Numbers 4:15 warned against touching holy things. David later gathered the Levites and admitted that they had failed to seek God in the prescribed way. This time they carried the ark on their shoulders (1 Chronicles 15:11–15).</p>",
  verses:[{"t":"God struck him there for his error.","r":"2 Samuel 6:7"}],
  timeline:[["c. 1003 BC","The procession stops"],["Then","Three months later David brings the ark to Jerusalem"]],
  why:"David learned to ask what God had commanded before trying again.",
  sources:[["2 Samuel 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Samuel%206&version=NKJV"],["2 Samuel 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-samuel-6/"]]
},
{
  id:"elisha-bears",
  topic:"hard",
  book:"2 Kings",
  year:-850,
  q:"Why did bears attack the youths who mocked Elisha?",
  short:"<mark>The passage presents a public rejection of the Lord’s prophet followed by a severe judgment.</mark>",
  tags:["Elisha","bears","Bethel"],
  places:["bethel","jericho"],
  body:"<p>Elisha had just taken up Elijah’s mantle, crossed the Jordan and brought healing to Jericho’s water by God’s word (2 Kings 2:13–22). On the road to Bethel a group came out to ridicule him.</p><p>Elisha pronounced a curse in the Lord’s name. Two bears mauled forty-two of them. The account gives neither their exact ages nor a death toll (2:23–25). It gives Christians no license to retaliate (Romans 12:14).</p>",
  verses:[{"t":"Go up, you baldhead!","r":"2 Kings 2:23"}],
  timeline:[["c. 850 BC","Elisha leaves Jericho"],["Then","The group mocks him near Bethel"]],
  why:"Keep the severity of the story in view without adding details to make the victims seem more deserving.",
  sources:[["2 Kings 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Kings%202&version=NKJV"],["2 Kings 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-kings-2/"]]
},
{
  id:"psalm-babylon",
  topic:"hard",
  book:"Psalms",
  year:-580,
  q:"How can Psalm 137 speak of dashing babies against rocks?",
  short:"<mark>The psalm gives voice to the anguish of exiles crying out for Babylon to face its own violence.</mark>",
  tags:["lament","revenge","exile"],
  places:["babylon","jerusalem"],
  body:"<p>Captors demand a cheerful song from people mourning ruined Jerusalem. The singers remember Edom urging the destruction on and ask for Babylon to be repaid in kind (Psalm 137:1–9).</p><p>The final image is horrifying. Scripture records this appeal to justice without commanding us to carry it out. Paul tells believers to leave vengeance to God and feed a hungry enemy (Romans 12:19–21).</p>",
  differ:{"views":[["A cry of anguish","Some stress how the psalm brings the raw grief of devastated families before God."],["A prophetic judgment","Others emphasize the announced downfall of Babylon and the reversal of its cruelty (Isaiah 13:16–19)."]],"unity":"We entrust judgment to God and follow Jesus in loving our enemies. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"By the rivers of Babylon.","r":"Psalm 137:1"}],
  timeline:[["c. 580 BC","Exiles mourn Zion"],["Then","Their captors demand a song"]],
  why:"We can bring the ugliest wounds to God in prayer and still obey Jesus’ call to love our enemies.",
  sources:[["Psalm 137 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Psalms%20137&version=NKJV"],["Psalm 137 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/psalm-137/"]]
},
{
  id:"proverbs-fool",
  topic:"hard",
  book:"Proverbs",
  year:-700,
  q:"Should I answer a fool or stay silent in Proverbs 26:4–5?",
  short:"<mark>The two sayings warn against two different dangers in a foolish argument.</mark>",
  tags:["wisdom","fool","speech"],
  places:[],
  body:"<p>Verse 4 warns that answering on a fool’s terms can make you just like him. If someone resorts to insults, returning the insult teaches everyone that mockery wins.</p><p>Verse 5 warns that silence can leave someone wise in his own eyes. A calm question that exposes a false assumption may be the most loving reply. The reasons attached to each command guide the choice.</p>",
  verses:[{"t":"Lest you also be like him.","r":"Proverbs 26:4"}],
  timeline:[["c. 700 BC","Hezekiah’s men copy Solomon’s proverbs (25:1)"],["Then","The collection pairs two warnings about answering fools"]],
  why:"Before replying, ask whether your words will expose an error or simply repeat it.",
  sources:[["Proverbs 26 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Proverbs%2026&version=NKJV"],["Proverbs 26 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/proverbs-26/"]]
},
{
  id:"jeremiah-plans",
  topic:"hard",
  book:"Jeremiah",
  year:-594,
  q:"Does Jeremiah 29:11 promise me a prosperous life right now?",
  short:"<mark>God promised a future to a displaced people who still faced a long exile.</mark>",
  tags:["plans","prosperity","exiles"],
  places:["babylon","jerusalem"],
  body:"<p>Jeremiah sent a letter from Jerusalem telling the exiles to plant gardens, raise families and pray for Babylon. Prophets promising an easy way out were deceiving them (Jeremiah 29:1–9).</p><p>The promise of return follows a reference to seventy years (29:10–14). Many would spend their lives in Babylon. God’s faithfulness to His people could be trusted even while they waited.</p>",
  verses:[{"t":"To give you a future and a hope.","r":"Jeremiah 29:11"}],
  timeline:[["c. 594 BC","Jeremiah writes to Babylon"],["Then","The exiles are told to settle down and pray"]],
  why:"This verse gives us reason to trust the One who keeps His promises. It supplies no deadline for a new job or an end to hardship.",
  sources:[["Jeremiah 29 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Jeremiah%2029&version=NKJV"],["Jeremiah 29 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/jeremiah-29/"]]
},
{
  id:"judge-not",
  topic:"hard",
  book:"Matthew",
  year:28,
  q:"Does “Judge not” mean I can never correct someone?",
  short:"<mark>Jesus requires us to confront our own sin before trying to help a brother.</mark>",
  tags:["judgment","hypocrisy","speck"],
  places:[],
  body:"<p>Picture someone with a plank jutting from his eye offering to remove a speck from yours. Jesus exposes the absurdity of demanding a standard we excuse ourselves from meeting (Matthew 7:1–4).</p><p>Verse 5 ends with the speck being removed. Later Jesus tells us to recognize false prophets by their fruit (7:15–20). His warning leaves room for careful discernment and humble help.</p>",
  verses:[{"t":"First remove the plank from your own eye.","r":"Matthew 7:5"}],
  timeline:[["c. AD 28","Jesus warns against hypocrisy"],["Then","He teaches how to recognize false prophets"]],
  why:"Before correcting someone, confess where you need the very mercy you are about to offer.",
  sources:[["Matthew 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%207&version=NKJV"],["Matthew 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-7/"]]
},
{
  id:"hate-family",
  topic:"hard",
  book:"Luke",
  year:29,
  q:"Why does Jesus say a disciple must hate his family?",
  short:"<mark>Jesus demands first allegiance, even above family loyalties and our own lives.</mark>",
  tags:["discipleship","family","hate"],
  places:[],
  body:"<p>Matthew 10:37 expresses the comparison directly. Anyone who loves father or mother more than Jesus is unworthy of Him. Jesus also rebuked people who used religion to avoid supporting parents (Mark 7:9–13).</p><p>In Luke 14:25–33 Jesus asks a crowd to count the cost like a builder planning a tower. Following Him may cost family approval. It never excuses cruelty toward relatives.</p>",
  verses:[{"t":"He cannot be My disciple.","r":"Luke 14:26"}],
  timeline:[["c. AD 29","Jesus turns to the crowds"],["Then","He gives two examples of counting the cost"]],
  why:"We can honor parents and still refuse a demand to abandon Christ.",
  sources:[["Luke 14 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%2014&version=NKJV"],["Luke 14 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-14/"]]
},
{
  id:"rich-ruler",
  topic:"hard",
  book:"Mark",
  year:29,
  q:"Must every Christian sell everything like the rich young ruler?",
  short:"<mark>Jesus really required this man to sell his possessions, and He requires every disciple to put Him first.</mark>",
  tags:["wealth","rich ruler","discipleship"],
  places:[],
  body:"<p>Mark says Jesus looked at the man and loved him before giving this command. The man’s sorrow revealed what he could not bear to release (Mark 10:17–22).</p><p>Jesus then warned all the disciples how hard it is for the rich to enter the kingdom. Paul tells wealthy believers to place their hope in God and share generously (1 Timothy 6:17–19).</p>",
  verses:[{"t":"Sell whatever you have and give to the poor.","r":"Mark 10:21"}],
  timeline:[["c. AD 29","The man walks away sorrowful"],["Then","Jesus teaches about wealth and salvation"]],
  why:"The harder question may be what I would refuse to give up if Jesus asked.",
  sources:[["Mark 10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%2010&version=NKJV"],["Mark 10 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-10/"]]
},
{
  id:"sword-peace",
  topic:"hard",
  book:"Matthew",
  year:28,
  q:"Why did the Prince of Peace say He came to bring a sword?",
  short:"<mark>Jesus warned that loyalty to Him would divide even households.</mark>",
  tags:["peace","sword","mission"],
  places:[],
  body:"<p>Read the next sentences. Jesus describes family members turning against one another and asks disciples to love Him above their closest relations (Matthew 10:35–39). Luke’s parallel uses the word division (Luke 12:51–53).</p><p>Earlier in the same chapter Jesus tells His messengers to offer peace and flee persecution (Matthew 10:12–14, 23). The sword describes conflict they will face, without authorizing violence.</p>",
  verses:[{"t":"I did not come to bring peace but a sword.","r":"Matthew 10:34"}],
  timeline:[["c. AD 28","Jesus sends out the Twelve"],["Then","He warns of opposition at home"]],
  why:"A peaceful witness may still meet hostility. We need neither provoke it nor abandon Jesus to avoid it.",
  sources:[["Matthew 10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%2010&version=NKJV"],["Matthew 10 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-10/"]]
},
{
  id:"faith-mountains",
  topic:"hard",
  book:"Mark",
  year:30,
  q:"Does Mark 11:24 guarantee anything I ask for in faith?",
  short:"<mark>Jesus calls us to trust God boldly in prayer while submitting to His will.</mark>",
  tags:["prayer","faith","mountains"],
  places:["jerusalem","bethany"],
  body:"<p>The disciples marveled at a withered fig tree. Jesus directed their attention to God and taught them to pray with confidence. He immediately addressed their duty to forgive (Mark 11:20–25).</p><p>In Gethsemane Jesus affirmed His Father’s power, asked for the cup to pass and submitted to His Father’s will (Mark 14:36). First John 5:14 likewise connects confidence with asking according to God’s will.</p>",
  verses:[{"t":"Believe that you receive them, and you will have them.","r":"Mark 11:24"}],
  timeline:[["c. AD 30","Peter notices the withered tree"],["Then","Jesus teaches about prayer and forgiveness"]],
  why:"An unanswered request alone gives us no warrant to accuse a grieving believer of weak faith.",
  sources:[["Mark 11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%2011&version=NKJV"],["Mark 11 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-11/"]]
},
{
  id:"thorn-flesh",
  topic:"hard",
  book:"2 Corinthians",
  year:56,
  q:"What was Paul’s thorn in the flesh, and why did it remain?",
  short:"<mark>Paul leaves the thorn unnamed but tells us it guarded him from pride and displayed Christ’s power.</mark>",
  tags:["Paul","thorn","weakness"],
  places:["corinth"],
  body:"<p>After describing extraordinary revelations, Paul calls the thorn a messenger of Satan. He pleaded three times for its removal (2 Corinthians 12:1–8).</p><p>The Lord answered with sufficient grace. Paul could speak gladly of weakness because Christ’s power rested on him, even as he continued to face insults, hardships and persecution (12:9–10).</p>",
  differ:{"views":[["Physical affliction","Some connect the thorn with the bodily illness Paul mentions in Galatians 4:13–15."],["Opposition","Others point to persecution and the hostile messengers described in 2 Corinthians 11:13–15."]],"unity":"Whatever the thorn was, we depend together on the grace of Jesus. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"My grace is sufficient for you.","r":"2 Corinthians 12:9"}],
  timeline:[["c. AD 56","Paul recounts his repeated prayers"],["Then","He tells Corinth how Christ answered"]],
  why:"Paul prayed for relief without shame. Continued weakness did not mean Christ had abandoned him.",
  sources:[["2 Corinthians 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Corinthians%2012&version=NKJV"],["2 Corinthians 12 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-corinthians-12/"]]
},
{
  id:"genealogy-women",
  topic:"gospels",
  book:"Matthew",
  year:-5,
  q:"Why does Matthew name women in Jesus’ genealogy?",
  short:"<mark>Their stories show how God kept His promise to Abraham and David through unexpected families.</mark>",
  tags:["Tamar","Rahab","Ruth","genealogy"],
  places:["bethlehem"],
  body:"<p>Matthew names Tamar, Rahab and Ruth, then identifies Solomon’s mother through Uriah (Matthew 1:3–6). That wording recalls David’s wrongdoing even in a royal family line (2 Samuel 11).</p><p>Ruth came from Moab and joined herself to Israel’s God (Ruth 1:16). At the end of the list Matthew changes his pattern and identifies Mary as the mother of Jesus (Matthew 1:16–18).</p>",
  verses:[{"t":"Boaz begot Obed by Ruth.","r":"Matthew 1:5"}],
  timeline:[["c. 5 BC","Matthew traces David’s line"],["Then","The genealogy reaches Mary and Jesus"]],
  why:"Family shame and foreign ancestry posed no obstacle to God’s faithfulness.",
  sources:[["Matthew 1 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%201&version=NKJV"],["Matthew 1 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-1/"]]
},
{
  id:"magi",
  topic:"gospels",
  book:"Matthew",
  year:-4,
  q:"Were three wise men at the manger on the night Jesus was born?",
  short:"<mark>Matthew names three kinds of gifts but gives neither the number of visitors nor the exact night.</mark>",
  tags:["wise men","star","gifts"],
  places:["jerusalem","bethlehem"],
  body:"<p>Luke describes shepherds finding a baby in a manger (Luke 2:8–16). Matthew’s travelers from the east arrive in Jerusalem after Jesus’ birth and later enter a house in Bethlehem (Matthew 2:1–11).</p><p>Herod learned when the star appeared and used a two-year age range in his order (2:7, 16). His murderous precaution does not establish the child’s precise age when the travelers arrived.</p>",
  verses:[{"t":"They presented gifts to Him: gold, frankincense, and myrrh.","r":"Matthew 2:11"}],
  timeline:[["c. 4 BC","The visitors ask about a king"],["Then","They worship Jesus and take another road home"]],
  why:"The detail Matthew stresses is the contrast between outsiders who worship and a king who plots.",
  sources:[["Matthew 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%202&version=NKJV"],["Matthew 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-2/"]]
},
{
  id:"egypt-flight",
  topic:"gospels",
  book:"Matthew",
  year:-4,
  q:"How does Jesus’ flight to Egypt fulfill Hosea 11:1?",
  short:"<mark>Matthew shows the Son retracing the path of Israel, the people God called His son.</mark>",
  tags:["Hosea","Egypt","Joseph"],
  places:["bethlehem","nazareth"],
  body:"<p>Hosea looks back to the exodus and grieves that Israel turned to idols (Hosea 11:1–4). Matthew knows this history and applies its pattern to Jesus, whom Joseph took to Egypt to escape Herod.</p><p>After Herod died, God called the family back (Matthew 2:13–23). In the wilderness Jesus later obeyed the very commands Israel had struggled to keep (Matthew 4:1–11).</p>",
  verses:[{"t":"Out of Egypt I called My Son.","r":"Matthew 2:15"}],
  timeline:[["c. 4 BC","Joseph takes the child to Egypt"],["Then","The family returns and settles in Nazareth"]],
  why:"Reading Hosea alongside Matthew lets us see how the faithful Son carries Israel’s story forward.",
  sources:[["Matthew 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%202&version=NKJV"],["Matthew 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-2/"]]
},
{
  id:"john-lamb",
  topic:"gospels",
  book:"John",
  year:27,
  q:"Why did John call Jesus the Lamb of God?",
  short:"<mark>John identified Jesus as God’s provision for removing the world’s sin.</mark>",
  tags:["John the Baptist","lamb","sin"],
  places:["jordan-river"],
  body:"<p>John was baptizing when he pointed away from himself to the One coming after him (John 1:19–34). Isaiah had described a servant led like a lamb who would bear the sins of many (Isaiah 53:7–12).</p><p>Other passages deepen the picture. Paul calls Christ our Passover (1 Corinthians 5:7), and Revelation 5:9 celebrates the Lamb who purchased people from every nation by His blood.</p>",
  verses:[{"t":"The Lamb of God.","r":"John 1:29"}],
  timeline:[["c. AD 27","John identifies Jesus"],["Then","Two disciples begin following Him"]],
  why:"John’s title tells us what we need Jesus to do about our guilt.",
  sources:[["John 1 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%201&version=NKJV"],["John 1 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-1/"]]
},
{
  id:"andrew",
  topic:"gospels",
  book:"John",
  year:27,
  q:"How did Simon Peter first meet Jesus?",
  short:"<mark>Andrew went to find his brother and brought him to Jesus.</mark>",
  tags:["Andrew","Peter","witness"],
  places:[],
  body:"<p>Two disciples heard John the Baptist identify Jesus as the Lamb. They followed Jesus and spent the rest of the day with Him. One was Andrew (John 1:35–40).</p><p>Andrew shared his discovery with Simon. Jesus looked at Simon and gave him the name Cephas (1:41–42). Mark 1:16–18 describes the further call to leave their nets and follow Him.</p>",
  verses:[{"t":"We have found the Messiah.","r":"John 1:41"}],
  timeline:[["c. AD 27","Andrew spends time with Jesus"],["Then","He introduces Simon to Him"]],
  why:"A quiet invitation from a brother stands near the beginning of Peter’s public ministry.",
  sources:[["John 1 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%201&version=NKJV"],["John 1 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-1/"]]
},
{
  id:"nazareth-rejection",
  topic:"gospels",
  book:"Luke",
  year:28,
  q:"Why did the people of Nazareth turn against Jesus?",
  short:"<mark>Jesus challenged their expectation of special treatment by recalling God’s mercy to outsiders.</mark>",
  tags:["Isaiah","Elijah","Elisha"],
  places:["nazareth","sidon"],
  body:"<p>The synagogue initially marveled at His gracious words. Jesus anticipated a demand that He repeat the works reported from Capernaum (Luke 4:16–24).</p><p>He recalled a widow near Sidon who received Elijah and Naaman the Syrian whom God cleansed through Elisha (1 Kings 17, 2 Kings 5). Anger replaced admiration, and the crowd drove Jesus out (Luke 4:25–30).</p>",
  verses:[{"t":"All those in the synagogue, when they heard these things, were filled with wrath.","r":"Luke 4:28"}],
  timeline:[["c. AD 28","Jesus reads Isaiah"],["Then","His neighbors drive Him out"]],
  why:"How do we respond when God gives a blessing we wanted to someone we consider an outsider?",
  sources:[["Luke 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%204&version=NKJV"],["Luke 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-4/"]]
},
{
  id:"fish-catch",
  topic:"gospels",
  book:"Luke",
  year:28,
  q:"Why did Peter ask Jesus to leave after the great catch of fish?",
  short:"<mark>The catch made Peter conscious of his own sin in the presence of the Lord.</mark>",
  tags:["Peter","boats","disciples"],
  places:["sea-of-galilee"],
  body:"<p>Simon had worked through the night without success. At Jesus’ word he let the nets down again. The catch was so heavy that partners came to help and both boats began to sink (Luke 5:1–7).</p><p>Peter fell at Jesus’ knees. Jesus answered his fear with a new calling, and the fishermen left the boats behind to follow Him (5:8–11).</p>",
  verses:[{"t":"I am a sinful man, O Lord.","r":"Luke 5:8"}],
  timeline:[["c. AD 28","The nets begin to break"],["Then","Jesus calls Simon to gather people"]],
  why:"Jesus already knew the truth Peter confessed and still called him into service.",
  sources:[["Luke 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%205&version=NKJV"],["Luke 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-5/"]]
},
{
  id:"matthew-table",
  topic:"gospels",
  book:"Mark",
  year:28,
  q:"Why did Jesus eat with tax collectors and sinners?",
  short:"<mark>Jesus came to call sinners to repentance, just as a physician goes to the sick.</mark>",
  tags:["Levi","tax collectors","meals"],
  places:["capernaum"],
  body:"<p>Jesus called Levi from his tax booth. A meal followed with many other tax collectors and sinners among the guests. Religious critics asked the disciples why their Teacher kept such company (Mark 2:13–16).</p><p>Jesus answered with the image of a doctor. Luke 5:31–32 makes the aim clear. The welcome extended at the table was an invitation to turn to God.</p>",
  verses:[{"t":"Those who are well have no need of a physician.","r":"Mark 2:17"}],
  timeline:[["c. AD 28","Levi leaves his booth"],["Then","Jesus answers criticism at the meal"]],
  why:"We can extend hospitality to someone who has yet to put their life in order.",
  sources:[["Mark 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%202&version=NKJV"],["Mark 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-2/"]]
},
{
  id:"twelve-number",
  topic:"gospels",
  book:"Luke",
  year:28,
  q:"Why did Jesus choose twelve apostles?",
  short:"<mark>The number recalls Israel’s twelve tribes, and Jesus gave these men a distinctive mission.</mark>",
  tags:["apostles","prayer","tribes"],
  places:[],
  body:"<p>After a night in prayer Jesus chose twelve from a larger group of disciples (Luke 6:12–16). Mark 3:14–15 describes their first responsibilities, being with Jesus and going out to preach with His authority.</p><p>Jesus later linked their future service explicitly to the twelve tribes (Luke 22:28–30). After Judas died, the disciples sought a witness of the resurrection to take his place (Acts 1:21–26).</p>",
  verses:[{"t":"He called His disciples to Himself; and from them He chose twelve.","r":"Luke 6:13"}],
  timeline:[["c. AD 28","Jesus spends the night in prayer"],["Then","He names the apostles"]],
  why:"Their witness began with time spent in the company of Jesus.",
  sources:[["Luke 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%206&version=NKJV"],["Luke 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-6/"]]
},
{
  id:"poor-spirit",
  topic:"gospels",
  book:"Matthew",
  year:28,
  q:"Who are the poor in spirit?",
  short:"<mark>They are people who recognize their need before God and have no spiritual wealth to boast of.</mark>",
  tags:["Beatitudes","humility","kingdom"],
  places:[],
  body:"<p>Jesus opens the Sermon on the Mount by promising the kingdom to the poor in spirit. Isaiah 66:2 likewise describes God looking with favor on a humble person who trembles at His word.</p><p>The tax collector in Luke 18:9–14 illustrates that posture. He asks for mercy while the other man recites his accomplishments. Jesus says the one asking for mercy went home justified.</p>",
  verses:[{"t":"Blessed are the poor in spirit.","r":"Matthew 5:3"}],
  timeline:[["c. AD 28","Jesus sits down to teach"],["Then","He describes those who mourn and the meek"]],
  why:"A person who comes to God empty-handed is ready to receive a gift.",
  sources:[["Matthew 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%205&version=NKJV"],["Matthew 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-5/"]]
},
{
  id:"salt-light",
  topic:"gospels",
  book:"Matthew",
  year:28,
  q:"How can we let our light shine without showing off?",
  short:"<mark>Jesus asks whose praise we want when people see our good works.</mark>",
  tags:["salt","light","witness"],
  places:[],
  body:"<p>In Matthew 5:13–16 a lamp belongs on a stand because people need its light. The intended result is that witnesses praise the Father.</p><p>In Matthew 6:1–4 Jesus warns about giving to win admiration. Generosity can be visible when it helps others, and secret giving can train our hearts to live without applause.</p>",
  verses:[{"t":"Let your light so shine before men.","r":"Matthew 5:16"}],
  timeline:[["c. AD 28","Jesus compares disciples to light"],["Then","He warns about performing for praise"]],
  why:"Would I still give if the recipient never learned my name?",
  sources:[["Matthew 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%205&version=NKJV"],["Matthew 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-5/"]]
},
{
  id:"lords-prayer",
  topic:"gospels",
  book:"Matthew",
  year:28,
  q:"Why did Jesus teach us to ask for daily bread?",
  short:"<mark>He taught His disciples to bring ordinary needs to their Father one day at a time.</mark>",
  tags:["prayer","Father","daily bread"],
  places:[],
  body:"<p>The prayer begins with God’s name, kingdom and will. Then Jesus gives us words for food, forgiveness and protection (Matthew 6:9–13). Bodily needs belong in prayer.</p><p>Later Jesus points to birds fed by the Father and warns against borrowing tomorrow’s worries (6:25–34). Notice the plural in the prayer. We ask for bread for others as well as ourselves.</p>",
  verses:[{"t":"Give us this day our daily bread.","r":"Matthew 6:11"}],
  timeline:[["c. AD 28","Jesus teaches His disciples to pray"],["Then","He addresses anxiety about necessities"]],
  why:"Praying for our bread may prompt me to share what is in my cupboard.",
  sources:[["Matthew 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%206&version=NKJV"],["Matthew 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-6/"]]
},
{
  id:"enemy-love",
  topic:"gospels",
  book:"Matthew",
  year:28,
  q:"How did Jesus tell us to love our enemies?",
  short:"<mark>He gave concrete commands to do good and pray for people who mistreat us.</mark>",
  tags:["love","enemies","persecution"],
  places:[],
  body:"<p>Jesus points to sunshine and rain given to the righteous and unrighteous alike (Matthew 5:43–48). The Father’s generosity supplies a pattern for His children.</p><p>Romans 12:17–21 applies the command to hunger, thirst and revenge. We can meet a real need while leaving judgment to God. Paul also recognizes limits to the peace one person can secure (verse 18).</p>",
  verses:[{"t":"Love your enemies … and pray for those who spitefully use you and persecute you.","r":"Matthew 5:44"}],
  timeline:[["c. AD 28","Jesus addresses retaliation"],["Then","He calls His hearers to pray for persecutors"]],
  why:"A first act of love can be praying for an enemy’s repentance while maintaining a safe boundary.",
  sources:[["Matthew 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%205&version=NKJV"],["Matthew 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-5/"]]
},
{
  id:"centurion",
  topic:"gospels",
  book:"Luke",
  year:28,
  q:"What amazed Jesus about the centurion’s faith?",
  short:"<mark>The officer trusted that Jesus could heal by a word from a distance.</mark>",
  tags:["centurion","faith","authority"],
  places:["capernaum"],
  body:"<p>Local elders considered the centurion worthy because he had helped build their synagogue. The officer himself sent friends to say he felt unworthy to receive Jesus under his roof (Luke 7:1–7).</p><p>He knew from military life that a command could take effect beyond the commander’s immediate presence. He trusted Jesus to speak with that kind of authority over sickness (7:8–10).</p>",
  verses:[{"t":"I have not found such great faith, not even in Israel!","r":"Luke 7:9"}],
  timeline:[["c. AD 28","The elders plead for the servant"],["Then","Messengers return to find him well"]],
  why:"Faith rests on the authority of Christ even when we have no merit to offer.",
  sources:[["Luke 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%207&version=NKJV"],["Luke 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-7/"]]
},
{
  id:"sower",
  topic:"gospels",
  book:"Mark",
  year:28,
  q:"What do the four soils in the parable of the sower represent?",
  short:"<mark>They picture four responses to the same word of God.</mark>",
  tags:["soil","seed","parable"],
  places:["sea-of-galilee"],
  body:"<p>On the path the word is taken away. Rocky ground receives it joyfully but gives it no root when trouble comes (Mark 4:13–17). Quick enthusiasm alone cannot tell us whether seed will bear fruit.</p><p>Thorns are cares, deceptive riches and competing desires. Good soil describes people who hear, welcome the word and bear fruit in differing amounts (4:18–20).</p>",
  verses:[{"t":"The sower sows the word.","r":"Mark 4:14"}],
  timeline:[["c. AD 28","Jesus teaches from a boat"],["Then","He explains the soils to His followers"]],
  why:"Which ordinary concern is crowding out a word of Scripture I already know?",
  sources:[["Mark 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%204&version=NKJV"],["Mark 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-4/"]]
},
{
  id:"jairus-delay",
  topic:"gospels",
  book:"Mark",
  year:28,
  q:"Why did Jesus stop for a woman while Jairus’s daughter was dying?",
  short:"<mark>Jesus brought the woman’s healing into the open and called Jairus to trust Him even after news of death.</mark>",
  tags:["Jairus","daughter","healing"],
  places:[],
  body:"<p>The woman had suffered for twelve years. She touched Jesus’ garment, felt the change and tried to remain unnoticed. Jesus listened to her whole story and addressed her as daughter (Mark 5:25–34).</p><p>While He spoke, messengers announced the girl’s death. Jesus went on to take the twelve-year-old by the hand and raise her (5:35–43). Neither daughter was beyond His care.</p>",
  verses:[{"t":"Do not be afraid; only believe.","r":"Mark 5:36"}],
  timeline:[["c. AD 28","Jesus speaks peace to the woman"],["Then","He raises Jairus’s daughter"]],
  why:"The story gives us reason to trust Christ with delays we cannot explain without promising the same outcome in every illness.",
  sources:[["Mark 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Mark%205&version=NKJV"],["Mark 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/mark-5/"]]
},
{
  id:"loaves",
  topic:"gospels",
  book:"John",
  year:29,
  q:"Why did Jesus have the disciples gather the leftovers after feeding five thousand?",
  short:"<mark>Jesus explicitly told them to gather the fragments so nothing would be lost.</mark>",
  tags:["loaves","fish","bread"],
  places:["bethsaida"],
  body:"<p>Andrew had found a boy with five barley loaves and two fish. After Jesus gave thanks and distributed the food, the people ate as much as they wanted (John 6:5–11).</p><p>The fragments filled twelve baskets. Later Jesus asked His disciples to remember the basket counts when they worried about bread (Mark 8:14–21). They had handled the evidence of His provision.</p>",
  verses:[{"t":"So that nothing is lost.","r":"John 6:12"}],
  timeline:[["c. AD 29","The crowd eats its fill"],["Then","The disciples gather twelve baskets"]],
  why:"Abundant provision and careful stewardship belong together in this meal.",
  sources:[["John 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%206&version=NKJV"],["John 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-6/"]]
},
{
  id:"peter-water",
  topic:"gospels",
  book:"Matthew",
  year:29,
  q:"What happened when Peter began to sink?",
  short:"<mark>Peter cried out to Jesus, who immediately took his hand.</mark>",
  tags:["Peter","water","fear"],
  places:["sea-of-galilee"],
  body:"<p>Peter stepped out only after Jesus invited him. He walked toward Jesus, noticed the strength of the wind and became afraid (Matthew 14:25–30).</p><p>Jesus caught him before asking about his doubt. When they entered the boat the wind stopped and the disciples worshiped Jesus as God’s Son (14:31–33).</p>",
  verses:[{"t":"Lord, save me.","r":"Matthew 14:30"}],
  timeline:[["c. AD 29","Peter steps onto the water"],["Then","Jesus takes his hand"]],
  why:"Even a frightened disciple can pray a three-word prayer to the right Person.",
  sources:[["Matthew 14 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%2014&version=NKJV"],["Matthew 14 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-14/"]]
},
{
  id:"bread-life",
  topic:"gospels",
  book:"John",
  year:29,
  q:"What did Jesus mean by calling Himself the bread of life?",
  short:"<mark>Jesus offers Himself as the source of lasting life to those who come and believe.</mark>",
  tags:["bread","manna","faith"],
  places:["capernaum"],
  body:"<p>The crowd wanted another meal and recalled manna in the wilderness. Jesus directed them to the Father who gives true bread from heaven (John 6:26–34).</p><p>In verse 35 coming to Him answers hunger and believing answers thirst. Later He speaks of giving His flesh for the life of the world (6:51), pointing toward His death.</p>",
  differ:{"views":[["Receiving by faith","Many read eating and drinking in verses 53–58 as vivid language for believing in the crucified Son."],["The Lord’s Supper","Others also hear an anticipation of believers receiving Christ in Communion."]],"unity":"We share one hope in Jesus, who gave His life for the world. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"I am the bread of life.","r":"John 6:35"}],
  timeline:[["c. AD 29","The crowd seeks Jesus after the feeding"],["Then","Jesus teaches in Capernaum"]],
  why:"What am I asking Jesus to give me that has become more important to me than Jesus Himself?",
  sources:[["John 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%206&version=NKJV"],["John 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-6/"]]
},
{
  id:"petermessiah",
  topic:"gospels",
  book:"Matthew",
  year:29,
  q:"How could Peter confess Jesus as Christ and then rebuke Him?",
  short:"<mark>Peter recognized the Messiah but resisted the suffering Jesus said His mission required.</mark>",
  tags:["Peter","Messiah","cross"],
  places:["caesarea-philippi"],
  body:"<p>Near Caesarea Philippi, Peter identified Jesus as the Christ and Son of the living God. Jesus credited the Father with revealing this to him (Matthew 16:13–17).</p><p>When Jesus described His death and resurrection, Peter tried to stop Him. Jesus exposed the human thinking behind the objection and called His followers to take up their crosses (16:21–26).</p>",
  verses:[{"t":"You are the Christ.","r":"Matthew 16:16"}],
  timeline:[["c. AD 29","Peter confesses Jesus’ identity"],["Then","He objects to the prediction of suffering"]],
  why:"A correct title for Jesus must be joined to a willingness to follow the path He chooses.",
  sources:[["Matthew 16 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Matthew%2016&version=NKJV"],["Matthew 16 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/matthew-16/"]]
},
{
  id:"transfiguration",
  topic:"gospels",
  book:"Luke",
  year:29,
  q:"What did Moses and Elijah discuss with Jesus at the transfiguration?",
  short:"<mark>They spoke of the departure Jesus would accomplish at Jerusalem.</mark>",
  tags:["Moses","Elijah","glory"],
  places:[],
  body:"<p>Shortly after predicting His suffering, Jesus took Peter, John and James up a mountain to pray. His appearance changed, and Moses and Elijah appeared in glory (Luke 9:22–31).</p><p>The conversation about His departure connects glory with the coming cross. When Peter proposed three shelters, the Father singled out His Son as the One they must hear (9:32–36).</p>",
  verses:[{"t":"This is My beloved Son. Hear Him!","r":"Luke 9:35"}],
  timeline:[["c. AD 29","Jesus prays on the mountain"],["Then","The disciples hear the Father"]],
  why:"The sight of glory confirms the words about suffering that the disciples found hard to accept.",
  sources:[["Luke 9 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%209&version=NKJV"],["Luke 9 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-9/"]]
},
{
  id:"good-samaritan",
  topic:"gospels",
  book:"Luke",
  year:29,
  q:"How did the good Samaritan change the lawyer’s question?",
  short:"<mark>Jesus turned a request to define a neighbor into a call to become one.</mark>",
  tags:["neighbor","mercy","parable"],
  places:["jerusalem","jericho"],
  body:"<p>The lawyer asked whom he had to love. Jesus described a man stripped and left half dead on the road from Jerusalem to Jericho. A priest and a Levite passed by (Luke 10:25–32).</p><p>The Samaritan approached, treated the wounds, arranged transport and paid for lodging. Jesus asked which traveler acted as a neighbor. The lawyer could identify him by the mercy he showed (10:33–37).</p>",
  verses:[{"t":"Go and do likewise.","r":"Luke 10:37"}],
  timeline:[["c. AD 29","A lawyer asks about eternal life"],["Then","Jesus sends him to practice mercy"]],
  why:"Neighbor love begins by moving toward a need, even across a boundary of distrust.",
  sources:[["Luke 10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%2010&version=NKJV"],["Luke 10 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-10/"]]
},
{
  id:"martha-mary",
  topic:"gospels",
  book:"Luke",
  year:29,
  q:"Was Martha wrong to serve while Mary listened?",
  short:"<mark>Jesus corrected Martha’s anxious distraction and defended Mary’s choice to listen.</mark>",
  tags:["Martha","Mary","service"],
  places:[],
  body:"<p>Martha welcomed Jesus into her home. As the work multiplied she asked Jesus to order her sister away from His feet to help (Luke 10:38–40).</p><p>Jesus gently named Martha’s many worries. He refused to take away Mary’s opportunity to hear His word. John 12:2 later describes Martha serving at another meal without a hint of rebuke.</p>",
  verses:[{"t":"Mary has chosen that good part.","r":"Luke 10:42"}],
  timeline:[["c. AD 29","Martha welcomes Jesus"],["Then","Jesus defends Mary’s place as a learner"]],
  why:"When serving makes us resent someone else’s attention to Jesus, it is time to listen again.",
  sources:[["Luke 10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%2010&version=NKJV"],["Luke 10 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-10/"]]
},
{
  id:"elder-son",
  topic:"gospels",
  book:"Luke",
  year:29,
  q:"Why does the prodigal son’s story end with the older brother outside?",
  short:"<mark>Jesus leaves His critics facing the same invitation to rejoice over a repentant sinner.</mark>",
  tags:["prodigal","elder brother","grace"],
  places:[],
  body:"<p>Religious leaders had complained that Jesus ate with sinners (Luke 15:1–2). After the lost sheep and coin are found, each celebration prepares us for the feast when the younger son returns.</p><p>The older brother resents his father’s generosity and refuses to enter. His father goes out and pleads with him. Jesus ends before telling us whether he joins the feast (15:25–32).</p>",
  verses:[{"t":"He was angry and would not go in.","r":"Luke 15:28"}],
  timeline:[["c. AD 29","The father welcomes the younger son"],["Then","He goes out to plead with the older son"]],
  why:"Can I celebrate God’s mercy toward someone whose sins have cost me something?",
  sources:[["Luke 15 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Luke%2015&version=NKJV"],["Luke 15 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/luke-15/"]]
},
{
  id:"thomas",
  topic:"gospels",
  book:"John",
  year:30,
  q:"How did Jesus respond to Thomas’s doubts about the resurrection?",
  short:"<mark>Jesus invited Thomas to examine His wounds and called him to believe.</mark>",
  tags:["Thomas","doubt","resurrection"],
  places:["jerusalem"],
  body:"<p>Thomas missed Jesus’ first visit to the gathered disciples and refused to rely on their report. Eight days later Jesus came through closed doors and addressed his specific objections (John 20:19–27).</p><p>John records Thomas’s confession without saying whether he touched the wounds. Jesus blessed future believers who would trust the testimony now preserved in this Gospel (20:28–31).</p>",
  verses:[{"t":"My Lord and my God!","r":"John 20:28"}],
  timeline:[["c. AD 30","Thomas hears the disciples’ report"],["Then","He encounters the risen Christ"]],
  why:"John wrote so readers who were never in that room could believe and receive life.",
  sources:[["John 20 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=John%2020&version=NKJV"],["John 20 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/john-20/"]]
},
{
  id:"abram-call",
  topic:"history",
  book:"Genesis",
  year:-2091,
  q:"Why did God call Abram away from home?",
  short:"<mark>God promised to make a nation from Abram and bless all families of the earth through him.</mark>",
  tags:["Abraham","promise","nations"],
  places:["haran","shechem"],
  body:"<p>Abram left Haran with Sarai and Lot before he possessed the land or had the promised child (Genesis 11:30–12:5). At Shechem God spoke of giving the land to his descendants.</p><p>Abram responded by building an altar (12:6–9). Paul later explains the promise of blessing to the nations in light of the gospel of Christ (Galatians 3:8–14).</p>",
  verses:[{"t":"I will bless you and make your name great.","r":"Genesis 12:2"}],
  timeline:[["c. 2091 BC","Abram leaves Haran"],["Then","God renews His promise at Shechem"]],
  why:"From the beginning God’s choice of one family looked toward blessing people far beyond it.",
  sources:[["Genesis 12 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%2012&version=NKJV"],["Genesis 12 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/genesis-12/"]]
},
{
  id:"jacob-name",
  topic:"history",
  book:"Genesis",
  year:-1900,
  q:"Why was Jacob given the name Israel?",
  short:"<mark>The new name marked his struggle with God and men on the night before meeting Esau.</mark>",
  tags:["Jacob","Israel","Esau"],
  places:["peniel"],
  body:"<p>Jacob feared his brother’s approach, prayed for rescue and sent gifts ahead (Genesis 32:6–21). Left alone, he wrestled until daybreak and refused to let go without a blessing.</p><p>The One who touched Jacob’s hip gave him a new name. Jacob called the place Peniel and walked away limping (32:22–32). Hosea 12:3–5 recalls his tears and plea for favor.</p>",
  verses:[{"t":"Your name shall no longer be called Jacob.","r":"Genesis 32:28"}],
  timeline:[["c. 1900 BC","Jacob wrestles through the night"],["Then","He meets Esau with a limp"]],
  why:"The man who struggled for a blessing left with a permanent reminder of dependence.",
  sources:[["Genesis 32 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Genesis%2032&version=NKJV"],["Genesis 32 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/genesis-32/"]]
},
{
  id:"burning-bush",
  topic:"history",
  book:"Exodus",
  year:-1446,
  q:"How did God answer Moses’ question “Who am I?”",
  short:"<mark>God promised His own presence with Moses.</mark>",
  tags:["Moses","Horeb","calling"],
  places:["mount-sinai"],
  body:"<p>At Horeb the Lord called Moses by name from a bush that burned without being consumed. He had seen Israel’s oppression and was sending Moses to Pharaoh (Exodus 3:1–10).</p><p>Moses questioned his fitness. God answered by promising to be with him and to bring the people back to worship on that mountain. He then revealed His name and covenant faithfulness (3:11–17).</p>",
  verses:[{"t":"I will certainly be with you.","r":"Exodus 3:12"}],
  timeline:[["c. 1446 BC","Moses turns aside at Horeb"],["Then","God commissions him to return to Egypt"]],
  why:"Moses could face Pharaoh because the God of Abraham had heard His people.",
  sources:[["Exodus 3 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Exodus%203&version=NKJV"],["Exodus 3 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/exodus-3/"]]
},
{
  id:"manna",
  topic:"history",
  book:"Exodus",
  year:-1446,
  q:"Why couldn’t Israel stockpile manna?",
  short:"<mark>God used daily portions to teach Israel trust and obedience.</mark>",
  tags:["manna","Sabbath","wilderness"],
  places:["elim","mount-sinai"],
  body:"<p>In the wilderness between Elim and Sinai, the people feared starvation. God supplied bread each morning. Food saved overnight against His instruction bred worms (Exodus 16:1–21).</p><p>On the sixth day He commanded a double portion. That food kept through the Sabbath (16:22–30). The difference lay in whether the people listened to the One providing it.</p>",
  verses:[{"t":"I will rain bread from heaven for you.","r":"Exodus 16:4"}],
  timeline:[["c. 1446 BC","God provides daily bread"],["Then","Israel gathers twice as much before the Sabbath"]],
  why:"The same God who taught daily dependence also made provision for rest.",
  sources:[["Exodus 16 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Exodus%2016&version=NKJV"],["Exodus 16 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/exodus-16/"]]
},
{
  id:"bronze-serpent",
  topic:"history",
  book:"Numbers",
  year:-1407,
  q:"Why did Moses put a bronze serpent on a pole?",
  short:"<mark>God gave the bitten Israelites a specific promise of life when they looked at it.</mark>",
  tags:["Moses","serpent","healing"],
  places:[],
  body:"<p>After Israel spoke against God and Moses, venomous serpents came among them. The people confessed and asked Moses to pray. God told him to raise a bronze serpent (Numbers 21:4–9).</p><p>Hezekiah later destroyed it because people burned incense to it (2 Kings 18:4). Jesus used the original rescue to explain how the Son of Man would be lifted up so believers might live (John 3:14–15).</p>",
  verses:[{"t":"When he looked at the bronze serpent, he lived.","r":"Numbers 21:9"}],
  timeline:[["c. 1407 BC","Moses intercedes for Israel"],["Then","Those who look receive life"]],
  why:"A sign meant to direct faith to God can become an idol if we give the object His honor.",
  sources:[["Numbers 21 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Numbers%2021&version=NKJV"],["Numbers 21 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/numbers-21/"]]
},
{
  id:"gideon",
  topic:"history",
  book:"Judges",
  year:-1170,
  q:"Why did God reduce Gideon’s army to three hundred?",
  short:"<mark>God made it impossible for Israel to credit its own strength for victory.</mark>",
  tags:["Gideon","Midian","faith"],
  places:[],
  body:"<p>Gideon began with thousands. The fearful went home, and a second test at the water left just three hundred (Judges 7:1–8). The chapter gives the reason before it describes the tests.</p><p>At night the men blew trumpets, broke jars and held torches. The Lord turned the enemy’s swords against one another (7:16–22). Scripture gives no reason to boast about the survivors’ drinking technique.</p>",
  verses:[{"t":"The people who are with you are too many for Me to give the Midianites into their hands.","r":"Judges 7:2"}],
  timeline:[["c. 1170 BC","Gideon dismisses most of his army"],["Then","The Midianite camp turns on itself"]],
  why:"A small force can remind us who deserves the credit for deliverance.",
  sources:[["Judges 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Judges%207&version=NKJV"],["Judges 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/judges-7/"]]
},
{
  id:"david-saul",
  topic:"history",
  book:"1 Samuel",
  year:-1015,
  q:"Why did David spare Saul in the cave?",
  short:"<mark>David refused to seize the throne by killing the king the Lord had anointed.</mark>",
  tags:["David","Saul","revenge"],
  places:["en-gedi"],
  body:"<p>David’s men saw Saul’s arrival in the cave as a God-given opportunity. David secretly cut Saul’s robe and was troubled even by that act (1 Samuel 24:1–7).</p><p>From a distance he displayed the cloth, confronted Saul with the truth and appealed to God for judgment (24:8–15). David and his men then returned to their stronghold (24:22).</p>",
  verses:[{"t":"My hand shall not be against you.","r":"1 Samuel 24:12"}],
  timeline:[["c. 1015 BC","Saul enters the cave"],["Then","David shows him the corner of his robe"]],
  why:"Refusing revenge did not require David to abandon safety or pretend Saul’s pursuit was just.",
  sources:[["1 Samuel 24 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Samuel%2024&version=NKJV"],["1 Samuel 24 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-samuel-24/"]]
},
{
  id:"david-covenant",
  topic:"history",
  book:"2 Samuel",
  year:-1000,
  q:"What house did God promise to build for David?",
  short:"<mark>God promised a royal line and an enduring throne.</mark>",
  tags:["David","covenant","throne"],
  places:["jerusalem"],
  body:"<p>David wanted to build a house for the ark. Through Nathan, God reminded David that He had taken him from tending sheep and established him as ruler (2 Samuel 7:1–11).</p><p>A son of David would build the temple, yet the promise reached beyond one building and one reign (7:12–16). Gabriel announced that Jesus would receive David’s throne and reign forever (Luke 1:30–33).</p>",
  verses:[{"t":"Your throne shall be established forever.","r":"2 Samuel 7:16"}],
  timeline:[["c. 1000 BC","David proposes a sanctuary"],["Then","Nathan announces the promise to David’s family"]],
  why:"The title Son of David carries a promise about the lasting rule of Jesus.",
  sources:[["2 Samuel 7 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Samuel%207&version=NKJV"],["2 Samuel 7 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-samuel-7/"]]
},
{
  id:"carmel",
  topic:"history",
  book:"1 Kings",
  year:-860,
  q:"What was at stake on Mount Carmel?",
  short:"<mark>Elijah called Israel to stop dividing its allegiance between the Lord and Baal.</mark>",
  tags:["Elijah","Baal","fire"],
  places:["mount-carmel"],
  body:"<p>The people initially gave no answer. Baal’s prophets called for fire without response. Elijah repaired the Lord’s altar with twelve stones and ordered water poured over the sacrifice (1 Kings 18:20–35).</p><p>His prayer asked God to turn the people’s hearts back. When the Lord sent fire, the people fell on their faces and confessed Him as God (18:36–39).</p>",
  verses:[{"t":"How long will you falter between two opinions?","r":"1 Kings 18:21"}],
  timeline:[["c. 860 BC","Elijah gathers the people"],["Then","The Lord answers by fire"]],
  why:"Elijah’s prayer exposes the goal of the confrontation, a people returning to God.",
  sources:[["1 Kings 18 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=1%20Kings%2018&version=NKJV"],["1 Kings 18 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/1-kings-18/"]]
},
{
  id:"naaman",
  topic:"history",
  book:"2 Kings",
  year:-850,
  q:"Why was Naaman angry about washing in the Jordan?",
  short:"<mark>He expected a public healing ceremony and thought the rivers of Damascus were better.</mark>",
  tags:["Naaman","Elisha","leprosy"],
  places:["damascus","jordan-river"],
  body:"<p>An Israelite servant girl pointed Naaman toward the prophet in Samaria. Elisha sent instructions through a messenger instead of coming out to perform the dramatic act Naaman imagined (2 Kings 5:1–12).</p><p>His servants asked whether he would have attempted something difficult. He finally dipped seven times as instructed and returned to confess Israel’s God (5:13–16). Elisha refused payment.</p>",
  verses:[{"t":"If the prophet had told you to do something great, would you not have done it?","r":"2 Kings 5:13"}],
  timeline:[["c. 850 BC","Naaman leaves angry"],["Then","He listens to his servants and is cleansed"]],
  why:"The powerful commander needed to hear people whose rank was far below his own.",
  sources:[["2 Kings 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Kings%205&version=NKJV"],["2 Kings 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-kings-5/"]]
},
{
  id:"josiah",
  topic:"history",
  book:"2 Kings",
  year:-622,
  q:"What happened when Josiah heard the lost Book of the Law?",
  short:"<mark>He grieved over Judah’s disobedience and sought the Lord’s word for his people.</mark>",
  tags:["Josiah","Huldah","law"],
  places:["jerusalem"],
  body:"<p>During temple repairs Hilkiah found the book and gave it to Shaphan. As the words were read, Josiah tore his clothes and sent messengers to inquire of the Lord (2 Kings 22:3–14).</p><p>Huldah confirmed judgment and spoke of God hearing the king’s humble response. Josiah gathered the people, read the covenant publicly and removed objects of idolatry (22:15–23:8).</p>",
  verses:[{"t":"He tore his clothes.","r":"2 Kings 22:11"}],
  timeline:[["c. 622 BC","The book is found during repairs"],["Then","Josiah renews the covenant"]],
  why:"Josiah let Scripture examine the practices an entire nation had come to accept.",
  sources:[["2 Kings 22 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=2%20Kings%2022&version=NKJV"],["2 Kings 22 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/2-kings-22/"]]
},
{
  id:"esther",
  topic:"history",
  book:"Esther",
  year:-474,
  q:"Why did Esther risk appearing before the king uninvited?",
  short:"<mark>Her people faced destruction, and her position gave her an opportunity to plead for them.</mark>",
  tags:["Esther","Mordecai","courage"],
  places:["susa"],
  body:"<p>Haman had obtained a decree against the Jews. Esther explained that entering the inner court without a summons could cost her life (Esther 3:8–15, 4:10–11).</p><p>Mordecai warned that palace walls would not secure her safety. Esther asked the Jews in Susa to fast with her, then approached the king without knowing whether he would extend the scepter (4:12–5:2).</p>",
  verses:[{"t":"If I perish, I perish.","r":"Esther 4:16"}],
  timeline:[["c. 474 BC","The Jews in Susa fast"],["Then","The king extends the golden scepter"]],
  why:"Courage can include asking a community to stand with us before taking a risk for others.",
  sources:[["Esther 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Esther%204&version=NKJV"],["Esther 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/esther-4/"]]
},
{
  id:"nehemiah",
  topic:"history",
  book:"Nehemiah",
  year:-445,
  q:"How did Nehemiah combine prayer with practical planning?",
  short:"<mark>He prayed over Jerusalem’s condition and prepared specific requests for the king.</mark>",
  tags:["Nehemiah","prayer","walls"],
  places:["susa","jerusalem"],
  body:"<p>News of ruined walls and burned gates moved Nehemiah to mourn, confess sin and pray for favor (Nehemiah 1:1–11). When the king asked what he wanted, Nehemiah prayed again.</p><p>He requested leave, travel letters and timber. After inspecting the walls at night he invited the people to rebuild and told them how God had helped him (2:5–18).</p>",
  verses:[{"t":"I prayed to the God of heaven.","r":"Nehemiah 2:4"}],
  timeline:[["c. 445 BC","The king notices Nehemiah’s sadness"],["Then","Nehemiah requests help and surveys the damage"]],
  why:"A detailed plan can be an expression of dependence on God.",
  sources:[["Nehemiah 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Nehemiah%202&version=NKJV"],["Nehemiah 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/nehemiah-2/"]]
},
{
  id:"jonah",
  topic:"history",
  book:"Jonah",
  year:-760,
  q:"Why was Jonah upset when Nineveh repented?",
  short:"<mark>Jonah had feared all along that God would show mercy to Israel’s enemies.</mark>",
  tags:["Jonah","mercy","repentance"],
  places:["nineveh"],
  body:"<p>Nineveh believed God’s warning and turned from violence. God withheld the announced disaster (Jonah 3:5–10). Jonah complained by reciting truths about God’s patience and kindness.</p><p>The Lord used a plant Jonah valued to question his priorities. Jonah grieved its loss while resenting compassion for a whole city (4:5–11). The book leaves God’s final question with the reader.</p>",
  verses:[{"t":"I know that You are a gracious and merciful God.","r":"Jonah 4:2"}],
  timeline:[["c. 760 BC","Nineveh turns from violence"],["Then","God questions Jonah’s anger"]],
  why:"Do I delight in the mercy of God when it reaches someone I regard as an enemy?",
  sources:[["Jonah 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Jonah%204&version=NKJV"],["Jonah 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/jonah-4/"]]
},
{
  id:"daniel-prayer",
  topic:"history",
  book:"Daniel",
  year:-539,
  q:"Why did Daniel pray toward Jerusalem despite the king’s decree?",
  short:"<mark>Daniel continued his established practice of worship even when it became a crime.</mark>",
  tags:["Daniel","prayer","exile"],
  places:["babylon"],
  body:"<p>The new law forbade petitions to anyone except the king for thirty days. Daniel knew it was signed. He went home and prayed with thanksgiving as he had before (Daniel 6:6–11).</p><p>Solomon had prayed for exiles who would turn toward the land and the city in repentance (1 Kings 8:46–50). Daniel’s open windows expressed a hope that imperial orders could not erase.</p>",
  verses:[{"t":"He knelt down on his knees three times that day, and prayed and gave thanks before his God, as was his custom since early days.","r":"Daniel 6:10"}],
  timeline:[["c. 539 BC","The decree is signed"],["Then","Daniel continues to pray three times daily"]],
  why:"Habits formed in ordinary days can sustain faithfulness when those habits become costly.",
  sources:[["Daniel 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Daniel%206&version=NKJV"],["Daniel 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/daniel-6/"]]
},
{
  id:"philip-eunuch",
  topic:"first",
  book:"Acts",
  year:34,
  q:"How did Philip explain Isaiah to the Ethiopian official?",
  short:"<mark>Philip began with the servant led like a sheep to slaughter and told him about Jesus.</mark>",
  tags:["Philip","Ethiopia","Isaiah"],
  places:["jerusalem","gaza","ashdod"],
  body:"<p>The official was returning from worship in Jerusalem. Philip heard him reading Isaiah 53:7–8 and asked whether he understood it. The man invited Philip into his chariot and asked whom Isaiah meant (Acts 8:26–34).</p><p>Philip began where the man was reading. Their conversation led to a request for baptism, and the traveler continued home rejoicing (8:35–40).</p>",
  verses:[{"t":"Beginning at this Scripture, preached Jesus to him.","r":"Acts 8:35"}],
  timeline:[["c. AD 34","Philip joins the chariot"],["Then","The official is baptized"]],
  why:"A good first step in sharing Scripture is to ask what the reader already understands.",
  sources:[["Acts 8 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%208&version=NKJV"],["Acts 8 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/acts-8/"]]
},
{
  id:"cornelius",
  topic:"first",
  book:"Acts",
  year:40,
  q:"What did Peter’s vision of the sheet teach him about people?",
  short:"<mark>Peter learned that he must not treat Gentiles as people beyond the reach of the gospel.</mark>",
  tags:["Peter","Cornelius","Gentiles"],
  places:["joppa","caesarea"],
  body:"<p>Peter saw animals he regarded as unclean and heard a command against calling common what God had cleansed. Then messengers arrived from the Roman centurion Cornelius (Acts 10:9–23).</p><p>Inside the centurion’s home Peter explained the vision in terms of people. As he preached forgiveness through Jesus, the Holy Spirit fell on Gentiles and Peter ordered their baptism (10:28–48).</p>",
  verses:[{"t":"God has shown me that I should not call any man common or unclean.","r":"Acts 10:28"}],
  timeline:[["c. AD 40","Peter receives the vision in Joppa"],["Then","He enters a Gentile home in Caesarea"]],
  why:"God challenged a boundary that would have kept Peter from entering the very home where he was sent.",
  sources:[["Acts 10 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%2010&version=NKJV"],["Acts 10 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/acts-10/"]]
},
{
  id:"antioch-name",
  topic:"first",
  book:"Acts",
  year:44,
  q:"Where were disciples first called Christians?",
  short:"<mark>Acts first records the name in Antioch, where Barnabas and Saul taught the growing church.</mark>",
  tags:["Christians","Barnabas","Saul"],
  places:["antioch","jerusalem","tarsus"],
  body:"<p>Believers scattered after Stephen’s death carried the message far beyond Jerusalem. At Antioch the Lord brought many to faith. Barnabas came from Jerusalem and rejoiced at the grace he saw (Acts 11:19–24).</p><p>Barnabas found Saul in Tarsus and brought him back. They taught together for a year. Luke then records the name Christians, without telling us who coined it (11:25–26).</p>",
  verses:[{"t":"And the disciples were first called Christians in Antioch.","r":"Acts 11:26"}],
  timeline:[["c. AD 44","Barnabas recognizes God’s work"],["Then","He and Saul teach the church together"]],
  why:"The first community associated with this name soon sent relief to believers facing famine (Acts 11:27–30).",
  sources:[["Acts 11 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%2011&version=NKJV"],["Acts 11 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/acts-11/"]]
},
{
  id:"lydia",
  topic:"first",
  book:"Acts",
  year:50,
  q:"How did Lydia respond to the gospel in Philippi?",
  short:"<mark>The Lord opened her heart to Paul’s message, and she opened her home to his companions.</mark>",
  tags:["Lydia","Paul","hospitality"],
  places:["philippi","thyatira"],
  body:"<p>Paul and his fellow workers went outside the city to a riverside place of prayer. Lydia, a merchant from Thyatira who sold purple goods, listened to their teaching (Acts 16:11–14).</p><p>Following the baptism of her household, Lydia urged the travelers to stay with her. After leaving prison Paul and Silas returned to her house to encourage the believers (16:15, 40).</p>",
  verses:[{"t":"The Lord opened her heart to heed the things spoken by Paul.","r":"Acts 16:14"}],
  timeline:[["c. AD 50","Paul speaks beside the river"],["Then","Lydia welcomes the missionaries"]],
  why:"An ordinary home became a place where a new Christian community could find encouragement.",
  sources:[["Acts 16 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%2016&version=NKJV"],["Acts 16 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/acts-16/"]]
},
{
  id:"bereans",
  topic:"first",
  book:"Acts",
  year:50,
  q:"Why does Acts commend the Bereans for checking Paul’s teaching?",
  short:"<mark>They welcomed the message eagerly and examined Scripture daily to see whether it was true.</mark>",
  tags:["Bereans","Paul","discernment"],
  places:["berea","thessalonica"],
  body:"<p>In Thessalonica Paul had argued from Scripture that the Messiah had to suffer and rise (Acts 17:1–3). After opposition arose, the missionaries went to the synagogue at Berea.</p><p>The Bereans listened readily and tested what they heard against the Scriptures available to them. Many believed (17:10–12). Careful examination and eager faith belonged together.</p>",
  verses:[{"t":"They received the word with all readiness, and searched the Scriptures daily to find out whether these things were so.","r":"Acts 17:11"}],
  timeline:[["c. AD 50","Paul and Silas arrive at Berea"],["Then","Many believe after examining Scripture"]],
  why:"Keep an open Bible beside a sermon, even when the teacher is someone you trust.",
  sources:[["Acts 17 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Acts%2017&version=NKJV"],["Acts 17 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/acts-17/"]]
},
{
  id:"conscience",
  topic:"doctrine",
  book:"Romans",
  year:57,
  q:"How should Christians handle disagreements of conscience?",
  short:"<mark>Welcome one another and refuse to make a disputed practice a test of belonging to Christ.</mark>",
  tags:["conscience","disagreement","unity"],
  places:["rome"],
  body:"<p>In Rome one believer ate freely while another ate vegetables. Paul forbade contempt from the first and judgment from the second. Both were accountable to the Lord (Romans 14:1–12).</p><p>Freedom also carries responsibility. Paul would give up a food rather than use it to injure someone Christ died for (14:13–23). His subject is disputed practices, not permission to disregard clear commands.</p>",
  differ:{"views":[["Freedom to participate","Some can receive a particular food with thanksgiving and a clear conscience."],["Freedom to abstain","Others honor the Lord by abstaining from what they cannot receive in faith."]],"unity":"Christ died and rose to be Lord of both. Let us keep our unity in Christ (John 17:21, Ephesians 4:3, Romans 14)."},
  verses:[{"t":"God has received him.","r":"Romans 14:3"}],
  timeline:[["c. AD 57","Paul calls for mutual welcome"],["Then","He urges believers to pursue peace"]],
  why:"A shared meal can show whether we prize a brother or sister above getting our own way.",
  sources:[["Romans 14 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Romans%2014&version=NKJV"],["Romans 14 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/romans-14/"]]
},
{
  id:"fruit-spirit",
  topic:"doctrine",
  book:"Galatians",
  year:49,
  q:"How does the fruit of the Spirit differ from spiritual gifts?",
  short:"<mark>Fruit describes the character the Spirit grows in believers. Gifts equip different members to serve.</mark>",
  tags:["fruit","Spirit","character"],
  places:[],
  body:"<p>Paul contrasts the works of the flesh with love, joy, peace and the other qualities of life in the Spirit. He then warns against provoking and envying one another (Galatians 5:16–26).</p><p>The same Spirit distributes different abilities for the common good (1 Corinthians 12:4–11). A striking gift cannot excuse loveless behavior, as the next chapter makes clear (13:1–3).</p>",
  verses:[{"t":"The fruit of the Spirit is love.","r":"Galatians 5:22"}],
  timeline:[["c. AD 49","Paul contrasts flesh and Spirit"],["Then","He calls for gentle restoration in Galatians 6:1"]],
  why:"A useful question after serving is how the people around me experienced my patience and kindness.",
  sources:[["Galatians 5 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Galatians%205&version=NKJV"],["Galatians 5 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/galatians-5/"]]
},
{
  id:"armor-god",
  topic:"doctrine",
  book:"Ephesians",
  year:61,
  q:"What does it mean to put on the armor of God?",
  short:"<mark>Paul calls believers to stand against evil in the Lord’s strength using what He supplies.</mark>",
  tags:["armor","prayer","spiritual warfare"],
  places:["ephesus"],
  body:"<p>The enemy is spiritual, so Paul warns against treating flesh and blood as the ultimate adversary. Truth, righteousness and readiness from the gospel of peace equip believers to stand (Ephesians 6:10–15).</p><p>Faith is a shield, salvation a helmet and God’s word the Spirit’s sword. Paul immediately calls for persistent prayer and asks for courage to speak the gospel from prison (6:16–20).</p>",
  verses:[{"t":"Put on the whole armor of God.","r":"Ephesians 6:11"}],
  timeline:[["c. AD 61","Paul calls the church to stand"],["Then","He asks for prayer for bold speech"]],
  why:"When conflict becomes personal, remember that the person across from you is someone to whom you can bring peace.",
  sources:[["Ephesians 6 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Ephesians%206&version=NKJV"],["Ephesians 6 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/ephesians-6/"]]
},
{
  id:"philippians-strength",
  topic:"hard",
  book:"Philippians",
  year:61,
  q:"Does Philippians 4:13 promise success at anything I attempt?",
  short:"<mark>Paul is describing the strength Christ gives him to live faithfully in plenty or hunger.</mark>",
  tags:["contentment","strength","Paul"],
  places:["philippi"],
  body:"<p>The Philippians renewed their support for Paul. He thanked them while explaining that he had learned contentment in very different circumstances (Philippians 4:10–12).</p><p>Read verse 13 between the list of hardships and his thanks for their help in verse 14. Christ strengthened Paul through need, and his friends still did a beautiful thing by sharing his burden.</p>",
  verses:[{"t":"I can do all things through Christ who strengthens me.","r":"Philippians 4:13"}],
  timeline:[["c. AD 61","The Philippians renew their support"],["Then","Paul explains the secret of contentment"]],
  why:"We can pray for strength to endure a loss without calling the loss a failure of faith.",
  sources:[["Philippians 4 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=Philippians%204&version=NKJV"],["Philippians 4 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/philippians-4/"]]
},
{
  id:"faith-works-james",
  topic:"hard",
  book:"James",
  year:47,
  q:"Are James and Paul contradicting each other about Abraham’s faith?",
  short:"<mark>Paul asks how a sinner is counted righteous. James asks what kind of faith can leave a hungry neighbor unaided.</mark>",
  tags:["James","faith","works","Abraham"],
  places:[],
  body:"<p>Paul cites Genesis 15:6 to show that Abraham trusted God and received righteousness apart from wages he could earn (Romans 4:1–5). James challenges a claim to faith that produces only kind words (James 2:14–18).</p><p>James points to Abraham’s later obedience in Genesis 22. He says faith worked together with his actions and the earlier Scripture was fulfilled (James 2:21–23). Living trust becomes visible in obedience.</p>",
  verses:[{"t":"Faith by itself, if it does not have works, is dead.","r":"James 2:17"}],
  timeline:[["c. AD 47","James describes a neighbor lacking food"],["Then","He points to Abraham and Rahab"]],
  why:"A brother who needs dinner can experience the reality of our faith through a meal.",
  sources:[["James 2 (NKJV)","Bible Gateway","https://www.biblegateway.com/passage/?search=James%202&version=NKJV"],["James 2 commentary","David Guzik, Enduring Word","https://enduringword.com/bible-commentary/james-2/"]]
}
];




/* QA3 START */
window.QA3=[
{
 "id": "spirit-ot",
 "topic": "spirit",
 "book": "Psalms",
 "year": -1000,
 "q": "Was the Holy Spirit at work in the Old Testament?",
 "short": "Yes. <mark>The Spirit was hovering over the waters at creation</mark>, filled craftsmen, judges, kings and prophets, and was promised to all God’s people in the last days.",
 "tags": [
  "holy spirit",
  "old testament",
  "pentecost"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>The Spirit appears in the Bible’s second verse (Genesis 1:2). He filled Bezalel with skill to build the tabernacle (Exodus 31:3), came upon judges like Gideon and Samson (Judges 6:34; 14:6), and spoke through the prophets (2 Peter 1:21). After his sin with Bathsheba, David prayed, “do not take Your Holy Spirit from me” (Psalm 51:11).</p><p>The prophets also looked ahead to something greater. God promised to put His Spirit within His people and give them a new heart (Ezekiel 36:26–27), and to pour out His Spirit on all flesh (Joel 2:28). Jesus told the disciples that the Spirit who dwelt with them would be in them (John 14:17), and at Pentecost the promise was fulfilled (Acts 2:16–17).</p>",
 "differ": {
  "views": [
   [
    "A new indwelling at Pentecost",
    "Many teach that in the Old Testament the Spirit came upon chosen leaders for particular tasks, and that His permanent indwelling of every believer began at Pentecost (John 7:39; 14:17)."
   ],
   [
    "The same saving work, now poured out",
    "Others stress that Old Testament believers were also made alive and kept in faith by the Spirit, while Pentecost brought a fuller, worldwide outpouring."
   ]
  ],
  "unity": "Both views agree that the one Spirit has always been at work to save, and that every believer today has received Him. We share one Spirit and stay “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "The Spirit of God was hovering over the face of the waters.",
   "r": "Genesis 1:2"
  },
  {
   "t": "Do not take Your Holy Spirit from me.",
   "r": "Psalm 51:11"
  }
 ],
 "timeline": [
  [
   "Creation",
   "The Spirit hovers over the waters"
  ],
  [
   "c. 1000 BC",
   "David prays that the Spirit will not be taken"
  ],
  [
   "AD 30",
   "The Spirit is poured out at Pentecost"
  ]
 ],
 "why": "The Spirit who worked in Moses, David and the prophets is the same Spirit who lives in believers today.",
 "sources": [
  [
   "Psalm 51 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Psalm%2051&version=NKJV"
  ],
  [
   "Psalm 51 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/psalm-51/"
  ],
  [
   "Genesis 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/genesis-1/"
  ]
 ]
},
{
 "id": "pentecost",
 "topic": "spirit",
 "book": "Acts",
 "year": 30.2,
 "q": "What happened on the day of Pentecost?",
 "short": "Fifty days after the resurrection, <mark>the Holy Spirit was poured out on the disciples in Jerusalem</mark>. Peter preached Christ, and about three thousand people believed and were baptized.",
 "tags": [
  "pentecost",
  "holy spirit",
  "church"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Pentecost was the Feast of Weeks, a harvest festival that drew Jews from across the Roman world (Leviticus 23:15–16; Acts 2:5). The disciples were gathered when a sound like a mighty rushing wind filled the house, tongues as of fire rested on each one, and they began to speak in other languages. Visitors heard “the wonderful works of God” in their own tongues (Acts 2:1–11).</p><p>Peter explained that this was what Joel had promised (Acts 2:16–21). He preached the crucified and risen Jesus as Lord and Christ, called the crowd to repent and be baptized, and promised the gift of the Holy Spirit to all whom the Lord calls (2:36–39). The firstfruits of a worldwide harvest were gathered that day.</p>",
 "verses": [
  {
   "t": "I will pour out of My Spirit on all flesh.",
   "r": "Acts 2:17"
  },
  {
   "t": "That day about three thousand souls were added to them.",
   "r": "Acts 2:41"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus ascends and tells the disciples to wait"
  ],
  [
   "Pentecost",
   "The Spirit is poured out"
  ],
  [
   "Same day",
   "About three thousand are baptized"
  ]
 ],
 "why": "The church began not with a strategy but with the Spirit, the preached word and repentant hearts.",
 "sources": [
  [
   "Acts 2 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%202&version=NKJV"
  ],
  [
   "Acts 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-2/"
  ]
 ]
},
{
 "id": "grieve-quench",
 "topic": "spirit",
 "book": "Ephesians",
 "year": 61,
 "q": "What does it mean to grieve or quench the Holy Spirit?",
 "short": "<mark>We grieve the Spirit by sin that wounds others</mark> and quench Him by resisting or despising His work. Both warnings assume He is a person who loves us.",
 "tags": [
  "holy spirit",
  "speech",
  "sin"
 ],
 "places": [
  "ephesus",
  "thessalonica"
 ],
 "body": "<p>Paul’s warning “do not grieve the Holy Spirit of God” sits among commands about speech: no corrupt words, bitterness, wrath or slander, but kindness and forgiveness (Ephesians 4:29–32). Only a person can be grieved. The Spirit who sealed us for the day of redemption is pained when His people tear one another down.</p><p>“Do not quench the Spirit” uses the picture of putting out a fire (1 Thessalonians 5:19). Paul links it to despising prophecies, and he immediately adds “test all things; hold fast what is good” (5:20–21). We neither smother the Spirit’s work nor accept every claim without testing it.</p>",
 "verses": [
  {
   "t": "Do not grieve the Holy Spirit of God, by whom you were sealed for the day of redemption.",
   "r": "Ephesians 4:30"
  },
  {
   "t": "Do not quench the Spirit.",
   "r": "1 Thessalonians 5:19"
  }
 ],
 "timeline": [
  [
   "c. AD 51",
   "Paul writes to Thessalonica: do not quench the Spirit"
  ],
  [
   "c. AD 61",
   "Paul writes to Ephesus: do not grieve the Spirit"
  ]
 ],
 "why": "How we speak to one another is not a small matter. It touches the heart of God who lives in us.",
 "sources": [
  [
   "Ephesians 4 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ephesians%204&version=NKJV"
  ],
  [
   "Ephesians 4 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/ephesians-4/"
  ],
  [
   "1 Thessalonians 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-thessalonians-5/"
  ]
 ]
},
{
 "id": "blasphemy-spirit",
 "topic": "spirit",
 "book": "Mark",
 "year": 28,
 "q": "What is blasphemy against the Holy Spirit?",
 "short": "It is <mark>a settled, hard-hearted rejection of the Spirit’s witness to Jesus</mark> that calls His work evil. Worrying that you have committed it shows a tender conscience, not a hardened one.",
 "tags": [
  "holy spirit",
  "forgiveness",
  "unpardonable sin"
 ],
 "places": [
  "capernaum"
 ],
 "body": "<p>Jesus had been casting out demons by the Spirit of God, and the scribes said He did it by Beelzebul (Mark 3:22; Matthew 12:24–28). Jesus answered that every sin and blasphemy will be forgiven, but blasphemy against the Spirit will not. Mark explains why He said it: “because they said, ‘He has an unclean spirit’” (Mark 3:30).</p><p>The sin is not a careless word or a single act. It is looking at the Spirit’s clear testimony to Christ and deliberately calling it the work of Satan, a refusal that turns away from the only source of forgiveness. The gospel promises that whoever comes to Jesus will never be cast out (John 6:37), and that if we confess our sins, He is faithful and just to forgive us (1 John 1:9).</p>",
 "verses": [
  {
   "t": "Every sin and blasphemy will be forgiven men, but the blasphemy against the Spirit will not be forgiven men.",
   "r": "Matthew 12:31"
  },
  {
   "t": "Because they said, “He has an unclean spirit.”",
   "r": "Mark 3:30"
  }
 ],
 "timeline": [
  [
   "c. AD 28",
   "Scribes say Jesus casts out demons by Beelzebul"
  ],
  [
   "Then",
   "Jesus warns about blasphemy against the Spirit"
  ]
 ],
 "why": "Jesus spoke this warning to hardened critics, not to believers afraid they have gone too far. The door to Him is open.",
 "sources": [
  [
   "Mark 3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Mark%203&version=NKJV"
  ],
  [
   "Mark 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/mark-3/"
  ],
  [
   "Matthew 12 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-12/"
  ]
 ]
},
{
 "id": "spirit-prayer",
 "topic": "spirit",
 "book": "Romans",
 "year": 57,
 "q": "How does the Holy Spirit help us pray?",
 "short": "<mark>When we do not know what to pray, the Spirit intercedes for us</mark> according to the will of God, so our weakness does not cut us off from the Father.",
 "tags": [
  "prayer",
  "holy spirit",
  "weakness"
 ],
 "places": [
  "rome",
  "corinth"
 ],
 "body": "<p>Romans 8 describes believers groaning as they wait for the redemption of their bodies (8:22–25). In that waiting the Spirit helps us in our weakness. We do not know what to pray for as we ought, but He intercedes for us with groanings too deep for words, and the Father who searches hearts knows the mind of the Spirit (8:26–27).</p><p>The Spirit also gives us confidence to come to God as His children, crying “Abba, Father” (8:15–16), and Jude urges believers to keep “praying in the Holy Spirit” (Jude 20). Prayer is not a performance that depends on finding the right words. The Son intercedes for us in heaven (8:34), and the Spirit intercedes within us.</p>",
 "verses": [
  {
   "t": "Likewise the Spirit also helps in our weaknesses. For we do not know what we should pray for as we ought, but the Spirit Himself makes intercession for us with groanings which cannot be uttered.",
   "r": "Romans 8:26"
  },
  {
   "t": "He makes intercession for the saints according to the will of God.",
   "r": "Romans 8:27"
  }
 ],
 "timeline": [
  [
   "c. AD 57",
   "Paul writes Romans from Corinth"
  ]
 ],
 "why": "On the days you cannot find the words, you are still heard. The Spirit carries your prayer to the Father.",
 "sources": [
  [
   "Romans 8 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%208&version=NKJV"
  ],
  [
   "Romans 8 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/romans-8/"
  ]
 ]
},
{
 "id": "walk-spirit",
 "topic": "spirit",
 "book": "Galatians",
 "year": 49,
 "q": "What does it mean to walk in the Spirit?",
 "short": "It means <mark>depending on the Spirit day by day and following His lead</mark>, so that the desires of the flesh lose their grip and His fruit grows in us.",
 "tags": [
  "holy spirit",
  "flesh",
  "holiness"
 ],
 "places": [
  "antioch-of-pisidia"
 ],
 "body": "<p>Paul wrote to churches tempted to return to the law as their way to be right with God. Freedom in Christ is not license to indulge the flesh. Instead: “walk in the Spirit, and you shall not fulfill the lust of the flesh” (Galatians 5:13–16). The flesh and the Spirit are at war, and Paul names the works of the flesh plainly (5:17–21).</p><p>Walking happens step by step. We put to death the deeds of the body by the Spirit (Romans 8:13), set our minds on the things of the Spirit (8:5–6), and listen to His word. As we do, His fruit grows: love, joy, peace and the rest (Galatians 5:22–23). “If we live in the Spirit, let us also walk in the Spirit” (5:25).</p>",
 "verses": [
  {
   "t": "Walk in the Spirit, and you shall not fulfill the lust of the flesh.",
   "r": "Galatians 5:16"
  },
  {
   "t": "If we live in the Spirit, let us also walk in the Spirit.",
   "r": "Galatians 5:25"
  }
 ],
 "timeline": [
  [
   "c. AD 48",
   "Paul plants churches in southern Galatia"
  ],
  [
   "c. AD 49",
   "He writes Galatians"
  ]
 ],
 "why": "The Christian life is not willpower alone. It is daily dependence on the One who lives in us.",
 "sources": [
  [
   "Galatians 5 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Galatians%205&version=NKJV"
  ],
  [
   "Galatians 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/galatians-5/"
  ]
 ]
},
{
 "id": "spirit-guidance",
 "topic": "spirit",
 "book": "Acts",
 "year": 50,
 "q": "How does the Holy Spirit guide believers?",
 "short": "<mark>The Spirit guides us first through the Scriptures He inspired</mark>, and He also opens and closes doors, as He did for Paul on the way to Troas.",
 "tags": [
  "guidance",
  "holy spirit",
  "decisions"
 ],
 "places": [
  "troas",
  "philippi"
 ],
 "body": "<p>Jesus promised that the Spirit of truth would guide the apostles into all the truth (John 16:13). That promise gave us the New Testament, and the Spirit still leads believers by opening our understanding of His word (1 Corinthians 2:12–13; Psalm 119:105). He never leads against what He has written.</p><p>In Acts the Spirit also directed specific steps. Paul and his companions were forbidden to speak the word in Asia, and when they tried to enter Bithynia “the Spirit did not permit them”. At Troas a vision called them to Macedonia, and they concluded that God was calling them there (Acts 16:6–10). Guidance came as they kept moving, praying and weighing it together.</p>",
 "differ": {
  "views": [
   [
    "Guidance mainly through Scripture and wisdom",
    "Many believers stress that God guides mainly through His word, prayer, wise counsel and circumstances, and they are cautious about treating impressions as direct revelation."
   ],
   [
    "Guidance also through promptings",
    "Others expect the Spirit to give specific promptings, dreams or words today, always tested by Scripture and the counsel of the church (1 Thessalonians 5:20–21)."
   ]
  ],
  "unity": "Both agree that the Spirit never contradicts His word, and both seek to follow Christ obediently. Let us welcome one another without disputes over doubtful things (Romans 14:1) and stay one in Christ (John 17:21)."
 },
 "verses": [
  {
   "t": "When He, the Spirit of truth, has come, He will guide you into all truth.",
   "r": "John 16:13"
  },
  {
   "t": "They tried to go into Bithynia, but the Spirit did not permit them.",
   "r": "Acts 16:7"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus promises the Spirit of truth"
  ],
  [
   "c. AD 50",
   "Paul is led through Troas to Macedonia"
  ]
 ],
 "why": "You do not have to find God’s will alone. He has spoken in His word, and He leads those who follow it.",
 "sources": [
  [
   "Acts 16 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2016&version=NKJV"
  ],
  [
   "Acts 16 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-16/"
  ],
  [
   "John 16 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-16/"
  ]
 ]
},
{
 "id": "sealed-spirit",
 "topic": "spirit",
 "book": "Ephesians",
 "year": 61,
 "q": "What does it mean to be sealed with the Holy Spirit?",
 "short": "<mark>God marks believers as His own with the Spirit</mark>, who is the guarantee of the inheritance still to come.",
 "tags": [
  "holy spirit",
  "assurance",
  "inheritance"
 ],
 "places": [
  "ephesus"
 ],
 "body": "<p>In the ancient world a seal showed ownership and authenticity and protected what was inside. Paul says that when the Ephesians heard the gospel and believed, they “were sealed with the Holy Spirit of promise” (Ephesians 1:13). God put His own mark on them.</p><p>The Spirit is also “the guarantee of our inheritance,” a word used for a down payment that pledges the rest (1:14; 2 Corinthians 1:22). His presence now is a foretaste of the full redemption to come. That is why Paul can say believers are sealed “for the day of redemption” (Ephesians 4:30).</p>",
 "differ": {
  "views": [
   [
    "Sealed and kept",
    "Many see the seal as God’s promise that every true believer will be kept to the end (John 10:28–29; Philippians 1:6)."
   ],
   [
    "Sealed and called to continue",
    "Others hold that the seal is real and secure for those who continue in faith, and they take seriously the warnings against falling away (Hebrews 3:12–14)."
   ]
  ],
  "unity": "Both views rest assurance on God’s faithfulness and call believers to keep trusting Christ. Let us keep the unity of the Spirit who sealed us (Ephesians 4:3), as Jesus prayed (John 17:21)."
 },
 "verses": [
  {
   "t": "In Him you also trusted, after you heard the word of truth, the gospel of your salvation; in whom also, having believed, you were sealed with the Holy Spirit of promise.",
   "r": "Ephesians 1:13"
  },
  {
   "t": "Who is the guarantee of our inheritance until the redemption of the purchased possession.",
   "r": "Ephesians 1:14"
  }
 ],
 "timeline": [
  [
   "c. AD 61",
   "Paul writes Ephesians from prison"
  ]
 ],
 "why": "Your security in Christ rests on the mark God has put on you, not on how strong you feel today.",
 "sources": [
  [
   "Ephesians 1 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ephesians%201&version=NKJV"
  ],
  [
   "Ephesians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/ephesians-1/"
  ]
 ]
},
{
 "id": "spirit-convicts",
 "topic": "spirit",
 "book": "John",
 "year": 30,
 "q": "How does the Holy Spirit convict the world?",
 "short": "<mark>The Spirit exposes sin, shows the righteousness of Christ and announces that Satan is judged</mark>, opening hearts to the gospel.",
 "tags": [
  "holy spirit",
  "conviction",
  "evangelism"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>On the night before His death Jesus told the disciples it was to their advantage that He go away, because then He would send the Helper. “When He has come, He will convict the world of sin, and of righteousness, and of judgment” (John 16:7–8): sin, because people do not believe in Him; righteousness, because He goes to the Father; judgment, because the ruler of this world is judged (16:9–11).</p><p>We see this at Pentecost, when the hearers were “cut to the heart” and asked what they should do (Acts 2:37). Conviction is different from condemnation. The Spirit wounds in order to heal, leading us to repentance and to Christ (2 Corinthians 7:10; Romans 8:1).</p>",
 "verses": [
  {
   "t": "When He has come, He will convict the world of sin, and of righteousness, and of judgment.",
   "r": "John 16:8"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus promises the Helper in the upper room"
  ],
  [
   "Pentecost",
   "The hearers are cut to the heart"
  ]
 ],
 "why": "When we share the gospel, we are not alone. The Spirit is already at work in the hearts of those who hear.",
 "sources": [
  [
   "John 16 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2016&version=NKJV"
  ],
  [
   "John 16 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-16/"
  ]
 ]
},
{
 "id": "second-coming",
 "topic": "end",
 "book": "Acts",
 "year": 30.3,
 "q": "What will Jesus’ return be like?",
 "short": "<mark>Jesus will return personally, bodily and visibly</mark>, in glory, to raise the dead, judge the world and make all things new.",
 "tags": [
  "second coming",
  "return of christ",
  "hope"
 ],
 "places": [
  "mount-of-olives"
 ],
 "body": "<p>As the disciples watched Jesus ascend from the Mount of Olives, two angels said, “This same Jesus, who was taken up from you into heaven, will so come in like manner as you saw Him go into heaven” (Acts 1:9–12). His return will not be secret or symbolic: “every eye will see Him” (Revelation 1:7), like lightning that flashes across the sky (Matthew 24:27).</p><p>He will come on the clouds with His angels (Matthew 24:30–31), the dead in Christ will rise (1 Thessalonians 4:16), and He will judge the living and the dead (2 Timothy 4:1). Christians differ on the order of some end-time events, but all confess with the Nicene Creed that He “will come again in glory.”</p>",
 "verses": [
  {
   "t": "This same Jesus, who was taken up from you into heaven, will so come in like manner as you saw Him go into heaven.",
   "r": "Acts 1:11"
  },
  {
   "t": "Behold, He is coming with clouds, and every eye will see Him.",
   "r": "Revelation 1:7"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus ascends from the Mount of Olives"
  ],
  [
   "Future",
   "He returns in glory"
  ]
 ],
 "why": "History is not going in circles. It is heading toward the day we see Jesus.",
 "sources": [
  [
   "Acts 1 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%201&version=NKJV"
  ],
  [
   "Acts 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-1/"
  ],
  [
   "Revelation 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/revelation-1/"
  ]
 ]
},
{
 "id": "temple-stones",
 "topic": "end",
 "book": "Matthew",
 "year": 30.1,
 "q": "What did Jesus mean when He said no stone of the temple would be left on another?",
 "short": "<mark>He foretold the temple’s destruction, fulfilled when Rome burned it in AD 70</mark>, and used it to teach His disciples to watch for His return.",
 "tags": [
  "temple",
  "olivet discourse",
  "ad 70"
 ],
 "places": [
  "jerusalem",
  "mount-of-olives"
 ],
 "body": "<p>As the disciples admired the temple buildings, Jesus said, “not one stone shall be left here upon another, that shall not be thrown down” (Matthew 24:1–2). On the Mount of Olives they asked when this would happen and what would be the sign of His coming and of the end of the age (24:3). Luke records His warning: “when you see Jerusalem surrounded by armies, then know that its desolation is near” (Luke 21:20).</p><p>About forty years later, Roman legions under Titus besieged Jerusalem and destroyed the temple in AD 70, as the Jewish historian Josephus describes. Jesus’ words came true to the letter, and that gives us confidence in what He promised about His return.</p>",
 "differ": {
  "views": [
   [
    "Largely fulfilled in AD 70",
    "Some read much of the discourse, especially Matthew 24:4–34, as fulfilled in the fall of Jerusalem, with the following verses pointing to Christ’s return."
   ],
   [
    "Near and far fulfillment",
    "Others see AD 70 as a first fulfillment that foreshadows a greater tribulation and the visible return of Christ at the end of the age."
   ]
  ],
  "unity": "Both readings honor Jesus as a true prophet and call us to be ready. Let us read together with humility, “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "Not one stone shall be left here upon another, that shall not be thrown down.",
   "r": "Matthew 24:2"
  },
  {
   "t": "When you see Jerusalem surrounded by armies, then know that its desolation is near.",
   "r": "Luke 21:20"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus speaks on the Mount of Olives"
  ],
  [
   "AD 70",
   "Rome destroys the temple"
  ]
 ],
 "why": "Every word Jesus spoke about the temple came true. His promises about the future are just as sure.",
 "sources": [
  [
   "Matthew 24 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2024&version=NKJV"
  ],
  [
   "Matthew 24 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-24/"
  ],
  [
   "Luke 21 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-21/"
  ]
 ]
},
{
 "id": "day-hour",
 "topic": "end",
 "book": "Matthew",
 "year": 30.1,
 "q": "Can anyone know the date of Jesus’ return?",
 "short": "No. <mark>“Of that day and hour no one knows”</mark>, so every predicted date has been wrong. Jesus calls us to be ready instead.",
 "tags": [
  "second coming",
  "date setting",
  "readiness"
 ],
 "places": [
  "mount-of-olives"
 ],
 "body": "<p>Jesus said plainly that the day and hour are known only to the Father (Matthew 24:36). He will come like a thief, at an hour we do not expect (24:42–44; 1 Thessalonians 5:2). After the resurrection He told the apostles, “It is not for you to know times or seasons” (Acts 1:7).</p><p>Throughout history people have set dates and been proved wrong, and the failures have harmed faith. Jesus’ answer to “when?” is always “be ready”: faithful servants caring for the household, wise virgins with oil for their lamps, and servants putting their talents to work (Matthew 24:45–25:30).</p>",
 "verses": [
  {
   "t": "But of that day and hour no one knows, not even the angels of heaven, but My Father only.",
   "r": "Matthew 24:36"
  },
  {
   "t": "Therefore you also be ready, for the Son of Man is coming at an hour you do not expect.",
   "r": "Matthew 24:44"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus teaches on the Mount of Olives"
  ],
  [
   "Today",
   "The day remains unknown"
  ]
 ],
 "why": "Readiness is not about decoding the calendar but about living faithfully today.",
 "sources": [
  [
   "Matthew 24 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2024&version=NKJV"
  ],
  [
   "Matthew 24 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-24/"
  ]
 ]
},
{
 "id": "final-judgment",
 "topic": "end",
 "book": "Revelation",
 "year": 95,
 "q": "What happens at the final judgment?",
 "short": "<mark>All people will stand before Christ the Judge</mark>. Those who are in Christ are not condemned, and every believer’s works will be shown for what they are.",
 "tags": [
  "judgment",
  "book of life",
  "justice"
 ],
 "places": [
  "patmos"
 ],
 "body": "<p>John saw the dead, great and small, standing before the throne, and books were opened, including the book of life (Revelation 20:11–15). Paul says “we must all appear before the judgment seat of Christ” (2 Corinthians 5:10), and God has appointed Jesus to judge the world (Acts 17:31).</p><p>For those who trust in Christ, the verdict has already been spoken: “There is therefore now no condemnation to those who are in Christ Jesus” (Romans 8:1). Believers will still give an account, and faithful service will be rewarded (1 Corinthians 3:12–15). Everyone is judged by what they have done, and that is why we need a Savior whose work was perfect for us.</p>",
 "verses": [
  {
   "t": "We must all appear before the judgment seat of Christ, that each one may receive the things done in the body, according to what he has done, whether good or bad.",
   "r": "2 Corinthians 5:10"
  },
  {
   "t": "Books were opened. And another book was opened, which is the Book of Life.",
   "r": "Revelation 20:12"
  }
 ],
 "timeline": [
  [
   "c. AD 55",
   "Paul writes of the judgment seat of Christ"
  ],
  [
   "c. AD 95",
   "John sees the great white throne"
  ],
  [
   "Future",
   "The dead are raised and judged"
  ]
 ],
 "why": "Justice will be done. For those in Christ, the Judge is also the Savior who took their judgment.",
 "sources": [
  [
   "Revelation 20 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Revelation%2020&version=NKJV"
  ],
  [
   "Revelation 20 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/revelation-20/"
  ],
  [
   "2 Corinthians 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-corinthians-5/"
  ]
 ]
},
{
 "id": "new-creation",
 "topic": "end",
 "book": "Revelation",
 "year": 95,
 "q": "What will the new heaven and new earth be like?",
 "short": "<mark>God will dwell with His people on a renewed earth</mark>, with no more death, sorrow, crying or pain.",
 "tags": [
  "new creation",
  "heaven",
  "hope"
 ],
 "places": [
  "patmos"
 ],
 "body": "<p>Isaiah heard God promise, “I create new heavens and a new earth” (Isaiah 65:17). John saw it fulfilled: the holy city coming down out of heaven from God, and a loud voice saying that the tabernacle of God is with men (Revelation 21:1–3). “God will wipe away every tear from their eyes; there shall be no more death” (21:4).</p><p>Eternity is not floating on clouds. It is creation set free from its bondage of corruption (Romans 8:21), with resurrected bodies (1 Corinthians 15:42–44), the river of water of life and the tree of life (Revelation 22:1–2). The story that began in a garden ends in a garden city, and “the Lamb is its light” (21:23).</p>",
 "verses": [
  {
   "t": "God will wipe away every tear from their eyes; there shall be no more death.",
   "r": "Revelation 21:4"
  },
  {
   "t": "For behold, I create new heavens and a new earth.",
   "r": "Isaiah 65:17"
  }
 ],
 "timeline": [
  [
   "c. 700 BC",
   "Isaiah foretells new heavens and a new earth"
  ],
  [
   "c. AD 95",
   "John sees the new Jerusalem"
  ]
 ],
 "why": "Every grief in this life is temporary. God is making all things new.",
 "sources": [
  [
   "Revelation 21 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Revelation%2021&version=NKJV"
  ],
  [
   "Revelation 21 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/revelation-21/"
  ],
  [
   "Isaiah 65 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/isaiah-65/"
  ]
 ]
},
{
 "id": "believer-death",
 "topic": "end",
 "book": "Philippians",
 "year": 61,
 "q": "What happens to a Christian when they die?",
 "short": "<mark>The believer goes at once to be with Christ</mark>, which Paul calls “far better,” and awaits the resurrection of the body when Jesus returns.",
 "tags": [
  "death",
  "heaven",
  "resurrection"
 ],
 "places": [
  "rome",
  "philippi"
 ],
 "body": "<p>Jesus promised the dying thief, “today you will be with Me in Paradise” (Luke 23:43). Paul wrote that to be away from the body is to be at home with the Lord (2 Corinthians 5:8), and from prison he told the Philippians that he had “a desire to depart and be with Christ, which is far better” (Philippians 1:23).</p><p>That is not yet the end of the story. When Christ returns, the dead in Christ will rise with bodies raised incorruptible (1 Thessalonians 4:16; 1 Corinthians 15:52). So Christians grieve, but not as those who have no hope (1 Thessalonians 4:13).</p>",
 "verses": [
  {
   "t": "Having a desire to depart and be with Christ, which is far better.",
   "r": "Philippians 1:23"
  },
  {
   "t": "Assuredly, I say to you, today you will be with Me in Paradise.",
   "r": "Luke 23:43"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus promises paradise to the dying thief"
  ],
  [
   "c. AD 61",
   "Paul writes Philippians from prison"
  ]
 ],
 "why": "For those who belong to Jesus, death is a door into His presence, not the end.",
 "sources": [
  [
   "Philippians 1 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Philippians%201&version=NKJV"
  ],
  [
   "Philippians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/philippians-1/"
  ]
 ]
},
{
 "id": "hell",
 "topic": "end",
 "book": "Matthew",
 "year": 30.1,
 "q": "What does the Bible teach about hell?",
 "short": "<mark>Hell is the just and final judgment of God on unrepented sin</mark>. Jesus spoke about it more than anyone, and He warned of it so that we would flee to Him.",
 "tags": [
  "hell",
  "judgment",
  "gospel"
 ],
 "places": [
  "mount-of-olives"
 ],
 "body": "<p>Jesus described the final separation of the sheep and the goats: “these will go away into everlasting punishment, but the righteous into eternal life” (Matthew 25:31–46). He spoke of outer darkness and of unquenchable fire (Matthew 8:12; Mark 9:43–48). Paul wrote of “everlasting destruction from the presence of the Lord” (2 Thessalonians 1:9), and John saw death and Hades thrown into the lake of fire (Revelation 20:14–15).</p><p>Hell is not a place where God is unfair. It is where His justice meets sin that was never repented of. The same Scriptures show that God takes no pleasure in the death of the wicked (Ezekiel 33:11) and that He sent His Son so that whoever believes in Him should not perish (John 3:16). The warning is real because the rescue is real.</p>",
 "differ": {
  "views": [
   [
    "Eternal conscious punishment",
    "The historic teaching of the church, held by most evangelicals, is that the lost experience conscious punishment that never ends (Matthew 25:46; Revelation 14:11)."
   ],
   [
    "Conditional immortality",
    "A minority of evangelical scholars read “destruction” and “perish” to mean that the lost are finally destroyed after judgment, an end that is eternal in its result."
   ]
  ],
  "unity": "Both views take God’s judgment with deadly seriousness and urge everyone to come to Christ. Let us speak of it with tears, not contempt for one another, “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "These will go away into everlasting punishment, but the righteous into eternal life.",
   "r": "Matthew 25:46"
  },
  {
   "t": "These shall be punished with everlasting destruction from the presence of the Lord.",
   "r": "2 Thessalonians 1:9"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus teaches about the sheep and the goats"
  ],
  [
   "Future",
   "The final judgment"
  ]
 ],
 "why": "Jesus warned of hell out of love. Taking it seriously makes the cross, and the call to share the gospel, more precious.",
 "sources": [
  [
   "Matthew 25 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2025&version=NKJV"
  ],
  [
   "Matthew 25 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-25/"
  ],
  [
   "2 Thessalonians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-thessalonians-1/"
  ]
 ]
},
{
 "id": "reading-revelation",
 "topic": "end",
 "book": "Revelation",
 "year": 95,
 "q": "How should we read the book of Revelation?",
 "short": "<mark>Revelation is a prophecy in vivid symbols</mark>, written to strengthen churches under pressure. Whatever our view of its timeline, its message is clear: the Lamb wins, so stay faithful.",
 "tags": [
  "revelation",
  "prophecy",
  "interpretation"
 ],
 "places": [
  "patmos",
  "ephesus"
 ],
 "body": "<p>Revelation calls itself a revelation of Jesus Christ, a prophecy and a letter to seven real churches in Asia (Revelation 1:1–4). It promises a blessing to those who read it aloud, hear it and keep it (1:3). John was told to write what he had seen, what is, and what is to take place after this (1:19).</p><p>Its symbols often explain themselves or draw on the Old Testament: the lampstands are churches (1:20), the Lamb is Christ (5:6), and the beast echoes Daniel 7. Read it alongside Daniel, Ezekiel and Jesus’ own teaching, and keep its center in view: the slain and risen Lamb on the throne.</p>",
 "differ": {
  "views": [
   [
    "Futurist",
    "Most of chapters 4–22 describe events still to come before and at Christ’s return."
   ],
   [
    "Preterist and historicist",
    "Some see much of the book fulfilled in the first centuries, or unfolding through the history of the church."
   ],
   [
    "Idealist",
    "Others read its visions as pictures of the conflict between Christ and evil in every age, ending in His victory."
   ]
  ],
  "unity": "Every view confesses the Lamb’s victory and calls the church to endure. Hold your reading with humility and stay one in Christ (John 17:21)."
 },
 "verses": [
  {
   "t": "Blessed is he who reads and those who hear the words of this prophecy, and keep those things which are written in it.",
   "r": "Revelation 1:3"
  },
  {
   "t": "Write the things which you have seen, and the things which are, and the things which will take place after this.",
   "r": "Revelation 1:19"
  }
 ],
 "timeline": [
  [
   "c. AD 95",
   "John receives the vision on Patmos"
  ],
  [
   "Then",
   "The book is sent to seven churches in Asia"
  ]
 ],
 "why": "Revelation was written to help ordinary believers stay faithful under pressure, and it still does.",
 "sources": [
  [
   "Revelation 1 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Revelation%201&version=NKJV"
  ],
  [
   "Revelation 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/revelation-1/"
  ]
 ]
},
{
 "id": "waiting-well",
 "topic": "end",
 "book": "2 Peter",
 "year": 66,
 "q": "How should Christians live while we wait for Jesus to return?",
 "short": "<mark>In holiness, hope and faithful work</mark>. The promise of His return is meant to change how we live today, not to make us idle.",
 "tags": [
  "second coming",
  "holiness",
  "patience"
 ],
 "places": [
  "rome"
 ],
 "body": "<p>Peter answered scoffers who said nothing had changed since creation. The Lord is not slow but patient, not wishing that any should perish (2 Peter 3:3–9). “Since all these things will be dissolved, what manner of persons ought you to be in holy conduct and godliness” (3:11).</p><p>John adds that everyone who hopes to see Christ “purifies himself, just as He is pure” (1 John 3:2–3). Paul told the Thessalonians not to stop working while they waited (2 Thessalonians 3:6–12), and Jesus pictured faithful servants busy with the master’s work when He comes (Luke 12:42–43). Hope makes us holy, patient and busy with the gospel.</p>",
 "verses": [
  {
   "t": "What manner of persons ought you to be in holy conduct and godliness.",
   "r": "2 Peter 3:11"
  },
  {
   "t": "Everyone who has this hope in Him purifies himself, just as He is pure.",
   "r": "1 John 3:3"
  }
 ],
 "timeline": [
  [
   "c. AD 66",
   "Peter writes his second letter"
  ],
  [
   "c. AD 90",
   "John writes his first letter"
  ]
 ],
 "why": "Our hope of His return is not escapism. It shapes our choices, our patience and our witness today.",
 "sources": [
  [
   "2 Peter 3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=2%20Peter%203&version=NKJV"
  ],
  [
   "2 Peter 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-peter-3/"
  ],
  [
   "1 John 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-john-3/"
  ]
 ]
},
{
 "id": "ananias-sapphira",
 "topic": "hard",
 "book": "Acts",
 "year": 31,
 "q": "Why did Ananias and Sapphira die for one lie?",
 "short": "Their sin was <mark>lying to the Holy Spirit</mark> to look more generous than they were, at the birth of a church built on truth. God’s judgment showed that He is holy and present among His people.",
 "tags": [
  "holiness",
  "judgment",
  "honesty"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>The first believers in Jerusalem shared freely, and Barnabas sold a field and laid the money at the apostles’ feet (Acts 4:32–37). Ananias and Sapphira sold property too, kept back part of the price and presented the rest as if it were everything. Peter made clear that the land and the money were theirs to keep (5:4). The problem was not how much they gave but the deliberate, agreed lie: “You have not lied to men but to God.”</p><p>The Spirit had just been poured out, and the church was the new temple where God dwelt (1 Corinthians 3:16). As with Nadab and Abihu at the tabernacle (Leviticus 10:1–3) and Achan at Jericho (Joshua 7), God’s judgment at a new beginning showed that He is holy. Most sins are not punished at once, which is mercy and time to repent (2 Peter 3:9). “Great fear came upon all the church” (Acts 5:11), the right response to a holy God who is near.</p>",
 "verses": [
  {
   "t": "You have not lied to men but to God.",
   "r": "Acts 5:4"
  },
  {
   "t": "Great fear came upon all the church and upon all who heard these things.",
   "r": "Acts 5:11"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "The Spirit is poured out at Pentecost"
  ],
  [
   "c. AD 31",
   "Believers share their goods; Ananias and Sapphira lie"
  ]
 ],
 "why": "God does not need our money or our image. He wants honest hearts, and He is holy enough to be feared and kind enough to forgive.",
 "sources": [
  [
   "Acts 5 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%205&version=NKJV"
  ],
  [
   "Acts 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-5/"
  ]
 ]
},
{
 "id": "jesus-history",
 "topic": "reliable",
 "book": "Luke",
 "year": 116,
 "q": "Is there evidence outside the Bible that Jesus existed?",
 "short": "Yes. <mark>Jewish and Roman writers of the first and second centuries mention Jesus</mark>, and nearly all historians, believing or not, accept that He lived and was crucified under Pontius Pilate.",
 "tags": [
  "history",
  "josephus",
  "tacitus"
 ],
 "places": [
  "rome",
  "jerusalem"
 ],
 "body": "<p>Luke anchors Jesus’ story in public history, naming Tiberius, Pilate and Herod (Luke 3:1). Paul told King Agrippa, “this thing was not done in a corner” (Acts 26:26). Outside the Bible, the Jewish historian Josephus mentions James, “the brother of Jesus, who was called Christ” (<i>Antiquities</i> 20.200, c. AD 93). The Roman historian Tacitus writes that Christus suffered the extreme penalty under Pontius Pilate in the reign of Tiberius (<i>Annals</i> 15.44, c. AD 116).</p><p>Pliny the Younger describes Christians singing a hymn “to Christ, as to a god” (c. AD 112). These writers do not prove that Jesus rose from the dead, but they confirm the setting the Gospels describe, and the rapid spread of faith in a crucified Messiah still needs an explanation.</p>",
 "verses": [
  {
   "t": "In the fifteenth year of the reign of Tiberius Caesar, Pontius Pilate being governor of Judea.",
   "r": "Luke 3:1"
  },
  {
   "t": "This thing was not done in a corner.",
   "r": "Acts 26:26"
  }
 ],
 "timeline": [
  [
   "c. AD 93",
   "Josephus mentions Jesus and His brother James"
  ],
  [
   "c. AD 112",
   "Pliny describes Christian worship"
  ],
  [
   "c. AD 116",
   "Tacitus records Christ’s execution under Pilate"
  ]
 ],
 "why": "Christianity rests on events that happened in public history, and it invites examination.",
 "sources": [
  [
   "Luke 3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Luke%203&version=NKJV"
  ],
  [
   "Luke 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-3/"
  ],
  [
   "Did Jesus really exist? Is there any historical evidence of Jesus Christ?",
   "Got Questions",
   "https://www.gotquestions.org/did-Jesus-exist.html"
  ]
 ]
},
{
 "id": "resurrection-evidence",
 "topic": "reliable",
 "book": "1 Corinthians",
 "year": 55,
 "q": "What is the historical evidence for the resurrection?",
 "short": "<mark>An early eyewitness creed, an empty tomb, many appearances and transformed disciples</mark> are best explained by Jesus rising from the dead.",
 "tags": [
  "resurrection",
  "evidence",
  "eyewitnesses"
 ],
 "places": [
  "corinth",
  "jerusalem"
 ],
 "body": "<p>In 1 Corinthians 15:3–8, written about AD 55, Paul passes on a summary he had “received”: Christ died for our sins, was buried, was raised on the third day and appeared to Peter, the Twelve, more than five hundred at once, James and finally Paul. Many scholars date this creed to within a few years of the crucifixion. Paul even notes that most of the five hundred were still alive and could be asked.</p><p>The tomb was empty, and the first witnesses were women, whose testimony carried little weight then, an unlikely detail to invent. Frightened disciples became bold witnesses willing to suffer, and skeptics like James and Paul came to believe. Paul staked everything on it: “if Christ is not risen, your faith is futile” (15:17).</p>",
 "verses": [
  {
   "t": "After that He was seen by over five hundred brethren at once, of whom the greater part remain to the present.",
   "r": "1 Corinthians 15:6"
  },
  {
   "t": "If Christ is not risen, your faith is futile; you are still in your sins!",
   "r": "1 Corinthians 15:17"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus rises; the tomb is found empty"
  ],
  [
   "c. AD 55",
   "Paul writes 1 Corinthians, citing the early creed"
  ]
 ],
 "why": "Christianity stands or falls on a historical event. Its claim can be investigated, and it holds.",
 "sources": [
  [
   "1 Corinthians 15 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=1%20Corinthians%2015&version=NKJV"
  ],
  [
   "1 Corinthians 15 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-corinthians-15/"
  ]
 ]
},
{
 "id": "contradictions",
 "topic": "reliable",
 "book": "Proverbs",
 "year": -700,
 "q": "Does the Bible contradict itself?",
 "short": "<mark>Apparent contradictions usually dissolve when we read in context</mark>, notice each writer’s purpose and perspective, and allow for ancient ways of writing.",
 "tags": [
  "contradictions",
  "inerrancy",
  "interpretation"
 ],
 "places": [
  "jerusalem",
  "jericho"
 ],
 "body": "<p>Scripture claims that “every word of God is pure” (Proverbs 30:5) and that it cannot be broken (John 10:35). Many alleged contradictions come from reading verses out of context, from missing that writers describe the same event from different angles, or from expecting modern precision where ancient writers rounded numbers or arranged events by theme.</p><p>For example, Matthew mentions two blind men near Jericho, while Mark and Luke focus on one, and Mark names him, Bartimaeus (Matthew 20:30; Mark 10:46; Luke 18:35). Mentioning one does not deny there were two. Inerrancy applies to the original writings; a few numbers in later copies show copying slips, which comparing passages and manuscripts helps identify (compare 1 Kings 4:26 with 2 Chronicles 9:25). Handling the word rightly takes patience and humility (2 Timothy 2:15).</p>",
 "verses": [
  {
   "t": "Every word of God is pure; He is a shield to those who put their trust in Him.",
   "r": "Proverbs 30:5"
  },
  {
   "t": "Rightly dividing the word of truth.",
   "r": "2 Timothy 2:15"
  }
 ],
 "timeline": [
  [
   "c. 700 BC",
   "Proverbs 30 is collected"
  ],
  [
   "c. AD 67",
   "Paul urges Timothy to handle the word rightly"
  ]
 ],
 "why": "Hard questions are not a threat to faith. Careful reading builds confidence in a Bible that tells one consistent story.",
 "sources": [
  [
   "Proverbs 30 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Proverbs%2030&version=NKJV"
  ],
  [
   "Proverbs 30 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/proverbs-30/"
  ],
  [
   "2 Timothy 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-timothy-2/"
  ]
 ]
},
{
 "id": "prophecy-fulfilled",
 "topic": "reliable",
 "book": "Isaiah",
 "year": -700,
 "q": "Does fulfilled prophecy show that the Bible comes from God?",
 "short": "<mark>God alone declares the end from the beginning</mark>. Specific prophecies, such as the Messiah’s birthplace in Bethlehem and Cyrus by name, point to a divine author.",
 "tags": [
  "prophecy",
  "messiah",
  "evidence"
 ],
 "places": [
  "bethlehem",
  "babylon"
 ],
 "body": "<p>Through Isaiah God challenged idols to predict the future and claimed that power for Himself, “declaring the end from the beginning” (Isaiah 41:21–23; 46:9–10). Micah, about seven centuries before Jesus, named Bethlehem as the birthplace of Israel’s ruler “whose goings forth are from of old” (Micah 5:2; Matthew 2:4–6). Isaiah named Cyrus as the one who would see Jerusalem rebuilt (Isaiah 44:28–45:1), and Isaiah 53 describes a servant wounded for our transgressions.</p><p>Jesus Himself showed that the Scriptures testify about Him (Luke 24:27, 44). Fulfilled prophecy does not replace faith, but it shows that the Bible’s story is planned and kept by the God who rules history.</p>",
 "verses": [
  {
   "t": "Declaring the end from the beginning, and from ancient times things that are not yet done.",
   "r": "Isaiah 46:10"
  },
  {
   "t": "But you, Bethlehem Ephrathah, though you are little among the thousands of Judah, yet out of you shall come forth to Me the One to be Ruler in Israel.",
   "r": "Micah 5:2"
  }
 ],
 "timeline": [
  [
   "c. 700 BC",
   "Isaiah and Micah prophesy"
  ],
  [
   "538 BC",
   "Cyrus decrees the return"
  ],
  [
   "c. 5 BC",
   "Jesus is born in Bethlehem"
  ]
 ],
 "why": "The God who kept His word in the past can be trusted with His promises for the future.",
 "sources": [
  [
   "Isaiah 46 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Isaiah%2046&version=NKJV"
  ],
  [
   "Isaiah 46 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/isaiah-46/"
  ],
  [
   "Micah 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/micah-5/"
  ]
 ]
},
{
 "id": "translations",
 "topic": "reliable",
 "book": "Nehemiah",
 "year": -445,
 "q": "Why are there so many Bible translations, and which should I read?",
 "short": "<mark>Translations balance word-for-word accuracy with natural readability</mark>. Any faithful translation from the Hebrew and Greek is God’s word; many readers keep a literal one for study and a readable one alongside.",
 "tags": [
  "translation",
  "esv",
  "bible reading"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Translating and explaining Scripture is as old as Ezra, when the Levites “read distinctly from the book, in the Law of God; and they gave the sense, and helped them to understand the reading” (Nehemiah 8:8). At Pentecost, visitors heard the wonderful works of God in their own languages (Acts 2:11). God’s word is meant to be understood.</p><p>Formal-equivalence translations such as the ESV, NASB, NKJV and KJV stay close to the original wording. Dynamic-equivalence translations such as the NIV and NLT aim to express the meaning in natural English. Translators work from the best Hebrew and Greek manuscripts, and committees check each other’s work. Choose a reliable translation you will actually read, and compare others when you study a passage closely.</p>",
 "differ": {
  "views": [
   [
    "Prefer a literal translation",
    "Many pastors recommend a word-for-word translation for study and preaching, so readers can see the shape of the original."
   ],
   [
    "Value a readable translation",
    "Others value meaning-based translations for new readers, children and reading long passages, alongside a literal one."
   ],
   [
    "Prefer the King James tradition",
    "Some believers prefer the KJV or NKJV and the manuscripts behind them."
   ]
  ],
  "unity": "Every faithful translation carries the same gospel. Let us not pass judgment on one another over these choices (Romans 14:13) but stay one in Christ (John 17:21)."
 },
 "verses": [
  {
   "t": "So they read distinctly from the book, in the Law of God; and they gave the sense, and helped them to understand the reading.",
   "r": "Nehemiah 8:8"
  },
  {
   "t": "We hear them speaking in our own tongues the wonderful works of God.",
   "r": "Acts 2:11"
  }
 ],
 "timeline": [
  [
   "c. 445 BC",
   "Ezra’s Levites explain the Law"
  ],
  [
   "1611",
   "The King James Version is published"
  ],
  [
   "2001",
   "The ESV is published"
  ]
 ],
 "why": "The best translation is the faithful one you read, understand and obey.",
 "sources": [
  [
   "Nehemiah 8 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Nehemiah%208&version=NKJV"
  ],
  [
   "Nehemiah 8 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/nehemiah-8/"
  ]
 ]
},
{
 "id": "gospel-eyewitnesses",
 "topic": "reliable",
 "book": "John",
 "year": 90,
 "q": "Were the Gospels written by eyewitnesses?",
 "short": "<mark>The Gospels come from apostles and their close companions</mark>: Matthew and John were among the Twelve, Mark recorded Peter’s preaching, and Luke carefully gathered eyewitness accounts.",
 "tags": [
  "gospels",
  "eyewitnesses",
  "authorship"
 ],
 "places": [
  "ephesus",
  "jerusalem"
 ],
 "body": "<p>John’s Gospel ends, “This is the disciple who testifies of these things, and wrote these things” (John 21:24). Luke says he drew on those “who from the beginning were eyewitnesses and ministers of the word” (Luke 1:2). Peter insists, they “were eyewitnesses of His majesty” (2 Peter 1:16).</p><p>Early church writers agree. Papias, writing around AD 110, reports that Mark wrote down Peter’s teaching and that Matthew compiled the sayings of Jesus, and Irenaeus, around AD 180, names all four Gospel writers. The Gospels are full of accurate local detail about places, names and customs that fits first-century Judea.</p>",
 "verses": [
  {
   "t": "This is the disciple who testifies of these things, and wrote these things; and we know that his testimony is true.",
   "r": "John 21:24"
  },
  {
   "t": "We … were eyewitnesses of His majesty.",
   "r": "2 Peter 1:16"
  }
 ],
 "timeline": [
  [
   "c. AD 50–60s",
   "Matthew, Mark and Luke are written"
  ],
  [
   "c. AD 90",
   "John writes his Gospel"
  ],
  [
   "c. AD 110",
   "Papias records Mark’s link to Peter"
  ],
  [
   "c. AD 180",
   "Irenaeus names the four Gospels"
  ]
 ],
 "why": "The Gospels are not legends from far away and long ago. They are testimony from people who knew Jesus.",
 "sources": [
  [
   "John 21 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2021&version=NKJV"
  ],
  [
   "John 21 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-21/"
  ],
  [
   "2 Peter 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-peter-1/"
  ]
 ]
},
{
 "id": "jesus-scripture",
 "topic": "reliable",
 "book": "Matthew",
 "year": 28,
 "q": "What did Jesus believe about the Old Testament?",
 "short": "<mark>Jesus treated the Old Testament as the very word of God</mark>: true in its history, lasting in its authority and fulfilled in Him.",
 "tags": [
  "old testament",
  "authority",
  "jesus"
 ],
 "places": [
  "sea-of-galilee"
 ],
 "body": "<p>Jesus said that not one jot or one tittle will pass from the law till all is fulfilled (Matthew 5:17–18). He answered Satan three times with “It is written” (Matthew 4:4–10) and declared that “Scripture cannot be broken” (John 10:35). He spoke of Adam and Eve, Noah, Jonah and Moses as real people (Matthew 19:4–5; 24:37–38; 12:40; John 5:46).</p><p>After His resurrection He showed the disciples that all things had to be fulfilled that were written about Him “in the Law of Moses and the Prophets and the Psalms” (Luke 24:44), naming the three parts of the Hebrew Bible. If we follow Jesus, we receive the Scriptures as He did.</p>",
 "verses": [
  {
   "t": "Till heaven and earth pass away, one jot or one tittle will by no means pass from the law till all is fulfilled.",
   "r": "Matthew 5:18"
  },
  {
   "t": "All things must be fulfilled which were written in the Law of Moses and the Prophets and the Psalms concerning Me.",
   "r": "Luke 24:44"
  }
 ],
 "timeline": [
  [
   "c. AD 28",
   "The Sermon on the Mount"
  ],
  [
   "AD 30",
   "The risen Jesus opens the Scriptures"
  ]
 ],
 "why": "Our view of the Bible should be the same as our Lord’s.",
 "sources": [
  [
   "Matthew 5 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%205&version=NKJV"
  ],
  [
   "Matthew 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-5/"
  ],
  [
   "Luke 24 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-24/"
  ]
 ]
},
{
 "id": "science-bible",
 "topic": "reliable",
 "book": "Psalms",
 "year": -1000,
 "q": "Does science disprove the Bible?",
 "short": "No. <mark>Modern science grew from the conviction that an orderly Creator made an orderly world</mark>. Where science and a reading of Scripture seem to clash, both deserve careful study.",
 "tags": [
  "science",
  "creation",
  "apologetics"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>“The heavens declare the glory of God” (Psalm 19:1), and God’s eternal power and divine nature are clearly perceived in the things He has made (Romans 1:20). Many founders of modern science, including Kepler, Boyle, Newton and Faraday, saw their work as studying the Creator’s handiwork. Science describes how the natural world normally works; it cannot rule out the Creator who made it or His acts in history.</p><p>Scripture is not a science textbook, but it is true in everything it affirms, including history. Some apparent conflicts come from assumptions brought to the data, and some from how we read Genesis. God’s works and His word do not finally disagree.</p>",
 "differ": {
  "views": [
   [
    "Young earth",
    "Many believers read Genesis 1–11 as teaching a recent creation in six ordinary days; this site’s timeline follows that traditional chronology."
   ],
   [
    "Old earth",
    "Other evangelicals accept an ancient universe while affirming that God created everything, that Adam and Eve were real people, and that Genesis records real history."
   ]
  ],
  "unity": "Both affirm God as Creator, Scripture as inerrant, and the fall and redemption as real history. Let us study this with charity, welcoming one another without disputes over doubtful things (Romans 14:1)."
 },
 "verses": [
  {
   "t": "The heavens declare the glory of God; and the firmament shows His handiwork.",
   "r": "Psalm 19:1"
  },
  {
   "t": "For since the creation of the world His invisible attributes are clearly seen, being understood by the things that are made, even His eternal power and Godhead.",
   "r": "Romans 1:20"
  }
 ],
 "timeline": [
  [
   "c. 1000 BC",
   "David writes Psalm 19"
  ],
  [
   "1687",
   "Newton publishes the <i>Principia</i>"
  ]
 ],
 "why": "Christians need not fear honest study of God’s world. Every discovery is a closer look at His handiwork.",
 "sources": [
  [
   "Psalm 19 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Psalm%2019&version=NKJV"
  ],
  [
   "Psalm 19 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/psalm-19/"
  ]
 ]
},
{
 "id": "other-holy-books",
 "topic": "reliable",
 "book": "Acts",
 "year": 50,
 "q": "Why trust the Bible over other holy books?",
 "short": "<mark>The Bible’s claims rest on public history, above all the resurrection</mark>, which God gave as assurance to everyone. Its unity, fulfilled prophecy and its portrait of Jesus set it apart.",
 "tags": [
  "world religions",
  "apologetics",
  "resurrection"
 ],
 "places": [
  "athens"
 ],
 "body": "<p>In Athens, a city full of idols and philosophies, Paul did not ask his hearers to accept a private vision. He pointed to a public event: God “has given assurance of this to all by raising Him from the dead” (Acts 17:16–31). The Bible’s prophets spoke as men carried along by the Holy Spirit (2 Peter 1:21), and their words were tested by fulfillment (Deuteronomy 18:21–22).</p><p>Written by about forty authors over some 1,500 years, the Bible tells one story of creation, fall and redemption centered on Christ. Other religions offer ways to climb up to God; Scripture tells of God coming down to save sinners by grace (Ephesians 2:8–9). We can examine its claims respectfully and confidently.</p>",
 "verses": [
  {
   "t": "He has appointed a day on which He will judge the world in righteousness by the Man whom He has ordained. He has given assurance of this to all by raising Him from the dead.",
   "r": "Acts 17:31"
  },
  {
   "t": "Holy men of God spoke as they were moved by the Holy Spirit.",
   "r": "2 Peter 1:21"
  }
 ],
 "timeline": [
  [
   "c. AD 50",
   "Paul speaks at the Areopagus in Athens"
  ]
 ],
 "why": "Faith in Christ is not a leap in the dark. It rests on what God has done in the open.",
 "sources": [
  [
   "Acts 17 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2017&version=NKJV"
  ],
  [
   "Acts 17 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-17/"
  ]
 ]
},
{
 "id": "nt-dates",
 "topic": "reliable",
 "book": "Acts",
 "year": 62,
 "q": "How soon after Jesus was the New Testament written?",
 "short": "<mark>Within the lifetime of eyewitnesses</mark>. Paul’s letters date from about AD 49 to 67, and conservative scholars place the Gospels between the 50s and the 90s.",
 "tags": [
  "new testament",
  "dating",
  "eyewitnesses"
 ],
 "places": [
  "rome",
  "corinth"
 ],
 "body": "<p>Paul’s earliest letters, Galatians and 1 Thessalonians, were written around AD 49–51, less than twenty years after the crucifixion. In 1 Corinthians (c. AD 55) he quotes an even earlier summary of the gospel that he had “received” (1 Corinthians 15:3). Acts ends with Paul under house arrest in Rome for two years (Acts 28:30–31) and does not record his death, Nero’s persecution or the fall of Jerusalem, which suggests it was finished around AD 62. Luke’s Gospel came before Acts (Acts 1:1).</p><p>By comparison, the earliest surviving biographies of Alexander the Great were written about four centuries after his death. The New Testament was written while people who had seen Jesus could confirm or deny it.</p>",
 "verses": [
  {
   "t": "I delivered to you first of all that which I also received: that Christ died for our sins according to the Scriptures.",
   "r": "1 Corinthians 15:3"
  },
  {
   "t": "Then Paul dwelt two whole years in his own rented house, and received all who came to him.",
   "r": "Acts 28:30"
  }
 ],
 "timeline": [
  [
   "c. AD 49",
   "Galatians"
  ],
  [
   "c. AD 55",
   "1 Corinthians"
  ],
  [
   "c. AD 62",
   "Acts ends with Paul in Rome"
  ],
  [
   "c. AD 95",
   "Revelation"
  ]
 ],
 "why": "The New Testament comes from the generation that walked with Jesus, not from legends that grew over centuries.",
 "sources": [
  [
   "Acts 28 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2028&version=NKJV"
  ],
  [
   "Acts 28 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-28/"
  ],
  [
   "1 Corinthians 15 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-corinthians-15/"
  ]
 ]
}
];
/* QA3 END */

/* QA4 START */
window.QA4=[
{
 "id": "shema",
 "topic": "doctrine",
 "book": "Deuteronomy",
 "year": -1406,
 "q": "What is the Shema, and why did Jesus call it the greatest commandment?",
 "short": "The Shema is Israel’s confession in Deuteronomy 6: <mark>the LORD alone is God, and His people are to love Him with all they are</mark>. Jesus put it first because every other command grows out of it.",
 "tags": [
  "love",
  "commandments",
  "Moses",
  "worship"
 ],
 "places": [
  "mount-nebo",
  "jerusalem"
 ],
 "body": "<p>“Shema” is the Hebrew word for “hear,” the first word of Deuteronomy 6:4. Moses spoke it to Israel on the plains of Moab, just before they entered the land. In a world of many gods, it declared that the LORD is one and that He deserves undivided love.</p><p>Parents were to teach these words at home, on the road, at bedtime and in the morning (Deuteronomy 6:6–9). Faith was meant to fill ordinary life.</p><p>When a scribe asked which commandment mattered most, Jesus quoted the Shema and joined it to Leviticus 19:18, love for your neighbor (Mark 12:28–31). He was showing what the whole law was always about.</p>",
 "verses": [
  {
   "t": "Hear, O Israel: The LORD our God, the LORD is one.",
   "r": "Deuteronomy 6:4"
  },
  {
   "t": "You shall love the LORD your God with all your heart, with all your soul, and with all your strength.",
   "r": "Deuteronomy 6:5"
  }
 ],
 "timeline": [
  [
   "c. 1406 BC",
   "Moses teaches the Shema on the plains of Moab"
  ],
  [
   "c. AD 30",
   "Jesus names it the first commandment (Mark 12:29–30)"
  ]
 ],
 "why": "We can keep busy with good things and still love God halfheartedly. The Shema asks for the heart first, and the Spirit pours that love into us (Romans 5:5).",
 "sources": [
  [
   "Deuteronomy 6:4-9 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Deuteronomy%206%3A4-9&version=NKJV"
  ],
  [
   "Mark 12:28-34 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Mark%2012%3A28-34&version=NKJV"
  ],
  [
   "Deuteronomy 6 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/deuteronomy-6/"
  ]
 ]
},
{
 "id": "lord-shepherd",
 "topic": "first",
 "book": "Psalms",
 "year": -1000,
 "q": "What does it mean that the LORD is my shepherd?",
 "short": "David, who had kept sheep himself, says <mark>God personally leads, feeds, protects and stays with His people</mark>, even in the darkest valley. Jesus takes the title for Himself: He is the good shepherd.",
 "tags": [
  "David",
  "comfort",
  "shepherd",
  "psalms"
 ],
 "places": [
  "bethlehem"
 ],
 "body": "<p>Sheep need a shepherd for everything: food, water, direction and safety. David knew that from the fields around Bethlehem, where he fought off a lion and a bear to save his flock (1 Samuel 17:34–35). In Psalm 23 he puts himself in the place of the sheep.</p><p>Notice how the psalm changes in verse 4. In the green pastures David speaks about God: “He leads me.” In the valley he speaks to God: “You are with me.” Trouble draws him closer.</p><p>Jesus said the good shepherd gives His life for the sheep (John 10:11). The rod and staff that comfort us belong to the One who died and rose to bring us home.</p>",
 "verses": [
  {
   "t": "The LORD is my shepherd; I shall not want.",
   "r": "Psalm 23:1"
  },
  {
   "t": "I am the good shepherd. The good shepherd gives His life for the sheep.",
   "r": "John 10:11"
  }
 ],
 "timeline": [
  [
   "c. 1025 BC",
   "David keeps his father’s sheep near Bethlehem"
  ],
  [
   "c. AD 29",
   "Jesus calls Himself the good shepherd (John 10)"
  ]
 ],
 "why": "The psalm doesn’t promise a life without valleys. It promises that you won’t walk through one alone.",
 "sources": [
  [
   "Psalm 23 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Psalm%2023&version=NKJV"
  ],
  [
   "John 10:1-18 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2010%3A1-18&version=NKJV"
  ],
  [
   "Psalm 23 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/psalm-23/"
  ]
 ]
},
{
 "id": "ecclesiastes-vanity",
 "topic": "hard",
 "book": "Ecclesiastes",
 "year": -935,
 "q": "Does Ecclesiastes really say that everything is meaningless?",
 "short": "It says that <mark>life “under the sun,” lived as if this world were all there is, can’t satisfy</mark>. The book ends by pointing past that emptiness to God.",
 "tags": [
  "Solomon",
  "meaning",
  "wisdom",
  "work"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>The Preacher tests wisdom, pleasure, building projects, wealth and work, and finds that none of them lasts (Ecclesiastes 1–2). The Hebrew word often translated “vanity” is <i>hevel</i>, which means breath or vapor. Life is brief and hard to hold on to.</p><p>The key phrase is “under the sun.” It describes life seen only from ground level. Yet the Preacher also calls food, work and marriage gifts from God’s hand, to be enjoyed with thanks (Ecclesiastes 2:24–25; 9:9).</p><p>His conclusion is to fear God and keep His commandments, because God will bring every deed into judgment (Ecclesiastes 12:13–14). If God will weigh it all, then it all matters.</p>",
 "verses": [
  {
   "t": "Vanity of vanities, all is vanity.",
   "r": "Ecclesiastes 1:2"
  },
  {
   "t": "Fear God and keep His commandments, for this is man’s all.",
   "r": "Ecclesiastes 12:13"
  }
 ],
 "timeline": [
  [
   "c. 935 BC",
   "The traditional date, late in Solomon’s life"
  ],
  [
   "c. AD 55",
   "Paul writes that in the Lord our labor is not in vain (1 Corinthians 15:58)"
  ]
 ],
 "why": "Ecclesiastes is honest about how empty success can feel. It clears away the things that can’t hold our weight so we’ll lean on the One who can.",
 "sources": [
  [
   "Ecclesiastes 1:1-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ecclesiastes%201%3A1-11&version=NKJV"
  ],
  [
   "Ecclesiastes 12:9-14 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ecclesiastes%2012%3A9-14&version=NKJV"
  ],
  [
   "Ecclesiastes 12 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/ecclesiastes-12/"
  ]
 ]
},
{
 "id": "song-of-songs",
 "topic": "hard",
 "book": "Song of Songs",
 "year": -960,
 "q": "Why is a love poem like the Song of Solomon in the Bible?",
 "short": "Because <mark>God designed married love and calls it good</mark>. Many believers also see in it a picture of Christ’s love for His church.",
 "tags": [
  "marriage",
  "love",
  "Solomon",
  "poetry"
 ],
 "places": [
  "jerusalem",
  "en-gedi"
 ],
 "body": "<p>The Song is a set of poems between a bride and her groom. They delight in each other openly and without shame, as the first husband and wife did in the garden (Genesis 2:23–25). Scripture isn’t embarrassed by the love God made for marriage.</p><p>It also teaches patience. Three times the bride warns her friends not to awaken love before its time (Song of Solomon 2:7; 3:5; 8:4).</p>",
 "differ": {
  "views": [
   [
    "A celebration of married love",
    "Many read it plainly as wisdom poetry that honors desire, faithfulness and tenderness between husband and wife."
   ],
   [
    "A picture of God and His people",
    "Many through church history have read it chiefly as the love between Christ and His church, since Scripture uses marriage as that picture (Ephesians 5:31–32)."
   ]
  ],
  "unity": "Both readings honor marriage as God’s gift and Christ as the faithful Bridegroom. We can learn from each other here, “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "Many waters cannot quench love, nor can the floods drown it.",
   "r": "Song of Solomon 8:7"
  },
  {
   "t": "This is a great mystery, but I speak concerning Christ and the church.",
   "r": "Ephesians 5:32"
  }
 ],
 "timeline": [
  [
   "c. 960 BC",
   "The traditional date, in the reign of Solomon"
  ],
  [
   "c. AD 61",
   "Paul connects marriage with Christ and the church (Ephesians 5)"
  ]
 ],
 "why": "The world tends to cheapen love or to be ashamed of it. This book does neither, and it points to a love stronger than death.",
 "sources": [
  [
   "Song of Solomon 8:6-7 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Song%20of%20Solomon%208%3A6-7&version=NKJV"
  ],
  [
   "Ephesians 5:25-33 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ephesians%205%3A25-33&version=NKJV"
  ],
  [
   "Song of Solomon 8 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/song-of-solomon-8/"
  ]
 ]
},
{
 "id": "lament",
 "topic": "first",
 "book": "Lamentations",
 "year": -586,
 "q": "Is it wrong to be sad or upset with God?",
 "short": "No. The Bible has a whole book of grief, and many psalms cry out in pain. <mark>Lament brings honest sorrow to God</mark> and learns to hope in His mercy there.",
 "tags": [
  "grief",
  "prayer",
  "Jeremiah",
  "exile"
 ],
 "places": [
  "jerusalem",
  "babylon"
 ],
 "body": "<p>Lamentations was written after Babylon burned Jerusalem and its temple in 586 BC. Tradition names Jeremiah as the author. Its five poems describe hunger, loss and shame without softening any of it.</p><p>At the center, in chapter 3, the writer remembers God’s character. Nothing around him has changed, but he says that God’s mercies are new every morning.</p><p>Jesus lamented too. He wept at Lazarus’ tomb (John 11:35) and prayed the words of Psalm 22 from the cross (Matthew 27:46). Bringing God your grief is an act of trust, because you are still turning to Him.</p>",
 "verses": [
  {
   "t": "Through the LORD’s mercies we are not consumed, because His compassions fail not.",
   "r": "Lamentations 3:22"
  },
  {
   "t": "The LORD is near to those who have a broken heart, and saves such as have a contrite spirit.",
   "r": "Psalm 34:18"
  }
 ],
 "timeline": [
  [
   "586 BC",
   "Babylon destroys Jerusalem and the temple"
  ],
  [
   "Soon after",
   "Lamentations mourns the city’s fall"
  ],
  [
   "c. AD 30",
   "Jesus weeps over Jerusalem (Luke 19:41)"
  ]
 ],
 "why": "You don’t have to clean up your feelings before you pray. God already knows them, and He is near.",
 "sources": [
  [
   "Lamentations 3:19-33 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Lamentations%203%3A19-33&version=NKJV"
  ],
  [
   "Psalm 13 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Psalm%2013&version=NKJV"
  ],
  [
   "Lamentations 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/lamentations-3/"
  ]
 ]
},
{
 "id": "dry-bones",
 "topic": "end",
 "book": "Ezekiel",
 "year": -585,
 "q": "What does Ezekiel’s valley of dry bones mean?",
 "short": "God showed Ezekiel that <mark>He would raise His hopeless, scattered people to life again</mark> by His Spirit and bring them home.",
 "tags": [
  "Israel",
  "Spirit",
  "restoration",
  "exile"
 ],
 "places": [
  "babylon",
  "jerusalem"
 ],
 "body": "<p>Ezekiel was an exile in Babylon. After Jerusalem fell, the people said their bones were dried up and their hope was lost (Ezekiel 37:11). God answered with a vision: a valley full of bones that came together, were covered with flesh, and then breathed.</p><p>God explains it Himself. The bones are the whole house of Israel, and He would open their graves, bring them back to their land and put His Spirit within them (Ezekiel 37:11–14).</p><p>The Hebrew word <i>ruach</i> can mean breath, wind or spirit, and Ezekiel uses it in all three ways. Only God’s breath makes the dead live.</p>",
 "differ": {
  "views": [
   [
    "A promise still unfolding for Israel",
    "Many see the return from Babylon as a beginning, and expect a national restoration and turning to the Messiah still to come (Romans 11:25–27). Many also see the modern state of Israel as part of this."
   ],
   [
    "Fulfilled in Christ and His people",
    "Others see it fulfilled in the return from exile and then in the new life that Jesus gives to Jew and Gentile together by the Spirit."
   ]
  ],
  "unity": "All agree that God keeps His word and that only His Spirit gives life to the dead. “Endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3), we can wait together for all He has promised."
 },
 "verses": [
  {
   "t": "Surely I will cause breath to enter into you, and you shall live.",
   "r": "Ezekiel 37:5"
  },
  {
   "t": "I will put My Spirit in you, and you shall live.",
   "r": "Ezekiel 37:14"
  }
 ],
 "timeline": [
  [
   "597 BC",
   "Ezekiel is taken to Babylon"
  ],
  [
   "c. 585 BC",
   "The vision of the dry bones"
  ],
  [
   "538 BC",
   "Cyrus lets the exiles go home"
  ]
 ],
 "why": "No person or situation is too far gone for the God who raises the dead.",
 "sources": [
  [
   "Ezekiel 37:1-14 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ezekiel%2037%3A1-14&version=NKJV"
  ],
  [
   "Romans 11:25-29 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%2011%3A25-29&version=NKJV"
  ],
  [
   "Ezekiel 37 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/ezekiel-37/"
  ]
 ]
},
{
 "id": "hosea-gomer",
 "topic": "hard",
 "book": "Hosea",
 "year": -750,
 "q": "Why did God tell Hosea to marry an unfaithful wife?",
 "short": "Hosea’s marriage was a living picture of God and Israel. <mark>Israel had been unfaithful, yet God went after her</mark> and paid to bring her home.",
 "tags": [
  "Hosea",
  "faithfulness",
  "idolatry",
  "love"
 ],
 "places": [
  "samaria"
 ],
 "body": "<p>Hosea preached to the northern kingdom in its last decades before Assyria. The nation looked prosperous, but it had given itself to Baal. God told Hosea to marry Gomer, whose unfaithfulness would show Israel what its idolatry felt like to God (Hosea 1:2).</p><p>Gomer left. Then God told Hosea to love her again, and he bought her back for silver and barley (Hosea 3:1–3).</p><p>Believers have differed on whether Gomer was already unfaithful when they married or became so later. Either way the message is the same: judgment was coming, and God’s love would not let go.</p>",
 "verses": [
  {
   "t": "Just like the love of the LORD for the children of Israel, who look to other gods.",
   "r": "Hosea 3:1"
  },
  {
   "t": "I will betroth you to Me forever.",
   "r": "Hosea 2:19"
  }
 ],
 "timeline": [
  [
   "c. 750 BC",
   "Hosea begins to prophesy in the northern kingdom"
  ],
  [
   "722 BC",
   "Samaria falls to Assyria"
  ],
  [
   "c. AD 57",
   "Paul applies Hosea’s words to God’s mercy (Romans 9:25–26)"
  ]
 ],
 "why": "Sin is more than breaking rules. It breaks faith with Someone who loves us. And He paid a far higher price than silver to bring us back (1 Peter 1:18–19).",
 "sources": [
  [
   "Hosea 1-3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hosea%201-3&version=NKJV"
  ],
  [
   "Romans 9:22-26 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%209%3A22-26&version=NKJV"
  ],
  [
   "Hosea 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/hosea-3/"
  ]
 ]
},
{
 "id": "micah-requires",
 "topic": "doctrine",
 "book": "Micah",
 "year": -730,
 "q": "What does the LORD require of us?",
 "short": "Micah answers in one line: <mark>do justice, love kindness and walk humbly with your God</mark>. God wants a changed life, not religious show.",
 "tags": [
  "justice",
  "mercy",
  "humility",
  "prophets"
 ],
 "places": [
  "jerusalem",
  "samaria"
 ],
 "body": "<p>In Micah’s day, people brought offerings while the powerful seized fields and cheated the poor (Micah 2:1–2). In chapter 6 the worshiper asks what would please God: thousands of rams? Rivers of oil? Even a firstborn child?</p><p>Micah’s reply names three things. Justice is treating people rightly. Kindness translates <i>hesed</i>, the loyal love God shows His people. Walking humbly means living close to God, on His terms.</p><p>Micah 6:8 describes the life God’s people are called to. It isn’t a way to earn forgiveness, and the same book ends by praising a God who pardons iniquity (Micah 7:18).</p>",
 "verses": [
  {
   "t": "He has shown you, O man, what is good; and what does the LORD require of you but to do justly, to love mercy, and to walk humbly with your God?",
   "r": "Micah 6:8"
  }
 ],
 "timeline": [
  [
   "c. 730 BC",
   "Micah preaches in the days of Jotham, Ahaz and Hezekiah"
  ],
  [
   "722 BC",
   "Samaria falls, as Micah warned (Micah 1:6)"
  ],
  [
   "c. AD 30",
   "Jesus names justice, mercy and faithfulness as weightier matters (Matthew 23:23)"
  ]
 ],
 "why": "It’s easy to measure faith by what we do at church. Micah also asks how we treat people the rest of the week.",
 "sources": [
  [
   "Micah 6:6-8 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Micah%206%3A6-8&version=NKJV"
  ],
  [
   "Matthew 23:23 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2023%3A23&version=NKJV"
  ],
  [
   "Micah 6 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/micah-6/"
  ]
 ]
},
{
 "id": "habakkuk-evil",
 "topic": "first",
 "book": "Habakkuk",
 "year": -607,
 "q": "Why does God seem silent while evil wins?",
 "short": "Habakkuk asked exactly that. God’s answer was that <mark>He was already at work, justice would come at its appointed time, and the righteous live by faith</mark> until then.",
 "tags": [
  "evil",
  "faith",
  "suffering",
  "Babylon"
 ],
 "places": [
  "jerusalem",
  "babylon"
 ],
 "body": "<p>Habakkuk saw violence and injustice in Judah and asked God, “how long?” (Habakkuk 1:2). God said He was raising up Babylon to judge Judah. That troubled the prophet even more. How could God use a nation that was worse?</p><p>God told him to write the vision down and wait. Babylon’s pride would be judged too, and the earth would one day be filled with the knowledge of His glory (Habakkuk 2:14).</p><p>By the end, nothing on the ground had changed, but Habakkuk had. He decided to rejoice in the LORD even if the fig tree didn’t blossom and the stalls were empty (Habakkuk 3:17–18).</p>",
 "verses": [
  {
   "t": "But the just shall live by his faith.",
   "r": "Habakkuk 2:4"
  },
  {
   "t": "Yet I will rejoice in the LORD, I will joy in the God of my salvation.",
   "r": "Habakkuk 3:18"
  }
 ],
 "timeline": [
  [
   "c. 607 BC",
   "Habakkuk questions God"
  ],
  [
   "586 BC",
   "Babylon destroys Jerusalem"
  ],
  [
   "539 BC",
   "Babylon itself falls"
  ],
  [
   "c. AD 57",
   "Paul quotes Habakkuk 2:4 at the start of Romans"
  ]
 ],
 "why": "God can take our hard questions. He may not explain His timing, but the cross shows that He can bring the greatest good out of the greatest evil.",
 "sources": [
  [
   "Habakkuk 1:1-2:4 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Habakkuk%201%3A1-2%3A4&version=NKJV"
  ],
  [
   "Habakkuk 3:17-19 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Habakkuk%203%3A17-19&version=NKJV"
  ],
  [
   "Habakkuk 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/habakkuk-2/"
  ]
 ]
},
{
 "id": "zechariah-king",
 "topic": "reliable",
 "book": "Zechariah",
 "year": -518,
 "q": "How does Zechariah point to Jesus?",
 "short": "About five centuries before Christ, Zechariah spoke of <mark>a humble king on a donkey, thirty pieces of silver, a pierced one mourned by his people, and a struck shepherd</mark>. The Gospels connect each of these to Jesus.",
 "tags": [
  "prophecy",
  "Messiah",
  "Palm Sunday",
  "fulfillment"
 ],
 "places": [
  "jerusalem",
  "mount-of-olives"
 ],
 "body": "<p>Zechariah encouraged the exiles who had come home to rebuild the temple. The later chapters of his book look further ahead.</p><div class=\"views\"><div class=\"view\"><b>The humble king</b><span>Zechariah 9:9 is fulfilled when Jesus rides into Jerusalem (Matthew 21:4–5).</span></div><div class=\"view\"><b>Thirty pieces of silver</b><span>Zechariah 11:12–13 stands behind Judas’ price and the potter’s field (Matthew 26:15; 27:3–10).</span></div><div class=\"view\"><b>The pierced one</b><span>John quotes Zechariah 12:10 at the cross (John 19:37).</span></div><div class=\"view\"><b>The struck shepherd</b><span>Jesus quotes Zechariah 13:7 on the night He is arrested (Matthew 26:31).</span></div></div>",
 "verses": [
  {
   "t": "Behold, your King is coming to you; He is just and having salvation, lowly and riding on a donkey.",
   "r": "Zechariah 9:9"
  },
  {
   "t": "They shall look on Him whom they pierced.",
   "r": "John 19:37"
  }
 ],
 "timeline": [
  [
   "520–518 BC",
   "Zechariah prophesies as the temple is rebuilt"
  ],
  [
   "516 BC",
   "The second temple is finished"
  ],
  [
   "c. AD 30",
   "Jesus enters Jerusalem on a donkey and is crucified that week"
  ]
 ],
 "why": "The events of that week were not an accident. God had told His people long before what their King would be like and what He would suffer.",
 "sources": [
  [
   "Zechariah 9:9-10 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Zechariah%209%3A9-10&version=NKJV"
  ],
  [
   "John 19:31-37 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2019%3A31-37&version=NKJV"
  ],
  [
   "Zechariah 9 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/zechariah-9/"
  ]
 ]
},
{
 "id": "who-is-satan",
 "topic": "doctrine",
 "book": "Job",
 "year": -2000,
 "q": "Who is Satan, and how powerful is he?",
 "short": "Satan is <mark>a real, created spirit who opposes God, accuses believers and deceives the world</mark>. He is not God’s equal: he can act only within limits God sets, and Jesus has defeated him.",
 "tags": [
  "Satan",
  "spiritual warfare",
  "evil",
  "angels"
 ],
 "places": [],
 "body": "<p>“Satan” means adversary or accuser. In Job he has to come before God and can’t touch Job without permission (Job 1:6–12). Jesus calls him a murderer and the father of lies (John 8:44), and Revelation identifies him as the ancient serpent (Revelation 12:9).</p><p>Scripture tells us little about his origin. It does say that all things were created through Christ, including unseen powers (Colossians 1:16), and that some angels sinned (2 Peter 2:4).</p><p>At the cross Jesus disarmed the rulers and authorities (Colossians 2:15). Satan’s final end is certain (Revelation 20:10).</p>",
 "differ": {
  "views": [
   [
    "Isaiah 14 and Ezekiel 28 describe his fall",
    "Many see Satan’s pride and fall behind these words to the kings of Babylon and Tyre."
   ],
   [
    "Those chapters are about human kings",
    "Others think the prophets were speaking only of proud rulers, and learn about Satan from other passages."
   ]
  ],
  "unity": "Everyone here agrees that Satan is real, that he is a creature, and that Christ has won. Our enemy would love to divide us, so let’s stand together, “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "he who is in you is greater than he who is in the world.",
   "r": "1 John 4:4"
  },
  {
   "t": "Therefore submit to God. Resist the devil and he will flee from you.",
   "r": "James 4:7"
  }
 ],
 "timeline": [
  [
   "Genesis 3",
   "The serpent deceives Eve, and God promises his defeat"
  ],
  [
   "c. AD 27",
   "Satan tempts Jesus in the wilderness"
  ],
  [
   "c. AD 30",
   "The cross disarms the powers of evil"
  ]
 ],
 "why": "We shouldn’t ignore Satan or be obsessed with him. In Christ we can resist him without fear.",
 "sources": [
  [
   "Job 1:6-12 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Job%201%3A6-12&version=NKJV"
  ],
  [
   "Ephesians 6:10-18 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ephesians%206%3A10-18&version=NKJV"
  ],
  [
   "Job 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/job-1/"
  ]
 ]
},
{
 "id": "tabernacle",
 "topic": "history",
 "book": "Exodus",
 "year": -1445,
 "q": "What was the tabernacle for?",
 "short": "It was the tent where <mark>God chose to live among His people</mark> in the wilderness. Its layout taught that sinners need a sacrifice to come near a holy God.",
 "tags": [
  "tabernacle",
  "worship",
  "priests",
  "Moses"
 ],
 "places": [
  "mount-sinai",
  "shiloh"
 ],
 "body": "<p>God gave Moses the pattern on Mount Sinai (Exodus 25:8–9). It could be packed up and carried, so God’s dwelling traveled with Israel.</p><div class=\"views\"><div class=\"view\"><b>The courtyard</b><span>The bronze altar for sacrifice and the basin for washing.</span></div><div class=\"view\"><b>The Holy Place</b><span>The lampstand, the table of bread and the altar of incense. Priests served here every day.</span></div><div class=\"view\"><b>The Most Holy Place</b><span>The ark of the covenant. Only the high priest entered, once a year.</span></div></div><p>John says that the Word became flesh and “dwelt among us” (John 1:14). His word for “dwelt” is related to the word for tent. In Jesus, God came to live with us in person.</p>",
 "verses": [
  {
   "t": "And let them make Me a sanctuary, that I may dwell among them.",
   "r": "Exodus 25:8"
  },
  {
   "t": "And the Word became flesh and dwelt among us",
   "r": "John 1:14"
  }
 ],
 "timeline": [
  [
   "c. 1445 BC",
   "The tabernacle is set up at Sinai (Exodus 40:17)"
  ],
  [
   "After the conquest",
   "It stands at Shiloh (Joshua 18:1)"
  ],
  [
   "c. 966 BC",
   "Solomon begins the temple in Jerusalem"
  ]
 ],
 "why": "From Eden to the new creation, God’s purpose is to be with His people (Revelation 21:3). The tabernacle was one step on that road.",
 "sources": [
  [
   "Exodus 25:1-9 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Exodus%2025%3A1-9&version=NKJV"
  ],
  [
   "Hebrews 9:1-14 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hebrews%209%3A1-14&version=NKJV"
  ],
  [
   "Exodus 25 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/exodus-25/"
  ]
 ]
},
{
 "id": "day-atonement",
 "topic": "history",
 "book": "Leviticus",
 "year": -1444,
 "q": "What happened on the Day of Atonement?",
 "short": "Once a year the high priest entered the Most Holy Place with blood for the nation’s sins, and a second goat carried those sins away. <mark>Hebrews says Jesus did once for all what that day could only picture.</mark>",
 "tags": [
  "atonement",
  "Yom Kippur",
  "sacrifice",
  "high priest"
 ],
 "places": [
  "mount-sinai",
  "jerusalem"
 ],
 "body": "<p>Leviticus 16 describes the day, still known as Yom Kippur. The high priest washed, put on plain linen, and first offered a bull for his own sins.</p><p>Then he took two goats. One was sacrificed, and its blood was sprinkled at the mercy seat. He laid his hands on the other, confessed Israel’s sins over it and sent it into the wilderness (Leviticus 16:21–22). Together they showed sin paid for and sin removed.</p><p>The day had to be repeated every year. Jesus, our sinless high priest, entered heaven itself with His own blood (Hebrews 9:11–12, 24–26).</p>",
 "verses": [
  {
   "t": "For on that day the priest shall make atonement for you, to cleanse you.",
   "r": "Leviticus 16:30"
  },
  {
   "t": "Not with the blood of goats and calves, but with His own blood He entered the Most Holy Place once for all.",
   "r": "Hebrews 9:12"
  }
 ],
 "timeline": [
  [
   "c. 1444 BC",
   "God gives Israel the Day of Atonement"
  ],
  [
   "c. AD 30",
   "The temple curtain tears when Jesus dies (Matthew 27:51)"
  ],
  [
   "AD 70",
   "The temple is destroyed"
  ]
 ],
 "why": "If you are in Christ, your sins are paid for and carried away. You can come to God today, not once a year.",
 "sources": [
  [
   "Leviticus 16 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Leviticus%2016&version=NKJV"
  ],
  [
   "Hebrews 9:11-28 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hebrews%209%3A11-28&version=NKJV"
  ],
  [
   "Leviticus 16 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/leviticus-16/"
  ]
 ]
},
{
 "id": "sabbath",
 "topic": "hard",
 "book": "Exodus",
 "year": -1445,
 "q": "Do Christians have to keep the Sabbath?",
 "short": "The Sabbath was a sign of God’s covenant with Israel, and it points to <mark>the rest we have in Jesus</mark>. Christians agree on worship and rest, but differ on how the command applies now.",
 "tags": [
  "Sabbath",
  "rest",
  "law",
  "worship"
 ],
 "places": [
  "mount-sinai"
 ],
 "body": "<p>God rested on the seventh day of creation (Genesis 2:2–3) and gave Israel the Sabbath in the Ten Commandments (Exodus 20:8–11). He called it a sign between Himself and Israel (Exodus 31:16–17).</p><p>Jesus said that the Sabbath was made for people, and that He is Lord of it (Mark 2:27–28). After He rose on the first day of the week, believers began gathering on that day (Acts 20:7; 1 Corinthians 16:2).</p><p>Paul told the Colossians not to let anyone judge them over a Sabbath, because such things are a shadow and the substance belongs to Christ (Colossians 2:16–17).</p>",
 "differ": {
  "views": [
   [
    "Fulfilled in Christ",
    "Many hold that no particular day is required under the new covenant, though regular rest and gathered worship are wise and good."
   ],
   [
    "Sunday as the Christian Sabbath",
    "Others believe the pattern of one day in seven still stands, and now falls on the Lord’s Day."
   ],
   [
    "The seventh day",
    "Some believers keep Saturday, as Israel did."
   ]
  ],
  "unity": "Paul wrote about this very thing: “Let each be fully convinced in his own mind” (Romans 14:5). Whichever day we honor, we honor the same Lord, and we shouldn’t judge one another over it."
 },
 "verses": [
  {
   "t": "The Sabbath was made for man, and not man for the Sabbath.",
   "r": "Mark 2:27"
  },
  {
   "t": "There remains therefore a rest for the people of God.",
   "r": "Hebrews 4:9"
  }
 ],
 "timeline": [
  [
   "Creation",
   "God rests on the seventh day"
  ],
  [
   "c. 1445 BC",
   "The Sabbath command is given at Sinai"
  ],
  [
   "c. AD 57",
   "Believers in Troas gather on the first day of the week (Acts 20:7)"
  ]
 ],
 "why": "Rest is an act of trust. When we stop, we remember that God holds the world together and that Jesus has finished the work of saving us.",
 "sources": [
  [
   "Exodus 20:8-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Exodus%2020%3A8-11&version=NKJV"
  ],
  [
   "Romans 14:1-12 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%2014%3A1-12&version=NKJV"
  ],
  [
   "Colossians 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/colossians-2/"
  ]
 ]
},
{
 "id": "firstborn-creation",
 "topic": "hard",
 "book": "Colossians",
 "year": 61,
 "q": "Does “firstborn over all creation” mean that Jesus was created?",
 "short": "No. Here <mark>“firstborn” is a title of rank</mark>. The next verse says that all things were created by Him, so He can’t be one of them.",
 "tags": [
  "Jesus",
  "deity of Christ",
  "Trinity",
  "creation"
 ],
 "places": [
  "colossae",
  "rome"
 ],
 "body": "<p>In the Bible, the firstborn son held first place and received the inheritance. The word came to mean the one with the highest rank. God says of David, the youngest of his brothers, “I will make him My firstborn, the highest of the kings of the earth” (Psalm 89:27).</p><p>Paul explains his own meaning in the next two verses. All things were created by Christ, through Him and for Him, and He is before all things (Colossians 1:16–17). In the following chapter he writes that in Him dwells all the fullness of the Godhead bodily (Colossians 2:9).</p><p>John says the same: without Him nothing was made that was made (John 1:3).</p>",
 "verses": [
  {
   "t": "All things were created through Him and for Him.",
   "r": "Colossians 1:16"
  },
  {
   "t": "For in Him dwells all the fullness of the Godhead bodily.",
   "r": "Colossians 2:9"
  }
 ],
 "timeline": [
  [
   "c. AD 61",
   "Paul writes Colossians from prison"
  ],
  [
   "AD 325",
   "The Council of Nicaea affirms that the Son is “begotten, not made”"
  ]
 ],
 "why": "If Jesus were a creature, He couldn’t save us or receive our worship. Because He is God the Son, we can trust Him with everything.",
 "sources": [
  [
   "Colossians 1:15-20 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Colossians%201%3A15-20&version=NKJV"
  ],
  [
   "John 1:1-3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%201%3A1-3&version=NKJV"
  ],
  [
   "Colossians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/colossians-1/"
  ]
 ]
},
{
 "id": "philemon-slavery",
 "topic": "hard",
 "book": "Philemon",
 "year": 61,
 "q": "Does the Bible approve of slavery?",
 "short": "The Bible regulates slavery in the ancient world without calling it good. It <mark>condemns kidnapping people to sell them</mark> and teaches that every person bears God’s image and that masters and slaves are brothers in Christ.",
 "tags": [
  "slavery",
  "Onesimus",
  "freedom",
  "image of God"
 ],
 "places": [
  "colossae",
  "rome"
 ],
 "body": "<p>Slavery was everywhere in the ancient world. People entered it through debt, war or birth. It was often cruel, and we shouldn’t soften that.</p><p>Israel’s law set limits that stood out in its day. Kidnapping and selling a person was a capital crime (Exodus 21:16), Hebrew servants were to go free in the seventh year (Exodus 21:2), and a runaway was not to be handed back (Deuteronomy 23:15–16). Other laws still trouble readers, and it’s right to study them honestly.</p><p>In the New Testament, Paul lists enslavers among the lawless (1 Timothy 1:10) and tells slaves to take their freedom if they can (1 Corinthians 7:21). He sends Onesimus home to Philemon “no longer as a slave” but as a beloved brother (Philemon 16).</p><p>Some people later misused Scripture to defend slavery. Many Christians, reading the same Bible, worked to end it.</p>",
 "verses": [
  {
   "t": "No longer as a slave but more than a slave—a beloved brother.",
   "r": "Philemon 1:16"
  },
  {
   "t": "There is neither slave nor free, there is neither male nor female; for you are all one in Christ Jesus.",
   "r": "Galatians 3:28"
  }
 ],
 "timeline": [
  [
   "c. 1446 BC",
   "God frees Israel from slavery in Egypt"
  ],
  [
   "c. AD 61",
   "Paul writes to Philemon about Onesimus"
  ],
  [
   "1807",
   "Britain ends its slave trade after a long campaign led in part by William Wilberforce"
  ]
 ],
 "why": "The God of the Bible introduces Himself as the One who brought His people out of the house of slavery (Exodus 20:2). The gospel gives us no room to treat anyone as less than His image.",
 "sources": [
  [
   "Philemon (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Philemon&version=NKJV"
  ],
  [
   "Exodus 21:16 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Exodus%2021%3A16&version=NKJV"
  ],
  [
   "Philemon 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/philemon-1/"
  ]
 ]
},
{
 "id": "fiery-trial",
 "topic": "first",
 "book": "1 Peter",
 "year": 64,
 "q": "If God loves me, why am I suffering?",
 "short": "Peter told hurting believers <mark>not to be surprised by trials</mark>. Suffering isn’t proof that God has left. He uses it, He limits it, and He will Himself restore His people.",
 "tags": [
  "suffering",
  "trials",
  "hope",
  "Peter"
 ],
 "places": [
  "rome"
 ],
 "body": "<p>Peter wrote to scattered Christians who were being slandered for their faith. He doesn’t explain every trial, but he gives them solid ground to stand on.</p><p>Trials can prove faith genuine, as fire does gold (1 Peter 1:6–7). Jesus suffered first, so we follow in His steps (1 Peter 2:21). And we can throw every worry on God because He cares for us (1 Peter 5:7).</p><p>Be careful about guessing why someone else is suffering. Job’s friends got that wrong, and Jesus corrected the idea that a man’s blindness must have come from someone’s sin (John 9:1–3).</p>",
 "verses": [
  {
   "t": "Beloved, do not think it strange concerning the fiery trial which is to try you.",
   "r": "1 Peter 4:12"
  },
  {
   "t": "Casting all your care upon Him, for He cares for you.",
   "r": "1 Peter 5:7"
  }
 ],
 "timeline": [
  [
   "c. AD 30",
   "Jesus suffers and rises"
  ],
  [
   "c. AD 64",
   "Peter writes to suffering believers; Nero persecutes Christians in Rome"
  ]
 ],
 "why": "If you’re hurting, you haven’t been forgotten. The One who cares for you bears scars of His own. Let others in your church help you carry this too (Galatians 6:2).",
 "sources": [
  [
   "1 Peter 4:12-19 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=1%20Peter%204%3A12-19&version=NKJV"
  ],
  [
   "1 Peter 5:6-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=1%20Peter%205%3A6-11&version=NKJV"
  ],
  [
   "1 Peter 4 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-peter-4/"
  ]
 ]
},
{
 "id": "assurance",
 "topic": "doctrine",
 "book": "1 John",
 "year": 90,
 "q": "How can I know that I’m saved?",
 "short": "John wrote so that believers <mark>may know that they have eternal life</mark>. Assurance rests on Christ and God’s promise, and it grows as we see His life at work in us.",
 "tags": [
  "assurance",
  "salvation",
  "faith",
  "eternal life"
 ],
 "places": [
  "ephesus"
 ],
 "body": "<p>John gives several signs to look for. Do you believe that Jesus is the Christ, the Son of God (1 John 5:1, 5)? Do you confess your sins rather than deny them (1 John 1:8–9)? Are you learning to obey Him and to love His people (1 John 2:3; 3:14)?</p><p>These are signs of life, not a scorecard. John also says that when our heart condemns us, God is greater than our heart (1 John 3:20). The Spirit Himself bears witness that we are God’s children (Romans 8:16).</p><p>If you’re unsure, look to Jesus rather than to your feelings. He promised never to cast out anyone who comes to Him (John 6:37).</p>",
 "verses": [
  {
   "t": "These things I have written to you who believe in the name of the Son of God, that you may know that you have eternal life.",
   "r": "1 John 5:13"
  },
  {
   "t": "If we confess our sins, He is faithful and just to forgive us our sins",
   "r": "1 John 1:9"
  }
 ],
 "timeline": [
  [
   "c. AD 90",
   "John writes to churches around Ephesus, by tradition"
  ]
 ],
 "why": "God doesn’t want His children to live in dread. Assurance frees us to serve Him from love.",
 "sources": [
  [
   "1 John 5:1-13 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=1%20John%205%3A1-13&version=NKJV"
  ],
  [
   "Romans 8:14-17 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%208%3A14-17&version=NKJV"
  ],
  [
   "1 John 5 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/1-john-5/"
  ]
 ]
},
{
 "id": "lose-salvation",
 "topic": "hard",
 "book": "Hebrews",
 "year": 66,
 "q": "Can a believer lose their salvation?",
 "short": "Jesus promises that <mark>no one can snatch His sheep from His hand</mark>, and Hebrews warns us not to fall away. Faithful Christians fit those passages together in different ways.",
 "tags": [
  "salvation",
  "perseverance",
  "apostasy",
  "security"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Scripture speaks in two voices here, and we need both. It gives strong promises: Jesus’ sheep will never perish (John 10:28–29), nothing can separate us from God’s love (Romans 8:38–39), and He will finish what He began (Philippians 1:6).</p><p>It also gives serious warnings. Hebrews 6:4–6 describes people who tasted the heavenly gift and then fell away, and Jesus tells His disciples to abide in Him (John 15:4–6).</p>",
 "differ": {
  "views": [
   [
    "True believers are kept to the end",
    "God preserves all whom He saves. Those who finally turn away show that they never truly belonged to Him (1 John 2:19), and the warnings are one way He keeps His people."
   ],
   [
    "A believer can turn away",
    "God is faithful and no outside power can take us from Him, but a person can abandon faith in Christ, so the warnings mean just what they say."
   ]
  ],
  "unity": "Both views say that we’re saved by grace through faith, that genuine faith continues, and that no one should presume on grace or despair of it. So let’s “stir up love and good works” (Hebrews 10:24), as people Jesus prayed would be one (John 17:21)."
 },
 "verses": [
  {
   "t": "I give them eternal life, and they shall never perish; neither shall anyone snatch them out of My hand.",
   "r": "John 10:28"
  },
  {
   "t": "For we have become partakers of Christ if we hold the beginning of our confidence steadfast to the end.",
   "r": "Hebrews 3:14"
  }
 ],
 "timeline": [
  [
   "c. AD 29",
   "Jesus promises to keep His sheep (John 10)"
  ],
  [
   "c. AD 66",
   "Hebrews warns weary believers not to turn back"
  ]
 ],
 "why": "If you’re worried that you’ve gone too far, that concern is a good reason to come to Jesus now. He receives all who come.",
 "sources": [
  [
   "Hebrews 6:4-12 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hebrews%206%3A4-12&version=NKJV"
  ],
  [
   "John 10:27-30 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2010%3A27-30&version=NKJV"
  ],
  [
   "Hebrews 6 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/hebrews-6/"
  ]
 ]
},
{
 "id": "jude-enoch",
 "topic": "reliable",
 "book": "Jude",
 "year": 67,
 "q": "Why does Jude quote the book of Enoch? Should it be in the Bible?",
 "short": "Jude uses <mark>a true statement his readers knew</mark>, and that doesn’t make the whole book Scripture. Paul quoted pagan poets in the same way.",
 "tags": [
  "Enoch",
  "canon",
  "Jude",
  "apocrypha"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Jude 14–15 gives a prophecy of Enoch that closely matches a line in 1 Enoch, a Jewish work written long after Enoch lived. Copies of parts of it were found among the Dead Sea Scrolls.</p><p>Quoting a book isn’t the same as calling it Scripture. Paul quotes Greek poets in Athens (Acts 17:28) and a Cretan writer in Titus 1:12. By the Spirit, Jude affirms that this statement is true: the Lord is coming to judge.</p><p>1 Enoch wasn’t part of the Hebrew Scriptures, and almost all churches have not received it as Scripture. The Ethiopian Orthodox Church is the best-known exception.</p>",
 "verses": [
  {
   "t": "Behold, the Lord comes with ten thousands of His saints.",
   "r": "Jude 1:14"
  },
  {
   "t": "Contend earnestly for the faith which was once for all delivered to the saints.",
   "r": "Jude 1:3"
  }
 ],
 "timeline": [
  [
   "Before the Flood",
   "Enoch walks with God (Genesis 5:24)"
  ],
  [
   "c. 300–100 BC",
   "Most of 1 Enoch is written"
  ],
  [
   "c. AD 67",
   "Jude writes his letter"
  ]
 ],
 "why": "You may see claims online that Enoch was “removed from the Bible.” It was never in the Hebrew Scriptures. You can read it as ancient history while standing on God’s Word.",
 "sources": [
  [
   "Jude (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Jude&version=NKJV"
  ],
  [
   "Acts 17:22-31 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2017%3A22-31&version=NKJV"
  ],
  [
   "Jude 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/jude-1/"
  ]
 ]
},
{
 "id": "baptism-saved",
 "topic": "doctrine",
 "book": "Acts",
 "year": 30.2,
 "q": "Do I have to be baptized to be saved?",
 "short": "We’re saved by grace through faith in Christ. <mark>Baptism is how Jesus commands believers to show it</mark>, and the New Testament expects every believer to be baptized.",
 "tags": [
  "baptism",
  "salvation",
  "obedience",
  "faith"
 ],
 "places": [
  "jerusalem",
  "jordan-river"
 ],
 "body": "<p>The thief on the cross was promised paradise without being baptized (Luke 23:42–43), and Cornelius received the Spirit before he was baptized (Acts 10:44–48). Paul says that we’re saved by grace through faith, not by works (Ephesians 2:8–9).</p><p>Still, the New Testament hardly imagines an unbaptized Christian. Jesus commanded it (Matthew 28:19), and at Pentecost about three thousand were baptized that day (Acts 2:41). It pictures our being buried and raised with Christ (Romans 6:3–4).</p>",
 "differ": {
  "views": [
   [
    "An outward sign of an inward faith",
    "Many teach that baptism publicly declares a salvation already received by faith, and so baptize those who profess faith."
   ],
   [
    "A means God uses",
    "Others, pointing to Acts 2:38 and 1 Peter 3:21, believe that God gives grace through baptism itself. Many of these churches also baptize infants."
   ]
  ],
  "unity": "All of us baptize because Jesus said to, and all of us trust Him, not the water by itself. Paul says there is “one Lord, one faith, one baptism” in the same passage where he pleads for unity (Ephesians 4:3–5)."
 },
 "verses": [
  {
   "t": "Repent, and let every one of you be baptized in the name of Jesus Christ for the remission of sins.",
   "r": "Acts 2:38"
  },
  {
   "t": "For by grace you have been saved through faith.",
   "r": "Ephesians 2:8"
  }
 ],
 "timeline": [
  [
   "c. AD 27",
   "Jesus is baptized in the Jordan"
  ],
  [
   "c. AD 30",
   "About three thousand are baptized at Pentecost"
  ]
 ],
 "why": "If you trust Jesus and haven’t been baptized, talk with your pastor. It’s a joyful step of obedience.",
 "sources": [
  [
   "Acts 2:37-41 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%202%3A37-41&version=NKJV"
  ],
  [
   "Romans 6:1-4 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%206%3A1-4&version=NKJV"
  ],
  [
   "Acts 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-2/"
  ]
 ]
},
{
 "id": "image-god",
 "topic": "doctrine",
 "book": "Genesis",
 "year": -4004,
 "q": "What does it mean to be made in the image of God?",
 "short": "God made <mark>every man and woman to reflect Him and represent Him on earth</mark>. That gives every human life a worth that no one can take away.",
 "tags": [
  "creation",
  "human worth",
  "Adam and Eve",
  "life"
 ],
 "places": [],
 "body": "<p>Genesis says this of people and of no other creature (Genesis 1:26–27). Kings in the ancient world set up images of themselves to show who ruled a place. God put living images in His world, and gave them the work of caring for it.</p><p>Christians have described the image as our ability to reason, love, choose and know God, as our calling to rule under Him, and as our relationships. These fit together.</p><p>Sin damaged the image but didn’t erase it. After the fall it’s still the reason murder is wrong (Genesis 9:6) and cursing people is wrong (James 3:9). Jesus is the perfect image of God (Colossians 1:15), and God is making His people like Him (Romans 8:29).</p>",
 "verses": [
  {
   "t": "So God created man in His own image; in the image of God He created him; male and female He created them.",
   "r": "Genesis 1:27"
  },
  {
   "t": "I will praise You, for I am fearfully and wonderfully made.",
   "r": "Psalm 139:14"
  }
 ],
 "timeline": [
  [
   "Creation",
   "God makes man and woman in His image"
  ],
  [
   "After the Flood",
   "God protects human life because of His image (Genesis 9:6)"
  ],
  [
   "In Christ",
   "The image is being renewed (Colossians 3:10)"
  ]
 ],
 "why": "Your worth doesn’t rise or fall with your success, health, age or usefulness. The same is true of the person who is hardest for you to love.",
 "sources": [
  [
   "Genesis 1:26-28 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Genesis%201%3A26-28&version=NKJV"
  ],
  [
   "Colossians 3:9-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Colossians%203%3A9-11&version=NKJV"
  ],
  [
   "Genesis 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/genesis-1/"
  ]
 ]
},
{
 "id": "forty-years",
 "topic": "history",
 "book": "Numbers",
 "year": -1444.5,
 "q": "Why did Israel wander in the wilderness for forty years?",
 "short": "At the edge of the promised land, Israel <mark>believed the fearful report of ten spies instead of God’s promise</mark>. That generation died in the wilderness, and their children went in.",
 "tags": [
  "Joshua",
  "Caleb",
  "unbelief",
  "spies"
 ],
 "places": [
  "kadesh-barnea",
  "mount-sinai",
  "hebron"
 ],
 "body": "<p>It was only an eleven-day journey from Horeb to Kadesh-barnea (Deuteronomy 1:2). From there Moses sent twelve men to scout Canaan for forty days. They came back with a cluster of grapes so large that two men carried it on a pole.</p><p>Ten of them said the people there were too strong. Joshua and Caleb said that the LORD was with them. The people wept, and talked of choosing a leader to take them back to Egypt (Numbers 14:4).</p><p>God forgave them when Moses prayed, but there were consequences: one year for each day of scouting (Numbers 14:34). Even so, He fed them for forty years, and their clothing did not wear out (Deuteronomy 8:4).</p>",
 "verses": [
  {
   "t": "Only do not rebel against the LORD, nor fear the people of the land.",
   "r": "Numbers 14:9"
  },
  {
   "t": "So we see that they could not enter in because of unbelief.",
   "r": "Hebrews 3:19"
  }
 ],
 "timeline": [
  [
   "c. 1446 BC",
   "Israel leaves Egypt"
  ],
  [
   "c. 1445 BC",
   "The spies return to Kadesh-barnea"
  ],
  [
   "c. 1406 BC",
   "Joshua leads the next generation across the Jordan"
  ]
 ],
 "why": "Hebrews uses this story to ask us a question: will we trust what God has said when the obstacles look bigger than the promise?",
 "sources": [
  [
   "Numbers 13-14 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Numbers%2013-14&version=NKJV"
  ],
  [
   "Hebrews 3:7-19 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hebrews%203%3A7-19&version=NKJV"
  ],
  [
   "Numbers 14 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/numbers-14/"
  ]
 ]
},
{
 "id": "election",
 "topic": "hard",
 "book": "Ephesians",
 "year": 61,
 "q": "Did God choose me, or did I choose Him?",
 "short": "Scripture says both that <mark>God chose His people before the foundation of the world</mark> and that whoever believes in Jesus will be saved. Christians differ on how the two fit together.",
 "tags": [
  "election",
  "predestination",
  "free will",
  "grace"
 ],
 "places": [
  "ephesus",
  "rome"
 ],
 "body": "<p>Paul praises God for choosing us in Christ before the world was made (Ephesians 1:4–5). Jesus said that no one can come to Him unless the Father draws him (John 6:44).</p><p>The same Bible calls everyone to respond. God so loved the world that whoever believes will not perish (John 3:16), and He desires all people to be saved (1 Timothy 2:4).</p><p>When Paul finishes his long discussion of God’s choice in Romans 9–11, he worships. God’s judgments are unsearchable (Romans 11:33).</p>",
 "differ": {
  "views": [
   [
    "God’s choice comes first",
    "God chose certain people out of pure grace and gives them faith. We believe because He chose us."
   ],
   [
    "God’s choice takes in our response",
    "God chose to save all who are in Christ, and by grace makes it possible for people to respond freely. Many say that He chose according to what He knew beforehand (1 Peter 1:1–2)."
   ],
   [
    "Both are true, and we hold them together",
    "Many are content to teach both as Scripture does, and leave the mystery with God."
   ]
  ],
  "unity": "All agree that God moved first, that salvation is by grace, and that everyone who calls on the Lord will be saved (Romans 10:13). None of us can boast. So let’s hold our view with humility, “endeavoring to keep the unity of the Spirit in the bond of peace” (Ephesians 4:3)."
 },
 "verses": [
  {
   "t": "Just as He chose us in Him before the foundation of the world, that we should be holy and without blame before Him in love.",
   "r": "Ephesians 1:4"
  },
  {
   "t": "All that the Father gives Me will come to Me, and the one who comes to Me I will by no means cast out.",
   "r": "John 6:37"
  }
 ],
 "timeline": [
  [
   "Before creation",
   "God’s plan in Christ (Ephesians 1:4)"
  ],
  [
   "c. AD 57",
   "Paul writes Romans 9–11"
  ],
  [
   "c. AD 61",
   "Paul writes Ephesians"
  ]
 ],
 "why": "This truth was given to comfort believers and lead us to praise. If you want Jesus, come. He won’t turn you away.",
 "sources": [
  [
   "Ephesians 1:3-14 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Ephesians%201%3A3-14&version=NKJV"
  ],
  [
   "Romans 9-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%209-11&version=NKJV"
  ],
  [
   "Ephesians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/ephesians-1/"
  ]
 ]
}
];
/* QA4 END */

/* QA5: apologetics questions */
window.QA5 = [
{
 "id": "god-exists",
 "topic": "believe",
 "book": "Romans",
 "year": 57,
 "q": "Is there good evidence that God exists?",
 "short": "Yes. <mark>The world has the marks of something made</mark>: it’s here at all, it runs on order, and we know right from wrong. Paul says God has made Himself plain through creation, and He came closer still in Jesus.",
 "tags": [
  "existence of God",
  "creation",
  "evidence",
  "apologetics"
 ],
 "places": [
  "rome"
 ],
 "body": "<p>The Bible never sets out a formal proof of God. It opens with Him already there, and Paul says that what can be known about God is plain, because He has shown it in the things He made (Romans 1:19–20). Several clues point the same way.</p><div class=\"views\"><div class=\"view\"><b>Something exists</b><span>Things that begin have causes, and there are good reasons to think the universe began. Its cause would have to lie beyond space, time and matter.</span></div><div class=\"view\"><b>The universe is orderly</b><span>It follows laws that minds can discover. That’s what we would expect if a Mind made it.</span></div><div class=\"view\"><b>Right and wrong are real</b><span>We don’t treat cruelty as a matter of taste. A moral law that stands over everyone makes most sense if there is a Lawgiver (Romans 2:14–15).</span></div><div class=\"view\"><b>Jesus rose</b><span>If God raised Jesus from the dead, He has done far more than leave clues.</span></div></div><p>Thoughtful people still dispute each of these, and none works like a proof in mathematics. Together they make a strong case, and the God they point to is the one Scripture describes.</p>",
 "verses": [
  {
   "t": "What may be known of God is manifest in them, for God has shown it to them.",
   "r": "Romans 1:19"
  },
  {
   "t": "For every house is built by someone, but He who built all things is God.",
   "r": "Hebrews 3:4"
  }
 ],
 "timeline": [
  [
   "Creation",
   "God makes the heavens and the earth (Genesis 1:1)"
  ],
  [
   "c. AD 57",
   "Paul writes that creation shows God’s power and divine nature"
  ]
 ],
 "why": "If God is there, He can be known. “You will seek Me and find Me, when you search for Me with all your heart” (Jeremiah 29:13).",
 "sources": [
  [
   "Romans 1:18-25 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%201%3A18-25&version=NKJV"
  ],
  [
   "The Existence of God",
   "The Gospel Coalition",
   "https://www.thegospelcoalition.org/essay/the-existence-of-god/"
  ],
  [
   "Romans 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/romans-1/"
  ]
 ]
},
{
 "id": "fine-tuning",
 "topic": "believe",
 "book": "Isaiah",
 "year": -700,
 "q": "Does the universe look designed?",
 "short": "It does, even to many scientists who don’t believe in God. <mark>Several of nature’s basic numbers sit in the narrow range that allows life</mark>. Isaiah says God formed the earth to be lived in.",
 "tags": [
  "fine-tuning",
  "design",
  "science",
  "creation"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Physicists have found that if certain constants, such as the strength of gravity or the energy of empty space, were somewhat different, there would be no stars, no chemistry and no life. This is called fine-tuning. Three main explanations are offered.</p><div class=\"views\"><div class=\"view\"><b>It had to be this way</b><span>Perhaps the numbers couldn’t have been different. So far no known law of physics requires them.</span></div><div class=\"view\"><b>We got lucky</b><span>Perhaps there are countless universes and we live in one that works. No other universe has been observed, and whatever produces them would need explaining too.</span></div><div class=\"view\"><b>Someone meant it</b><span>A Creator who wanted living creatures would make a world where they could live.</span></div></div><p>Fine-tuning doesn’t settle the question alone, and physicists and philosophers still debate it. It does fit what Isaiah wrote long before telescopes: God “did not create it in vain,” but “formed it to be inhabited” (Isaiah 45:18).</p>",
 "verses": [
  {
   "t": "Who did not create it in vain, who formed it to be inhabited.",
   "r": "Isaiah 45:18"
  },
  {
   "t": "When I consider Your heavens, the work of Your fingers, the moon and the stars, which You have ordained, what is man that You are mindful of him, and the son of man that You visit him?",
   "r": "Psalm 8:3–4"
  }
 ],
 "timeline": [
  [
   "c. 1000 BC",
   "David looks at the night sky and writes Psalm 8"
  ],
  [
   "c. 700 BC",
   "Isaiah writes that God formed the earth to be inhabited"
  ],
  [
   "1970s onward",
   "Physicists begin to discuss fine-tuning in detail"
  ]
 ],
 "why": "David looked up and felt small, then remembered that God cares for us. The One who set the stars in place is mindful of you.",
 "sources": [
  [
   "Isaiah 45:18-25 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Isaiah%2045%3A18-25&version=NKJV"
  ],
  [
   "Fine-Tuning",
   "Stanford Encyclopedia of Philosophy",
   "https://plato.stanford.edu/entries/fine-tuning/"
  ],
  [
   "Psalm 8 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/psalm-8/"
  ]
 ]
},
{
 "id": "good-without-god",
 "topic": "believe",
 "book": "Romans",
 "year": 57.1,
 "q": "Can people be good without believing in God?",
 "short": "<mark>People who don’t believe in God can be kind, honest and brave</mark>, and Paul tells us why: God’s law is written on their hearts. The harder question is what makes anything truly good if there is no God.",
 "tags": [
  "morality",
  "conscience",
  "moral law",
  "atheism"
 ],
 "places": [
  "rome"
 ],
 "body": "<p>Christians shouldn’t claim that unbelievers have no morals. Paul said that people who had never received the law of Moses still did what it required at times, and that their consciences bore witness to it (Romans 2:14–15). Everyone is made in God’s image (Genesis 1:27).</p><p>So the argument is about the source of goodness. If the universe is only matter, our moral feelings may help us survive, but it’s hard to see how they could be <i>true</i>, or why anyone would be bound by them. Yet we’re sure that some things, like torturing a child, are wrong whatever anyone thinks. Some philosophers hold that moral truths simply exist without God. Scripture gives them a home in the character of a good God.</p><p>Conscience also tells us that we fall short of the good we know. Being good “enough” was never the way to God. We need forgiveness, and He offers it (Romans 3:23–24).</p>",
 "verses": [
  {
   "t": "Who show the work of the law written in their hearts, their conscience also bearing witness.",
   "r": "Romans 2:15"
  },
  {
   "t": "He has shown you, O man, what is good; and what does the LORD require of you but to do justly, to love mercy, and to walk humbly with your God?",
   "r": "Micah 6:8"
  }
 ],
 "timeline": [
  [
   "c. 730 BC",
   "Micah says that God has told us what is good"
  ],
  [
   "c. AD 57",
   "Paul writes about conscience in Romans 2"
  ]
 ],
 "why": "Your sense that some things really are right and wrong is worth following to its source.",
 "sources": [
  [
   "Romans 2:12-16 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%202%3A12-16&version=NKJV"
  ],
  [
   "The Moral Argument for God",
   "Biola University, Think Biblically",
   "https://www.biola.edu/blogs/think-biblically/2026/the-moral-argument-for-god"
  ],
  [
   "Romans 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/romans-2/"
  ]
 ]
},
{
 "id": "who-made-god",
 "topic": "believe",
 "book": "Psalms",
 "year": -1440,
 "q": "If God made everything, who made God?",
 "short": "No one did. <mark>God has no beginning, so He has no maker</mark>. Only things that begin need a cause, and the Bible says God is “from everlasting to everlasting.”",
 "tags": [
  "eternity",
  "creation",
  "I AM",
  "existence of God"
 ],
 "places": [
  "mount-sinai"
 ],
 "body": "<p>The question assumes that God is one more item in the universe, made like everything else. The Bible describes Someone different. Before the mountains were born, He was already God (Psalm 90:2). When Moses asked His name, He answered, “I AM WHO I AM” (Exodus 3:14). He depends on nothing and no one.</p><p>Is that special pleading? The claim was never that <i>everything</i> has a cause. It’s that everything that <i>begins</i> has one. If every cause needed an earlier cause, the chain would never get started. Something must exist without being made. For centuries many thinkers gave that place to the universe itself. Evidence that the universe had a beginning makes that harder to hold.</p><p>John draws the line clearly: all things were made through the Word, “and without Him nothing was made that was made” (John 1:3). Everything made is on one side. He is on the other.</p>",
 "verses": [
  {
   "t": "Before the mountains were brought forth, or ever You had formed the earth and the world, even from everlasting to everlasting, You are God.",
   "r": "Psalm 90:2"
  },
  {
   "t": "God said to Moses, “I AM WHO I AM.”",
   "r": "Exodus 3:14"
  }
 ],
 "timeline": [
  [
   "Before creation",
   "God is, without beginning"
  ],
  [
   "c. 1446 BC",
   "God tells Moses His name at the burning bush"
  ],
  [
   "c. 1440 BC",
   "Moses prays Psalm 90"
  ]
 ],
 "why": "A God who had a beginning could have an end. Because He is everlasting, He can be our “dwelling place in all generations” (Psalm 90:1).",
 "sources": [
  [
   "Psalm 90 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Psalm%2090&version=NKJV"
  ],
  [
   "Who Created God? Where Did He Come From?",
   "Don Stewart, Blue Letter Bible",
   "https://www.blueletterbible.org/faq/don_stewart/don_stewart_289.cfm"
  ],
  [
   "Psalm 90 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/psalm-90/"
  ]
 ]
},
{
 "id": "god-hidden",
 "topic": "believe",
 "book": "Acts",
 "year": 50,
 "q": "If God is real, why doesn’t He make Himself more obvious?",
 "short": "Paul told Athens that God <mark>“is not far from each one of us”</mark> and wants us to seek Him. He has given enough light to find Him, and He showed His face in Jesus.",
 "tags": [
  "hiddenness",
  "seeking God",
  "evidence",
  "Athens"
 ],
 "places": [
  "athens"
 ],
 "body": "<p>The Bible doesn’t pretend this is easy. Isaiah said, “Truly You are God, who hide Yourself” (Isaiah 45:15), and the psalms often ask where God is. Honest seekers can feel this deeply.</p><p>More spectacular evidence may not do what we expect. Israel walked through the sea and soon worshiped a golden calf (Exodus 14; 32). Some who saw Jesus’ miracles wanted Him dead (John 11:45–53). God wants more than our agreement that He exists. He wants us to know, trust and love Him, and that can’t be forced by a display of power.</p><p>He hasn’t stayed out of sight, though. Creation speaks of Him, conscience speaks of Him, and in Jesus He came where people could see and touch Him. When Philip asked to be shown the Father, Jesus said, “He who has seen Me has seen the Father” (John 14:9).</p>",
 "verses": [
  {
   "t": "So that they should seek the Lord, in the hope that they might grope for Him and find Him, though He is not far from each one of us.",
   "r": "Acts 17:27"
  },
  {
   "t": "He who has seen Me has seen the Father.",
   "r": "John 14:9"
  }
 ],
 "timeline": [
  [
   "c. 1446 BC",
   "Israel sees the sea part, then makes a golden calf"
  ],
  [
   "c. AD 30",
   "Jesus tells Philip that to see Him is to see the Father"
  ],
  [
   "c. AD 50",
   "Paul speaks in Athens"
  ]
 ],
 "why": "If God feels hidden, ask Him to show Himself, and read one of the Gospels while you ask. Jesus promised, “seek, and you will find” (Matthew 7:7).",
 "sources": [
  [
   "Acts 17:22-31 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2017%3A22-31&version=NKJV"
  ],
  [
   "Why Doesn’t God Do More to Convince Us of His Existence?",
   "Crossway",
   "https://www.crossway.org/articles/why-doesnt-god-do-more-to-convince-us-of-his-existence/"
  ],
  [
   "Acts 17 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-17/"
  ]
 ]
},
{
 "id": "why-evil",
 "topic": "believe",
 "book": "Genesis",
 "year": -4004,
 "q": "If God is good and all-powerful, why is there evil?",
 "short": "God made a world that was <mark>very good</mark>, and evil came in when His creatures turned from Him. Scripture doesn’t give every reason He allows it. It does show Him <mark>entering our suffering at the cross and promising to end it</mark>.",
 "tags": [
  "problem of evil",
  "suffering",
  "fall",
  "hope"
 ],
 "places": [],
 "body": "<p>Skeptics have argued that a good, all-powerful God and evil can’t both exist. Most philosophers today, including many who don’t believe, accept that this doesn’t follow. God could have good reasons for permitting evil that He will one day overcome, even if we can’t see them all. The harder version asks why there is so much, and Scripture takes that pain seriously. Many of the psalms are cries of “How long?”</p><div class=\"views\"><div class=\"view\"><b>Where it came from</b><span>God saw all He had made, and it was very good (Genesis 1:31). Adam’s sin brought death into the world (Romans 5:12).</span></div><div class=\"view\"><b>What God has done</b><span>He didn’t watch from a distance. In Jesus, God was betrayed, tortured and killed, and He turned the worst evil ever done into our rescue (Acts 2:23–24).</span></div><div class=\"view\"><b>How it will end</b><span>He will judge evil and wipe away every tear (Revelation 21:4).</span></div></div><p>There’s a question for unbelief here too. If there is no God, suffering still hurts, but it’s hard to say that anything is truly <i>evil</i>. Our protest makes most sense in a world that was meant to be good.</p>",
 "verses": [
  {
   "t": "Then God saw everything that He had made, and indeed it was very good.",
   "r": "Genesis 1:31"
  },
  {
   "t": "God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying. There shall be no more pain.",
   "r": "Revelation 21:4"
  }
 ],
 "timeline": [
  [
   "In the beginning",
   "God makes a very good world; Adam and Eve turn from Him"
  ],
  [
   "AD 30",
   "Jesus suffers, dies and rises"
  ],
  [
   "Future",
   "God ends death, sorrow, crying and pain"
  ]
 ],
 "why": "If you’re asking this because you’re hurting, you don’t need an argument first. Bring the pain to God as the psalms do. He knows what it is to suffer.",
 "sources": [
  [
   "Genesis 3 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Genesis%203&version=NKJV"
  ],
  [
   "Logical Problem of Evil",
   "Internet Encyclopedia of Philosophy",
   "https://iep.utm.edu/evil-log/"
  ],
  [
   "Genesis 3 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/genesis-3/"
  ]
 ]
},
{
 "id": "natural-disasters",
 "topic": "believe",
 "book": "Luke",
 "year": 30,
 "q": "Why would a good God allow earthquakes and disease?",
 "short": "Creation itself was damaged by the fall and <mark>groans while it waits to be set free</mark>. Jesus warned us not to treat disaster victims as worse sinners, and He showed God’s heart by healing the sick.",
 "tags": [
  "natural evil",
  "disasters",
  "disease",
  "suffering",
  "creation"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>When a tower in Siloam fell and killed eighteen people, Jesus asked whether they were worse offenders than everyone else in Jerusalem. His answer was no (Luke 13:4–5). He refused to read a tragedy as a verdict on its victims. He used it to warn us all that life is short and that we need to turn to God.</p><p>Paul explains the larger picture. Creation was “subjected to futility” and is in “bondage of corruption” (Romans 8:20–21). The world we live in is still beautiful, but it isn’t the way God first made it or the way He’ll leave it. Some of the harm is also ours, as when buildings are made cheaply or help is kept from the poor.</p><p>We usually can’t say why a particular disaster happened, and we should be slow to try. We can look at Jesus. He healed the sick, calmed a storm and wept at a grave, and He showed what His kingdom will be like when it comes in full.</p>",
 "verses": [
  {
   "t": "Or those eighteen on whom the tower in Siloam fell and killed them, do you think that they were worse sinners than all other men who dwelt in Jerusalem?",
   "r": "Luke 13:4"
  },
  {
   "t": "For we know that the whole creation groans and labors with birth pangs together until now.",
   "r": "Romans 8:22"
  }
 ],
 "timeline": [
  [
   "The fall",
   "The ground is cursed because of sin (Genesis 3:17)"
  ],
  [
   "c. AD 30",
   "Jesus speaks about the tower in Siloam"
  ],
  [
   "c. AD 57",
   "Paul writes that creation groans"
  ],
  [
   "Future",
   "Creation is set free (Romans 8:21)"
  ]
 ],
 "why": "The right response to disaster is to weep with those who weep (Romans 12:15), give what help we can, and hope in the God who will make all things new.",
 "sources": [
  [
   "Luke 13:1-5 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Luke%2013%3A1-5&version=NKJV"
  ],
  [
   "When Towers Fall",
   "Ligonier",
   "https://learn.ligonier.org/articles/when-towers-fall"
  ],
  [
   "Luke 13 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-13/"
  ]
 ]
},
{
 "id": "miracles-possible",
 "topic": "believe",
 "book": "Acts",
 "year": 60,
 "q": "Can a reasonable person believe in miracles?",
 "short": "Yes. <mark>If God made the world, He can act in it</mark>. Science tells us what nature does when left to itself, so it can’t rule out God doing something more.",
 "tags": [
  "miracles",
  "science",
  "Hume",
  "resurrection"
 ],
 "places": [
  "caesarea"
 ],
 "body": "<p>On trial before King Agrippa, Paul asked, “Why should it be thought incredible by you that God raises the dead?” (Acts 26:8). Everything turns on that word <i>God</i>. If He doesn’t exist, miracles don’t happen. If He does, they’re possible, and each report should be weighed on its evidence.</p><p>The philosopher David Hume argued that uniform human experience always counts more than any report of a miracle. But we only know that experience is uniform if we already know that every report is false, and that is the very thing in question.</p><p>People in the ancient world weren’t simply gullible. Joseph knew where babies come from, and planned to end his engagement (Matthew 1:18–19). Thomas knew that dead men stay dead (John 20:25). They changed their minds because of what happened. Christians don’t have to accept every claim either. Scripture says to “test all things” (1 Thessalonians 5:21).</p>",
 "verses": [
  {
   "t": "Why should it be thought incredible by you that God raises the dead?",
   "r": "Acts 26:8"
  },
  {
   "t": "And truly Jesus did many other signs in the presence of His disciples, which are not written in this book; but these are written that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life in His name.",
   "r": "John 20:30–31"
  }
 ],
 "timeline": [
  [
   "c. AD 30",
   "Jesus rises from the dead"
  ],
  [
   "c. AD 60",
   "Paul defends the resurrection before Agrippa in Caesarea"
  ],
  [
   "1748",
   "David Hume publishes his essay on miracles"
  ]
 ],
 "why": "The miracle that matters most is the resurrection. If that one happened, the others are no great difficulty.",
 "sources": [
  [
   "Acts 26 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Acts%2026&version=NKJV"
  ],
  [
   "Hume’s Critique of Miracles",
   "Probe Ministries",
   "https://probe.org/humes-critique-of-miracles"
  ],
  [
   "Acts 26 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/acts-26/"
  ]
 ]
},
{
 "id": "blind-faith",
 "topic": "believe",
 "book": "Hebrews",
 "year": 67,
 "q": "Does faith mean believing without evidence?",
 "short": "No. In the Bible, <mark>faith is trust in Someone who has shown Himself trustworthy</mark>. It goes further than we can see, and it has good reasons for doing so.",
 "tags": [
  "faith",
  "reason",
  "evidence",
  "apologetics"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Hebrews calls faith “the evidence of things not seen” (Hebrews 11:1). <i>Not seen</i> doesn’t mean <i>without reasons</i>. The people in that chapter trusted God about a future they couldn’t see because they already knew Him. Sarah “judged Him faithful who had promised” (11:11).</p><p>The New Testament keeps offering evidence. Luke wrote so that his reader could have certainty (Luke 1:1–4). John recorded signs so that we would believe (John 20:31). Paul reasoned with people in synagogues and marketplaces (Acts 17:17), and Peter told ordinary Christians to have an answer ready for anyone who asks (1 Peter 3:15).</p><p>Knowing the reasons still isn’t the whole of faith. You can be sure that a chair will hold you and stay standing. Faith is sitting down. It means resting your weight on Christ, and Scripture says that God Himself helps us do it (Ephesians 2:8).</p>",
 "verses": [
  {
   "t": "Now faith is the substance of things hoped for, the evidence of things not seen.",
   "r": "Hebrews 11:1"
  },
  {
   "t": "Always be ready to give a defense to everyone who asks you a reason for the hope that is in you, with meekness and fear.",
   "r": "1 Peter 3:15"
  }
 ],
 "timeline": [
  [
   "c. AD 60",
   "Luke writes so that Theophilus may have certainty"
  ],
  [
   "c. AD 64",
   "Peter tells believers to be ready with a reason"
  ],
  [
   "c. AD 67",
   "Hebrews describes faith"
  ]
 ],
 "why": "You don’t have to switch off your mind to follow Jesus. He told us to love God with all of it (Matthew 22:37).",
 "sources": [
  [
   "Hebrews 11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Hebrews%2011&version=NKJV"
  ],
  [
   "Is Faith Blind?",
   "Stand to Reason",
   "https://str.org/w/is-faith-blind-"
  ],
  [
   "Hebrews 11 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/hebrews-11/"
  ]
 ]
},
{
 "id": "want-to-believe",
 "topic": "believe",
 "book": "Mark",
 "year": 29,
 "q": "What if I want to believe but still have doubts?",
 "short": "Come anyway. A desperate father told Jesus, <mark>“I believe; help my unbelief!”</mark> Jesus didn’t send him away. He healed his son.",
 "tags": [
  "doubt",
  "faith",
  "unbelief",
  "seekers"
 ],
 "places": [
  "caesarea-philippi"
 ],
 "body": "<p>The father in Mark 9 had watched his son suffer for years, and the disciples had just failed to help. His faith was mixed with doubt, and he said so. Jesus answered that prayer.</p><p>He was gentle with other doubters too. John the Baptist sent from prison to ask whether Jesus was really the One. Jesus pointed him to the evidence, and then praised him to the crowd (Matthew 11:2–11). When Thomas wouldn’t believe without seeing, Jesus came and showed him His hands (John 20:27). Jude tells the church, “on some have compassion” (Jude 22). Many translations read that line as mercy for those who doubt.</p><p>Doubt is different from refusing to believe. Doubt can still ask, look and pray. So be specific about what troubles you, look for answers, and talk with a Christian you trust. What saves us is Jesus Himself, and weak faith in Him still takes hold of a strong Savior.</p>",
 "verses": [
  {
   "t": "I believe; help my unbelief!",
   "r": "Mark 9:24"
  },
  {
   "t": "And on some have compassion, making a distinction.",
   "r": "Jude 1:22"
  }
 ],
 "timeline": [
  [
   "c. AD 28",
   "John the Baptist sends his question from prison"
  ],
  [
   "c. AD 29",
   "A father asks Jesus to help his unbelief"
  ],
  [
   "AD 30",
   "Jesus shows Thomas His hands and side"
  ]
 ],
 "why": "You can pray the father’s prayer today, word for word. It’s an honest place to start.",
 "sources": [
  [
   "Mark 9:14-29 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Mark%209%3A14-29&version=NKJV"
  ],
  [
   "Is It Wrong to Doubt My Faith?",
   "Ligonier",
   "https://learn.ligonier.org/articles/is-it-wrong-to-doubt-my-faith"
  ],
  [
   "Mark 9 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/mark-9/"
  ]
 ]
},
{
 "id": "jesus-claim-god",
 "topic": "believe",
 "book": "John",
 "year": 29.5,
 "q": "Did Jesus actually claim to be God?",
 "short": "Yes, in ways His hearers understood at once. He said, <mark>“before Abraham was, I AM,”</mark> forgave sins and accepted worship. Some tried to stone Him for blasphemy.",
 "tags": [
  "deity of Christ",
  "I AM",
  "Son of Man",
  "blasphemy"
 ],
 "places": [
  "jerusalem",
  "capernaum"
 ],
 "body": "<p>The Gospels never record Jesus saying the exact words “I am God.” What He did say and do, in first-century Jewish settings, made the claim plain.</p><div class=\"views\"><div class=\"view\"><b>He used God’s name</b><span>“Before Abraham was, I AM” (John 8:58) echoes “I AM” in Exodus 3:14. The crowd picked up stones.</span></div><div class=\"view\"><b>He forgave sins</b><span>The scribes in Capernaum asked, “Who can forgive sins but God alone?” (Mark 2:7). Jesus then healed the man to show that He had that authority.</span></div><div class=\"view\"><b>He claimed God’s throne</b><span>At His trial He said they would see Him seated at God’s right hand and coming with the clouds, as in Daniel 7:13–14. The high priest called it blasphemy (Mark 14:62–64).</span></div><div class=\"view\"><b>He accepted worship</b><span>Thomas called Him “My Lord and my God!” and Jesus didn’t correct him (John 20:28–29). Peter and an angel both refused worship (Acts 10:25–26; Revelation 22:8–9).</span></div></div><p>Some say that only John, the latest Gospel, makes Jesus divine. But two of these scenes come from Mark, which is usually thought to be the earliest.</p>",
 "verses": [
  {
   "t": "Most assuredly, I say to you, before Abraham was, I AM.",
   "r": "John 8:58"
  },
  {
   "t": "Jesus said, “I am. And you will see the Son of Man sitting at the right hand of the Power, and coming with the clouds of heaven.”",
   "r": "Mark 14:62"
  }
 ],
 "timeline": [
  [
   "c. AD 28",
   "Jesus forgives and heals a paralyzed man in Capernaum"
  ],
  [
   "c. AD 29",
   "“Before Abraham was, I AM”"
  ],
  [
   "AD 30",
   "Jesus answers the high priest and is condemned; Thomas worships Him"
  ]
 ],
 "why": "Jesus’ question to His disciples comes to each of us: “But who do you say that I am?” (Matthew 16:15).",
 "sources": [
  [
   "John 8:48-59 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%208%3A48-59&version=NKJV"
  ],
  [
   "Did Jesus Really Claim to Be God?",
   "Crossway",
   "https://www.crossway.org/articles/did-jesus-really-claim-to-be-god/"
  ],
  [
   "John 8 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-8/"
  ]
 ]
},
{
 "id": "good-teacher",
 "topic": "believe",
 "book": "Matthew",
 "year": 29,
 "q": "Could Jesus have been just a good moral teacher?",
 "short": "His own words make that hard. <mark>He claimed to forgive sins and to judge the world</mark>. If that was false, He wasn’t a good teacher, and if it’s true, He is far more than one.",
 "tags": [
  "deity of Christ",
  "C.S. Lewis",
  "trilemma",
  "teaching"
 ],
 "places": [
  "caesarea-philippi"
 ],
 "body": "<p>People in Jesus’ day also had respectful opinions of Him. Some said He was John the Baptist, others Elijah or one of the prophets. Jesus pressed past all of that and asked, “But who do you say that I am?” (Matthew 16:13–16).</p><p>C.S. Lewis made the point famous in <i>Mere Christianity</i>. A mere man who said what Jesus said would be either deceiving people or badly deluded. Yet His teaching and character don’t look like a liar’s or a madman’s. Even His enemies’ officers said, “No man ever spoke like this Man!” (John 7:46). That leaves the possibility that He told the truth.</p><p>There’s a fourth suggestion, that His followers invented the claims. But they appear in our earliest sources. Paul’s letters, written within about twenty to thirty years of the cross, already call Jesus Lord and pray to Him (1 Corinthians 8:6; 2 Corinthians 12:8–9). The first believers were Jews who worshiped one God, which makes them unlikely people to make this up.</p>",
 "verses": [
  {
   "t": "He said to them, “But who do you say that I am?”",
   "r": "Matthew 16:15"
  },
  {
   "t": "The officers answered, “No man ever spoke like this Man!”",
   "r": "John 7:46"
  }
 ],
 "timeline": [
  [
   "c. AD 29",
   "Jesus questions His disciples near Caesarea Philippi"
  ],
  [
   "c. AD 50–60",
   "Paul’s letters call Jesus Lord"
  ],
  [
   "1952",
   "C.S. Lewis publishes <i>Mere Christianity</i>"
  ]
 ],
 "why": "Admiring Jesus from a distance isn’t one of the choices He gave. He calls us to follow Him.",
 "sources": [
  [
   "Matthew 16:13-28 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2016%3A13-28&version=NKJV"
  ],
  [
   "Evaluating C.S. Lewis’ “Liar, Lunatic, or Lord” Trilemma",
   "Logos",
   "https://www.logos.com/grow/evaluating-c-s-lewis-liar-lunatic-or-lord-trilemma/"
  ],
  [
   "Matthew 16 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-16/"
  ]
 ]
},
{
 "id": "pagan-myths",
 "topic": "believe",
 "book": "2 Peter",
 "year": 66,
 "q": "Was the story of Jesus copied from pagan myths?",
 "short": "The similarities shrink when you read the old stories themselves. <mark>The Gospels are rooted in Jewish Scripture and recent, public events</mark>, and Peter said plainly that the apostles did not follow “cunningly devised fables.”",
 "tags": [
  "mythology",
  "Mithras",
  "Osiris",
  "resurrection",
  "history"
 ],
 "places": [
  "rome",
  "athens"
 ],
 "body": "<p>You may have seen lists of gods who were supposedly born of a virgin, crucified and raised on the third day. The ancient sources tell different stories.</p><div class=\"views\"><div class=\"view\"><b>Osiris</b><span>In Egyptian myth he is killed and put back together, then rules the realm of the dead. He doesn’t return to ordinary life on earth.</span></div><div class=\"view\"><b>Mithras</b><span>He is shown being born from a rock. Our evidence for his worship in the Roman world begins around the end of the first century, after Christianity had started.</span></div><div class=\"view\"><b>Gods of the seasons</b><span>Stories of gods who die and return often follow the yearly cycle of crops. Jesus was crucified once, under a named Roman governor.</span></div></div><p>The first Christians were Jews with a deep dislike of idols. They explained Jesus from Moses and the prophets (Luke 24:27). When Paul preached the resurrection in Athens, people who knew the myths well didn’t find it familiar. Some mocked (Acts 17:32).</p><p>What about December 25? The Bible gives no date for Jesus’ birth, so nothing in the gospel depends on it.</p>",
 "verses": [
  {
   "t": "For we did not follow cunningly devised fables when we made known to you the power and coming of our Lord Jesus Christ, but were eyewitnesses of His majesty.",
   "r": "2 Peter 1:16"
  },
  {
   "t": "But we preach Christ crucified, to the Jews a stumbling block and to the Greeks foolishness.",
   "r": "1 Corinthians 1:23"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus is crucified under Pontius Pilate and rises"
  ],
  [
   "c. AD 50",
   "Paul preaches the resurrection in Athens"
  ],
  [
   "c. AD 66",
   "Peter writes that the apostles were eyewitnesses"
  ],
  [
   "Late 1st century on",
   "Evidence of Mithras worship appears in the Roman world"
  ]
 ],
 "why": "Many cultures have longed for death to be undone. The gospel says that it happened, at a known place and time.",
 "sources": [
  [
   "2 Peter 1:16-21 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=2%20Peter%201%3A16-21&version=NKJV"
  ],
  [
   "What About Pagan Parallels to the Resurrection?",
   "Crossway",
   "https://www.crossway.org/articles/what-about-pagan-parallels-to-the-resurrection/"
  ],
  [
   "2 Peter 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/2-peter-1/"
  ]
 ]
},
{
 "id": "stolen-body",
 "topic": "believe",
 "book": "Matthew",
 "year": 30.2,
 "q": "Could the disciples have stolen Jesus’ body?",
 "short": "It’s the oldest explanation there is, and Matthew reports it himself. But it <mark>admits that the tomb was empty</mark>, and it asks us to believe that the disciples suffered for something they knew was a lie.",
 "tags": [
  "resurrection",
  "empty tomb",
  "disciples",
  "evidence"
 ],
 "places": [
  "jerusalem",
  "golgotha"
 ],
 "body": "<p>Matthew says that the guards were paid to tell people the disciples came at night while they slept (Matthew 28:11–15). The story was still going around when he wrote, and about AD 160 Justin Martyr says that it was still being told. It has several problems.</p><div class=\"views\"><div class=\"view\"><b>Sleeping witnesses</b><span>If the guards were asleep, how did they know who took the body?</span></div><div class=\"view\"><b>Frightened men</b><span>The disciples had run away (Matthew 26:56) and were hiding behind locked doors (John 20:19).</span></div><div class=\"view\"><b>The cloths</b><span>The linen was left behind, with the face cloth folded up by itself (John 20:6–7). Thieves in a hurry don’t usually unwrap a body.</span></div><div class=\"view\"><b>What it cost them</b><span>The apostles were beaten and jailed, and James was killed (Acts 5:40; 12:2). People will die for a mistake they believe. It’s hard to explain a whole group suffering for what they knew they had made up.</span></div></div><p>An empty tomb doesn’t prove the resurrection alone. Taken with the many people who saw Jesus alive, it needs a better explanation than theft.</p>",
 "verses": [
  {
   "t": "Tell them, “His disciples came at night and stole Him away while we slept.”",
   "r": "Matthew 28:13"
  },
  {
   "t": "For we cannot but speak the things which we have seen and heard.",
   "r": "Acts 4:20"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "The tomb is found empty; the guards are paid to blame the disciples"
  ],
  [
   "c. AD 44",
   "James the apostle is killed by Herod Agrippa (Acts 12:2)"
  ],
  [
   "c. AD 160",
   "Justin Martyr mentions that the theft story is still told"
  ]
 ],
 "why": "The men who ran away on Thursday night were preaching in the open a few weeks later. They said it was because they had seen Him.",
 "sources": [
  [
   "Matthew 28 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2028&version=NKJV"
  ],
  [
   "Dialogue with Trypho, chapter 108",
   "Justin Martyr, Logos Virtual Library",
   "https://logoslibrary.org/justin/trypho/108.html"
  ],
  [
   "Matthew 28 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-28/"
  ]
 ]
},
{
 "id": "survived-cross",
 "topic": "believe",
 "book": "John",
 "year": 30.2,
 "q": "Could Jesus have survived the crucifixion?",
 "short": "No. <mark>Roman soldiers confirmed His death, and one drove a spear into His side</mark>. Historians of nearly every view accept that Jesus died on the cross.",
 "tags": [
  "crucifixion",
  "resurrection",
  "swoon theory",
  "evidence"
 ],
 "places": [
  "golgotha",
  "jerusalem"
 ],
 "body": "<p>The idea that Jesus fainted and later revived in the tomb is sometimes called the swoon theory. It has to get past a lot.</p><div class=\"views\"><div class=\"view\"><b>He was badly hurt before the cross</b><span>Roman flogging could leave a man near death, and Jesus was too weak to carry His cross all the way (Mark 15:15, 21).</span></div><div class=\"view\"><b>The soldiers checked</b><span>They broke the legs of the other two men to hasten death, but saw that Jesus was already dead. One pierced His side with a spear (John 19:32–34).</span></div><div class=\"view\"><b>Pilate checked</b><span>He asked the centurion before he released the body (Mark 15:44–45).</span></div><div class=\"view\"><b>The burial</b><span>He was wrapped in linen and shut in a tomb behind a heavy stone.</span></div></div><p>A 1986 study in the <i>Journal of the American Medical Association</i> concluded that Jesus “was dead when taken down from the cross.” And in the 1800s David Strauss, a critic who didn’t believe in the resurrection, saw a further problem. A half-dead man who needed bandages and care could never have convinced His followers that He had conquered death.</p>",
 "verses": [
  {
   "t": "But one of the soldiers pierced His side with a spear, and immediately blood and water came out.",
   "r": "John 19:34"
  },
  {
   "t": "So when he found out from the centurion, he granted the body to Joseph.",
   "r": "Mark 15:45"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus is crucified, pierced and buried"
  ],
  [
   "1865",
   "David Strauss argues against the swoon theory"
  ],
  [
   "1986",
   "A medical study in JAMA reviews the evidence"
  ]
 ],
 "why": "His death was real, so the payment for our sins was real. “It is finished” (John 19:30).",
 "sources": [
  [
   "John 19:28-42 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2019%3A28-42&version=NKJV"
  ],
  [
   "On the Physical Death of Jesus Christ",
   "JAMA, 1986 (PubMed)",
   "https://pubmed.ncbi.nlm.nih.gov/3512867/"
  ],
  [
   "John 19 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-19/"
  ]
 ]
},
{
 "id": "hallucinations",
 "topic": "believe",
 "book": "Luke",
 "year": 30.2,
 "q": "Were the resurrection appearances hallucinations?",
 "short": "Hallucinations happen inside one person’s mind. <mark>Groups saw Jesus, touched Him and ate with Him</mark>, and people who weren’t hoping to see Him were convinced too.",
 "tags": [
  "resurrection",
  "appearances",
  "evidence",
  "Paul",
  "James"
 ],
 "places": [
  "jerusalem",
  "emmaus",
  "damascus"
 ],
 "body": "<p>Grieving people do sometimes sense or see someone they’ve lost, so this is a serious question. The disciples thought of it first. When Jesus stood among them, they supposed they were seeing a spirit. He told them to touch Him, and He ate a piece of fish (Luke 24:36–43).</p><div class=\"views\"><div class=\"view\"><b>Groups saw Him</b><span>Paul lists the Twelve and more than five hundred people at one time (1 Corinthians 15:5–6). Shared, detailed hallucinations aren’t something that psychology has clearly shown to happen.</span></div><div class=\"view\"><b>Unlikely people saw Him</b><span>James had not believed in Him (John 7:5). Paul was hunting down His followers (Acts 9:1–6). Neither was longing for Him to return.</span></div><div class=\"view\"><b>It wasn’t what they expected</b><span>Jews who hoped for resurrection expected it for everyone on the last day (John 11:24). A vision of a dead friend would have told them that he was with God, not that he was out of the grave.</span></div><div class=\"view\"><b>The tomb was empty</b><span>A hallucination leaves the body where it was.</span></div></div><p>Each of these can be argued over. The resurrection explains all of them at once.</p>",
 "verses": [
  {
   "t": "Behold My hands and My feet, that it is I Myself. Handle Me and see, for a spirit does not have flesh and bones as you see I have.",
   "r": "Luke 24:39"
  },
  {
   "t": "Who ate and drank with Him after He arose from the dead.",
   "r": "Acts 10:41"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus appears to individuals and to groups over forty days (Acts 1:3)"
  ],
  [
   "c. AD 34",
   "Paul sees the risen Jesus near Damascus"
  ],
  [
   "c. AD 55",
   "Paul writes that most of the five hundred are still alive"
  ]
 ],
 "why": "The disciples didn’t say that Jesus lived on in their hearts. They said that they had eaten breakfast with Him (John 21:12).",
 "sources": [
  [
   "Luke 24:36-49 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Luke%2024%3A36-49&version=NKJV"
  ],
  [
   "Explaining Away Jesus’ Resurrection: The Recent Revival of Hallucination Theories",
   "Christian Research Institute",
   "https://www.equip.org/article/explaining-away-jesus-resurrection-hallucination"
  ],
  [
   "Luke 24 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-24/"
  ]
 ]
},
{
 "id": "nicaea-deity",
 "topic": "believe",
 "book": "Philippians",
 "year": 61,
 "q": "Did a church council decide that Jesus was God?",
 "short": "No. <mark>Christians were worshiping Jesus as God from the first century</mark>. The Council of Nicaea met in AD 325 to answer a teacher who denied what the church already confessed.",
 "tags": [
  "Nicaea",
  "deity of Christ",
  "Constantine",
  "church history"
 ],
 "places": [
  "philippi",
  "ephesus"
 ],
 "body": "<p>Popular novels and videos say that the emperor Constantine had Jesus voted divine. The dates don’t allow it. About AD 61, Paul wrote that Jesus was “in the form of God” and that every knee will bow to Him (Philippians 2:6–11). Many scholars think he was quoting a hymn that was older still. Thomas called Jesus “My Lord and my God!” (John 20:28). Around AD 112 the Roman governor Pliny reported that Christians sang to Christ “as to a god.”</p><p>The council met because a church leader named Arius taught that the Son was a created being, with a beginning. Everyone in the debate honored Jesus as far more than a man. The question was whether He is fully and eternally God, as the Father is. The bishops said yes, and tradition remembers only two who refused to sign the creed.</p><p>Nicaea didn’t choose the books of the Bible either. There’s no record that it discussed them.</p>",
 "verses": [
  {
   "t": "Who, being in the form of God, did not consider it robbery to be equal with God.",
   "r": "Philippians 2:6"
  },
  {
   "t": "For in Him dwells all the fullness of the Godhead bodily.",
   "r": "Colossians 2:9"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Thomas worships the risen Jesus"
  ],
  [
   "c. AD 61",
   "Paul writes Philippians and Colossians"
  ],
  [
   "c. AD 112",
   "Pliny reports that Christians sing to Christ as to a god"
  ],
  [
   "AD 325",
   "The Council of Nicaea rejects the teaching of Arius"
  ]
 ],
 "why": "The creed most churches still say today guards something that the first believers sang.",
 "sources": [
  [
   "Philippians 2:5-11 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Philippians%202%3A5-11&version=NKJV"
  ],
  [
   "What Really Happened at the Council of Nicea?",
   "CrossExamined",
   "https://crossexamined.org/what-really-happened-at-the-council-of-nicea/"
  ],
  [
   "Philippians 2 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/philippians-2/"
  ]
 ]
},
{
 "id": "lost-gospels",
 "topic": "believe",
 "book": "Luke",
 "year": 60,
 "q": "What about “lost gospels” like Thomas and Judas?",
 "short": "They were written too late to come from the people whose names they carry. <mark>The four Gospels are our earliest accounts</mark>, and they go back to those who knew Jesus.",
 "tags": [
  "Gospel of Thomas",
  "Gospel of Judas",
  "canon",
  "Gnosticism"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>These books are real, and anyone can read them. Many were found at Nag Hammadi in Egypt in 1945, and a copy of the Gospel of Judas was published in 2006. Church leaders knew of such writings long before that. About AD 180 Irenaeus wrote against a Gospel of Judas and named the four Gospels the church received.</p><div class=\"views\"><div class=\"view\"><b>When</b><span>Most scholars date Thomas and Judas to the second century. The four Gospels belong to the first.</span></div><div class=\"view\"><b>What they are</b><span>Thomas is a list of 114 sayings with almost no story, and with no account of the cross or the resurrection. Some of its sayings match the Gospels. Others are very different, such as the last one, which says a woman must become male to enter the kingdom.</span></div><div class=\"view\"><b>What they teach</b><span>Many reflect Gnostic ideas, in which the physical world is a mistake and people are saved by secret knowledge. In the Bible, God made the world good, and the gospel is for everyone to hear.</span></div></div><p>Luke tells us how he worked. He followed everything closely and drew on eyewitnesses, so that his reader could be certain (Luke 1:1–4).</p>",
 "verses": [
  {
   "t": "It seemed good to me also, having had perfect understanding of all things from the very first, to write to you an orderly account, most excellent Theophilus.",
   "r": "Luke 1:3"
  },
  {
   "t": "That which we have seen and heard we declare to you.",
   "r": "1 John 1:3"
  }
 ],
 "timeline": [
  [
   "1st century",
   "Matthew, Mark, Luke and John are written"
  ],
  [
   "2nd century",
   "The gospels of Thomas and Judas are written"
  ],
  [
   "c. AD 180",
   "Irenaeus names four Gospels and rejects a Gospel of Judas"
  ],
  [
   "1945",
   "The Nag Hammadi books are found"
  ]
 ],
 "why": "If you’re curious, read Thomas beside Mark. The difference is easier to see than to describe.",
 "sources": [
  [
   "Luke 1:1-4 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Luke%201%3A1-4&version=NKJV"
  ],
  [
   "What Are the “Lost Gospels” that Were Left Out of the Bible?",
   "North American Mission Board",
   "https://www.namb.net/apologetics-blog/what-are-the-lost-gospels-that-were-left-out-of-the-bible"
  ],
  [
   "Luke 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/luke-1/"
  ]
 ]
},
{
 "id": "never-heard",
 "topic": "believe",
 "book": "Romans",
 "year": 57.2,
 "q": "What happens to people who never hear about Jesus?",
 "short": "<mark>God will treat every person justly, and no one is saved except through Jesus</mark>. Scripture is clear on both. Christians differ on how God deals with those who never hear, and all agree that we are sent to tell them.",
 "tags": [
  "unevangelized",
  "missions",
  "justice",
  "salvation"
 ],
 "places": [
  "rome",
  "joppa",
  "caesarea"
 ],
 "body": "<p>Abraham asked, “Shall not the Judge of all the earth do right?” (Genesis 18:25). The answer is yes. No one will be condemned for failing to believe a message they never heard. Paul says that people are judged for turning from what they do know of God, through creation and conscience (Romans 1:18–21; 2:12–16).</p><p>That leaves all of us guilty, because no one has lived up to the light they have (Romans 3:23). So Paul asks how people can call on the One they’ve never heard of, and how they can hear unless someone is sent (Romans 10:14–15).</p><p>God is also able to reach people we can’t. Cornelius, a Roman officer, prayed to God without knowing about Jesus, and God sent Peter to him with the gospel (Acts 10).</p>",
 "differ": {
  "views": [
   [
    "People must hear and believe the gospel",
    "Most evangelicals hold that, since Christ came, saving faith comes through hearing about Him (Romans 10:17). Many add that God will get the message to anyone who truly seeks Him, as He did for Cornelius."
   ],
   [
    "God may save some who never hear",
    "Others hope that God may apply Christ’s death to people who respond in faith to the light they have, as He did for believers before Jesus came."
   ],
   [
    "We should leave it with God",
    "Some say that Scripture doesn’t answer this directly, and that we can trust the Judge to do right."
   ]
  ],
  "unity": "All agree that Jesus is the only Savior, that no one earns salvation, and that He commanded us to take the gospel to all nations (Matthew 28:19). Our different answers should never slow us down in telling people about Him."
 },
 "verses": [
  {
   "t": "Shall not the Judge of all the earth do right?",
   "r": "Genesis 18:25"
  },
  {
   "t": "How then shall they call on Him in whom they have not believed? And how shall they believe in Him of whom they have not heard? And how shall they hear without a preacher?",
   "r": "Romans 10:14"
  }
 ],
 "timeline": [
  [
   "c. 2067 BC",
   "Abraham pleads with God for Sodom"
  ],
  [
   "c. AD 40",
   "God sends Peter to Cornelius"
  ],
  [
   "c. AD 57",
   "Paul writes Romans"
  ]
 ],
 "why": "You are reading this, so the question for you is a different one: what will you do with the Jesus you have heard about?",
 "sources": [
  [
   "Romans 10:9-17 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Romans%2010%3A9-17&version=NKJV"
  ],
  [
   "What Happens to Those Who Never Hear the Gospel?",
   "The Gospel Coalition",
   "https://www.thegospelcoalition.org/article/what-happens-to-those-who-never-hear-gospel"
  ],
  [
   "Romans 10 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/romans-10/"
  ]
 ]
},
{
 "id": "church-hypocrites",
 "topic": "believe",
 "book": "Matthew",
 "year": 30.3,
 "q": "If Christianity is true, why are there so many hypocrites in the church?",
 "short": "<mark>Jesus condemned religious hypocrisy more sharply than anyone</mark>. When Christians live falsely, they’re disobeying Him. Their failure is real, and it doesn’t make Him any less true.",
 "tags": [
  "hypocrisy",
  "church",
  "sin",
  "Pharisees"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>If hypocrisy in the church makes you angry, Jesus is on your side. He called religious leaders whitewashed tombs, clean outside and full of death within (Matthew 23:27). He warned that some who call Him “Lord” don’t belong to Him at all (Matthew 7:21–23).</p><p>It also helps to ask what a hypocrite is. A hypocrite pretends. A Christian who sins, admits it and turns back is something else. The church is for people who know they need mercy, as a hospital is for the sick (Mark 2:17). Anyone who claims to have no sin is deceiving himself (1 John 1:8).</p><p>Some failures are far worse than hypocrisy. If someone in a church has abused you, that was evil, and God hates it. It should be reported to the police, never hidden to protect a church’s name. Jesus had fierce words for anyone who harms “one of these little ones” (Matthew 18:6).</p>",
 "verses": [
  {
   "t": "For they say, and do not do.",
   "r": "Matthew 23:3"
  },
  {
   "t": "If we say that we have no sin, we deceive ourselves, and the truth is not in us.",
   "r": "1 John 1:8"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus confronts hypocrisy in the temple"
  ],
  [
   "c. AD 90",
   "John writes that none of us is without sin"
  ]
 ],
 "why": "Judge Christianity by Christ. He’s the one person who always lived what He taught.",
 "sources": [
  [
   "Matthew 23 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Matthew%2023&version=NKJV"
  ],
  [
   "Is the Church Full of Hypocrites?",
   "Ligonier",
   "https://learn.ligonier.org/articles/church-full-hypocrites"
  ],
  [
   "Matthew 23 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/matthew-23/"
  ]
 ]
},
{
 "id": "crusades",
 "topic": "believe",
 "book": "John",
 "year": 30.3,
 "q": "What about the Crusades and other wrongs done in Jesus’ name?",
 "short": "Terrible things have been done under His name, and Christians should say so. <mark>Jesus told Peter to put his sword away</mark> and told Pilate that His servants don’t fight to bring in His kingdom.",
 "tags": [
  "Crusades",
  "violence",
  "church history",
  "slavery"
 ],
 "places": [
  "gethsemane",
  "jerusalem"
 ],
 "body": "<p>When crusaders took Jerusalem in 1099, they massacred Muslims and Jews. People who called themselves Christians have tortured dissenters, persecuted Jews, and bought and sold human beings while quoting the Bible. The history is often more tangled than slogans allow, but we don’t need to excuse any of it.</p><p>The question is whether they were following Jesus or defying Him. When Peter used a sword to defend Him, Jesus stopped him and healed the wounded man (Matthew 26:52; Luke 22:50–51). He taught us to love our enemies (Matthew 5:44), and He died praying for His.</p><p>His teaching has also moved people to great good. In the fourth century Basil of Caesarea built one of the first hospitals. Christians such as William Wilberforce led the fight against the British slave trade, against others who claimed the same faith. When Christians have done wrong, the words of Jesus have been the strongest case against them.</p>",
 "verses": [
  {
   "t": "My kingdom is not of this world. If My kingdom were of this world, My servants would fight.",
   "r": "John 18:36"
  },
  {
   "t": "Put your sword in its place, for all who take the sword will perish by the sword.",
   "r": "Matthew 26:52"
  }
 ],
 "timeline": [
  [
   "AD 30",
   "Jesus tells Peter to put away his sword"
  ],
  [
   "c. AD 370",
   "Basil builds a hospital at Caesarea in Cappadocia"
  ],
  [
   "1099",
   "Crusaders capture Jerusalem and kill many of its people"
  ],
  [
   "1807",
   "Britain bans the slave trade"
  ]
 ],
 "why": "If something done by Christians has kept you from Jesus, read what He said and did. You may find that He objects to it more than you do.",
 "sources": [
  [
   "John 18:33-37 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2018%3A33-37&version=NKJV"
  ],
  [
   "Basil’s House of Healing",
   "Christian History Institute",
   "https://christianhistoryinstitute.org/magazine/article/basils-house-of-healing"
  ],
  [
   "What Do We Do When Critics Point to the Atrocities of the Crusades?",
   "Probe Ministries",
   "https://probe.org/what-do-we-do-when-critics-point-to-the-atrocities-of-the-crusades/"
  ]
 ]
},
{
 "id": "ot-nt-god",
 "topic": "believe",
 "book": "Exodus",
 "year": -1446,
 "q": "Is the God of the Old Testament different from the God of the New?",
 "short": "He is the same God. The Old Testament calls Him <mark>“merciful and gracious, longsuffering,”</mark> and in the New Testament Jesus speaks often of judgment. Both show His love and His justice.",
 "tags": [
  "Old Testament",
  "wrath",
  "mercy",
  "Marcion"
 ],
 "places": [
  "mount-sinai"
 ],
 "body": "<p>This idea is an old one. About AD 144 a teacher named Marcion said that the Old Testament God was a lesser, harsher god, and the church in Rome rejected his teaching. Reading both parts closely shows why.</p><div class=\"views\"><div class=\"view\"><b>Mercy in the Old</b><span>When God tells Moses who He is, He begins with mercy (Exodus 34:6–7). He spares Nineveh (Jonah 3:10), and He takes no pleasure in the death of the wicked (Ezekiel 33:11).</span></div><div class=\"view\"><b>Judgment in the New</b><span>Jesus warned about hell more than anyone else in Scripture. Ananias and Sapphira fell dead (Acts 5:1–11), and Revelation ends with a final judgment.</span></div><div class=\"view\"><b>Both at the cross</b><span>God’s justice and His love meet there. He judged sin, and He bore that judgment for us in His Son (Romans 3:25–26).</span></div></div><p>The Old Testament does cover many more centuries and tells of wars and judgments that trouble us. Those deserve careful answers of their own. But Jesus called the God of Abraham, Isaac and Jacob His Father, and He said that the Scriptures speak about Him (John 5:39).</p>",
 "verses": [
  {
   "t": "The LORD, the LORD God, merciful and gracious, longsuffering, and abounding in goodness and truth.",
   "r": "Exodus 34:6"
  },
  {
   "t": "Jesus Christ is the same yesterday, today, and forever.",
   "r": "Hebrews 13:8"
  }
 ],
 "timeline": [
  [
   "c. 1446 BC",
   "God declares His name to Moses at Sinai"
  ],
  [
   "AD 30",
   "God’s justice and love meet at the cross"
  ],
  [
   "c. AD 144",
   "The church in Rome rejects Marcion’s teaching"
  ]
 ],
 "why": "God’s anger at evil is part of His goodness. A God who didn’t care about cruelty wouldn’t be loving.",
 "sources": [
  [
   "Exodus 34:1-9 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Exodus%2034%3A1-9&version=NKJV"
  ],
  [
   "What is Marcionism?",
   "GotQuestions",
   "https://www.gotquestions.org/marcionism.html"
  ],
  [
   "Exodus 34 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/exodus-34/"
  ]
 ]
},
{
 "id": "evolution-creator",
 "topic": "believe",
 "book": "Colossians",
 "year": 61,
 "q": "Does evolution mean there is no Creator?",
 "short": "No. <mark>Evolution is a theory about how living things change. Whether God made the world is a different question</mark>. Christians disagree about evolution itself, and all of them confess that everything was made through Christ and for Him.",
 "tags": [
  "evolution",
  "creation",
  "science",
  "Genesis"
 ],
 "places": [
  "colossae"
 ],
 "body": "<p>Evolution, even where someone accepts it, begins with living things that already reproduce. It doesn’t explain why there is a universe, why nature follows laws, or where the first life came from. To say that no one is behind it all is a claim of philosophy, and no experiment can show it.</p><p>Scripture’s central claims stand over the whole discussion. God made all things on purpose. He made people in His own image (Genesis 1:27), so we’re more than clever animals. And we have sinned and need a Savior.</p><p>Believers who hold those truths read the early chapters of Genesis in different ways. This site’s timeline follows the traditional chronology.</p>",
 "differ": {
  "views": [
   [
    "Young earth creation",
    "God made the world in six ordinary days, thousands of years ago. Living things vary within the kinds He made, but they don’t share one common ancestor."
   ],
   [
    "Old earth creation",
    "The universe is ancient, and God created the kinds of living things, and Adam and Eve, by special acts over long ages."
   ],
   [
    "Evolutionary creation",
    "God used evolution to bring about life as He intended. Those who hold this differ about how to understand Adam, and other Christians believe that it doesn’t do justice to Genesis or to Romans 5."
   ]
  ],
  "unity": "All three confess God as the Maker of heaven and earth, people as His image-bearers, and Jesus as the Savior we need. We can hold strong convictions here and still speak to one another with “meekness and fear” (1 Peter 3:15)."
 },
 "verses": [
  {
   "t": "All things were created through Him and for Him.",
   "r": "Colossians 1:16"
  },
  {
   "t": "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living being.",
   "r": "Genesis 2:7"
  }
 ],
 "timeline": [
  [
   "In the beginning",
   "God creates the heavens and the earth"
  ],
  [
   "c. AD 61",
   "Paul writes that all things were made through Christ"
  ],
  [
   "1859",
   "Charles Darwin publishes <i>On the Origin of Species</i>"
  ]
 ],
 "why": "You don’t have to settle every question about origins before you come to Jesus. Start with who He is.",
 "sources": [
  [
   "Colossians 1:15-20 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=Colossians%201%3A15-20&version=NKJV"
  ],
  [
   "What Are the Christian Views on Creation?",
   "Logos",
   "https://www.logos.com/grow/hall-christian-views-creation/"
  ],
  [
   "Colossians 1 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/colossians-1/"
  ]
 ]
},
{
 "id": "bible-women",
 "topic": "believe",
 "book": "Luke",
 "year": 28.5,
 "q": "Does the Bible treat women as less than men?",
 "short": "No. <mark>Men and women are both made in God’s image and are one in Christ</mark>. Jesus taught women, defended them and chose them as the first witnesses of His resurrection.",
 "tags": [
  "women",
  "image of God",
  "Mary Magdalene",
  "equality"
 ],
 "places": [
  "bethany",
  "jerusalem",
  "sychar"
 ],
 "body": "<p>Genesis says that God made both male and female in His image (Genesis 1:27). In a world that often ignored women, Jesus had a long talk about God with a Samaritan woman (John 4), welcomed Mary to sit at His feet as a disciple (Luke 10:39), and was supported by women who traveled with Him (Luke 8:1–3). On Easter morning it was Mary Magdalene who was sent to tell the others (John 20:17–18).</p><p>The Bible also contains terrible stories about women, such as Judges 19. It records what happened in a violent time, when “everyone did what was right in his own eyes” (Judges 21:25). Reporting an evil isn’t approving of it. Some Old Testament laws are hard for us to read, and many of them set limits on customs that were already there. Jesus said that Moses allowed some things because of hard hearts, and He pointed back to how God made us in the beginning (Matthew 19:8).</p><p>Christians do disagree about whether some roles in the church and home are given to men.</p>",
 "differ": {
  "views": [
   [
    "Equal worth, with some different roles",
    "Many believe that God gives husbands a calling to loving, self-giving leadership, and that the office of elder or pastor is for qualified men (Ephesians 5:22–33; 1 Timothy 2:12)."
   ],
   [
    "Equal worth, with every role open",
    "Others believe that those instructions addressed particular situations, and that God calls and gifts women for every ministry. They point to Deborah, Priscilla and Phoebe (Judges 4; Acts 18:26; Romans 16:1)."
   ]
  ],
  "unity": "Both affirm that women and men are equal in worth, share fully in salvation, and receive gifts from the Spirit for serving His church (Acts 2:17–18). Neither leaves any room for contempt or abuse."
 },
 "verses": [
  {
   "t": "There is neither Jew nor Greek, there is neither slave nor free, there is neither male nor female; for you are all one in Christ Jesus.",
   "r": "Galatians 3:28"
  },
  {
   "t": "Mary Magdalene came and told the disciples that she had seen the Lord.",
   "r": "John 20:18"
  }
 ],
 "timeline": [
  [
   "In the beginning",
   "God makes male and female in His image"
  ],
  [
   "c. AD 28",
   "Women travel with Jesus and support His work"
  ],
  [
   "AD 30",
   "Mary Magdalene is the first to see the risen Jesus"
  ],
  [
   "c. AD 49",
   "Paul writes Galatians"
  ]
 ],
 "why": "If anyone has used the Bible to belittle or control you, they misused it. Look at how Jesus treated women.",
 "sources": [
  [
   "John 20:11-18 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2020%3A11-18&version=NKJV"
  ],
  [
   "Is Christianity Misogynistic?",
   "Crossway",
   "https://crossway.org/articles/is-christianity-misogynistic"
  ],
  [
   "John 20 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-20/"
  ]
 ]
},
{
 "id": "truth-relative",
 "topic": "believe",
 "book": "John",
 "year": 30.31,
 "q": "Isn’t truth different for everyone?",
 "short": "Tastes differ from person to person. <mark>What is true about God, or about whether Jesus rose, doesn’t change with who’s asking</mark>. Jesus said that the truth can be known and that it sets us free.",
 "tags": [
  "truth",
  "relativism",
  "Pilate",
  "world religions"
 ],
 "places": [
  "jerusalem"
 ],
 "body": "<p>Pilate asked Jesus, “What is truth?” and walked out without waiting for an answer (John 18:38). Many people share his doubt. It can feel kinder and humbler to say that everyone has their own truth.</p><p>But the idea undoes itself. “There is no truth for everyone” is offered as a truth for everyone. And no one lives by it when reading a medicine label. Religious claims work the same way. Christians say that Jesus died on the cross, and the Qur’an says that He wasn’t crucified (4:157). Both can’t be right, however sincerely each is held.</p><p>Believing that truth is real doesn’t make a person arrogant. We can be wrong, so we should listen well and keep checking. We can also disagree with people and treat them with honor. Christians have a special reason for humility: Jesus said, “I am the way, the truth, and the life” (John 14:6). Truth is a person we receive, so it gives us nothing to boast about.</p>",
 "verses": [
  {
   "t": "Pilate said to Him, “What is truth?”",
   "r": "John 18:38"
  },
  {
   "t": "And you shall know the truth, and the truth shall make you free.",
   "r": "John 8:32"
  }
 ],
 "timeline": [
  [
   "c. AD 29",
   "Jesus says that the truth will set us free"
  ],
  [
   "AD 30",
   "Pilate asks, “What is truth?”"
  ]
 ],
 "why": "If truth is real, it’s worth looking for. Jesus invites you to come and see.",
 "sources": [
  [
   "John 18:28-40 (NKJV)",
   "Bible Gateway",
   "https://www.biblegateway.com/passage/?search=John%2018%3A28-40&version=NKJV"
  ],
  [
   "Is Truth Relative?",
   "GotQuestions",
   "https://www.gotquestions.org/is-truth-relative.html"
  ],
  [
   "John 18 commentary",
   "David Guzik, Enduring Word",
   "https://enduringword.com/bible-commentary/john-18/"
  ]
 ]
}
];
/* QA5 END */

window.QUESTIONS=[...window.QA1,...window.QA2,...window.QA3,...window.QA4,...window.QA5];
