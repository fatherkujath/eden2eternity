// Optional reader illustrations. Keep captions and credit with each local image.
window.STUDY_ART = (() => {
  const art = {};
  function add(id, image, alt, caption, credit, url, license = 'Public domain') {
    (art[id] ||= []).push({image:'/assets/study/'+image+'.webp',thumb:'/assets/study/thumb/'+image+'.webp',alt,caption,credit,url,license,
      label:license==='Public domain' && !['river','scroll'].includes(image)?'Artist’s interpretation':
        ['city','temple'].includes(image)?'Scale model':'Photograph'});
  }
  // Ink and gold pictures. One picture can serve several cards, each with its own caption.
  function ink(image, alt, captions) {
    for (const id in captions) (art[id] ||= []).push({image:'/assets/study/ink-'+image+'.webp',thumb:'/assets/study/thumb/ink-'+image+'.webp',alt,
      caption:captions[id],credit:'AI-generated picture made for this site',label:'Illustration'});
  }
  const gallery = 'https://www.gutenberg.org/files/8710/8710-h/8710-h.htm';
  function dore(id, plate, alt, caption) {
    add(id,'dore-'+plate,alt,caption,'Gustave Doré · The Doré Bible Gallery, plate '+Number(plate),gallery+'#link'+plate);
  }
  function commons(id, image, alt, caption, author, file, license) {
    add(id,image,alt,caption,author+' · Wikimedia Commons','https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file+'.jpg'),license);
  }

  dore('global-flood','004','People cling to a rocky outcrop above the floodwaters.','Doré imagines the last patch of high ground disappearing beneath the waters of Genesis 7:19–23.');
  dore('abraham-isaac','011','Abraham and Isaac approach the mountain with a donkey.','The long approach to Moriah gives weight to Isaac’s question about the missing lamb (Genesis 22:4–8).');
  dore('joseph-egypt','018','Joseph reaches toward his brothers in an Egyptian hall.','Years before their final conversation about forgiveness, Joseph revealed his identity to his brothers (Genesis 45:1–8).');
  dore('who-wrote-joshua','020','An army in the valley below Gibeon under a bright sky.','The battle at Gibeon is one of the episodes in Joshua that names an earlier written source, the Book of Jasher (Joshua 10:12–13).');
  dore('judges-cycle','022','Deborah raises her arms before the gathered Israelites.','Deborah and Barak celebrated the Lord’s deliverance in song. After this victory the land rested forty years (Judges 5:1, 31).');
  dore('ruth-david','029','Ruth kneels before Boaz among the harvest workers.','Boaz has just promised Ruth protection and water while she gleans. She asks why he has shown kindness to a foreigner (Ruth 2:8–10).');
  dore('israel-king','031','David ducks as Saul throws his spear.','A later scene from the reign of Israel’s first king. Saul’s fear of David turned violent (1 Samuel 18:10–12).');
  dore('solomon-prayer','038','Workers haul huge cedar logs across rocky ground.','Before Solomon prayed at the dedication, crews brought cedar from Lebanon by sea for the temple (1 Kings 5:6–10).');
  dore('elisha-bears','041','Elisha watches Elijah ascend in a whirlwind.','Immediately before the encounter near Bethel, Elisha took up Elijah’s mantle and crossed the Jordan (2 Kings 2:11–15).');
  dore('inspired-inerrant','046','Baruch sits with a scroll and writing tools.','Jeremiah dictated the words the Lord had given him, and Baruch wrote them on a scroll (Jeremiah 36:1–4).');
  dore('seventy-weeks','049','Daniel sits in prayer beneath a shaft of light.','The prophecy comes during Daniel’s prayer for Jerusalem after reading Jeremiah’s words about the exile (Daniel 9:1–23).');
  dore('bethlehem-birth','057','Shepherds gather around the infant Jesus in the manger.','The shepherds found the sign the angel had described, a child lying in a manger (Luke 2:12–16). Luke does not specify the building’s design.');
  dore('boy-temple','061','The young Jesus sits among teachers in the temple.','Luke describes a conversation. Jesus listened, asked questions and astonished His hearers with His answers (Luke 2:46–47).');
  dore('healing-today','062','Jesus reaches toward a sick man among a crowd of people seeking help.','The crowds brought their sick to Jesus from across the region (Matthew 4:23–25). This scene illustrates His earthly ministry.');
  dore('judge-not','063','A crowd listens to Jesus on a hillside.','The warning about judging others belongs to the Sermon on the Mount, which begins with Jesus teaching His disciples (Matthew 5:1–2, 7:1–5).');
  dore('grace-works','073','A traveler tends to a wounded man beside the road.','The Samaritan’s mercy took time, oil, wine and money. His actions give us a picture of love for a neighbor (Luke 10:33–37).');
  dore('repentance','075','A father embraces his returning son.','The younger son had rehearsed a confession on his way home. His father ran to meet him while he was still far off (Luke 15:17–24).');
  dore('justification','077','Two men pray at different distances in the temple.','Jesus says the tax collector who pleaded for mercy went home justified (Luke 18:9–14).');
  dore('sychar-well','078','Jesus speaks with a Samaritan woman beside a stone well.','The woman noticed that Jesus lacked a vessel for drawing from the deep well. Her observation leads into His promise of living water (John 4:9–15).');
  dore('lazarus-tears','080','At the tomb, Jesus raises His arm toward Lazarus.','The artist shows the moment after Jesus wept, when He called Lazarus out and told those nearby to free him from his graveclothes (John 11:35–44).');
  dore('lords-supper','082','Jesus gathers with His disciples around the supper table.','Doré imagines the meal Paul recalls in 1 Corinthians 11:23–26. The arrangement of the table is the artist’s choice.');
  dore('faith-mountains','083','Jesus prays among trees in Gethsemane.','In Gethsemane, Jesus combined bold confidence in His Father’s power with submission to His will (Mark 14:32–36).');
  dore('why-jesus-died','088','Three crosses stand above a crowd on a darkened hill.','Jesus was crucified between two criminals. Luke records both the mockery and the plea for mercy heard there (Luke 23:32–43).');
  dore('gospels-differ','091','Women approach an angel at the open tomb.','Compare Matthew 28:1–8 with Luke 24:1–10. Doré chooses one moment to illustrate the announcement that Jesus had risen.');
  dore('emmaus-road','092','Three travelers walk toward the evening light.','Before the two disciples recognized their companion, He opened the Scriptures to them on the road (Luke 24:25–32).');
  dore('baptism-holy-spirit','093','The disciples watch Jesus ascend above them.','Just before His ascension Jesus told the disciples to wait for the Father’s promise. Pentecost follows in Acts 2 (Acts 1:4–9).');
  dore('prophecy-today','097','Books burn before a crowd in Ephesus.','An example of rejecting deceptive spiritual practices. At Ephesus, people who had practiced magic publicly destroyed their books (Acts 19:18–20).');

  commons('storm','boat','Exposed wooden ribs and planks of a fishing boat recovered from the Sea of Galilee.','This first-century fishing boat shows the open hull of a craft from the disciples’ world. Its owners are unknown (Mark 4:35–41).','Warfieldian','Ancient_Boat_of_Sea_of_Galilee','CC BY-SA 4.0');
  commons('archaeology','dan','Broken pieces of the Tel Dan inscription fitted together.','The Aramaic inscription on these basalt fragments includes the widely accepted reading “House of David.” The gaps show how much of the original monument is missing.','Oren Rozen','JRSLM_300116_Tel_Dan_Stele_01','CC BY-SA 4.0');
  commons('manuscripts','scroll','Long rows of handwritten Hebrew columns on the Great Isaiah Scroll.','The Great Isaiah Scroll from Qumran preserves the book of Isaiah on a single scroll. The columns show how a reader could move through the text before bound Bibles.','Ardon Bar Hama','Great_Isaiah_Scroll');
  commons('cyrus-return','cyrus','Lines of cuneiform cover a barrel-shaped clay cylinder.','The Cyrus Cylinder describes the restoration of sanctuaries and return of displaced peoples. Ezra 1 records the decree concerning Jerusalem, which the cylinder does not name.','Prioryman','Cyrus_Cylinder_front','CC BY-SA 3.0');
  commons('samaria-exile','siege','Carved stone panels depicting the Assyrian siege of Lachish.','A later Assyrian campaign in Judah. These reliefs depict Lachish in 701 BC, giving a comparison for the siege of Samaria about two decades earlier (2 Kings 17:5–6, 18:13–14).','Mike Peel (www.mikepeel.net)','Lachish_Relief,_British_Museum_6','CC BY-SA 4.0');
  commons('simeon','temple','A model of the Jerusalem temple with its gates and courtyards.','The Israel Museum model reconstructs the Second Temple complex later in the first century. Luke places Simeon’s meeting with Jesus in the temple without naming a particular court (Luke 2:27).','Ariely','Second_Temple','CC BY 3.0');
  commons('david-capital','city','A scale model showing the ridge south of the temple platform.','Follow the narrow ridge toward the foreground to locate the City of David. The buildings in this Jerusalem model represent the much later Second Temple period (2 Samuel 5:6–9).','Ariely','City_of_David','CC BY 3.0');
  commons('jesus-baptism','baptism','John baptizes Jesus beneath a dove over the river.','Almeida Júnior depicts the Spirit descending like a dove as Jesus comes up from the water (Matthew 3:16–17).','José Ferraz de Almeida Júnior','El_bautismo_de_Jesús,_por_José_Ferraz_de_Almeida_Júnior');
  commons('jordan-stones','river','Aerial view of the Jordan winding across its floodplain.','A 1938 aerial photograph shows the river’s winding channel. Joshua describes a crossing at flood stage without identifying the precise point on this photograph (Joshua 3:15–17).','W. Robert Moore','The_Jordan_River_loops,_aerial_view_1938');
  commons('roof-healing','roof','A man on a stretcher is lowered through an opening above a crowd.','Rode’s engraving draws the eye upward to the opening the four friends made when the crowd blocked the door (Mark 2:1–4).','Bernhard Rode, 1780','Christus_heilet_einen_Gichtbrüchigen');
  commons('roof-healing','capernaum','Dark stone foundations of closely spaced buildings at Capernaum.','The ruins give a sense of the close quarters in Capernaum. Mark does not identify a surviving building as the house in this account.','David Shankbone','Capernaum_ruins_by_David_Shankbone','CC BY-SA 3.0');

  commons('job-suffering','job','Job sits on the ground as his companions gather around him.','Job’s friends sat with him for seven days in silence before they began arguing over the cause of his suffering (Job 2:11–13).','Ilya Repin','Job_and_his_friends');
  commons('wilderness-test','desert','Jesus sits alone amid stones under a pale sky.','The bare ground brings the first temptation into focus. After forty days of fasting, Jesus was challenged to make bread from stones (Matthew 4:1–4).','Ivan Kramskoi','Christ_in_the_Wilderness_-_Ivan_Kramskoy_-_Google_Cultural_Institute');
  commons('rich-ruler','rich','Jesus gestures toward people in need as the young man looks down.','Hofmann places the poor within sight of the young man. The command to sell his possessions included giving to people like these (Mark 10:21–22).','Heinrich Hofmann','Hoffman-ChristAndTheRichYoungRuler');
  commons('new-birth','nicodemus','Jesus and Nicodemus sit across from one another in the evening light.','John tells us that Nicodemus came by night. Tanner imagines the setting of their conversation about the new birth (John 3:1–8).','Henry Ossawa Tanner','Henry_Ossawa_Tanner_-_Jesus_and_nicodemus');
  commons('samuel-call','samuel','Hannah presents her young son Samuel to Eli.','Before Samuel heard the Lord call him, Hannah brought him to Shiloh to fulfill her vow (1 Samuel 1:24–28).','Gerbrand van den Eeckhout','Gerbrand_van_den_Eeckhout_-_Anna_toont_haar_zoon_Samuël_aan_de_priester_Eli');
  commons('footwashing','washing','Jesus kneels beside Peter on the right as the other disciples prepare for washing.','Look to the far right of Tintoretto’s painting. The One the disciples call Lord has left the table and taken a servant’s place (John 13:3–15). The architecture reflects the painter’s own world.','Tintoretto','El_Lavatorio_(Tintoretto)');

  // Original study diagrams. Coordinates share a 600 × 360 drawing surface.
  function diagram(id,alt,caption,drawing,credit='Study diagram · From Eden to Eternity') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="1200" height="720" fill="#2a211a" font-family="Georgia,serif" font-size="23">
      <defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#fff8ea"/><stop offset="1" stop-color="#f3e4ca"/></linearGradient>
      <linearGradient id="stone"><stop stop-color="#796656"/><stop offset=".35" stop-color="#e4d4b2"/><stop offset=".65" stop-color="#b3a589"/><stop offset="1" stop-color="#594c46"/></linearGradient>
      <linearGradient id="metal"><stop stop-color="#92602d"/><stop offset=".4" stop-color="#fee29b"/><stop offset="1" stop-color="#ad7838"/></linearGradient></defs>
      <rect width="600" height="360" fill="url(#bg)"/>${drawing}</svg>`;
    (art[id] ||= []).push({image:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),alt,caption,credit,label:credit.startsWith('Location')?'Location map':'Study diagram'});
  }
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  diagram('passover-night','Red marks on the two upright doorposts and the horizontal lintel above the door.',
    'Exodus 12:7, 22 names three surfaces for the blood of the lamb. The doorway is schematic. Scripture does not specify its construction.',`
    <g fill="#ad9171" opacity=".23">${repeat(8,j=>repeat(9,i=>`<rect x="${i*86-60+(j%2)*43}" y="${j*46}" width="83" height="43" rx="5"/>`))}</g>
    <path fill="#3a3028" d="M145 91H340V330H145z"/>
    <path stroke="#866242" stroke-width="26" fill="none" d="M135 331V80H352V331M103 79H384"/>
    <path stroke="#c0402f" stroke-width="14" stroke-linecap="round" fill="none" d="M160 78L322 81M133 125L137 233M350 125L353 239"/>
    <path stroke="#b07a22" stroke-width="2" fill="none" d="M270 80L396 47H558M351 176L400 149H558M135 220L182 278H413"/>
    <g font-weight="bold"><text x="422" y="38">Lintel</text><text x="410" y="140">Doorpost</text><text x="195" y="268" fill="#fdf4e5">Doorpost</text></g>
    <path stroke="#aa906c" stroke-width="6" d="M0 333H600"/> `);
  diagram('cana-sign','Six stone water jars, each holding two or three measures.',
    'John 2:6 describes six stone jars for purification, each holding roughly 20–30 gallons. Together that is about 120–180 gallons. The jar shapes are illustrative.',`
    <text x="300" y="55" text-anchor="middle">Six jars for purification</text>
    ${repeat(6,i=>`<g transform="translate(${64+i*94},110)">
      <ellipse cy="136" rx="43" ry="8" fill="#5b4c3c" opacity=".35"/>
      <path fill="url(#stone)" d="M-25 0V17Q-46 25 -41 66L-30 126Q-29 140 0 140T30 126L41 66Q46 25 25 17V0Z"/>
      <path fill="none" stroke="#756854" stroke-width="3" d="M-40 49Q0 64 40 49M-39 56Q0 71 39 56M-26 16Q0 23 26 16"/>
      <ellipse rx="27" ry="8" fill="#494239" stroke="#e8d6b4" stroke-width="5"/>
      <text text-anchor="middle" y="177">${i+1}</text></g>`)}
    <path stroke="#7d5310" d="M32 295V306H568V295" fill="none"/>
    <text text-anchor="middle" x="300" y="339" fill="#7d5310">About 120–180 gallons in all</text>`);
  diagram('uzzah-ark','Two long poles run through gold rings on either side of the ark.',
    'The poles stayed in the rings so the bearers could lift the ark without touching it (Exodus 25:12–15, Numbers 4:5–15). This cutaway omits the coverings and cherubim to show the carrying hardware.',`
    <path d="M30 112L518 112" stroke="#bc8848" stroke-width="13"/>
    <path fill="url(#metal)" d="M140 129L221 76H462L381 129Z"/>
    <path fill="#916130" d="M381 129L462 76V203L381 256Z"/>
    <path fill="url(#metal)" stroke="#f5dda6" stroke-width="3" d="M140 129H381V256H140Z"/>
    <path fill="none" stroke="#8c5a29" stroke-width="5" d="M151 142H370V244H151Z"/>
    <path stroke="#dba958" stroke-width="14" d="M80 197H568"/>
    ${[160,361].map(x=>`<ellipse cx="${x}" cy="197" rx="9" ry="19" fill="none" stroke="#644226" stroke-width="9"/><ellipse cx="${x}" cy="197" rx="9" ry="19" fill="none" stroke="#ffdf91" stroke-width="5"/>`).join('')}
    <g fill="none" stroke="#7d5310" stroke-width="2"><path d="M160 222L100 290H34M505 214V286H563M83 101V55H210"/></g>
    <text x="38" y="320">Gold ring</text><text x="410" y="316">Near pole</text><text x="86" y="44">Far pole</text>`);
  diagram('long-lifespans','A bar chart comparing the recorded ages of Adam, Methuselah, Noah, Shem, Abraham, Jacob and Moses.',
    'Selected lifespans in years, drawn to the same scale (Genesis 5, 9:29, 11:10–11, 25:7, 47:28, Deuteronomy 34:7).',
    [['Adam',930],['Methuselah',969],['Noah',950],['Shem',600],['Abraham',175],['Jacob',147],['Moses',120]].map(([name,n],i)=>`<g transform="translate(0,${45+i*45})"><text x="25">${name}</text><rect x="163" y="-16" width="${n*.35}" height="16" rx="3" fill="${i<3?'#c08a2c':'#7a6a58'}"/><text x="${175+n*.35}">${n}</text></g>`).join(''));
  diagram('canon','A library of 39 Old Testament books and 27 New Testament books grouped by genre.',
    'The 66 books of the Protestant Bible, arranged by common English Bible groupings. Each spine stands for one book. The counts show how the two Testaments are organized.',`
    ${[['Old Testament · 39',[5,12,5,5,12],'Law · History · Poetry · Major and Minor Prophets'],['New Testament · 27',[4,1,21,1],'Gospels · Acts · Letters · Revelation']].map(([title,groups,labels],j)=>{
      let x=32;
      return `<g transform="translate(0,${j*175})"><text x="32" y="37">${title}</text>${groups.map((n,k)=>repeat(n,()=>{x+=13;return `<g transform="translate(${x},0)"><rect x="-11" y="56" width="11" height="69" rx="2" fill="${['#c08a2c','#54707a','#a34a3c','#6a5a7a','#6f7d4c'][k]}"/><path stroke="#fbf0de" d="M-10 65H-1M-10 117H-1"/></g>`})).join('')}<path stroke="#7d5310" d="M30 127H570"/><text x="32" y="153" font-size="21">${labels}</text></g>`;
    }).join('')}`);
  diagram('two-creation-accounts','The six days of creation with day six linked to the close-up account in Genesis 2.',
    'Genesis 1:26–31 places the creation of mankind on day six. Genesis 2:7–25 describes the man, the garden and the woman in more detail.',`
    <text x="300" y="53" text-anchor="middle">Genesis 1 · The six days</text>
    ${repeat(6,i=>`<rect x="${34+i*90}" y="83" width="78" height="72" rx="8" fill="${i===5?'#e2ba70':'#4a4038'}"/><text x="${73+i*90}" text-anchor="middle" y="130" font-size="32" fill="${i===5?'#28222a':'#efe6d2'}">${i+1}</text>`)}
    <path fill="#c08a2c30" d="M484 155H562V215H38Z"/><rect x="38" y="215" width="524" height="105" rx="8" fill="#c08a2c17" stroke="#a8741d"/>
    <text text-anchor="middle" x="300" y="256" fill="#7d5310">Genesis 2 · A closer look</text><text x="300" text-anchor="middle" y="291">The man, the garden and the woman</text>`);

  diagram('trinity','The Father, Son and Holy Spirit are distinct persons. Each is God. There is one God.',
    'Read toward the center for what the three persons share. Read around the outside for how they are distinct. This traditional teaching diagram summarizes Matthew 28:19 and Deuteronomy 6:4.',`
    <path d="M300 43L110 306H490Z" fill="none" stroke="#54707a" stroke-width="3"/>
    <path d="M300 43V189L110 306M300 189L490 306" fill="none" stroke="#a8741d" stroke-width="3"/>
    <g text-anchor="middle" stroke="#f9eed9" stroke-width="10" paint-order="stroke">
      <text x="300" y="120">is</text><text x="210" y="251">is</text><text x="390" y="251">is</text>
      <text transform="translate(202 179) rotate(-54)">is not</text><text transform="translate(398 179) rotate(54)">is not</text><text x="300" y="312">is not</text>
    </g>
    <g fill="#fffaf0" stroke="#54707a" stroke-width="2"><ellipse cx="300" cy="43" rx="86" ry="32"/><ellipse cx="110" cy="306" rx="80" ry="32"/><ellipse cx="490" cy="306" rx="105" ry="32"/></g>
    <circle cx="300" cy="189" r="46" fill="#e5bf79"/>
    <g text-anchor="middle" font-size="26"><text x="300" y="52">Father</text><text x="110" y="315">Son</text><text x="490" y="315">Holy Spirit</text><text x="300" y="198" fill="#211c26">God</text></g>`);

  diagram('animal-sacrifices','Plan of the tabernacle court with the gate at the east, followed by the altar, basin and tent.',
    'The bronze altar stood in the courtyard, outside the tent. The basin stood between altar and tent (Exodus 27:1–19, 40:29–33). This schematic shows their order, with the eastern entrance on the right.',`
    <text x="300" y="42" text-anchor="middle">The tabernacle courtyard</text>
    <path fill="#ead8b6" stroke="#7d5310" stroke-width="4" d="M540 149V66H60V306H540V223"/>
    ${repeat(2,j=>repeat(21,i=>`<circle r="3.5" cx="${60+24*i}" cy="${66+240*j}" fill="#7d5310"/>`))}
    <path fill="#cdb07c" stroke="#5a4127" stroke-width="3" d="M110 160H254V212H110Z"/>
    <path stroke="#5a4127" d="M158 160V212"/>
    <circle cx="320" cy="186" r="16" fill="#73a6bc" stroke="#c77d49" stroke-width="5"/>
    <rect x="392" y="164" width="44" height="44" fill="#774932" stroke="#d9925b" stroke-width="6"/>
    <path stroke="#5a4127" stroke-width="2" d="M185 159V130M320 205V244M414 160V130M582 186H480M494 174L480 186L494 198" fill="none"/>
    <g text-anchor="middle"><text x="185" y="119">Tent</text><text x="320" y="270">Basin</text><text x="414" y="119">Altar</text><text x="514" y="338">East gate</text></g>`);
  diagram('intercession','A veil divided the Holy Place from the Most Holy Place, which housed the ark.',
    'The earthly high priest entered the inner room annually with blood. Hebrews contrasts that ministry with Christ’s entrance into heaven itself on our behalf (Hebrews 9:1–12, 24–26). Simplified plan of the tabernacle.',`
    <path fill="#e6d2ae" d="M40 88H210V270H40Z"/>
    <path stroke="#7d5310" stroke-width="4" fill="none" d="M555 148V88H40V270H555V210"/>
    <path stroke="#7a5590" stroke-width="9" stroke-dasharray="9 3" d="M210 88V270"/>
    <rect x="92" y="156" width="66" height="46" rx="3" fill="url(#metal)"/>
    <path fill="none" stroke="#7d5310" stroke-width="4" d="M74 163H176M74 196H176"/>
    <g text-anchor="middle"><text x="125" y="129">Ark</text><text x="125" y="231">Most Holy</text><text x="125" y="257">Place</text>
    <text x="210" y="58">Veil</text><text x="371" y="188">Holy Place</text><text x="510" y="312">Entrance</text></g>
    <path stroke="#7d5310" stroke-width="2" d="M210 65V85M580 179H499M514 168L499 179L514 190" fill="none"/>`);
  diagram('rapture-timing','Three rows place the gathering of believers before, midway through or at the end of the tribulation.',
    'The gold markers compare three readings of when believers are gathered to Christ (1 Thessalonians 4:16–17). The distinct pre-wrath view places the gathering before divine wrath without fixing it at the midpoint. All look to Christ’s return.',`
    <text x="388" y="45" text-anchor="middle">Tribulation</text>
    <rect x="240" y="67" width="294" height="244" rx="9" fill="#739bad" opacity=".22"/>
    <path stroke="#54707a" stroke-dasharray="5 6" d="M240 67V311M387 67V311M534 67V311"/>
    ${['Pre-tribulation','Mid-tribulation','Post-tribulation'].map((title,i)=>`<g transform="translate(0,${110+80*i})"><text x="20" y="7">${title}</text><path d="M205 0H575" stroke="#7a6a58" stroke-width="2"/><path transform="translate(${[222,387,534][i]},0)" d="M0 -13L13 0L0 13L-13 0Z" fill="#c08a2c"/></g>`).join('')}`);

  // Reuse the atlas projection and point data. The maps show locations only.
  const m=window.MAPDATA;
  function locator(id,left,top,width,locations,caption) {
    if (!m) return;
    const k=600/width;
    const labels=locations.split(' ').map(key=>{
      const p=m.places.find(p=>p.id===key.replace('!',''));
      const x=(p.x-left)*k,y=(p.y-top)*k;
      const reverse=key.startsWith('!');
      return `<circle cx="${x}" cy="${y}" r="7" fill="#a83226" stroke="#fffaf0" stroke-width="3"/>
      <text x="${x+(reverse?-14:14)}" y="${y+7}" text-anchor="${reverse?'end':'start'}" stroke="#fbf0de" stroke-width="5" paint-order="stroke" fill="#241d18">${p.n.split(' (')[0]}</text>`;
    });
    diagram(id,'Location map of '+locations.replaceAll('!','').replaceAll('-',' ').split(' ').join(', '),caption,`
      <rect width="600" height="360" fill="#cdd0c4"/>
      <g transform="scale(${k}) translate(${-left} ${-top})">
      <path fill="#f8ebd3" d="${m.land}" stroke="#4a3d31" stroke-width="${1/k}"/>
      <path fill="#cdd0c4" d="${m.lakes}"/><path fill="none" stroke="#6d838a" stroke-width="${1.4/k}" d="${m.rivers}"/></g>
      <path fill="#4a3d31" d="M562 43L570 13L578 43L570 37Z"/><text x="570" y="65" text-anchor="middle" font-size="18">N</text>
      ${labels.join('')}`,'Location map · Natural Earth and OpenBible.info (CC BY)');
  }
  locator('divided-kingdom',1170,622,210,'dan !shechem bethel !jerusalem','Jeroboam’s two sanctuaries stood far apart. Dan lay in the north, while Bethel was close to Jerusalem (1 Kings 12:26–30).');
  locator('judah-exile',1080,450,920,'jerusalem !babylon','Judah’s captives left the hill country around Jerusalem for Babylon on the Euphrates (2 Kings 25:8–12).');
  locator('jeremiah-plans',1060,420,980,'jerusalem !babylon','Jeremiah sent his letter from Jerusalem to the exiles already living in Babylon (Jeremiah 29:1–3).');
  locator('psalm-babylon',1090,495,860,'jerusalem !babylon','The singers sat beside Babylon’s waterways remembering Zion, the city of Jerusalem (Psalm 137:1–6).');
  locator('saved-before-jesus',1040,340,1020,'!ur haran hebron','Three places in Abraham’s story. The map uses the traditional southern location of Ur (Genesis 11:31, 12:4–5, 13:18).');
  locator('law-today',905,640,620,'mount-sinai jerusalem','The traditional location of Sinai, where Israel received the covenant, and Jerusalem, where the apostles considered the question of Gentile believers (Exodus 19, Acts 15).');
  locator('pharaohs-heart',973,743,270,'!rameses pithom memphis','The eastern Nile Delta. Exodus 1:11 names the store cities of Rameses and Pithom. Their precise locations are debated.');
  locator('canaanites',1246,717,58,'!gibeon ai jericho','Jericho, Ai and Gibeon appear in three very different encounters as Israel entered the land (Joshua 6–9). The location of Ai is disputed.');
  locator('nain-widow',1220,647,104,'!capernaum !nazareth nain','After the account of the centurion at Capernaum, Luke takes us southwest to the gate of Nain (Luke 7:1–12).');
  locator('spiritual-gifts',0,0,1150,'rome corinth ephesus','Three churches to which Paul wrote about gifts and service (Romans 12, 1 Corinthians 12, Ephesians 4).');
  locator('tongues-today',415,180,1080,'corinth !jerusalem','Jerusalem is the setting of Pentecost in Acts 2. Corinth is the church addressed in Paul’s instructions about tongues in 1 Corinthians 14.');
  locator('rapture',413,112,550,'thessalonica corinth','Paul wrote to both communities about the resurrection of believers (1 Thessalonians 4:13–18, 1 Corinthians 15:50–54).');
  locator('antichrist',440,115,590,'thessalonica patmos','Paul addressed the Thessalonian church about the man of sin. John received the visions of Revelation on Patmos (2 Thessalonians 2, Revelation 1:9).');
  locator('apocrypha',865,600,610,'alexandria jerusalem','Alexandria was an important center of Greek-speaking Jewish life. Jerusalem was the center of temple worship.');
  ink('lamp-path','A person walks a dark, winding path with a small lamp lighting the next few steps.',{
    'walk-spirit':'A lamp carried low shows only the next few steps. Paul describes life in the Spirit as a walk, taken one step at a time (Galatians 5:16, 25).',
    'spirit-guidance':'Psalm 119:105 calls God’s word a lamp for the feet and a light for the path. The Spirit leads by the Scriptures He inspired.',
    'blind-faith':'The road ahead is dark, but the traveler isn’t walking blind. Faith goes further than we can see, and it has light to go by (Hebrews 11:1).'});
  ink('eastern-sky','Dark clouds part above low hills, and golden light pours through.',{
    'second-coming':'Jesus compared His coming to lightning that flashes from east to west. No one will miss it (Matthew 24:27, Revelation 1:7).',
    'day-hour':'The sky could open on any day. Jesus said that only the Father knows when, so He tells us to be ready (Matthew 24:36, 44).'});
  ink('lamps-burning','An oil lamp burns on a stand beside an open door at night, with a jar of oil next to it.',{
    'waiting-well':'A lit lamp, spare oil and an open door. Jesus told His servants to keep their lamps burning while they wait for Him (Luke 12:35–36).',
    'salt-light':'No one stands beside this lamp to be admired. It’s on a stand so that everyone in the house can see (Matthew 5:15–16).'});
  ink('on-the-way','A parent and a small child walk hand in hand along a country road toward the sunrise.',{
    'shema':'Moses told parents to talk about these words when they sat at home and when they walked along the road (Deuteronomy 6:6–7).',
    'micah-requires':'Micah’s answer ends with a walk: to walk humbly with your God (Micah 6:8).'});
  ink('armor','A Roman helmet, shield and sword rest against a rock, with no one wearing them.',{
    'armor-god':'Paul takes the gear of a Roman soldier and gives each piece a new meaning: faith is the shield, salvation the helmet and God’s word the sword (Ephesians 6:16–17).',
    'sword-peace':'The sword here lies unused. Jesus was describing the division His followers would face. He wasn’t telling them to fight (Matthew 10:34–36).',
    'centurion':'A centurion lived by orders given and obeyed. He trusted that Jesus’ word carried the same kind of authority over sickness (Luke 7:7–8).',
    'crusades':'A sword laid down. When Peter drew his to defend Jesus, Jesus told him to put it back in its place (Matthew 26:52).'});
  ink('hillside','Twelve people sit together on a grassy hillside, facing the light at the top of the hill.',{
    'poor-spirit':'The people on the hill have come only to listen. Jesus began His sermon on the mountain by blessing the poor in spirit (Matthew 5:1–3).',
    'twelve-number':'Twelve listeners on a hillside. Jesus chose the Twelve after a night of prayer on a mountain (Luke 6:12–13).',
    'good-teacher':'When Jesus finished teaching on the mountain, the crowds were astonished, because He taught as one who had authority (Matthew 7:28–29).'});
  ink('samaritan','A man walks beside a donkey on a rocky road, holding up the wounded traveler riding on it.',{
    'good-samaritan':'The Samaritan put the wounded man on his own animal and brought him to an inn (Luke 10:34).',
    'enemy-love':'Jews and Samaritans were not on friendly terms (John 4:9). The Samaritan in Jesus’ story cared for the wounded man anyway (Luke 10:33–35).',
    'good-without-god':'Kindness to a stranger turns up in every people and place. Paul says the work of God’s law is written on human hearts (Romans 2:14–15).'});
  ink('two-talking','Two people sit at either end of a stone bench in a city gate, one speaking and one listening.',{
    'proverbs-fool':'One speaks and the other holds back a reply. Proverbs 26:4–5 asks us to think before we answer.',
    'conscience':'Two people who disagree can still share a bench. Paul asked believers to welcome one another without contempt or judgment (Romans 14:1–3).',
    'truth-relative':'Friends can listen well and still disagree about what’s true. Paul reasoned with people in the marketplace every day (Acts 17:17).'});
  ink('two-roads','A wide road runs down into darkness, and a narrow, stony path climbs to a small lit gate.',{
    'hell':'Jesus spoke of a broad way that leads to destruction and a narrow gate that leads to life. He warned us so that we would choose life (Matthew 7:13–14).',
    'hate-family':'The narrow way can cost us the approval of people we love. Jesus asked the crowd to count that cost before following Him (Luke 14:26–28).'});
  ink('opened-book','A great scroll lies open on a block of stone, with light pouring down on it.',{
    'final-judgment':'John saw books opened before the throne, and another book, the book of life (Revelation 20:12).',
    'assurance':'Jesus told His disciples to rejoice that their names are written in heaven (Luke 10:20). John wrote so that believers may know they have eternal life (1 John 5:13).',
    'ot-nt-god':'One light falls across the whole scroll. The God who told Moses He is merciful is the same God we meet in Jesus (Exodus 34:6, Hebrews 13:8).'});
  ink('fallen-stones','Huge cut stones lie in a heap below a broken wall, with a small red flower growing between them.',{
    'temple-stones':'Jesus said that not one stone of the temple would be left on another. Rome destroyed it in AD 70 (Matthew 24:2).',
    'jesus-history':'The Jewish historian Josephus described the fall of the temple in AD 70. He also mentions James, “the brother of Jesus, who was called Christ.”',
    'natural-disasters':'When a tower fell in Siloam and killed eighteen people, Jesus said they were no worse than anyone else in Jerusalem (Luke 13:4–5).'});
  ink('daniel-window','An old man kneels before an open window, with golden light falling around him.',{
    'daniel-prayer':'Daniel knelt by windows open toward Jerusalem three times a day, as he had always done (Daniel 6:10).',
    'spirit-prayer':'We can kneel without knowing what to say. The Spirit helps us in our weakness and intercedes for us (Romans 8:26).'});
  ink('manna','A clay jar of manna stands on desert ground scattered with white flakes, with tents in the distance.',{
    'manna':'The manna lay on the ground like frost each morning, and the people gathered what they needed for that day (Exodus 16:14–18).',
    'forty-years':'Israel’s unbelief cost forty years in the wilderness, and still God fed them. The manna lasted until they reached Canaan (Exodus 16:35).'});
  ink('jacob','A man leaning on a staff limps up from a river at sunrise.',{
    'jacob-name':'The sun rose on Jacob as he crossed over Penuel, limping, with a blessing and a new name (Genesis 32:28–31).'});
  ink('gideon','A torch blazes inside a broken clay jar, with a ram’s horn beside it.',{
    'gideon':'Each man carried a trumpet and a jar with a torch inside. They broke the jars, and the camp of Midian ran (Judges 7:16–21).'});
  ink('david-cave','A man stands in the mouth of a cave, holding up a small piece of cloth, his sword still at his side.',{
    'david-saul':'David held up the corner of Saul’s robe to show that he could have killed him and chose not to (1 Samuel 24:11).'});
  ink('carmel','Fire falls from the sky onto a stone altar with a trench of water around it.',{
    'carmel':'The altar was soaked and its trench was full when the fire fell. It burned the sacrifice, the wood and the stones, and dried up the water (1 Kings 18:33–38).'});
  ink('esther','A woman stands alone between two great columns at the entrance to a dark palace hall.',{
    'esther':'Anyone who entered the inner court without a summons could be put to death. Esther went in anyway (Esther 4:11, 5:1).',
    'bible-women':'Esther risked her life to plead for her people, and they were saved (Esther 4:16, 8:3–8). Scripture gives her story a whole book.'});
  ink('nehemiah','Two people lift a stone into place over a gap in a city wall.',{
    'nehemiah':'Nehemiah prayed, planned and asked for timber. Then he invited the people of Jerusalem to build together (Nehemiah 2:4–8, 17–18).'});
  ink('jonah','A great fish swims through deep water, far below a small boat.',{
    'jonah':'God rescued Jonah from the deep when he prayed (Jonah 2). Jonah was angry when the same mercy reached Nineveh (Jonah 4:1–2).'});
  ink('chariot','Two people sit in a covered chariot, talking over an open scroll that glows with light.',{
    'philip-eunuch':'The Ethiopian official asked Philip to climb up and sit with him. Together they read Isaiah 53 (Acts 8:30–35).',
    'never-heard':'God sent Philip to a desert road to meet one man with a question (Acts 8:26–31). He still sends people with the good news (Romans 10:14–15).'});
  ink('sheet','A great white sheet full of animals hangs from a bright cloud above a rooftop by the sea.',{
    'cornelius':'Peter was praying on a rooftop in Joppa when he saw the sheet. Soon afterward messengers from a Gentile’s house were at the gate (Acts 10:9–17).'});
  ink('dry-bones','People rise to their knees in a valley scattered with dry bones as a golden wind passes over.',{
    'dry-bones':'The breath of God came into the slain, and they lived (Ezekiel 37:9–10). God told Ezekiel that the bones were the whole house of Israel (37:11).'});
  ink('song','Two doves rest together on a blossoming pomegranate branch.',{
    'song-of-songs':'Doves, blossoms and pomegranates run through the Song’s poems about the bride and her groom (Song of Solomon 2:12–14, 7:12).'});
  ink('ecclesiastes','A winnowing fork stands on an empty threshing floor as chaff blows away toward the setting sun.',{
    'ecclesiastes-vanity':'Chaff in the wind is a fair picture of hevel, the Hebrew word for breath or vapor. The Preacher tells us to fear the God who lasts (Ecclesiastes 1:14, 12:13).'});
  ink('magi','Travelers and camels cross a desert ridge at night under one bright star.',{
    'magi':'Matthew never says how many wise men came. He names three gifts, and he says that the star went before them to Bethlehem (Matthew 2:9–11).'});
  ink('egypt','Tracks cross pale sand past two palm trees toward a river, with pyramids in the distance.',{
    'egypt-flight':'Joseph left for Egypt by night with Mary and the child, and they stayed until Herod died (Matthew 2:14–15).'});
  ink('net','A small fishing boat tips toward a huge net bulging with fish.',{
    'fish-catch':'After a night with nothing, the nets came up so full that they began to break and the boats began to sink (Luke 5:5–7).',
    'miracles-possible':'Fishermen knew what an ordinary night’s catch looked like, and this one astonished them (Luke 5:5–9). A miracle stands out because nature is usually so regular.'});
  ink('peter-water','A man sinking in heavy waves reaches toward a path of golden light on the water.',{
    'peter-water':'Peter saw the wind, began to sink and cried out. Jesus reached out His hand at once and caught him (Matthew 14:30–31).',
    'want-to-believe':'Peter was sinking in doubt when he called out, “Lord, save me!” Jesus caught him first and asked about the doubt afterward (Matthew 14:30–31).'});
  ink('sower','Seed lies on a hard path, on rock, among thorns and in dark soil where wheat is growing.',{
    'sower':'The seed is the same everywhere. Only the good soil bears a crop that lasts (Mark 4:3–8).'});
  ink('reaching','A woman kneels at the back of a crowd and stretches out her hand toward a gap filled with light.',{
    'jairus-delay':'The woman came up behind Jesus in the crowd, hoping only to touch His garment (Mark 5:27–28).',
    'god-hidden':'Paul said that God made us to seek Him and reach out for Him, though He is not far from each one of us (Acts 17:27).'});
  ink('nazareth','A village of stone houses sits on top of a cliff, and a lit path leads away from it.',{
    'nazareth-rejection':'The people of Nazareth led Jesus to the brow of the hill to throw Him down, but He passed through them and went on His way (Luke 4:29–30).'});
  ink('wolf-lamb','A wolf and a lamb sleep side by side on a grassy hill.',{
    'millennium':'Isaiah pictured the wolf living with the lamb (Isaiah 11:6). Many readers place that peace in the thousand years of Revelation 20, and others in the new creation.'});
  return art;
})();
