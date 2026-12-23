import type { Module } from './types'

export const basics: Module = {
  title: 'Understand AI',
  intro: 'What it is, how it works, and which tools exist. Start here.',
  lessons: [
    {
      slug: 'what-is-ai',
      title: 'What AI really is',
      summary: 'AI in everyday words, where you already meet it, and what it cannot do.',
      picture: {
        kind: 'compare',
        caption: 'The main difference between a normal program and an AI system.',
        left: ['Normal software', 'A person writes every rule', 'Same input, same result', 'A calculator or a payroll sheet'],
        right: ['AI system', 'Learns patterns from many examples', 'Answers can differ each time', 'A chat assistant or a face unlock'],
      },
      sections: [
        {
          heading: 'A simple way to think about it',
          text: [
            'Artificial intelligence, or AI, is software that does things we normally connect with human thinking: understanding a sentence, recognising a face, writing a letter, drawing a picture.',
            'Think of how a child learns what a goat is. Nobody gives the child a rulebook. The child sees many goats and soon knows one, even a goat of a new colour. Most modern AI learns in a similar way, from a very large number of examples. The difference is that AI does not live in the world the way the child does. It only knows what was in its examples and what you tell it.',
          ],
        },
        {
          heading: 'You already use it',
          text: ['AI was part of daily life before chat tools became popular.'],
          list: [
            'Your phone keyboard suggesting the next word',
            'Face or fingerprint unlock',
            'TikTok, YouTube and Facebook choosing what to show you next',
            'Your email sending suspicious messages to spam',
            'Maps estimating how long a trip will take',
          ],
        },
        {
          heading: 'What “generative AI” means',
          text: [
            'Older AI mostly sorts and predicts: is this spam, which video will you watch. Generative AI creates something new: text, pictures, voice, music, video or computer code. ChatGPT, Gemini and Claude are examples. This course is mostly about using generative AI well.',
          ],
        },
        {
          heading: 'What it cannot do',
          text: ['AI can sound like a person, but that does not make it one.'],
          list: [
            'It does not know your shop, your customers or your family unless you tell it',
            'It can state false things with complete confidence',
            'It cannot take responsibility for a decision. You do',
            'It does not replace practice. If it writes everything for you, you do not learn to write',
          ],
        },
      ],
      mistakes: ['Believing something is true because it was written smoothly', 'Thinking AI is only for programmers', 'Waiting to understand all the theory before trying a tool'],
      practice: ['Write down five places you met AI this week.', 'Ask a chat assistant: “Explain AI to me using examples from a market in Nigeria.”', 'Ask it one question about your own street and see what it gets wrong.'],
      remember: ['AI learns patterns from examples', 'Generative AI creates new text, pictures, sound and video', 'You remain responsible for what you do with the answer'],
    },
    {
      slug: 'how-ai-learns',
      title: 'How AI learns and why it makes mistakes',
      summary: 'Training, prediction, made-up answers, old information and bias.',
      picture: { kind: 'diagram', name: 'NextWord' },
      sections: [
        {
          heading: 'Stage one: training',
          text: [
            'Before you ever use a chat assistant, its makers train it on a huge collection of writing. During training the system repeatedly guesses a missing next piece of text, checks the real answer, and adjusts itself. After an enormous number of rounds it becomes very good at continuing text in a sensible way. People then give it further training so that it follows instructions and behaves helpfully.',
          ],
        },
        {
          heading: 'Stage two: answering you',
          text: [
            'When you type a question, the assistant builds a reply one small piece at a time, each piece chosen from what is likely to fit. It is not opening a book and copying a page. This is why the same question can get two different answers.',
          ],
        },
        {
          heading: 'Why it makes things up',
          text: [
            'When the assistant lacks a fact, the most natural-sounding continuation can still look like a fact: a book that does not exist, a wrong date, an invented quotation. People call this a hallucination. It happens more with small details, local information and exact numbers.',
          ],
        },
        {
          heading: 'Old information and bias',
          text: [
            'Training stops on a certain date, so an assistant may not know recent events unless it can search the web. It also picks up the slants in its examples. If most writing about a topic comes from one part of the world, the answer may assume that part of the world. Say where you are and who you are writing for.',
          ],
        },
      ],
      mistakes: ['Asking for sources and not opening them', 'Assuming the assistant knows today’s prices or exchange rate', 'Accepting advice that fits another country but not yours'],
      practice: ['Ask for three books on a topic, then search whether each one exists.', 'Ask the same question twice in two new chats and compare.'],
      remember: ['It predicts what fits, which is not the same as checking what is true', 'Exact facts need checking', 'Tell it your location and situation'],
    },
    {
      slug: 'ai-tools',
      title: 'The AI tool map',
      summary: 'The kinds of tools, what each is for, and how to choose without wasting money.',
      picture: { kind: 'diagram', name: 'ToolPicker' },
      sections: [
        {
          heading: 'Choose by the job',
          text: ['There are thousands of AI apps, but most fall into a few families. The names below are examples, not the only choices.'],
          list: [
            'Chat assistants (ChatGPT, Gemini, Claude): writing, planning, explaining, questions',
            'Research helpers (NotebookLM, Perplexity): working from documents or web sources',
            'Design and images (Canva, image tools inside chat assistants): flyers, posts, product pictures',
            'Voice (ElevenLabs and similar): turning a script into speech',
            'Video (Google Flow and similar): short clips from text or pictures',
            'Automation (Zapier, Make, n8n): passing work from one app to another',
          ],
        },
        {
          heading: 'Free or paid?',
          text: [
            'Start free. Free plans usually limit how much you can do each day. Pay only when a limit stops work that is already earning or saving you something. A simple test: if the tool will not save you more than it costs this month, wait.',
          ],
        },
        {
          heading: 'Check before you sign up',
          text: ['Use official apps and websites. Look at the spelling of the web address. Fake apps that copy popular AI names exist to steal money and passwords. Read what the tool says it does with your files.'],
        },
      ],
      mistakes: ['Downloading every new app you see', 'Paying for a yearly plan before using the free one', 'Entering card details on a site you reached through a random link'],
      practice: ['List three tasks that take you the most time.', 'Match each to one tool family above.', 'Try one tool for one of those tasks.'],
      remember: ['One good chat assistant covers most beginners', 'Start free', 'Use official sources'],
    },
    {
      slug: 'first-conversation',
      title: 'Your first real conversation with AI',
      summary: 'Set up, ask, follow up and keep what is useful.',
      picture: { kind: 'flow', caption: 'A conversation, not a single question.', steps: ['Open an official app', 'Say what you need', 'Read carefully', 'Ask for changes', 'Save the good result'] },
      sections: [
        {
          heading: 'Getting started',
          text: ['Install one assistant from your phone’s official app store, or open its website. Create an account with a strong password that you do not use elsewhere. Start a new chat and type the way you would explain something to a helpful colleague.'],
        },
        {
          heading: 'The follow-up is where the value is',
          text: ['Your first reply is a starting point. Keep going in the same chat.'],
          list: ['“Make it shorter.”', '“Explain the second point with an example.”', '“I did not understand. Use simpler English.”', '“Give me three other options.”', '“What did you assume about me?”'],
        },
        {
          heading: 'Voice, photos and files',
          text: ['Many assistants let you speak instead of typing, or attach a photo or document. You could photograph a handwritten list and ask for a neat table. Check the result against the original, and do not upload private documents.'],
        },
        {
          heading: 'When to start a new chat',
          text: ['Start a new chat for a new subject. Old details in a long chat can confuse new answers.'],
        },
      ],
      mistakes: ['Giving up after one weak answer', 'Mixing five subjects in one chat', 'Typing two words and expecting the tool to read your mind'],
      practice: ['Ask for help planning tomorrow.', 'Change the answer three times using follow-ups.', 'Copy the final plan into your notes.'],
      remember: ['Talk to it like a colleague', 'Ask for changes', 'New subject, new chat'],
    },
  ],
}
