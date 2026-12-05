# inZOI Legacy Challenge Studio

A fan-made, unofficial web app to create legacy challenges for inZOI, export them as a printable PDF, and share them with the community.

It is a single static page (`index.html`), hosted on GitHub Pages. The Community tab uses a free [Supabase](https://supabase.com) project.

- **Without an account**: create challenges, download PDFs, browse and open community challenges.
- **With an account** (sign in with Discord or Google, then choose a creator name): publish, like, report, and delete your own challenges.
- **Credits**: when someone opens a community challenge, changes it and publishes it, every creator it comes from is credited ("Based on the work of ..."). The database computes the credits itself, so the browser cannot remove them.

## Put the site online (GitHub Pages)

**Settings > Pages > Build and deployment**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. The site appears at `https://<user>.github.io/<repository>/`.

## Set up Supabase

Site address used below: `https://ashcodesinzoi.github.io/inzoi_legacy_challenge_studio/`.
Supabase callback used below: `https://bgbctaptxkhaufdcmzhe.supabase.co/auth/v1/callback`.

1. **SQL Editor > New query**: paste `supabase/schema.sql`, then **Run**. Run it again after each update of this file (it is safe to run twice).
2. **Authentication > URL Configuration**: **Site URL** = the site address; in **Redirect URLs** add the site address too.
3. **Authentication > Sign In / Providers**: leave **Allow anonymous sign-ins** off. Email can stay on, the site does not use it.
4. **Discord**: on [discord.com/developers/applications](https://discord.com/developers/applications), open an application (a new one, or the one of your bot), **OAuth2**: copy the **Client ID**, reset and copy the **Client Secret**, and add the Supabase callback in **Redirects**. In Supabase, **Sign In / Providers > Discord**: turn it on, paste the ID and the secret, save.
5. **Google**: on [console.cloud.google.com](https://console.cloud.google.com), create a project, then **APIs & Services > OAuth consent screen** (External, app name, your email; publish it), then **Credentials > Create credentials > OAuth client ID**, type **Web application**, **Authorized redirect URIs** = the Supabase callback. In Supabase, **Sign In / Providers > Google**: turn it on, paste the client ID and secret, save.
6. **Project Settings > API Keys**: the Project URL (`https://<id>.supabase.co`) and the **publishable** key go in `config.js`. Never the secret / service_role key.

## Report alerts in Discord

Each report is saved with its reason and details, and a challenge is hidden automatically after 5 reports. The database also posts each report in a Discord channel:

1. In Discord, on a private channel (for example `moderator-only`): **Edit Channel > Integrations > Webhooks > New Webhook**, then **Copy Webhook URL**.
2. In Supabase, **SQL Editor**, run once with your URL:
   ```sql
   select vault.create_secret('https://discord.com/api/webhooks/...', 'discord_webhook');
   ```
3. Report a challenge from the site to check it. If nothing comes: `select * from net._http_response order by created desc limit 5;`

To moderate: **Table Editor > challenges**, set `hidden` to true or false, or delete the row. Reports are in the `reports` table.

## What the database allows

- Anyone can read published challenges and creator names. Nothing else about an account is public.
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

More built-in goal types: `grade`, `graduate`, `club`, and the goal types of the mods turned on in `modsOn` (defined in `mods.js`: `hsl_*` High School Life, `fl_*` Family Life, `ro_*` Relationships Overhaul, `oc_*` ZoiWorks Organized Crime, `ls_*` ZoiWorks Love Stories). Each generation has `edu` (`high`, `major1`, `major2`, `major3`, `none`) and `club`.

## Game data

`gamedata.js` holds the real names of traits, characteristics, desired lives, ambitions, skills, careers (with their ranks), schools, majors and clubs, in English and French. It is generated from the inZOI ModKit by `tools/fetch_legacy_rows.py` and `tools/build_legacy_data.py` (in the AshCodes mods workspace). `mods.js` lists the mods with built-in content; ZoiWorks names come from their CurseForge pages.

## Legal

inZOI Legacy Challenge Studio is a community fan project. It is not affiliated with, endorsed or sponsored by KRAFTON, Inc. or inZOI Studio. inZOI and its content are trademarks and property of KRAFTON, Inc.
