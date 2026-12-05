# inZOI Legacy Challenge Studio

A fan-made, unofficial web app to create legacy challenges for inZOI, export them as a printable PDF, and share them with the community.

It is a single static page (`index.html`), hosted on GitHub Pages. The Community tab (publish, like, open other players' challenges) uses a free [Supabase](https://supabase.com) project. Nobody needs an account: each browser gets an invisible anonymous identity, which is what lets it like a challenge once and update or remove what it published.

## Put the site online (GitHub Pages)

1. Push this folder to the repository.
2. On GitHub: **Settings > Pages > Build and deployment**, Source **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repository>/` after a minute or two.

Without step "Community" below, everything works except the Community tab, which says it is not available.

## Turn on the Community tab (Supabase, free)

1. Create a project on [supabase.com](https://supabase.com) (free plan).
2. **Authentication > Sign In / Providers**: turn on **Allow anonymous sign-ins**. Nothing else (no email, no Discord).
3. **SQL Editor > New query**: paste `supabase/schema.sql`, then **Run**.
4. **Project Settings > API**: copy the **Project URL** and the **anon public** key into `config.js`. Never use the `service_role` key.
5. Push `config.js`.

### What the database allows

- Anyone can read published challenges.
- A browser can publish up to 5 challenges a day, and update or remove only its own.
- One like per browser per challenge.
- A browser can report a challenge once; after 5 reports it is hidden. To moderate, open **Table Editor > challenges** and set `hidden` to true or false, or delete the row.
- Custom PNG stickers are not published (only the built-in ones), so nobody can upload images.

Clearing the browser data gives a new anonymous identity: the old one can no longer update its challenges. That is the price of having no account.

## For the mod

Published challenges are readable without any login through the Supabase REST API:

```
GET https://<project>.supabase.co/rest/v1/challenges?select=id,title,author,likes,data&hidden=eq.false&order=likes.desc&limit=20
apikey: <anon public key>
```

`data` is the same JSON as the **Copy challenge code** button: schema `zoi-legacy-challenge`, version 2. Built-in goals have `k: "b"`, a `type` and parameters the mod can track (`money`, `home`, `skill`, `career`, `ambition`, `children`, `marry`, `friends`, `city`); custom goals have `k: "c"` and plain text.

## Legal

inZOI Legacy Challenge Studio is a community fan project. It is not affiliated with, endorsed or sponsored by KRAFTON, Inc. or inZOI Studio. inZOI and its content are trademarks and property of KRAFTON, Inc.
