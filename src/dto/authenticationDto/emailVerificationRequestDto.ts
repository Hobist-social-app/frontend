import type { Immutable } from '@/types/immutable'

export type EmailVerificationRequestDto = Immutable<{
  token: string
}>
