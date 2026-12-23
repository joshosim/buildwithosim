/** Words for the /ai hub and video guide. Lessons are in ./course. */

/** Update this whenever you re-check prices, limits or creators. */
export const CHECKED_ON = '23 December 2026'

export const PRACTICE = [
  'Day 1: Ask ten everyday questions',
  'Day 2: Rewrite a message so it sounds polite',
  'Day 3: Plan meals or a study timetable',
  'Day 4: Write three posts for a business',
  'Day 5: Summarise a long document and check it',
  'Day 6: Generate one picture and improve it twice',
  'Day 7: Make your first 8-second video clip',
]

export const VIDEO_STEPS = [
  {
    title: 'Decide what the video must do',
    picture: 'VideoPipeline',
    text: 'One video, one goal: get messages, show a product, teach one thing or tell one story. Write the goal in a single sentence, and name who it is for.',
  },
  {
    title: 'Write a short script and shot list',
    picture: 'Storyboard',
    text: 'For an advert, use four beats: a hook that stops the scroll, the customer’s problem, your product solving it, and what to do next. Ask a chat assistant to draft it, then cut every extra word.',
  },
  {
    title: 'Lock your character and product',
    picture: 'SameCharacter',
    text: 'People, clothes and packaging can change between clips. Make or photograph a clear reference picture first and attach it to each shot. In Google Flow, look for “Ingredients to Video” and “Characters”.',
  },
  {
    title: 'Generate one shot at a time',
    picture: 'ShotPrompt',
    text: 'Describe camera, subject, action, place, style and sound. Ask for one main action per clip. When a clip is wrong, change one thing and try again, so you learn what fixed it.',
  },
] as const

export const PROMPTS = [
  {
    use: 'Food business',
    prompt: 'Close-up, slow push-in. A woman lifts the lid off a steaming pot of pepper soup in a bright home kitchen. Warm evening light, realistic. Sound: bubbling pot, soft background chatter.',
  },
  {
    use: 'Fashion or tailoring',
    prompt: 'Full-length shot, camera slowly circles. A man in a newly sewn native outfit adjusts his cuff in a clean studio. Soft daylight, sharp fabric detail. Sound: gentle afrobeat instrumental.',
  },
  {
    use: 'Teaching or explaining',
    prompt: 'Top-down shot. Hands arrange paper cut-outs showing how rain forms, on a wooden table. Stop-motion paper style, bright colours. Sound: light rain and paper rustling.',
  },
  {
    use: 'Storytelling',
    prompt: 'Wide shot, camera follows from behind. A young girl walks along a village path beside a river at sunrise. Cinematic, golden mist. Sound: birds and distant canoe paddles.',
  },
]

export const BEFORE_POSTING = [
  'Show your real product. An AI picture that looks better than what you deliver will cost you customers.',
  'Do not copy a real person’s face or voice without their permission, and never invent a testimonial.',
  'Tell viewers when realistic footage is AI-made, and follow each platform’s labelling rules.',
  'Check the tool’s current terms before using a clip in a paid advert.',
  'Add captions and your logo in an editor. Do not rely on AI to spell words inside the video.',
]

export const CREATORS = [
  {
    name: 'Jeff Su', focus: 'AI for everyday work', link: 'https://www.youtube.com/@JeffSu',
    done: 'Makes short, organised videos on using tools such as ChatGPT, Gemini and NotebookLM for writing, research and notes.',
    lesson: 'Start from a task you already do every week, then find the AI shortcut for it.',
  },
  {
    name: 'Tina Huang', focus: 'A learning roadmap', link: 'https://www.youtube.com/@TinaHuang1',
    done: 'A former Meta data scientist who teaches prompting, AI agents and study methods in structured overviews.',
    lesson: 'Learn in order: basic words, then prompting, then agents and building things.',
  },
  {
    name: 'Andrew Ng', focus: 'The big picture', link: 'https://www.deeplearning.ai/courses/ai-for-everyone',
    done: 'Founded DeepLearning.AI and teaches “AI for Everyone”, a beginner course that needs no coding.',
    lesson: 'Know what AI can and cannot do before you decide where to use it.',
  },
  {
    name: 'Andrej Karpathy', focus: 'How chat AI behaves', link: 'https://www.youtube.com/watch?v=EWvNQjAaOHw',
    done: 'An AI researcher whose long talk “How I use LLMs” shows his real daily habits with these tools.',
    lesson: 'Start a new chat for a new topic, and treat answers as a first draft.',
  },
  {
    name: 'Matt Wolfe', focus: 'News and new tools', link: 'https://www.futuretools.io',
    done: 'Covers weekly AI releases on YouTube and collects tools on his Future Tools site.',
    lesson: 'Check the news once a week. You do not need to try every launch.',
  },
  {
    name: 'Tim Simmons', focus: 'AI filmmaking', link: 'https://www.youtube.com/@TheoreticallyMedia',
    done: 'A filmmaker behind Theoretically Media, where he tests AI video tools and makes short films.',
    lesson: 'Judge a tool on a real project, not on its best demo.',
  },
  {
    name: 'P.J. Accetturo', focus: 'AI adverts', link: 'https://www.opb.org/article/2025/06/23/an-ai-video-ad-is-making-a-splash-is-it-the-future-of-advertising/',
    done: 'Made a 30-second Kalshi advert with Google’s Veo 3 in about two days, shown around the 2025 NBA Finals.',
    lesson: 'He reported 300–400 generations for 15 usable clips. Expect retries and budget for them.',
  },
  {
    name: 'Mercy Thaddeus', focus: 'AI education in Nigeria', link: 'https://empiremagazineafrica.com/top-5-young-nigerian-ai-digital-creators-to-watch-out-for/',
    done: 'Co-founded Attention Factory, which teaches Africans to apply AI to business and creative work.',
    lesson: 'Teach and apply AI around problems your own community has.',
  },
]
