#!/usr/bin/env python3
"""Run the hosted Actor and print its dataset as JSON."""
import argparse
import json
import os
from pathlib import Path

DEFAULT_INPUT = Path(__file__).resolve().parents[1] / "input.json"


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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="Print the input without calling Apify")
    parser.add_argument("input", type=Path, nargs="?", default=DEFAULT_INPUT)
    args = parser.parse_args()
    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        if not isinstance(payload, dict):
            raise ValueError("Actor input must be a JSON object")
        if args.dry_run:
            print(json.dumps(payload, indent=2, allow_nan=False))
            return
        token = os.environ.get("APIFY_TOKEN")
        if not token:
            parser.error("Set APIFY_TOKEN to run the Actor")
        print(json.dumps(run_actor(payload, token), indent=2, ensure_ascii=False))
    except ModuleNotFoundError:
        parser.exit(1, "Install the Apify Python SDK using the README instructions.\n")
    except Exception as error:
        parser.exit(1, f"Run failed ({type(error).__name__}); check your input and Apify Console.\n")


if __name__ == "__main__":
    main()
