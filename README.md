<p align="center">
  <a href="https://outlap.lol">
    <img src="src/lib/assets/wordmark.svg" alt="Outlap" height="56">
  </a>
</p>

[Outlap](https://outlap.lol) shows upcoming motorsport sessions in your local
time zone, with series filters, country-specific viewing guides and Apple
Calendar subscriptions that stay up to date. Built with SvelteKit and TypeScript.

## Development

```bash
pnpm install
pnpm dev
```

```bash
pnpm check
pnpm test
pnpm build
```

## Schedule data

The [snapshot workflow](.github/workflows/snapshot.yml) fetches schedules hourly
and publishes `schedule.json` to the `data` branch for production. Failed sources
retain their last good data. Local development reuses the same GitHub snapshot,
fetching providers directly only for newly added series absent from that snapshot.
Series listed in the snapshot's source statuses count as present even when their
calendar is empty or their latest refresh failed. Dev rechecks the snapshot hourly;
if GitHub is unavailable, it keeps the in-memory schedule rather than scraping all
providers.

See [source adapters](src/lib/server/sources) for data providers. Session end
times are estimated when unpublished. Local times are converted with the venue's
time zone ([zones.ts](src/lib/server/zones.ts)); timetables published only as PDFs
(TCR World Tour, Euroformula, GT World Challenge America, MXGP) are read with `unpdf`,
which only the scraper loads. Events without a published timetable stay all-day;
previous years' times are never used as estimates. Until a source publishes a season, its
announced calendar is read from the Wikipedia season article as all-day race
days, and replaced by the official timetable once it appears.

## API

A free, read-only JSON API serves the schedule at `/api/v1` (events, series and
source status), documented at [outlap.lol/api](https://outlap.lol/api) with an
[OpenAPI description](https://outlap.lol/api/v1/openapi.json). Responses are
mapped to public types in [api.ts](src/lib/server/api.ts) rather than exposing
the snapshot directly; keep that file, [openapi.ts](src/lib/server/openapi.ts)
and the [docs page](src/routes/api/+page.svelte) in agreement, and treat removing
or changing a field as a breaking change that needs `/api/v2`. The older
`/api/events` returns the raw snapshot and is deprecated.

## Viewing guides

Expand a race to see where to watch it in your country: TV channels,
subscriptions and free streams. The country is detected from your connection
and can be changed in the panel. Availability and geoblocking depend on country,
series and round. Curated options include official guide links and checked dates;
uncertain coverage is labelled explicitly. See [viewing data and sources](docs/watching.md).

## Credits

Logos, track outlines and photos belong to their respective creators and are
used under their applicable terms. See [photo credits](src/lib/server/photos.json)
and [track credits](static/tracks/README.md).

## License

Source code is licensed under the [MIT License](LICENSE). Third-party assets
remain subject to their respective licenses and terms listed above.
