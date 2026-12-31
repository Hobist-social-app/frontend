import type { Immutable } from '@/types/immutable'

export type PasswordResetConfirmationDto = Immutable<{
  token: string
  newPassword: string
}>
