"""Runs each snippet through a model once and saves its hidden states.

For every layer, two summaries of the snippet are kept:
  mean: the average over all tokens of the snippet
  last: the state at the last token

Usage: python probe/extract.py <model-name-or-path> <short-name>
Output: probe/cache/<short-name>.npz
"""
import json
import os
import sys
import time

import numpy as np
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

HERE = os.path.dirname(os.path.abspath(__file__))


def main(model_id, name):
    rows = [json.loads(l) for l in open(os.path.join(HERE, "data", "comments.jsonl"))]
    device = "mps" if torch.backends.mps.is_available() else "cpu"
    tok = AutoTokenizer.from_pretrained(model_id)
    model = AutoModelForCausalLM.from_pretrained(model_id, torch_dtype=torch.float32).to(device).eval()
    means, lasts = [], []
    t0 = time.time()
    with torch.no_grad():
        for r in rows:
            ids = tok(r["snippet"], return_tensors="pt").to(device)
            out = model(**ids, output_hidden_states=True)
            hs = torch.stack(out.hidden_states)[:, 0]  # layers x tokens x dim
            means.append(hs.mean(dim=1).float().cpu().numpy())
            lasts.append(hs[:, -1].float().cpu().numpy())
    means = np.stack(means, axis=1)  # layers x N x dim
    lasts = np.stack(lasts, axis=1)
    os.makedirs(os.path.join(HERE, "cache"), exist_ok=True)
    out = os.path.join(HERE, "cache", f"{name}.npz")
    np.savez_compressed(out, mean=means.astype(np.float16), last=lasts.astype(np.float16),
                        ids=np.array([r["id"] for r in rows]))
    print(f"{name}: {len(rows)} snippets, {means.shape[0]} layers, dim {means.shape[2]}, "
          f"{time.time() - t0:.0f}s on {device} -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
