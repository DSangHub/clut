# CLUT — Write · Translate · Copy

CLUT provides text translation, OpenAI voice dictation and AI-generated read-aloud playback, and copy-to-clipboard. Supported languages: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, Hindi, Indonesian, Urdu and Punjabi.

## Production deployment

Deploy `main` to the existing Vercel project `county-count/clut`. Set the **server-side** environment variable `OPENAI_API_KEY` in Production using the dedicated CLUT OpenAI project key. Never commit that credential or expose it in browser code. Redeploy after changing the key.

The `POST /api/translate` endpoint uses the OpenAI Responses API. The default model is `gpt-6-luna`; optionally set `OPENAI_TRANSLATION_MODEL` to a supported compatible model. Requests use `store: false`. Google Cloud APIs, credentials, and OIDC federation are no longer required by the translation code.

The endpoint accepts up to 10,000 characters per request. Configure appropriate Vercel Firewall rate limits and OpenAI project usage alerts before promoting the service publicly; API requests incur usage charges.

## Verification

1. Confirm the latest GitHub main deployment is Ready.
2. Translate "Hello, how are you today?" into Indonesian, Urdu, Hindi and Punjabi.
3. Check the Copy buttons and right-to-left Urdu output.
4. Test Speak with microphone permission.
5. If translation fails, inspect Vercel function logs for /api/translate and verify the OpenAI key, model access and billing.

Voice input records up to 30 seconds with browser MediaRecorder, then sends the audio to `/api/transcribe` for transcription with `gpt-transcribe`. The microphone requires HTTPS and user permission. Listen sends up to 600 characters of translated text to `/api/speak`, which uses `gpt-realtime-2.1-mini` and returns WAV audio. The interface labels the voice as AI-generated. Both endpoints use the existing server-side `OPENAI_API_KEY`; they do not require Google Cloud. Voice quality and recognition can vary by language. Test both endpoints in production with the project's model permissions. Apply abuse/rate limits to `/api/translate`, `/api/transcribe` and `/api/speak`.
