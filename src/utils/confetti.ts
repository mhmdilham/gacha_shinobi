import type confetti from 'canvas-confetti'

export const launchConfetti = async (options?: confetti.Options) => {
  try {
    const confettiModule = (await import('canvas-confetti')).default
    confettiModule(options)
  } catch (err) {
    console.error('Failed to launch confetti:', err)
  }
}
