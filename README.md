# inZOI Legacy Challenge Studio

A fan-made, unofficial web app to create legacy challenges for inZOI, export them as a printable PDF, and share them with the community.

It is a single static page (`index.html`), hosted on GitHub Pages. The Community tab uses a free [Supabase](https://supabase.com) project.

- **Without an account**: create challenges, download PDFs, browse and open community challenges.
- **With a free account** (a code sent by email, no password): publish, like, report, and delete your own challenges.
- **Credits**: when someone opens a community challenge, changes it and publishes it, every creator it comes from is credited ("Based on the work of ..."). The database computes the credits itself, so the browser cannot remove them.

## Put the site online (GitHub Pages)

**Settings > Pages > Build and deployment**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. The site appears at `https://<user>.github.io/<repository>/`.

## Set up Supabase

1. **SQL Editor > New query**: paste `supabase/schema.sql`, then **Run**. Run it again after each update of this file (it is safe to run twice).
2. **Authentication > Sign In / Providers**: **Email** on, **Allow anonymous sign-ins** off.
3. **Authentication > Emails > Templates**: in **Magic Link** and in **Confirm signup**, make the email show the code, for example:
   ```html
   <h2>Your Legacy Challenge Studio code</h2>
   <p>Enter this code on the site: <strong>{{ .Token }}</strong></p>
   <p>If you did not ask for it, ignore this email.</p>
   ```
4. **Authentication > Emails > SMTP Settings**: Supabase's built-in email only reaches the members of your Supabase team, so other players would never get their code. Add an SMTP server, for example Brevo (free, 300 emails a day): create a Brevo account, add and verify your sender address (**Senders, domains & dedicated IPs**), then in **SMTP & API > SMTP** copy the server (`smtp-relay.brevo.com`, port `587`), the login and an SMTP key into Supabase. In **Authentication > Rate Limits** you can then raise the number of emails per hour.
5. **Project Settings > API Keys**: put the Project URL (`https://<id>.supabase.co`) and the **publishable** key in `config.js`. Never the secret / service_role key.

## Report alerts by email

Each report is saved with its reason and details, and a challenge is hidden automatically after 5 reports. To also get an email for each report, the database sends one through the Brevo API:

1. In Brevo, **SMTP & API > API Keys**: create an API key.
2. In Supabase, **SQL Editor**, run once (with your own values):
   ```sql
   select vault.create_secret('xkeysib-...your key...', 'brevo_api_key');
   select vault.create_secret('you@example.com', 'alert_email');   -- where alerts go
   select vault.create_secret('you@example.com', 'alert_sender');  -- a sender verified in Brevo
   ```
3. Report a challenge from the site to check it. If no email comes, look at the table `net._http_response` in the SQL Editor (`select * from net._http_response order by created desc limit 5;`).

To moderate: **Table Editor > challenges**, set `hidden` to true or false, or delete the row. Reports are in the `reports` table.

## What the database allows

- Anyone can read published challenges and creator names. Emails are never public.
- Publishing, liking and reporting need an account with a creator name (unique, 2 to 30 characters).
- An account can publish up to 5 challenges a day, and update or delete only its own.
- One like and one report per account and challenge.
- Custom PNG stickers are not published (only the built-in ones), so nobody can upload images.
- Owner, author name, likes, reports and credits are set by the database, never by the browser.

## For the mod

Published challenges are readable without any login through the Supabase REST API:

```
GET https://<project>.supabase.co/rest/v1/challenges?select=id,title,author,credits,likes,data&hidden=eq.false&order=likes.desc&limit=20
apikey: <publishable key>
```

`data` is the same JSON as the **Copy challenge code** button: schema `zoi-legacy-challenge`, version 2. Built-in goals have `k: "b"`, a `type` and parameters the mod can track (`money`, `home`, `skill`, `career`, `ambition`, `children`, `marry`, `friends`, `city`); custom goals have `k: "c"` and plain text. `credits` lists the earlier creators (`name`, `title`).

## Legal

inZOI Legacy Challenge Studio is a community fan project. It is not affiliated with, endorsed or sponsored by KRAFTON, Inc. or inZOI Studio. inZOI and its content are trademarks and property of KRAFTON, Inc.
