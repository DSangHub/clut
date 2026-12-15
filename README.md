# CLUT — Write · Translate · Copy

CLUT provides text translation, browser voice dictation, and copy-to-clipboard. Supported languages: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, Hindi, Indonesian, Urdu and Punjabi.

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

Voice input uses browser SpeechRecognition where supported, not Google Cloud or OpenAI speech APIs. The automatic source option applies to text translation; voice recognition uses the selected source language or the browser locale.
