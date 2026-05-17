// ============================================
// EnglishMaster Pro — Lesson & Quiz Content
// ============================================

const WORDS_OF_DAY = [
  { word: 'Eloquent', meaning: 'Fluent or persuasive in speaking or writing', example: 'She gave an eloquent speech.', level: 'B2' },
  { word: 'Persevere', meaning: 'Continue in a course of action despite difficulty', example: 'He persevered through the challenges.', level: 'B1' },
  { word: 'Ambiguous', meaning: 'Open to more than one interpretation', example: 'The statement was ambiguous.', level: 'C1' },
  { word: 'Diligent', meaning: 'Having or showing care and conscientiousness', example: 'She is a diligent student.', level: 'B1' },
  { word: 'Ephemeral', meaning: 'Lasting for a very short time', example: 'Fame can be ephemeral.', level: 'C1' },
  { word: 'Resilient', meaning: 'Able to recover quickly from difficulties', example: 'Children are remarkably resilient.', level: 'B2' },
  { word: 'Meticulous', meaning: 'Showing great attention to detail', example: 'He is meticulous in his work.', level: 'C1' },
];

const TOPICS = [
  { id: 'tenses', name: 'Tenses', icon: '⏱️', color: 'purple', desc: 'Past, Present & Future' },
  { id: 'articles', name: 'Articles', icon: '📝', color: 'cyan', desc: 'A, An & The' },
  { id: 'prepositions', name: 'Prepositions', icon: '🔗', color: 'pink', desc: 'In, On, At & more' },
  { id: 'voice', name: 'Active & Passive', icon: '🔄', color: 'amber', desc: 'Voice transformation' },
  { id: 'synonyms', name: 'Synonyms/Antonyms', icon: '🔤', color: 'green', desc: 'Word relationships' },
  { id: 'sentences', name: 'Sentence Formation', icon: '✍️', color: 'purple', desc: 'Structure & clarity' },
  { id: 'vocabulary', name: 'Vocabulary', icon: '📚', color: 'cyan', desc: 'Word power building' },
  { id: 'punctuation', name: 'Punctuation', icon: '❗', color: 'pink', desc: 'Commas, colons & more' },
];

