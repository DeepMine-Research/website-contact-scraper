# Website Contact Scraper

## Switch from Contact Details Scraper in 10 seconds

**From $0.35/1K websites, all-in, $0 start, no login. 3x cheaper per site than the most used contact details scraper on Apify.** Change one Actor ID, then fill in the fields below:

```diff
- run = client.actor("vdrmota/contact-info-scraper").call(run_input=run_input)
+ run = client.actor("deepmine/website-contact-scraper").call(run_input=run_input)
```

<!-- price-sync: actor=deepmine/website-contact-scraper -->
| Price per 1,000 websites | This Actor | `vdrmota/contact-info-scraper` | Cheaper |
| --- | ---: | ---: | ---: |
| Free | **$0.59** | $2.00 | 3x |
| Starter | **$0.49** | $2.00 | 4x |
| Scale | **$0.42** | $1.50 | 3x |
| Business | **$0.35** | $1.05 | 3x |
| Start fee | **$0** | $0.001 per GB of memory | |

USD per 1,000 websites, Apify Store list prices checked December 24, 2026. The other Actor charges per page, so its column assumes one page a site, the least it can cost. The headline is the smallest gap of the four plans, rounded down. Its add-ons are left out. You need an Apify account and token to run it.

**Input mapping:** put the sites in `startUrls`, the page limit for each site in `maxPagesPerSite`, and turn social profiles on or off with `includeSocials`. You get one row per website. Sites that give no contact are free.

