export type Picture =
  | { kind: 'flow'; caption: string; steps: string[] }
  | { kind: 'compare'; caption: string; left: [string, ...string[]]; right: [string, ...string[]] }
  | { kind: 'grid'; caption: string; items: [string, string][] }
  | { kind: 'diagram'; name: 'NextWord' | 'ToolPicker' | 'PromptParts' | 'CheckLoop' }

export type Lesson = {
  slug: string
  title: string
  summary: string
  picture: Picture
  sections: { heading: string; text: string[]; list?: string[] }[]
  prompts?: { label: string; text: string }[]
  mistakes: string[]
  practice: string[]
  remember: string[]
}

export type Module = { title: string; intro: string; lessons: Lesson[] }