const LESSONS = {
  tenses: {
    beginner: {
      title: 'Simple Tenses',
      content: `Tenses tell us <strong>when</strong> an action happens.<br><br>
        <strong>Present Simple:</strong> He <em>walks</em> to school.<br>
        <strong>Past Simple:</strong> She <em>walked</em> yesterday.<br>
        <strong>Future Simple:</strong> They <em>will walk</em> tomorrow.<br><br>
        <strong>Key Rule:</strong> Add <strong>-s</strong> or <strong>-es</strong> to the verb for He/She/It in present.`,
      examples: ['She plays tennis every day.', 'I went to the market.', 'We will visit London next year.'],
      tips: 'Remember: "I/You/We/They play" but "He/She/It plays"',
    },
    intermediate: {
      title: 'Perfect Tenses',
      content: `Perfect tenses show actions <strong>completed</strong> before another time.<br><br>
        <strong>Present Perfect:</strong> I <em>have finished</em> my work.<br>
        <strong>Past Perfect:</strong> She <em>had left</em> before he arrived.<br>
        <strong>Future Perfect:</strong> By noon, I <em>will have eaten</em>.`,
      examples: ['He has lived here for 5 years.', 'They had already gone when I arrived.', 'She will have completed by Monday.'],
      tips: 'Present Perfect: use "since" (point) and "for" (duration)',
    },
    expert: {
      title: 'Continuous & Perfect Continuous',
      content: `These tenses emphasize <strong>ongoing</strong> actions.<br><br>
        <strong>Present Continuous:</strong> I <em>am reading</em> right now.<br>
        <strong>Past Continuous:</strong> She <em>was sleeping</em> when called.<br>
        <strong>Perfect Continuous:</strong> He <em>has been working</em> all day.`,
      examples: ['I am studying for exams.', 'It was raining when we left.', 'They have been waiting for hours.'],
      tips: 'Use continuous for temporary or background actions',
    }
  },
  articles: {
    beginner: {
      title: 'A, An & The Basics',
      content: `Articles come before <strong>nouns</strong>.<br><br>
        <strong>A</strong> — before consonant sounds: <em>a book, a car</em><br>
        <strong>An</strong> — before vowel sounds: <em>an apple, an hour</em><br>
        <strong>The</strong> — specific things: <em>the sun, the book you gave me</em>`,
      examples: ['I saw a dog in the park.', 'She is an engineer.', 'The moon is bright tonight.'],
      tips: '"An hour" uses AN because H is silent (vowel sound)',
    },
    intermediate: {
      title: 'Zero Article & Advanced Use',
      content: `Sometimes <strong>no article</strong> is needed:<br><br>
        ✅ <em>Gold is valuable.</em> (material in general)<br>
        ✅ <em>She plays piano.</em> (instruments after play)<br>
        ✅ <em>I love music.</em> (abstract nouns)<br><br>
        Use <strong>The</strong> for unique things: the President, the Internet.`,
      examples: ['Life is beautiful.', 'She goes to school by bus.', 'The Amazon is the longest river.'],
      tips: 'No article with languages, meals, sports, and subjects',
    },
    expert: {
      title: 'Articles in Complex Sentences',
      content: `Master article usage in nuanced contexts.<br><br>
        <strong>Generic vs Specific:</strong><br>
        "A dog is loyal." (generic) vs "The dog barked." (specific)<br><br>
        <strong>First vs Second mention:</strong><br>
        "I bought <em>a</em> phone. <em>The</em> phone is great."`,
      examples: ['An MP (M has vowel sound)', 'The rich should help the poor.', 'She plays the violin beautifully.'],
      tips: 'The + adjective = a group of people (the elderly, the poor)',
    }
  },
  prepositions: {
    beginner: {
      title: 'Place Prepositions',
      content: `Prepositions show <strong>relationships</strong> between words.<br><br>
        <strong>IN</strong> — enclosed space: <em>in a box, in London</em><br>
        <strong>ON</strong> — surface: <em>on the table, on Monday</em><br>
        <strong>AT</strong> — specific point: <em>at school, at 5pm</em>`,
      examples: ['She lives in Paris.', 'The book is on the shelf.', 'Meet me at the station.'],
      tips: 'IN (big places/months), ON (days/dates), AT (specific times/places)',
    },
    intermediate: {
      title: 'Movement Prepositions',
      content: `These show <strong>direction</strong>:<br><br>
        <strong>To/Into</strong> — towards: <em>go to school, walk into the room</em><br>
        <strong>From</strong> — origin: <em>come from India</em><br>
        <strong>Through/Across</strong> — crossing: <em>through the tunnel</em>`,
      examples: ['He ran across the field.', 'She climbed up the stairs.', 'We drove through the tunnel.'],
      tips: 'INTO = entering an enclosed space; TO = going towards',
    },
    expert: {
      title: 'Prepositional Phrases',
      content: `Fixed phrases you must memorize:<br><br>
        <em>Interested <strong>in</strong>, good <strong>at</strong>, afraid <strong>of</strong></em><br>
        <em>Responsible <strong>for</strong>, depend <strong>on</strong>, belong <strong>to</strong></em><br><br>
        These collocations cannot be changed.`,
      examples: ['I am good at maths.', 'She is afraid of spiders.', 'He is responsible for the project.'],
      tips: 'Learn adjective + preposition combos as fixed pairs',
    }
  },
  voice: {
    beginner: {
      title: 'Active vs Passive',
      content: `<strong>Active Voice:</strong> Subject does the action.<br>
        "The cat <em>ate</em> the fish."<br><br>
        <strong>Passive Voice:</strong> Action is done to the subject.<br>
        "The fish <em>was eaten</em> by the cat."<br><br>
        Formula: <strong>Object + be + past participle + (by + agent)</strong>`,
      examples: ['Active: She wrote the letter.', 'Passive: The letter was written by her.', 'Active: They are building a bridge.'],
      tips: 'Use passive when the doer is unknown or unimportant',
    },
    intermediate: {
      title: 'Passive in All Tenses',
      content: `<strong>Present:</strong> is/are + V3 → "Emails are sent daily."<br>
        <strong>Past:</strong> was/were + V3 → "The road was blocked."<br>
        <strong>Future:</strong> will be + V3 → "A prize will be given."<br>
        <strong>Perfect:</strong> has/have been + V3`,
      examples: ['The report has been submitted.', 'Mistakes were made.', 'The work will be completed.'],
      tips: 'V3 = past participle (gone, written, made)',
    },
    expert: {
      title: 'Causative & Reporting Voice',
      content: `<strong>Causative:</strong> have/get something done<br>
        "I had my hair cut." / "She got the car fixed."<br><br>
        <strong>Reporting passive:</strong><br>
        "It is said that..." / "He is thought to be..."`,
      examples: ['He had his photo taken.', 'It is believed that prices will rise.', 'The suspect is reported to have fled.'],
      tips: 'Causative = you arranged for someone else to do the action',
    }
  },
  synonyms: {
    beginner: {
      title: 'What Are Synonyms & Antonyms?',
      content: `<strong>Synonyms</strong> = words with similar meaning<br>
        Happy → Joyful, Glad, Elated<br><br>
        <strong>Antonyms</strong> = words with opposite meaning<br>
        Happy → Sad, Miserable, Gloomy<br><br>
        Using synonyms makes your writing more varied and interesting.`,
      examples: ['Big = Large, Huge, Enormous', 'Fast = Quick, Swift, Rapid', 'Smart = Clever, Intelligent, Bright'],
      tips: 'Do not overuse the same word — swap it with a synonym!',
    },
    intermediate: {
      title: 'Connotation & Word Choice',
      content: `Synonyms can have different <strong>connotations</strong>:<br><br>
        Thin, Slim, Skinny, Gaunt — all mean not fat but feel different!<br>
        <em>Slim</em> = positive ✅<br>
        <em>Skinny</em> = neutral/negative ⚠️<br>
        <em>Gaunt</em> = very negative ❌`,
      examples: ['Cheap vs Affordable vs Inexpensive', 'Curious vs Nosy', 'Confident vs Arrogant'],
      tips: 'Choose words based on feeling, not just meaning',
    },
    expert: {
      title: 'Collocations & Context',
      content: `Some synonyms only work in certain contexts.<br><br>
        ✅ "Make a decision" — NOT "Do a decision"<br>
        ✅ "Strong tea" — NOT "Powerful tea"<br><br>
        Even if words are synonyms, collocation rules apply.`,
      examples: ['Heavy rain (not strong rain)', 'Fast food (not quick food)', 'Take a photo (not make a photo)'],
      tips: 'Learn words in phrases, not just as isolated synonyms',
    }
  },
  sentences: {
    beginner: {
      title: 'Basic Sentence Structure',
      content: `Every sentence needs: <strong>Subject + Verb</strong><br><br>
        Types of sentences:<br>
        📢 <strong>Statement:</strong> She sings well.<br>
        ❓ <strong>Question:</strong> Does she sing well?<br>
        ❗ <strong>Exclamation:</strong> How well she sings!<br>
        ➡️ <strong>Command:</strong> Sing louder!`,
      examples: ['The dog barked loudly. (S + V + Adv)', 'She reads books. (S + V + O)', 'He is happy. (S + V + Adj)'],
      tips: 'A sentence must have at least one subject and one verb',
    },
    intermediate: {
      title: 'Compound & Complex Sentences',
      content: `<strong>Compound:</strong> Two independent clauses joined by FANBOYS<br>
        (For, And, Nor, But, Or, Yet, So)<br>
        "I studied hard, <em>but</em> I failed."<br><br>
        <strong>Complex:</strong> Main clause + dependent clause<br>
        "<em>Although</em> it was raining, we played."`,
      examples: ['She works hard, so she succeeds.', 'Because he was late, he missed the bus.', 'I will help if you ask.'],
      tips: 'Dependent clause with subordinator = cannot stand alone',
    },
    expert: {
      title: 'Advanced Sentence Patterns',
      content: `<strong>Inversion:</strong> Rarely do I make mistakes.<br>
        <strong>Cleft:</strong> It was John who broke the window.<br>
        <strong>Absolute phrase:</strong> Weather permitting, we'll picnic.<br><br>
        These add <strong>emphasis</strong> and <strong>variety</strong> to writing.`,
      examples: ['Not only did she win, but she broke the record.', 'It is hard work that leads to success.', 'The sun having set, we returned home.'],
      tips: 'Inversion is used after negative adverbs (Never, Seldom, Rarely)',
    }
  },
  vocabulary: {
    beginner: {
      title: 'Building Word Power',
      content: `Grow your vocabulary through:<br><br>
        📖 <strong>Root words:</strong> "port" = carry → export, import, transport<br>
        🔤 <strong>Prefixes:</strong> un- = not → unhappy, unkind<br>
        🔚 <strong>Suffixes:</strong> -ful = full of → helpful, beautiful`,
      examples: ['bio = life → biology, biography', 'pre = before → preview, predict', 'tion = action → education, creation'],
      tips: 'Learn one root → unlock 5-10 new words instantly!',
    },
    intermediate: {
      title: 'Phrasal Verbs & Idioms',
      content: `<strong>Phrasal Verbs</strong> = verb + preposition/adverb<br>
        "Give up" = quit / "Look into" = investigate<br><br>
        <strong>Idioms</strong> = phrases with non-literal meaning<br>
        "Break a leg" = Good luck!<br>
        "Hit the books" = Study`,
      examples: ['Call off = cancel', 'Run out of = exhaust supply', 'Bite the bullet = endure pain'],
      tips: 'Context is key — learn phrasal verbs in sentences',
    },
    expert: {
      title: 'Academic & Formal Vocabulary',
      content: `For IELTS, essays & professional English:<br><br>
        Instead of "show" → <em>demonstrate, illustrate, indicate</em><br>
        Instead of "big" → <em>substantial, considerable, significant</em><br>
        Instead of "say" → <em>assert, claim, argue, contend</em>`,
      examples: ['The data indicates a clear trend.', 'This approach has substantial merit.', 'Researchers contend that climate is shifting.'],
      tips: 'Academic word list (AWL) covers 10% of academic texts',
    }
  },
  punctuation: {
    beginner: {
      title: 'Basic Punctuation Marks',
      content: `<strong>Period (.)</strong> — ends a statement<br>
        <strong>Question Mark (?)</strong> — ends a question<br>
        <strong>Exclamation (!)</strong> — shows strong feeling<br>
        <strong>Comma (,)</strong> — pause in a sentence<br>
        <strong>Apostrophe (')</strong> — possession or contraction`,
      examples: ["She runs fast.", "Are you ready?", "It's (it is) a great day!", "John's book is new."],
      tips: 'Never use exclamation marks in formal/academic writing',
    },
    intermediate: {
      title: 'Colons, Semicolons & Dashes',
      content: `<strong>Colon (:)</strong> — introduces a list or explanation<br>
        "Bring three things: pen, paper, eraser."<br><br>
        <strong>Semicolon (;)</strong> — connects related sentences<br>
        "I love reading; my sister prefers films."<br><br>
        <strong>Dash (—)</strong> — adds emphasis or parenthetical info`,
      examples: ['She had one goal: success.', 'He is tall; she is short.', 'The result—surprisingly—was positive.'],
      tips: 'Semicolons join two complete sentences without a conjunction',
    },
    expert: {
      title: 'Quotation & Advanced Usage',
      content: `<strong>Quotation marks:</strong><br>
        "He said, 'I am ready.'" (single inside double)<br><br>
        <strong>Parentheses vs Brackets:</strong><br>
        (additional info) vs [editorial addition in quotes]<br><br>
        <strong>Ellipsis (…):</strong> shows omission or trailing thought`,
      examples: ['She wrote: "The results [of the study] are clear."', 'To be or not to be…', 'The report (see appendix) confirms this.'],
      tips: 'In US English: punctuation goes inside quotes. UK: outside.',
    }
  }
};

