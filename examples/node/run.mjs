#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_INPUT = new URL('../input.json', import.meta.url);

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

async function main(args) {
  const usage = 'Usage: node examples/node/run.mjs [--dry-run] [input.json]';
  if (args[0] === '--help' && args.length === 1) {
    console.log(usage);
    return;
  }
  const dryRun = args[0] === '--dry-run';
  const paths = dryRun ? args.slice(1) : args;
  if (paths.length > 1 || paths[0]?.startsWith('-')) throw new Error(usage);
  const payload = JSON.parse(await readFile(paths[0] ?? DEFAULT_INPUT, 'utf8'));
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Actor input must be a JSON object');
  }
  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  const token = process.env.APIFY_TOKEN;
  if (!token) throw new Error('Set APIFY_TOKEN to run the Actor');
  console.log(JSON.stringify(await runActor(payload, token), null, 2));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(error => {
    const message = error.code === 'ERR_MODULE_NOT_FOUND'
      ? 'Install the Apify JavaScript SDK using the README instructions.'
      : 'Check your arguments, input file, and Apify Console. Use --help for usage.';
    console.error(message);
    process.exitCode = 1;
  });
}