**Ready to import:** the [n8n workflow](n8n/workflow.json) and [MCP config](mcp/config.json) in this repo. More n8n, Make and MCP files are in [our templates](https://github.com/Preternix/apify-n8n-templates) and on [preternix.com](https://preternix.com/templates/).

Find public email addresses, phones, and social links published on websites. The examples call the hosted [Apify Actor](https://apify.com/deepmine/website-contact-scraper) and return its default dataset as JSON.

> **Running 100k+ rows a month?** Email [enterprise@preternix.com](mailto:enterprise@preternix.com) for a free 1,000-row side-by-side test and a Business plan cost projection.

## Copy-paste quickstart

Each snippet runs [Website Contact Scraper](https://apify.com/deepmine/website-contact-scraper) by its permanent Actor ID, `xuOQLyE0EpzsFnXdO`, which stays the same even if the Actor is renamed. `maxTotalChargeUsd` stops the run at $0.05, well above what this small test costs at the price above.

Copy your `APIFY_TOKEN` from the [Apify integrations settings](https://console.apify.com/settings/integrations) first.

**Python** (`pip install "apify-client>=2.5"`)

```python
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("xuOQLyE0EpzsFnXdO").call(  # Website Contact Scraper
    run_input={
        "startUrls": ["https://www.habitat.org"],
        "maxPagesPerSite": 5,
        "includeSocials": True,
    },
    max_total_charge_usd=Decimal("0.05"),
)
if not isinstance(run, dict):  # apify-client 3 returns an object
    run = {"defaultDatasetId": run.default_dataset_id}
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
```

**Node.js or TypeScript** (`npm install apify-client`, save as `quickstart.mjs` or `quickstart.mts`)

```typescript
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('xuOQLyE0EpzsFnXdO').call( // Website Contact Scraper
  {
    startUrls: ['https://www.habitat.org'],
    maxPagesPerSite: 5,
    includeSocials: true,
  },
  { maxTotalChargeUsd: 0.05 },
);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

**cURL** (waits for the run, then prints the dataset as JSON)

```bash
curl -sS -X POST "https://api.apify.com/v2/acts/xuOQLyE0EpzsFnXdO/run-sync-get-dataset-items?maxTotalChargeUsd=0.05" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"startUrls":["https://www.habitat.org"],"maxPagesPerSite":5,"includeSocials":true}'
```

**n8n** (copy the block, click the canvas, press Ctrl+V)

```json
{
  "nodes": [
    {
      "parameters": {
        "method": "POST",
        "url": "https://api.apify.com/v2/acts/xuOQLyE0EpzsFnXdO/run-sync-get-dataset-items?maxTotalChargeUsd=0.05",
        "authentication": "genericCredentialType",
        "genericAuthType": "httpBearerAuth",
        "sendBody": true,
        "specifyBody": "json",
        "jsonBody": "{\"startUrls\":[\"https://www.habitat.org\"],\"maxPagesPerSite\":5,\"includeSocials\":true}",
        "options": {
          "timeout": 310000
        }
      },
      "id": "3c4190b0-0910-544e-8bf5-82a18c29672a",
      "name": "Website Contact Scraper",
      "type": "n8n-nodes-base.httpRequest",
      "typeVersion": 4.2,
      "position": [
        0,
        0
      ]
    }
  ],
  "connections": {}
}
```

Open the node and create a **Bearer Auth** credential with your Apify token. Every result row becomes one n8n item.

**Make** (add the **HTTP** app, module **Make a request**)

| Setting | Value |
| --- | --- |
| URL | `https://api.apify.com/v2/acts/xuOQLyE0EpzsFnXdO/run-sync-get-dataset-items?maxTotalChargeUsd=0.05` |
| Method | `POST` |
| Header | Name `Authorization`, value `Bearer YOUR_APIFY_TOKEN` |
| Body type | `Raw`, content type `JSON (application/json)` |
| Request content | `{"startUrls":["https://www.habitat.org"],"maxPagesPerSite":5,"includeSocials":true}` |
| Parse response | `Yes` |
| Timeout | `300` |

Add an **Iterator** on `Data` to get one bundle per row. The n8n node and the Make module wait up to 5 minutes. For longer runs, start the run with `/runs` and read its dataset when it has finished.

**Claude, Cursor and other MCP clients** (sign in to Apify when asked)

```json
{
  "mcpServers": {
    "apify-website-contact-scraper": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=call-actor,deepmine/website-contact-scraper"
    }
  }
}
```

`call-actor` is the tool that accepts a spend cap, so ask your assistant to cap the run at $0.05.

Ready inputs in [examples/presets](examples/presets), each checked against the Actor's input schema on December 24, 2026:

- [`quickstart.json`](examples/presets/quickstart.json): the input above, one website, up to 5 pages.
- [`batch-websites.json`](examples/presets/batch-websites.json): three websites, up to 10 pages each.
- [`emails-and-phones-only.json`](examples/presets/emails-and-phones-only.json): one website, 3 pages, no social links.

The same ID is on the Actor's **API** tab in Apify Console. The name `deepmine/website-contact-scraper` works too (`deepmine~website-contact-scraper` in REST URLs).

## Quick start

Set `APIFY_TOKEN` in your shell using your [Apify integrations settings](https://console.apify.com/settings/integrations). Run one example from the repository root. Each live invocation starts a separate run and may incur charges.

| Client | Install | Run |
| --- | --- | --- |
| [Python 3.11+](examples/python/run.py) | `python3 -m pip install 'apify-client>=2.5,<4'` | `python3 examples/python/run.py` |
| [Node.js 20+](examples/node/run.mjs) | `npm install --no-save --package-lock=false apify-client@2` | `node examples/node/run.mjs` |
| [curl 7.55+ and Bash](examples/curl/run.sh) | Use the system curl and Bash | `bash examples/curl/run.sh` |

Use `--dry-run` to print the input without installing the SDK, setting a token, or starting a run. To use your own input, pass its JSON file path as an argument. The SDK examples wait for the run to finish. For runs that could take more than five minutes, use an SDK or the [asynchronous runs API](https://docs.apify.com/api/v2/act-runs-post) instead of the synchronous HTTP request.

## Example input

Read up to five public pages from one site and include links to social profiles. See the [Actor input form](https://apify.com/deepmine/website-contact-scraper/input-schema) for more options.

```json
{
  "startUrls": [
    "https://www.habitat.org"
  ],
  "maxPagesPerSite": 5,
  "includeSocials": true
}
```

## Output fields

Selected dataset fields. Availability varies by record and input settings.

| Field | Meaning |
| --- | --- |
| `domain` | Website domain |
| `emails` | Public email addresses found on the site |
| `phones` | Phone numbers found on the site |
| `contactPageUrl` | A contact page found on the site |
| `linkedin` | LinkedIn link when found |
| `pagesRead` | Number of pages read |
| `websiteStatus` | Status of the homepage lookup |

## Pricing

USD per 1,000 events, checked December 24, 2026. Your Apify plan sets the price. Check [current pricing](https://apify.com/deepmine/website-contact-scraper/pricing) before running at scale.

| Event | Free | Starter | Scale | Business | Platinum | Diamond | When charged |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Website with contacts | $0.59 | $0.49 | $0.42 | $0.35 | $0.35 | $0.35 | One website in your dataset with its emails, phones and social profiles. Charged once per website per run. A website that gave no contact, or couldn't be read, is free. |

## SDK examples

The [Python](examples/python/run.py) and [Node.js](examples/node/run.mjs) scripts load [the example JSON](examples/input.json) and read the token from `APIFY_TOKEN`. These are the functions they use to start a run and read its dataset.

**Python**

```python
def run_actor(payload, token):
    from apify_client import ApifyClient

    client = ApifyClient(token=token)
    run = client.actor("deepmine/website-contact-scraper").call(run_input=payload)
    # apify-client 3 returns the run as an object, older versions as a dict
    if run is not None and not isinstance(run, dict):
        run = {"status": run.status, "defaultDatasetId": run.default_dataset_id}
    if not run or run["status"] != "SUCCEEDED" or not run["defaultDatasetId"]:
        raise RuntimeError("Actor run did not succeed; check Apify Console.")
    return list(client.dataset(run["defaultDatasetId"]).iterate_items())
```

**Node.js**

```javascript
export async function runActor(payload, token) {
  const { ApifyClient } = await import('apify-client');
  const client = new ApifyClient({ token });
  const run = await client.actor("deepmine/website-contact-scraper").call(payload);
  if (run?.status !== 'SUCCEEDED' || !run.defaultDatasetId) {
    throw new Error('Actor run did not succeed; check Apify Console.');
  }
  const dataset = client.dataset(run.defaultDatasetId);
  const records = [];
  for (let offset = 0; ; ) {
    const { items, total } = await dataset.listItems({ offset, limit: 1000 });
    records.push(...items);
    offset += items.length;
    if (items.length === 0 || offset >= total) return records;
  }
}
```

## MCP

Merge [mcp/config.json](mcp/config.json) into your MCP client configuration and replace `YOUR_APIFY_TOKEN` in your local copy. The [Apify MCP server](https://docs.apify.com/mcp) runs via `npx` with Node.js 22 or later.

```json
{
  "mcpServers": {
    "website-contact-scraper": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server@0.23.0",
        "--tools",
        "deepmine/website-contact-scraper",
        "--no-telemetry-enabled"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Example prompt: Check habitat.org and return only the public contact details and contact page found on the site.

## n8n

Import [n8n/workflow.json](n8n/workflow.json). In **Run Actor**, select a Header Auth credential with header name `Authorization` and value `Bearer YOUR_APIFY_TOKEN`, using your own token. Start the manual trigger to run the HTTP Request node and read the dataset.

## FAQ

**Can I omit social links?**  
Yes. Set `includeSocials` to `false` to focus on email and phone results.

**Can I preview the input without a run?**  
Yes. Append `--dry-run` to any command in the quick start.

The example code is available under the [MIT License](LICENSE).