const QUIZ_QUESTIONS = {
  mcq: [
    { q: 'Choose the grammatically correct sentence:', options: ['He go to school every day.', 'He goes to school every day.', 'He going to school every day.', 'He gone to school every day.'], answer: 1, explanation: 'He/She/It requires -s/-es in present simple.' },
    { q: 'Which sentence uses the correct article?', options: ['I saw an unicorn.', 'She is an honest person.', 'He is a engineer.', 'They live in the Amazon jungle.'], answer: 1, explanation: '"Honest" starts with a vowel sound (silent H), so "an" is correct.' },
    { q: 'Select the correct passive voice:', options: ['The cake eaten was by her.', 'The cake was eaten by her.', 'The cake is eat by her.', 'The cake were eaten by her.'], answer: 1, explanation: 'Passive = was/were + past participle (eaten).' },
    { q: 'Which tense is: "She has been working since morning"?', options: ['Past Perfect', 'Present Perfect', 'Present Perfect Continuous', 'Future Perfect'], answer: 2, explanation: 'Has/have + been + V-ing = Present Perfect Continuous.' },
    { q: 'Choose the correct preposition: "She is good ___ English."', options: ['in', 'at', 'on', 'for'], answer: 1, explanation: 'Good AT is a fixed collocation.' },
    { q: 'Which word is a synonym of "intelligent"?', options: ['Dull', 'Clever', 'Lazy', 'Weak'], answer: 1, explanation: 'Clever means intelligent or smart.' },
    { q: 'Identify the compound sentence:', options: ['She ran fast.', 'Although it rained, we played.', 'I studied, but I failed.', 'Running fast, she won.'], answer: 2, explanation: 'Two independent clauses joined by "but" = compound sentence.' },
    { q: 'Choose the correct punctuation:', options: ["Its a lovely day.", "It's a lovely day.", "Its' a lovely day.", "It,s a lovely day."], answer: 1, explanation: "It's = It is. The apostrophe replaces the missing letter." },
  ],
  fillblank: [
    { q: 'She ___ to school every morning. (go)', answer: 'goes', hint: 'Present simple, third person singular', blanks: 1 },
    { q: 'I have ___ this book three times. (read)', answer: 'read', hint: 'Present perfect — past participle of read', blanks: 1 },
    { q: 'The report ___ submitted yesterday. (passive, submit)', answer: 'was submitted', hint: 'Past passive = was + past participle', blanks: 1 },
    { q: 'He is good ___ playing chess.', answer: 'at', hint: 'Preposition after "good"', blanks: 1 },
    { q: 'Neither John nor his friends ___ ready. (be)', answer: 'are', hint: 'Neither...nor → verb agrees with nearest subject', blanks: 1 },
    { q: '___ you finish by 5pm, call me.', answer: 'If', hint: 'Conditional connector', blanks: 1 },
  ],
  errorcorrection: [
    { q: 'Find the error: "He don\'t like coffee."', errorWord: "don't", correction: "doesn't", explanation: 'He/She/It → use does/doesn\'t (not do/don\'t).' },
    { q: 'Find the error: "She has went to the market."', errorWord: "went", correction: "gone", explanation: 'Present perfect uses past participle: gone (not went).' },
    { q: 'Find the error: "I am knowing her since 2010."', errorWord: "am knowing", correction: "have known", explanation: 'State verbs (know, like, love) don\'t use continuous form.' },
    { q: 'Find the error: "The informations are correct."', errorWord: "informations", correction: "information", explanation: '"Information" is uncountable — no plural form.' },
    { q: 'Find the error: "He is more taller than me."', errorWord: "more taller", correction: "taller", explanation: 'Double comparative is wrong. Use only "taller".' },
  ],
  rearrange: [
    { words: ['to', 'school', 'every', 'She', 'goes', 'day'], answer: 'She goes to school every day', hint: 'Start with the subject' },
    { words: ['finished', 'I', 'have', 'work', 'my'], answer: 'I have finished my work', hint: 'Present perfect structure' },
    { words: ['spoken', 'English', 'worldwide', 'is'], answer: 'English is spoken worldwide', hint: 'Passive voice structure' },
    { words: ['was', 'he', 'late', 'Although', 'class', 'attended', 'he'], answer: 'Although he was late he attended class', hint: 'Complex sentence with subordinator' },
  ]
};

// Get Word of Day (changes daily)
function getWordOfDay() {
  const dayIndex = Math.floor(Date.now() / 86400000) % WORDS_OF_DAY.length;
  return WORDS_OF_DAY[dayIndex];
}
