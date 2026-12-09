// Copy for the About page.

import { APP_NAME } from '@/core/constants/app'
import team from '../data/team.json'

export interface TeamMember {
  name: string
  initials: string
  /** What they work on, e.g. "Model and dataset". Shown under the name when set. */
  role?: string
  /** Profile links (GitHub, LinkedIn...). Shown under the role when set. */
  links?: { label: string; href: string }[]
  /** The supervisor's card is drawn in the primary colour. */
  supervisor?: boolean
}

/** Everyone on the About page, in the order shown. The order comes from `data/team.json`: edit it there. */
export const TEAM: TeamMember[] = team

export const SUPERVISOR = TEAM.find((member) => member.supervisor)!

export const ACKNOWLEDGEMENTS = [
  {
    title: SUPERVISOR.name,
    text: 'For supervising the project and guiding us throughout.',
  },
  {
    title: 'Professional interpreters',
    text: 'For signing with us and verifying the dataset, so every sentence matches its Urdu meaning.',
  },
  {
    title: 'Our signers',
    text: 'For signing the sentences in our dataset and agreeing to have their recordings used for this project.',
  },
  {
    title: 'NUST H-12, Islamabad',
    text: `For supporting ${APP_NAME} as our final year project.`,
  },
]
