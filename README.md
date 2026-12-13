# NextGen Insurance Hub website

A responsive static website for NextGen Insurance Hub.

## Included
- Responsive desktop and mobile layout
- Health, term life, car and bike insurance service sections
- Responsive term life, health and motor premium calculator with WhatsApp quote summaries
- Free consultation request form
- Advisor profile and regulatory disclosure
- Direct WhatsApp chat links and click-to-call links
- FAQ section and basic SEO metadata
- Search-friendly page metadata, organization details, `robots.txt` and XML sitemap
- Supplied company logo crop in `assets/nextgen-shield.jpg`
- Vercel Speed Insights for real-user performance metrics

## Run locally
Open `index.html` in a browser. For local development, you can also run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Consultation form behaviour
The form asks for the visitor's name, insurance topic and optional notes. On submit, it opens WhatsApp (`+91 83109 03823`) with a pre-filled consultation request. The visitor reviews the message and presses Send; call timing is coordinated in chat.

This is a static website. It does not submit the form to or store it on a NextGen website server, and it does not confirm a calendar booking. Submitting the form opens WhatsApp with a pre-filled link that contains the entered details; WhatsApp may process the link when opened, and NextGen receives a message only if the visitor chooses to send it. The visitor's number may be visible according to their WhatsApp account settings.

## Premium calculator
The term-life, retail health and motor calculators use simplified indicative rate bands and do not provide insurer quotes. Individual life and health estimates use the [current GST exemption](https://financialservices.gov.in/exemption-gst-all-individual-life-insurance-and-health-insurance-policies); motor estimates apply an 18% GST assumption and use broad third-party premium ranges because engine capacity is not collected. The WhatsApp quote link is configured with `WHATSAPP_NUMBER` at the top of `script.js`.

## Performance metrics
The deployed site loads Vercel Speed Insights from `/_vercel/speed-insights/script.js` to measure real-user performance. Disclose this telemetry in the site's privacy notice as appropriate.

## Search visibility
The homepage declares the root `favicon.ico`, the square 512 x 512 `assets/favicon.png` site icon, and an Apple touch icon. Organization structured data and social sharing metadata use the company shield at `assets/nextgen-shield.png`, not the favicon. Google Search Console ownership is verified with the HTML meta tag in `index.html`; the sitemap has been submitted. Google may take days or weeks to refresh search results, and displaying a favicon is not guaranteed. Search ranking is not guaranteed; local results also depend on accurate business details and a verified Google Business Profile.

## Security
- The page and [`vercel.json`](./vercel.json) set a restrictive Content Security Policy. Google Analytics 4 is permitted through a hash-authorized inline setup, the Google Tag Manager script origin and the required analytics connection origins; other third-party resources remain restricted.
- Vercel sends HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` and a restrictive `Permissions-Policy`. HSTS is scoped to the deployed host; only add `includeSubDomains` if every subdomain is served over HTTPS.
- This is a static site: form validation runs in the visitor's browser, and submitted details are placed in a WhatsApp link. Do not request highly sensitive information through the form. Hosting, DNS, domain-account and deployment-access security must also be maintained.
- Enable multi-factor authentication on Vercel and the domain registrar, use unique passwords, and restrict deployment access. These controls are essential because a compromised hosting or domain account can replace the site regardless of its client-side protections.

## Before publishing
- Have the [privacy policy](./privacy-policy.html) and [terms and conditions](./terms.html) reviewed for the business's actual practices.
- Confirm all insurer/product wording and regulatory disclosures with an appropriately qualified legal or compliance professional before launch.
- Test the WhatsApp and call links on desktop and mobile.
