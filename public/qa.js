// ============================================================
// YARDONA Q&A DATABASE — DIRECT ANSWERS
// When someone searches for one of these patterns, show the
// direct answer first instead of the full SOP.
// ============================================================
// Each entry:
//   patterns: keyword phrases that trigger this Q&A (lowercase)
//   question: display title for the answer card
//   answer: HTML-safe text. Use <strong> for emphasis, <br> for line breaks.
//   relatedSOP: code of the SOP this came from (shows "See full SOP" link)

const QA = [
  // ===== YARD / ACCESS =====
  {
    patterns: ['yard gate code', 'gate code', 'yard code', 'what is the gate code', '1050'],
    question: 'What is the yard gate code?',
    answer: 'The yard gate code is <strong>1050</strong>.<br>The sea container code is <strong>1122</strong> (line numbers up with the line on the lock, not the center).',
    relatedSOP: 'GEN-OPS',
  },
  {
    patterns: ['where to park', 'parking', 'where do i park'],
    question: 'Where do I park?',
    answer: 'Park on the <strong>left side</strong> of the yard, near the sauna.<br>If you\'re the last to leave, close and lock the gate, and <strong>scramble the code</strong>.',
    relatedSOP: 'GEN-OPS',
  },
  {
    patterns: ['which container', 'our container', 'red container', 'sea container'],
    question: 'Which container is ours?',
    answer: 'The <strong>first red container on the right</strong>. All Yardona trucks are white.<br>Container code: <strong>1122</strong>.',
    relatedSOP: 'GEN-OPS',
  },
  {
    patterns: ['smoking', 'can i smoke', 'vaping', 'can i vape'],
    question: 'Can I smoke or vape?',
    answer: 'Smoking is <strong>prohibited</strong> in the container and all trucks.<br>Vaping is <strong>OK in trucks only</strong>, and only if the windows are fully down.',
    relatedSOP: 'GEN-OPS',
  },

  // ===== GAS / FUEL =====
  {
    patterns: ['gas station', 'gas station location', 'where is the gas station', 'cardlock', 'gas card code', 'co-op gas', 'fill the truck with gas', 'fill truck with gas', 'fill the truck', 'fill up the truck', 'where to get gas'],
    question: 'Where do I fill the truck with gas?',
    answer: 'Location: <strong>107 Progress Road</strong>, next to My Second Garage and Brandt Equipment.<br>Regular gas pumps are on the <strong>LEFT</strong>, diesel on the right.<br>Insert the company gas card, enter code <strong>5758</strong>, press enter, then select your pump.',
    relatedSOP: 'MISC-GAS',
  },
  {
    patterns: ['regular gas', 'mixed gas', 'what gas', 'red can', 'yellow can', 'which gas'],
    question: 'Regular vs mixed gas?',
    answer: '<strong>Regular gas (red cans)</strong> → equipment WITH wheels (mowers, power rakes, aerator)<br><strong>Mixed gas (yellow cans)</strong> → equipment WITHOUT wheels (blowers, trimmers, power brooms)<br>Tip: <em>Red</em> and <em>Regular</em> both start with R.',
    relatedSOP: 'GEN-OPS',
  },
  {
    patterns: ['how much gas', 'how many litres', 'tank capacity', 'truck gas amount'],
    question: 'How much gas does the truck hold?',
    answer: 'A nearly empty truck takes <strong>~120 litres</strong>. If the pump stops early, retry — it usually goes through in 2 passes.<br>After fueling: <strong>send a photo</strong> of the pump display to the manager.',
    relatedSOP: 'MISC-GAS',
  },
  {
    patterns: ['low fuel', 'low on gas', 'truck low', 'quarter tank', '1/4 tank'],
    question: 'When should I tell the manager about gas?',
    answer: 'Notify the manager <strong>immediately</strong> when any truck is below <strong>1/4 tank</strong> or if you notice fuel is low.',
    relatedSOP: 'GEN-OPS',
  },

  // ===== BACKPACK BLOWER =====
  {
    patterns: ['blower won\'t start', 'blower not starting', 'backpack blower not starting', 'why won\'t the blower start', 'blower problem'],
    question: 'Why won\'t the backpack blower start?',
    answer: 'Check these in order:<br>1. <strong>Gas</strong> — tank not empty, cap tight, using <strong>mixed gas</strong> (yellow can)<br>2. <strong>Prime bulb</strong> — press 8 times<br>3. <strong>Choke</strong> — set to ON for cold start<br>4. <strong>Handle lever</strong> — NOT in OFF position (Echo: off points up, Stihl: off points down)<br>5. Still nothing? Hold throttle while pulling recoil.',
    relatedSOP: 'SPRG-BLW',
  },
  {
    patterns: ['start backpack blower', 'how to start blower', 'start the blower', 'echo blower', 'stihl blower', 'shindaiwa'],
    question: 'How do I start the backpack blower?',
    answer: '1. Use <strong>mixed gas</strong> (yellow can). Check cap is tight.<br>2. Prime bulb <strong>8 times</strong>.<br>3. Choke <strong>ON</strong> (Echo: points down. Stihl: horizontal).<br>4. Handle lever NOT in OFF position.<br>5. Pull recoil lightly 2–3 times.<br>6. After 15 seconds, move choke to <strong>RUN</strong> or hit the throttle.',
    relatedSOP: 'SPRG-BLW',
  },
  {
    patterns: ['blow angle', 'how to blow', 'blowing technique'],
    question: 'What angle should I blow at?',
    answer: 'Blow at a <strong>45-degree angle</strong> — never straight down.<br>Mulch beds: lower throttle, stand back, aim <strong>30 degrees above</strong> the mulch.<br>Working with a partner: stay on a <strong>5-foot leash</strong>.',
    relatedSOP: 'SPRG-BLW',
  },

  // ===== POWER RAKE =====
  {
    patterns: ['power rake won\'t start', 'power rake not starting', 'why won\'t the power rake', 'rake problem'],
    question: 'Why won\'t the power rake start?',
    answer: 'Check these in order:<br>1. <strong>Gas</strong> — regular gas (has wheels). No primer button.<br>2. <strong>Engine switch</strong> — ON<br>3. <strong>Choke</strong> — ON for cold start / skip for warm engine<br>4. Pull recoil 2–3 times lightly. After 15 sec move choke to RUN.<br>5. Warm engine won\'t catch? <strong>Hold throttle while pulling recoil</strong>.',
    relatedSOP: 'SPRG-PR',
  },
  {
    patterns: ['power rake tine height', 'rake height', 'rake depth'],
    question: 'How deep should the power rake tines go?',
    answer: 'Set tine height so they <strong>engage the grass but don\'t rip it</strong>.<br>Check after the first 6-foot pass — adjust if you see tearing.<br>Overlap each pass by <strong>3–6 inches</strong> to avoid mohawk strips.',
    relatedSOP: 'SPRG-PR',
  },
  {
    patterns: ['power rake wet grass', 'can i rake wet', 'power rake damaged grass'],
    question: 'Can I power rake wet or thin grass?',
    answer: '<strong>No.</strong> Do not power rake wet, thin, or damaged grass. Stop immediately if you see tearing.<br>Never run on hardscape — it damages the blades.<br>Avoid stumps and metal meters.',
    relatedSOP: 'SPRG-PR',
  },

  // ===== LAWN MOWING =====
  {
    patterns: ['mower height', 'mowing height', 'what height to mow', 'cutting height'],
    question: 'What height should I mow at?',
    answer: '<strong>Spring cleanups: D</strong><br><strong>Regular season: C</strong><br>Front and back wheel heights must match — adjust them together.',
    relatedSOP: 'MOW-OPS',
  },
  {
    patterns: ['trimmer line', 'trimmer line length', 'extend trimmer', 'line length'],
    question: 'How long should the trimmer line be?',
    answer: '<strong>~6 inches</strong> of line. Tap on pavement (not grass) to extend.',
    relatedSOP: 'MOW-OPS',
  },
  {
    patterns: ['mow wet grass', 'wet grass mowing', 'can i mow wet'],
    question: 'What about mowing wet grass?',
    answer: 'Avoid paved areas (clippings stick).<br>Check under the deck for buildup.<br>If clippings look like <strong>confetti</strong>, switch to bagging.',
    relatedSOP: 'MOW-OPS',
  },
  {
    patterns: ['refuel mower', 'when to refuel', 'mower gas interval'],
    question: 'How often should I refuel the mower?',
    answer: '<strong>Every 3 houses.</strong> Close all gates immediately after refueling.',
    relatedSOP: 'MOW-OPS',
  },

  // ===== TORO TIMEMASTER =====
  {
    patterns: ['timemaster height', 'toro height', 'timemaster not moving', 'timemaster blades'],
    question: 'Toro Timemaster blades not engaging?',
    answer: '1. Press the <strong>bail lock</strong> on the right side<br>2. Press the <strong>bail handle</strong> down gradually<br>3. For propulsion: blades must be engaged, then push handle forward<br>4. Still not working? Report: blades not engaging / machine bogging / not moving forward.',
    relatedSOP: 'MOW-TM',
  },

  // ===== SNOW =====
  {
    patterns: ['snow time per house', 'how long per house', 'snow removal time', 'shovel time'],
    question: 'How long should snow removal take per house?',
    answer: 'Target: <strong>15–20 minutes</strong> per house. Max <strong>30 minutes</strong>.<br>Check in with the manager if you\'re consistently going over.',
    relatedSOP: 'SNOW-SHVL',
  },
  {
    patterns: ['which snow shovel', 'shovel to use', 'what shovel', 'snow shovel type', 'which shovel', 'shovel should i use', 'best shovel'],
    question: 'Which snow shovel should I use?',
    answer: '<strong>Gray shovel (17")</strong> — best all-around: walkways, driveways, lifting, clean finish<br><strong>Pusher</strong> — fast for light snow, poor for heavy<br><strong>Bucket</strong> — large storms, throw over banks<br><strong>Roller</strong> — full-time staff on large routes only',
    relatedSOP: 'SNOW-SHVL',
  },
  {
    patterns: ['ice scraper', 'which scraper', 'scraping ice', 'solid ice'],
    question: 'How do I handle ice?',
    answer: '<strong>Blue flexible scraper</strong> — walkways, thin snow (most-used)<br><strong>Heavy-duty scraper</strong> — thick, hard-packed snow<br><strong>Fragile heavy-duty</strong> — most powerful but delicate. Massaging motion, never smack.<br><br><strong>Do NOT attempt solid ice.</strong> It\'s out of scope — contact the supervisor.',
    relatedSOP: 'SNOW-SCRP',
  },
  {
    patterns: ['chute direction', 'snowblower chute', 'snow blower direction', 'where to point chute'],
    question: 'Where should I point the snowblower chute?',
    answer: '<strong>NEVER</strong> point the chute at houses or cars — rocks can break windows.<br>Use chute adjustment to control direction. Lift the machine slightly at snowbanks.<br>Start on the side where wind carries snow <strong>away</strong>.',
    relatedSOP: 'SNOW-BLW',
  },
  {
    patterns: ['pre plowed', 'plow came', 'after plow', 'pre-plowed'],
    question: 'What do I do on a pre-plowed driveway?',
    answer: '1. Clear to <strong>full edge</strong> — half a foot past where the plow reached<br>2. Use the <strong>grass line</strong> as your guide<br>3. Shovel ridges and streaks left by the plow blade<br>4. Scrape areas the plow missed due to high points<br>5. Remove all large snow chunks<br>Final result: <strong>clean, no streaks, no overflow</strong>.',
    relatedSOP: 'SNOW-PPLDW',
  },
  {
    patterns: ['snow extension cord', 'extension cord snow', 'cord snowblower'],
    question: 'What about extension cords when snowblowing?',
    answer: '<strong>Remove extension cords from the area BEFORE starting</strong> the snowblower. They wrap around the propeller.',
    relatedSOP: 'SNOW-BLW',
  },

  // ===== TRUCK WASH =====
  {
    patterns: ['truck wash location', 'where to wash trucks', 'wash the truck', 'truck washing code'],
    question: 'Where do I wash the trucks?',
    answer: 'Location: <strong>103 Progress Way</strong> — "My Second Garage".<br>Gate code: <strong>1051#</strong>. Gate exits automatically via motion detection from inside.<br>Pull up to the large overhead door, enter through the man door, press the button to open the bay.',
    relatedSOP: 'MISC-WSH',
  },
  {
    patterns: ['truck wash payment', 'how to pay wash', 'mastercard wash'],
    question: 'How do I pay for the truck wash?',
    answer: 'Machine only accepts <strong>Mastercard</strong>. Use your personal card and get reimbursed (~$10).<br>No receipts are printed — <strong>take a photo</strong> of the final cost on the display and send it to the manager.',
    relatedSOP: 'MISC-WSH',
  },
  {
    patterns: ['wash technique', 'how to wash truck', 'wash settings'],
    question: 'What wash setting should I use?',
    answer: 'Start on <strong>SOAP</strong>. Skip rinse. Finish with <strong>WAX</strong>.<br>Press <strong>STOP</strong> when finished — the machine keeps charging if you don\'t.<br>Focus on wheel wells, frame, and rocker panels (most rust-prone).<br>Winter: preliminary rinse first. Skip truck bed and lights. Open/close doors several times after to prevent freezing.',
    relatedSOP: 'MISC-WSH',
  },

  // ===== JOBBER APP =====
  {
    patterns: ['clock in', 'when to clock in', 'jobber clock in'],
    question: 'When do I clock in?',
    answer: 'Clock in via the <strong>Timesheet tab in Jobber</strong> when the manager begins instructions OR when you physically retrieve the truck keys.<br><br>Clock out immediately when you return the keys. Also clock out for 30-minute lunch and washroom breaks.',
    relatedSOP: 'ONBD-JBR',
  },
  {
    patterns: ['on my way', 'notify customer', 'customer notification'],
    question: 'How do I notify the customer I\'m on my way?',
    answer: '1. Click the job in Jobber<br>2. Press <strong>"On my way"</strong><br>3. Send "Be there in 5 min" from the <strong>office number</strong><br>4. Use Directions to navigate. Confirm correct house using the photo in the <strong>Notes tab</strong> (scroll to bottom).',
    relatedSOP: 'ONBD-JBR',
  },
  {
    patterns: ['jobber photos', 'photos before after', 'photo requirements', 'what photos', 'photos do i need', 'take photos', 'pictures for jobber'],
    question: 'What photos do I need to take?',
    answer: 'Take <strong>vertical, clear before & after photos</strong> and upload to Jobber.<br>Start the visit timer BEFORE doing any work. Press Stop Timer → Complete Visit → confirm checkboxes when done.',
    relatedSOP: 'ONBD-JBR',
  },

  // ===== CUSTOMER / REVIEWS =====
  {
    patterns: ['review bonus', 'google review', 'how to get review', 'review money'],
    question: 'How do I earn the review bonus?',
    answer: 'After finishing, knock and ask if the customer is happy. If yes, ask for a Google review.<br><strong>Option A:</strong> Send text with the Google review link<br><strong>Option B:</strong> Open QR code and have them scan it<br>Make sure <strong>your name, the service, and the date</strong> are in the review.<br><br>You earn <strong>$10 per review that mentions your name</strong>.',
    relatedSOP: 'GEN-REV',
  },
  {
    patterns: ['customer complaint', 'customer disagreement', 'rude customer', 'difficult customer'],
    question: 'How do I handle a customer disagreement?',
    answer: 'Treat all disagreements with <strong>respect</strong>. Assume the customer is right <strong>99% of the time</strong>.<br>If a request seems excessive, <strong>contact the manager first</strong> — do not agree to out-of-scope work on the spot.',
    relatedSOP: 'GEN-COC',
  },
  {
    patterns: ['attendance bonus', 'perfect attendance', 'attendance money'],
    question: 'What\'s the attendance bonus?',
    answer: '<strong>$40 per paycheck</strong> for <strong>8+ days of perfect attendance</strong>.',
    relatedSOP: 'GEN-COC',
  },
  {
    patterns: ['referral bonus', 'refer someone', 'hiring bonus'],
    question: 'Referral bonus?',
    answer: '<strong>$200 Visa gift card</strong> for any qualified candidate you refer who gets hired.',
    relatedSOP: 'GEN-COC',
  },

  // ===== POWER BROOM =====
  {
    patterns: ['power broom won\'t start', 'broom not starting', 'paddle broom'],
    question: 'Why won\'t the power broom start?',
    answer: '1. <strong>Mixed gas</strong> (no wheels)<br>2. Prime bulb <strong>8 times</strong><br>3. Choke <strong>ON</strong>, switch to <strong>RUN</strong><br>4. Pull recoil up to 10 times<br>5. Hard to start? Hold throttle and feather it.',
    relatedSOP: 'SPRG-PBR',
  },

  // ===== AERATOR =====
  {
    patterns: ['aerator start', 'billy goat start', 'aerator won\'t start'],
    question: 'How do I start the Billy Goat aerator?',
    answer: '1. <strong>Regular gas</strong> (has wheels)<br>2. Check for flagged sprinkler heads — stay <strong>1 foot away</strong><br>3. Unfold handle, drop set rings to lock<br>4. Power <strong>ON</strong>, choke <strong>forward</strong>, throttle <strong>mid</strong>, pull starter rope<br>5. Once running: pull choke back, throttle to max RPM',
    relatedSOP: 'SCU-AERB',
  },
  {
    patterns: ['stop aerator', 'how to stop aerator', 'aerator stop procedure'],
    question: 'How do I stop the aerator?',
    answer: '<strong>Order matters:</strong><br>1. Release the bail<br>2. Push forward <strong>6–8 inches FIRST</strong><br>3. Then lift the T-lever<br>Skipping step 2 can damage the tines.',
    relatedSOP: 'SCU-AERB',
  },

  // ===== FLYERS =====
  {
    patterns: ['flyer rules', 'how to flyer', 'no soliciting flyers', 'distribute flyers'],
    question: 'How do I distribute flyers?',
    answer: '• Move <strong>opposite to traffic</strong>. Stay on one side — never criss-cross.<br>• Skip all <strong>"No Soliciting"</strong> or <strong>"No Junk Mail"</strong> signs.<br>• Count starting flyers before each run.<br>• Start <strong>Strava AND Jobber</strong> when you begin. Clock out of both if you stop.<br>• Front page faces away from house.<br>• Distributed = Start – Remaining.<br><br><strong>Dishonesty about flyer count = immediate termination.</strong>',
    relatedSOP: 'FLY-OPS',
  },
];
