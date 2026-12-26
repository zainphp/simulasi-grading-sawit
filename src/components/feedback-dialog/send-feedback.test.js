import { expect, mock, test } from 'bun:test'

const captureFeedback = mock()
const flush = mock()

mock.module('@sentry/nextjs', () => ({
    isEnabled: () => true,
    captureFeedback,
    flush,
}))

const { sendFeedback } = await import('./send-feedback.ts')

test('reports success only after Sentry flush succeeds', async () => {
    const onSubmit = mock()
    const onError = mock()
    flush.mockResolvedValueOnce(false).mockResolvedValueOnce(true)

    await sendFeedback(
        { name: '', email: '', message: 'A valid suggestion' },
        onSubmit,
        onError,
    )
    expect(onSubmit).not.toHaveBeenCalled()
    expect(onError).toHaveBeenCalledTimes(1)

    await sendFeedback(
        { name: '', email: '', message: 'A valid suggestion' },
        onSubmit,
        onError,
    )
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onError).toHaveBeenCalledTimes(1)
})
