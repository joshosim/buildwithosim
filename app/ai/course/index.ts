import { DEEPER } from './deeper'
import { basics } from './basics'
import { prompting } from './prompting'
import { life } from './life'
import { work } from './work'

export const MODULES = [basics, prompting, life, work].map((module) => ({
  ...module,
  lessons: module.lessons.map((lesson) => ({ ...lesson, sections: [...lesson.sections, ...(DEEPER[lesson.slug] ?? [])] })),
}))
export const ALL_LESSONS = MODULES.flatMap((module) => module.lessons.map((lesson) => ({ ...lesson, module: module.title })))

export function readingMinutes(value: unknown): number {
  return Math.max(1, Math.round(JSON.stringify(value).split(/\s+/).length / 180))
}
