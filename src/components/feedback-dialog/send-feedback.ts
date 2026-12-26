import * as Sentry from '@sentry/nextjs'

export async function sendFeedback(
    feedback: { name: string; email: string; message: string },
    onSubmit: () => void,
    onError: (message: string) => void,
) {
    if (!Sentry.isEnabled()) {
        return onError('Saran gagal dikirim. Silakan coba lagi nanti.')
    }

    try {
        Sentry.captureFeedback(feedback)

        if (!(await Sentry.flush(5000))) {
            return onError('Saran gagal dikirim. Silakan coba lagi nanti.')
        }

        onSubmit()
    } catch {
        onError('Saran gagal dikirim. Silakan coba lagi nanti.')
    }
}
