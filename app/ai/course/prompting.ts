import type { Module } from './types'

export const prompting: Module = {
  title: 'Talk to AI well',
  intro: 'The skill that improves every tool: giving clear instructions and checking results.',
  lessons: [
    {
      slug: 'clear-prompts',
      title: 'How to write a clear prompt',
      summary: 'The four parts of a good instruction, with weak and strong examples.',
      picture: { kind: 'diagram', name: 'PromptParts' },
      sections: [
        {
          heading: 'A prompt is a briefing',
          text: ['A prompt is whatever you type to the AI. Imagine handing the job to a new assistant who is clever but knows nothing about you. What would they need to know? Give that.'],
        },
        {
          heading: 'Four parts',
          text: ['You do not need all four every time, but they help whenever the answer matters.'],
          list: ['Role: who should it act as?', 'Task: what exactly should it do?', 'Details: who is it for, what are the facts, why does it matter?', 'Format: how long, what shape, what tone?'],
        },
        {
          heading: 'Weak and strong',
          text: ['Weak: “Write about my business.” The AI must guess everything, so it writes something that could be about anyone.', 'Strong: see the first prompt below. It names the business, the customer, the goal and the shape of the answer.'],
        },
      ],
      prompts: [
        { label: 'Business post', text: 'I sell smoked fish in Yenagoa and deliver on Saturdays. Write 3 Facebook posts for busy working parents. Friendly tone, under 60 words each, ending with an invitation to send a WhatsApp message. Do not invent prices.' },
        { label: 'Learning', text: 'Teach me how a car battery works. I finished secondary school but I am not a science person. Use one everyday comparison, then ask me two questions to check I understood.' },
      ],
      mistakes: ['Leaving out who the answer is for', 'Asking for many unrelated things at once', 'Hiding the real goal'],
      practice: ['Write a weak prompt, run it, then rewrite it with four parts and compare.', 'Save your best prompt to reuse.'],
      remember: ['Context beats clever words', 'Say what good looks like', 'Say what it must not invent'],
    },
    {
      slug: 'better-answers',
      title: 'Getting better answers',
      summary: 'Examples, questions first, step-by-step work and honest criticism.',
      picture: { kind: 'flow', caption: 'Ways to push a result further.', steps: ['Show an example', 'Let it ask questions', 'Break the job into steps', 'Ask for criticism', 'Revise'] },
      sections: [
        { heading: 'Show, do not only tell', text: ['If you want your own style, paste two or three things you wrote and say “Match this voice.” An example often explains more than a paragraph of description.'] },
        { heading: 'Ask it to ask you first', text: ['For a bigger job, end with “Before you start, ask me the questions you need.” This stops the AI from filling gaps with guesses.'] },
        { heading: 'One stage at a time', text: ['For a long job such as a business plan, agree on an outline first, then write one part at a time. It is easier to correct a small piece than twenty pages.'] },
        { heading: 'Ask for the truth about your work', text: ['AI often leans towards agreeing with you. Ask directly: “What is weak here?” or “Argue against my idea as a careful customer would.” Then decide which points are fair.'] },
      ],
      prompts: [
        { label: 'Interview me first', text: 'I want to start a small phone accessories business. Before giving advice, ask me up to 7 questions, one at a time.' },
        { label: 'Honest review', text: 'Here is my flyer text. Name the three biggest problems a first-time customer would notice. Do not praise it first.' },
      ],
      mistakes: ['Only asking “Is this good?”', 'Pasting other people’s private writing as an example', 'Accepting the outline without reading it'],
      practice: ['Use the interview prompt on a real goal.', 'Ask for criticism of something you wrote and fix one point.'],
      remember: ['Examples teach style', 'Small stages give control', 'Invite disagreement'],
    },
    {
      slug: 'check-facts',
      title: 'Checking what AI tells you',
      summary: 'A short routine for catching wrong answers before they cost you.',
      picture: { kind: 'diagram', name: 'CheckLoop' },
      sections: [
        { heading: 'Decide how much checking it needs', text: ['A birthday message needs a quick read. A school fee deadline, a medicine, a contract or an investment needs proof from a proper source. The higher the cost of being wrong, the more you check.'] },
        { heading: 'A routine that works', text: ['Use these steps for anything that matters.'], list: ['Underline every name, number, date and quotation', 'Check each against an official website, a document or a qualified person', 'Open the links it gives and confirm they say what was claimed', 'Redo important sums with a calculator', 'Ask “What could be wrong in your answer?”, then still check yourself'] },
        { heading: 'Health, law and money', text: ['AI can help you understand terms and prepare questions. It should not be your doctor, lawyer or financial adviser. In an emergency, contact emergency services or go to a health facility.'] },
      ],
      mistakes: ['Asking the same AI “Are you sure?” and treating yes as proof', 'Forwarding claims to a group without checking', 'Using a quotation you cannot find anywhere else'],
      practice: ['Ask about an office or service in your town and verify the answer.', 'Find one claim online that looks AI-written and trace where it came from.'],
      remember: ['Check in proportion to the risk', 'A link is not proof until you open it', 'You own what you publish'],
    },
    {
      slug: 'safety',
      title: 'Privacy, scams and using AI responsibly',
      summary: 'Protect yourself and other people.',
      picture: { kind: 'compare', caption: 'Think before you paste.', left: ['Usually fine', 'A rough idea', 'Public product details', 'A message with names removed'], right: ['Keep out', 'Passwords and one-time codes', 'Bank and ID numbers', 'Other people’s private records'] },
      sections: [
        { heading: 'Your information', text: ['What you type is sent to a company’s computers. Check the app’s data settings, and follow your employer’s rules before using work material. If you would not hand it to a stranger, do not paste it.'] },
        { heading: 'AI scams', text: ['Criminals can copy a voice or make a fake video of someone you know. A message can sound exactly like a relative asking for urgent money.'], list: ['Stop when someone rushes you', 'Call the person back on a number you already had', 'Agree a family code word for emergencies', 'Be suspicious of videos of famous people promising free money'] },
        { heading: 'Treating others fairly', text: ['Do not make fake pictures, voices or statements of real people. Do not invent customer reviews. Label realistic AI content. At school or work, follow the rules about when AI help is allowed and say when you used it.'] },
      ],
      mistakes: ['Sharing a one-time code with anyone', 'Uploading a friend’s photo to edit it without asking', 'Submitting AI work where it is forbidden'],
      practice: ['Open your AI app’s privacy settings and read them.', 'Agree a code word with your family.'],
      remember: ['Private stays private', 'Verify urgent requests another way', 'Never deceive with someone’s face or voice'],
    },
  ],
}
