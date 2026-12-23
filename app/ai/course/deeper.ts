import type { Lesson } from './types'

/** A worked example and a deeper explanation for each lesson, keyed by slug. */
export const DEEPER: Record<string, Lesson['sections']> = {
  'what-is-ai': [
    { heading: 'Worked example: Blessing and her food stall', text: [
      'Blessing is a made-up food seller we will use to make this concrete. She wants to tell regular customers that she now sells on Sundays. A calculator cannot help, because this is a language job with no fixed rule. A chat assistant can.',
      'She types: “Write a short, warm message telling my customers I now sell food on Sundays from 12 noon.” The assistant has read a great many announcements, so it knows their usual shape: a greeting, the news, the time, an invitation. It writes one in seconds.',
      'Notice what it did not know: her name, her location, her prices or her menu. If any of those appear in the draft, it guessed them. Blessing adds the real details herself and removes anything invented. That is the pattern for the whole course: AI drafts, you decide.',
    ] },
    { heading: 'Good jobs and poor jobs for AI', text: ['A useful question is: “If the answer is slightly wrong, will I notice, and what happens?”'], list: [
      'Good: drafting, brainstorming, explaining, rewording, organising your own notes',
      'Use with checking: facts, calculations, translations, summaries of important documents',
      'Poor: final decisions about health, legal or money matters, or judging a person’s character',
    ] },
  ],
  'how-ai-learns': [
    { heading: 'Worked example: a confident wrong answer', text: [
      'Suppose you ask, “Who was the first headteacher of my primary school?” A small local detail like this may never have appeared in the training material. A person would say “I don’t know.” An assistant may sometimes say that too, but it may also produce a believable name.',
      'The name sounds right because it follows the pattern of names in your region. Nothing in the reply warns you. The fix is to ask where the information comes from and then confirm it with the school or someone who was there.',
    ] },
    { heading: 'Habits that reduce wrong answers', text: ['You cannot remove mistakes completely, but you can make them rarer and easier to catch.'], list: [
      'Paste the source text and say “Answer only from this”',
      'Add “If you are not sure, say so”',
      'Turn on web search for recent matters, then open the links',
      'Ask it to separate what it knows from what it is assuming',
      'Break a hard question into smaller ones',
    ] },
    { heading: 'Why this should not frighten you', text: ['People also remember things wrongly. The difference is that a person often sounds unsure when guessing, and a machine may not. Once you expect this, AI remains very useful. You would still ask a knowledgeable friend for help, and still check before paying money on their word.'] },
  ],
  'ai-tools': [
    { heading: 'Worked example: one job, several tools', text: [
      'Imagine a tailor who wants to advertise a new style. A chat assistant drafts the caption and suggests four photos to take. The tailor photographs the real outfit with a phone. A design tool places the price and phone number neatly on a flyer. A video editor joins three short clips with captions.',
      'No single app did everything, and the most important ingredient, a real photo of real work, came from the tailor.',
    ] },
    { heading: 'Questions to ask before choosing a tool', text: ['Answer these before you spend money or upload anything.'], list: [
      'Does it work on the phone and internet connection I have?',
      'What can I do on the free plan, and when does the limit reset?',
      'Can I use the results commercially?',
      'What happens to the files and text I upload?',
      'Can I cancel easily, and what will I lose if I do?',
    ] },
    { heading: 'Saving data', text: ['Text chat uses far less data than video. If data is costly for you, plan your prompts offline, upload smaller images, preview video at low resolution where the tool allows it, and download final files once.'] },
  ],
  'first-conversation': [
    { heading: 'Worked example: planning a busy Saturday', text: [
      'First message: “Help me plan Saturday. I must wash clothes, buy foodstuff, visit my aunt and study for two hours.” The reply is a timetable, but it starts at 7 am and ignores travel.',
      'Second message: “I wake at 9. My aunt is 40 minutes away. The market is busiest after noon.” Now the plan puts the market earlier and groups the washing with study, so clothes dry while you read.',
      'Third message: “Make it a short checklist I can copy.” In three messages you have something shaped around your real day. The improvement came from the facts you added, not from special words.',
    ] },
    { heading: 'Useful phrases to keep', text: ['These work in almost any chat.'], list: [
      '“Explain it like I am new to this.”',
      '“Give me one example from everyday life.”',
      '“Put that in a table.”',
      '“What information do you still need from me?”',
      '“Summarise what we have decided.”',
    ] },
  ],
  'clear-prompts': [
    { heading: 'Worked example: improving one prompt in steps', text: [
      'Version 1: “Make an advert.” The result could be for anything.',
      'Version 2: “Make an advert for my laundry service.” Better, but it may invent pick-up times and discounts.',
      'Version 3: “Write a WhatsApp advert for my laundry service near a university hostel. Readers are students who are busy during exams. We collect and return in two days. Under 50 words, friendly, end with ‘Reply WASH’. Do not mention prices or discounts.” Every added fact removes a guess.',
    ] },
    { heading: 'A template you can reuse', text: ['Copy this and fill the gaps: “I am ___. I need ___ for ___. They care about ___. The facts are ___. Make it ___ long, in a ___ tone, as a ___. Do not ___.”', 'Keep a note on your phone with your favourite filled-in versions. Over time it becomes your own prompt library, built from tasks you actually do.'] },
  ],
  'better-answers': [
    { heading: 'Worked example: planning a small event', text: [
      'You ask for help with a naming ceremony budget. Instead of accepting a generic list, you add: “Ask me questions first.” The assistant asks about guest numbers, venue, food and what family members are providing.',
      'Next you agree the headings. Then you fill one heading at a time with prices you collected yourself. Finally you ask, “What have people planning this often forgotten?” You keep the points that apply, such as transport or rented chairs, and ignore the rest.',
    ] },
    { heading: 'When the chat goes off track', text: ['Long conversations sometimes drift or repeat an old mistake. Ask for a summary of the facts and decisions, correct that summary, and paste it into a new chat. This gives a clean start without losing your work.'] },
    { heading: 'Giving useful feedback', text: ['“Bad, try again” gives nothing to work with. Say what is wrong and what you want instead: “The opening is too formal. Start with the delivery day.” The same skill helps when you give feedback to people.'] },
  ],
  'check-facts': [
    { heading: 'Worked example: a scholarship message', text: [
      'An assistant, or a forwarded post, says a scholarship closes on a certain date and covers all costs. Before acting, find the official page of the university or organisation. Check the year, the deadline and time zone, who is eligible, and exactly which costs are covered.',
      'If the official page says something different, the official page wins. If you cannot find any official page, treat the offer as unconfirmed and pay nothing.',
    ] },
    { heading: 'Signs a source is weak', text: ['One sign is not proof, but several together should slow you down.'], list: [
      'No author, organisation or date',
      'Pressure to share or act immediately',
      'A web address that imitates a known one',
      'Big claims that appear nowhere else',
      'Pictures with strange hands, lettering or shadows, though good fakes may show none',
    ] },
  ],
  safety: [
    { heading: 'Worked example: the urgent voice note', text: [
      'A voice note that sounds like your brother says he is stranded and needs money sent to a new account today. Do not reply with money or details. Call his usual number. If he does not answer, call someone close to him, or ask the family code question.',
      'A real emergency can survive a two-minute check. A scam depends on you not doing it. If you have already sent money, contact your bank at once and report it.',
    ] },
    { heading: 'Protecting your accounts', text: ['Small habits prevent most trouble.'], list: [
      'Use a different password for each important account',
      'Turn on two-step verification',
      'Install apps only from official stores',
      'Review which apps can read your email, files or contacts',
      'Teach older relatives that voices and videos can be faked',
    ] },
    { heading: 'Before you share anything AI-made', text: ['Pause and ask four questions. Is it true? Could someone think it is real when it is not? Did the people shown or quoted agree? Would I be comfortable if my name stayed attached to it?', 'If any answer worries you, change it or do not post it. Deleting later may not help once others have copied it.'] },
  ],
  study: [
    { heading: 'Worked example: learning percentages', text: [
      'Ask for an explanation using market prices. Then say it back: “A percentage is a share out of a hundred.” Ask for a question. If an item costs ₦2,000 and the price rises by 10%, what is the new price?',
      'Try before looking: 10% of 2,000 is 200, so the new price is ₦2,200. Now ask a harder one: if it then falls by 10%, is it back to ₦2,000? Work it out. It becomes ₦1,980, because the second 10% is taken from a bigger number. Struggling with that surprise is what makes it stick.',
    ] },
    { heading: 'Honest use at school', text: ['Rules differ between schools and even between lecturers, so ask. Using AI to explain a topic is different from submitting its words as your own. Keep your notes and drafts so you can show your work, and never cite a book you have not confirmed exists.'] },
  ],
  writing: [
    { heading: 'Worked example: a letter to a landlord', text: [
      'Rough notes: “roof leaking since last week, bedroom, bed got wet, told caretaker twice, want repair”. Ask: “Turn these notes into a respectful letter to my landlord. Ask for repair and a date. Do not add any threat or legal claim.”',
      'Check the draft. If it says the leak began a month ago, or mentions an agreement you never made, correct it. Add the address and your name, keep a copy, and note the date you delivered it.',
    ] },
    { heading: 'Choosing a tone', text: ['Say the tone in plain words and name the relationship: warm for a friend, direct for a colleague, formal for an office. If unsure, ask for two versions and compare how each would feel to receive.'] },
    { heading: 'Keep improving your own writing', text: ['After a correction, ask “Explain the two most important changes.” Over a few weeks you will notice your repeated mistakes and begin fixing them before the AI does.'] },
  ],
  research: [
    { heading: 'Worked example: choosing a phone', text: [
      'Start with your needs: budget, camera for product photos, battery that lasts a long day, enough storage. Ask for the questions you should compare, then find current models and prices from real sellers, because an assistant’s memory of prices may be old.',
      'Put the findings in a small table with a column for the source and date. Write one sentence saying why you chose. If you cannot explain the choice, research a little more.',
    ] },
    { heading: 'Separate fact, opinion and guess', text: ['Ask the assistant to label each point. A fact can be checked, an opinion depends on who is speaking, and a forecast may turn out wrong. Also ask for the strongest argument on the other side before you settle.'] },
    { heading: 'Step by step: a half-hour research session', text: ['Spend five minutes writing your question and what decision depends on it. Spend fifteen opening at least two independent sources and noting the date of each. Spend ten writing what you found, what remains unclear and what you will do.', 'If two good sources disagree, do not force an answer. Check whether they measured different things, years or places. “I do not know yet” is a respectable result and better than a confident mistake.'] },
  ],
  numbers: [
    { heading: 'Worked example: is the stall making money?', text: [
      'Suppose one day’s sales are ₦18,000. Ingredients cost ₦11,000, gas ₦1,500 and transport ₦1,000. Total cost is ₦13,500, so what remains is ₦4,500 before paying yourself, rent or repairs.',
      'Sales and profit are different things. Ask the AI to help you list costs you forget, such as packaging, spoiled food and phone data. Then record the real figures; do not let it guess them.',
    ] },
    { heading: 'Three formulas to learn', text: ['With quantity in column C and price in column D, these cover a lot. Your rows may differ, so test them.'], list: [
      '=C2*D2 gives the total for one sale',
      '=SUM(E2:E100) adds the totals',
      '=SUMIF(B2:B100,"Rice",E2:E100) adds sales of one item',
    ] },
    { heading: 'Step by step: your first record', text: ['Open a spreadsheet and type the column names in the first row. Enter five real sales. Add the total formula in the first row and copy it downwards. Add up those five rows with a calculator and compare.', 'Choose a fixed time each evening to fill it in. A simple record kept daily is worth more than a clever one abandoned after a week. Back it up to your online drive.'] },
  ],
  jobs: [
    { heading: 'Worked example: from duty to evidence', text: [
      'A made-up applicant writes: “I worked in a shop.” Ask the AI to question you about it. What did you do daily? Did you handle money, records or complaints? Did anyone train under you?',
      'The answers might become: “Recorded daily sales, balanced cash at closing and helped customers choose products.” It is longer, clearer and true. You must be ready to explain every word in an interview.',
    ] },
    { heading: 'A final check before sending', text: ['Small errors lose good applications.'], list: [
      'Company name and job title are correct',
      'Phone number and email work',
      'Dates agree between CV and letter',
      'File is named with your own name',
      'You followed the advert’s instructions',
    ] },
    { heading: 'Step by step: one evening, one strong application', text: ['Read the advert twice and mark the three things they ask for most. Under each, write a real example from work, school, volunteering or a personal project.', 'Draft the CV lines and a short letter that uses those examples. Sleep on it if the deadline allows, then read it again as the employer. Keep a list of where you applied, the date and the version you sent, so you can prepare properly when they call.'] },
  ],
  business: [
    { heading: 'Worked example: a complaint', text: [
      'A customer writes: “My order came late and cold.” Ask: “Draft a reply that apologises, does not argue, and asks which time it arrived.” Read it, then decide yourself what you can offer. Never let a tool promise a refund or replacement you have not approved.',
      'Later, group your complaints by cause. If several mention lateness, the answer is to change delivery planning, not to write better apologies.',
    ] },
    { heading: 'Measure what changes', text: ['Pick two numbers, such as enquiries per week and orders completed. Note them before you start using AI for posts or replies, and compare after a month. If nothing improves, change the offer, photos or timing. More content is not automatically more sales.'] },
    { heading: 'A simple weekly routine', text: ['On Monday, plan the week’s posts and photos. During the week, use your saved replies and add new ones when customers ask something fresh. On Saturday, note sales, complaints and the post that brought the most messages.', 'Give that short summary to your assistant and ask for two changes to try next week. Try them, then keep what works. The value comes from repeating the routine, not from any one clever prompt.'] },
  ],
  design: [
    { heading: 'Worked example: a flyer for a hair salon', text: [
      'Headline: “Weekend braiding appointments”. Picture: a real photo of your own work, shared with the client’s permission. Facts: area, days, phone number. Action: “Book on WhatsApp”.',
      'Ask a chat assistant to suggest three headlines, choose one, and lay it out in a design tool. View it at the size of a phone screen. If you must zoom to read it, use fewer words and larger letters.',
    ] },
    { heading: 'Simple design rules', text: ['These help whether or not AI made the picture.'], list: [
      'One main message',
      'Strong contrast between words and background',
      'No more than two fonts',
      'Space around the edges',
      'The same colours across your posts',
    ] },
    { heading: 'Step by step: from idea to finished post', text: ['Write the one sentence the viewer should remember. Take or choose the picture. Place the headline where the background is plain, then add price or area and one action.', 'Before posting, ask someone to look for three seconds and tell you what it was about. Check the spelling of names, the date and the phone number. Keep the editable file, so next week’s post takes minutes and your page looks consistent.'] },
  ],
  'voice-and-sound': [
    { heading: 'Worked example: a 20-second voiceover', text: [
      'Script: “Tired after work? Let us handle your laundry. We collect from your hostel and return your clothes folded in two days. Send WASH on WhatsApp today.” Use only promises your business can keep.',
      'Read it aloud and time it. Mark a short pause after the question. Listen on phone speakers and earphones. If any word is unclear, rewrite the sentence; a simpler word usually beats a louder voice.',
    ] },
    { heading: 'Recording clean sound at home', text: ['Choose a room with soft things such as curtains and clothes, which reduce echo. Switch off fans and generators where you can, keep the phone a hand’s length away, and record a short test first.'] },
    { heading: 'Step by step: your first voiceover', text: ['Pick one short message. Write it, read it aloud twice and cut anything that makes you stumble. Record or generate it once without worrying about perfection.', 'Play it to someone who has not read the script and ask what they should do after hearing it. If they cannot say, the action at the end is not clear enough. Fix the words first, then the sound. Save the final script with the audio file so you can change one line later without starting over.'] },
  ],
  automation: [
    { heading: 'Worked example: collecting orders', text: [
      'Today you copy each order from messages into a notebook, and some get lost. Step one is a simple order form. Step two saves each response to a sheet. Step three sends you an alert. Only later, if useful, have AI draft a confirmation that you approve.',
      'Plan for failure: what if the internet is down, a field is empty or an order arrives twice? Keep a manual way to work, and check the sheet against payments.',
    ] },
    { heading: 'Questions before you give an agent access', text: ['Be as careful as you would with a new worker.'], list: [
      'What can it read, change or delete?',
      'Can it spend money or message customers?',
      'Can I see a record of what it did?',
      'How do I stop it and remove its access?',
    ] },
    { heading: 'Is it worth automating?', text: ['Count how long the task takes and how often you do it. Five minutes a day is about half an hour across six working days. An automation that takes a whole weekend to build and breaks often may not repay that.', 'Include the cost of the tools and the time spent checking. Start with the task that is frequent, predictable and annoying, where a mistake is easy to notice and reverse.'] },
  ],
  'websites-and-apps': [
    { heading: 'Worked example: fixing what went wrong', text: [
      'The barber page looks fine on a laptop, but on a phone the price list runs off the side. Do not ask to “fix everything”. Say: “On a narrow phone screen the price list is cut off on the right. Change only that.” Attach a screenshot if the tool allows it.',
      'Test again, then save a copy of the working version before the next change. If a change breaks the page, you can return to it.',
    ] },
    { heading: 'Words worth learning', text: ['These help you describe problems and understand the answers.'], list: [
      'Front end: what visitors see',
      'Back end: what runs on a server',
      'Database: where information is stored',
      'Hosting: the service that keeps your site online',
      'Domain: your web address',
    ] },
    { heading: 'Step by step: before you share the link', text: ['Open the site on your phone using mobile data. Tap every button and link. Send the WhatsApp message to yourself. Ask a friend to find the opening hours without your help.', 'Check that all placeholder words are gone and that you have permission for every picture. Decide who will update prices and hours, because a wrong website can cost more trust than having none.'] },
  ],
  earning: [
    { heading: 'Worked example: a first offer', text: [
      'Choose one service: eight social posts a month for food sellers. Make samples for an imaginary shop and label them clearly. Visit or message a few real sellers and ask what they struggle with before showing anything.',
      'Offer a short paid trial with a written list: eight captions, two rounds of changes, delivery dates, and the client supplies real photos. Price it from your hours and costs. If nobody buys, ask why and adjust the offer.',
    ] },
    { heading: 'What keeps clients', text: ['Delivering on the date, checking every fact, keeping client information private and admitting mistakes quickly. Tools are available to everyone; reliability and understanding the client’s business are what set you apart.'] },
    { heading: 'Looking after your own time', text: ['Keep a record of hours per job, including messages and revisions. After a few projects you will know which work pays fairly and which does not.', 'Ask for part payment before starting where that is normal, agree in writing how extra changes are charged, and never start a large job on a promise of “exposure”.'] },
  ],
}
