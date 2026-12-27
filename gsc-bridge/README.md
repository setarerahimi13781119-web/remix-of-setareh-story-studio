# Private Google Search Console bridge

This is a separate, minimal Vercel serverless utility. It does not change the public portfolio pages.

## Vercel environment variables

Set these for Production (and Preview only if needed):

- `APP_URL`: the exact HTTPS deployment origin, e.g. `https://your-gsc-bridge.vercel.app`
- `GOOGLE_CLIENT_ID`: OAuth Web client ID
- `GOOGLE_CLIENT_SECRET`: OAuth Web client secret
- `GSC_ALLOWED_EMAIL`: the one Google account allowed to administer this tool
- `GSC_COOKIE_SECRET`: random secret, at least 32 characters
- `GSC_SITE_URL`: verified Search Console property, default `https://setareh-portfolio.vercel.app/`

Never commit secrets to GitHub or paste them into chat.

## Google Cloud setup

1. Create a Google Cloud project and enable the Google Search Console API.
2. Configure the OAuth consent screen with app name, support email, developer email, and scopes `openid`, `email`, and `https://www.googleapis.com/auth/webmasters`.
3. Keep the app in Testing and add the administrator Google account as a test user.
4. Create an OAuth client ID of type Web application.
5. Add this exact redirect URI: `APP_URL/api/callback`.
6. Add the client ID and secret to Vercel environment variables, plus the allowlisted Google email and a random cookie secret.

## Use

Open the deployed app, select **Connect Google account**, approve the Google consent screen, then use the separate buttons to submit the sitemap and inspect URLs.

The app encrypts the refresh token in an HttpOnly Secure cookie. It does not expose tokens to browser JavaScript. Only the allowlisted Google account can connect. The official Search Console API can submit sitemaps and inspect indexed URL status; it does not provide Request Indexing for ordinary portfolio URLs.
