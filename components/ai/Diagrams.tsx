/** Original illustrations for /ai. They use the theme tokens, so they follow dark and light mode. */

function Frame({ label, caption, children }: { label: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <svg viewBox="0 0 360 220" role="img" aria-label={label} className="w-full h-auto" fontSize="13">
        {children}
      </svg>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  )
}

const box = { fill: 'var(--surface-hover)', stroke: 'var(--line-strong)' }
const hot = { fill: 'var(--accent-soft)', stroke: 'var(--accent)' }
const ink = { fill: 'var(--fg)' }
const soft = { fill: 'var(--muted)' }
const line = { stroke: 'var(--accent)', strokeWidth: 2, fill: 'none' }

function Box({ x, y, w, h, text, active }: { x: number; y: number; w: number; h: number; text: string; active?: boolean }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="10" style={active ? hot : box} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={ink}>{text}</text>
    </>
  )
}

export function NextWord() {
  return (
    <Frame label="An AI model guessing the next word of a sentence" caption="A chat AI writes by predicting what comes next, one small piece at a time.">
      <Box x={20} y={20} w={320} h={42} text="“Jollof rice is best served with …”" />
      <path d="M180 66 v24 m-6 -8 l6 8 l6 -8" style={line} />
      {[['chicken', 230, 100], ['plantain', 150, 134], ['snow', 14, 168]].map(([word, width, y]) => (
        <g key={word}>
          <rect x="110" y={y as number} width={width as number} height="24" rx="6" style={word === 'snow' ? box : hot} />
          <text x="100" y={(y as number) + 17} textAnchor="end" style={ink}>{word}</text>
        </g>
      ))}
      <text x="180" y="212" textAnchor="middle" style={soft}>longer bar = more likely (example only)</text>
    </Frame>
  )
}

export function ToolPicker() {
  return (
    <Frame label="Match the job to the kind of AI tool" caption="Pick the kind of tool by the job, then learn one tool of that kind well.">
      {[['Write or plan', 'Chat assistant'], ['Make a picture', 'Image generator'], ['Make a clip', 'Video generator'], ['Make a voice', 'Voice tool']].map(([job, tool], i) => (
        <g key={job}>
          <Box x={10} y={10 + i * 52} w={140} h={38} text={job} />
          <path d={`M156 ${29 + i * 52} h40 m-8 -6 l8 6 l-8 6`} style={line} />
          <Box x={202} y={10 + i * 52} w={148} h={38} text={tool} active />
        </g>
      ))}
    </Frame>
  )
}

export function PromptParts() {
  return (
    <Frame label="The four parts of a good prompt: role, task, details and format" caption="Four parts turn a vague request into a useful one.">
      {[['ROLE', 'You are a shop marketer.'], ['TASK', 'Write 3 WhatsApp status posts.'], ['DETAILS', 'Fresh catfish, Friday delivery.'], ['FORMAT', 'Under 30 words each.']].map(([tag, text], i) => (
        <g key={tag}>
          <rect x="10" y={8 + i * 53} width="340" height="44" rx="10" style={i === 1 ? hot : box} />
          <text x="24" y={35 + i * 53} fontWeight="700" style={{ fill: 'var(--accent)' }}>{tag}</text>
          <text x="104" y={35 + i * 53} style={ink}>{text}</text>
        </g>
      ))}
    </Frame>
  )
}

export function CheckLoop() {
  return (
    <Frame label="A loop: ask, read, check, then ask again" caption="Treat the first answer as a draft. Check it, then tell the AI what to fix.">
      <Box x={125} y={12} w={110} h={42} text="1. Ask" />
      <Box x={235} y={90} w={110} h={42} text="2. Read" />
      <Box x={125} y={168} w={110} h={42} text="3. Check" active />
      <Box x={15} y={90} w={110} h={42} text="4. Improve" />
      <path d="M237 33 Q290 40 290 86 M290 136 Q290 188 239 189 M121 189 Q70 188 70 136 M70 86 Q70 33 121 33" style={line} />
    </Frame>
  )
}

export function VideoPipeline() {
  return (
    <Frame label="Six steps of an AI video: idea, script, shot list, pictures, clips, edit" caption="Good AI videos are planned first and generated second.">
      {['Idea', 'Script', 'Shot list', 'Pictures', 'Clips', 'Edit'].map((step, i) => {
        const x = 10 + (i % 3) * 120
        const y = i < 3 ? 40 : 140
        return <Box key={step} x={x} y={y} w={100} h={48} text={`${i + 1}. ${step}`} active={i === 4} />
      })}
      <path d="M112 64 h14 M232 64 h14 M300 92 v20 H60 v24 M112 164 h14 M232 164 h14" style={line} />
    </Frame>
  )
}

export function Storyboard() {
  const shots = ['Hook', 'Problem', 'Product', 'Action']
  return (
    <Frame label="A four shot storyboard for a short advert" caption="Sketch one box per shot before spending any credits. Stick figures are enough.">
      {shots.map((name, i) => {
        const x = 14 + (i % 2) * 172
        const y = 8 + Math.floor(i / 2) * 108
        return (
          <g key={name}>
            <rect x={x} y={y} width="160" height="80" rx="8" style={i === 0 ? hot : box} />
            <circle cx={x + 40 + i * 22} cy={y + 30} r="10" style={{ fill: 'none', stroke: 'var(--fg)' }} />
            <path d={`M${x + 40 + i * 22} ${y + 40} v18 m-12 -10 h24 m-12 10 l-9 14 m9 -14 l9 14`} style={{ stroke: 'var(--fg)', fill: 'none' }} />
            <text x={x + 80} y={y + 96} textAnchor="middle" style={ink}>{`Shot ${i + 1}: ${name}`}</text>
          </g>
        )
      })}
    </Frame>
  )
}

export function ShotPrompt() {
  const parts = ['Camera', 'Subject', 'Action', 'Place', 'Style', 'Sound']
  return (
    <Frame label="A video prompt made of camera, subject, action, place, style and sound" caption="Describe one shot the way a director would.">
      <rect x="90" y="62" width="180" height="96" rx="12" style={hot} />
      <path d="M160 88 l52 22 l-52 22 z" style={{ fill: 'var(--accent)' }} />
      {parts.map((part, i) => {
        const x = 12 + (i % 3) * 118
        const y = i < 3 ? 10 : 176
        return <Box key={part} x={x} y={y} w={100} h={34} text={part} />
      })}
      <path d="M62 46 l50 14 M180 46 v14 M298 46 l-50 14 M62 174 l50 -14 M180 174 v-14 M298 174 l-50 -14" style={line} />
    </Frame>
  )
}

export function SameCharacter() {
  return (
    <Frame label="One reference picture reused across three shots keeps a character the same" caption="Make one reference picture, then attach it to every shot that needs that person or product.">
      <Box x={110} y={10} w={140} h={46} text="Reference picture" active />
      <path d="M180 58 v22 M60 100 v-20 h240 v20 M180 80 v20" style={line} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={14 + i * 120} y="102" width="92" height="92" rx="10" style={box} />
          <circle cx={60 + i * 120} cy="134" r="15" style={{ fill: 'var(--accent)' }} />
          <path d={`M${36 + i * 120} 182 q24 -44 48 0`} style={{ fill: 'var(--accent)' }} />
          <text x={60 + i * 120} y="212" textAnchor="middle" style={soft}>{`Shot ${i + 1}`}</text>
        </g>
      ))}
    </Frame>
  )
}
