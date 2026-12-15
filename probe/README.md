# Probe: does a code model's hidden state tell an ambiguous comment from a precise one?

In the main experiment, the model's notes often said a phrase could mean two things, but its tests did not show it. This follow-up asks a narrower question about a model's internals: when a small code model reads a doc comment, can a simple linear classifier tell from its hidden states whether the comment allows two readings?

## Setup

- **Data.** 240 short doc comments written for this probe, in 24 families. A family is one kind of phrase with two readings, for example "valid until its expiry date" (is the expiry day itself included?) or "merges blocks that overlap or touch". Each family has five variants with different nouns and numbers. Each variant comes in two versions with three sentences each:
  - *ambiguous*: the phrase plus two neutral sentences;
  - *precise*: the phrase, a sentence that settles it (half one reading, half the other), and the same neutral sentence.
  The two versions have similar lengths, so length alone gives little away. Each comment is followed by a TypeScript function signature, as in real code.
- **Models.** Qwen2.5-Coder-0.5B (base) and Qwen2.5-Coder-0.5B-Instruct, 24 layers each. Each snippet is run through the model once. For every layer, two summaries are saved: the average over all tokens, and the state at the last token.
- **Probe.** Standardized features and logistic regression (scikit-learn, C = 0.1), one probe per layer.
- **Test.** Leave one family out: train on 23 families, test on the 24th, which the probe has never seen; repeat for all 24. Words that belong to one family cannot help on another.
- **Chosen in advance.** The headline number is the middle layer (12), fixed before looking at results. The best layer is also shown, but picking it after seeing the results makes it look better than it is.
- **Uncertainty.** 95% intervals from resampling the 24 families 10,000 times.

## Baselines and controls

| what | accuracy |
|---|---|
| always the same answer | 0.50 |
| comment length (number of words) | 0.62 |
| words of the comment (TF-IDF of words and word pairs, logistic regression) | 0.68 |
| probe on layer 0 (the token embeddings, before any attention layer), base / instruct | 0.72 / 0.75 |
| probe at the middle layer, trained on labels shuffled within each family (two models, two summaries) | 0.43 to 0.53 |

## Results

Average over all tokens:

| model | middle layer (12) | 95% interval | best layer |
|---|---|---|---|
| base | **0.78** | 0.70 to 0.86 | 0.83 (layer 18) |
| instruct | **0.82** | 0.75 to 0.90 | 0.85 (layer 18) |

- **The middle layer beats the word baseline** on families it has never seen: by 0.10 for the base model (interval 0.01 to 0.20) and 0.15 for the instruct model (0.05 to 0.24).
- **Most of the signal is already in the words.** The token embeddings alone (layer 0) reach 0.72 and 0.75. The middle layer adds 0.06 to 0.08; for the base model the interval of that gain touches zero (0.00 to 0.13), for the instruct model it does not (0.01 to 0.15).
- **The last token carries little of it** (0.57 and 0.59 at the middle layer). The last token is the end of the function signature, after the comment.
- **No family is below chance** at the middle layer; 8 (base) and 9 (instruct) of the 24 families are classified perfectly.
- Base and instruct are close; the difference between them is within the intervals.

Full numbers, including the accuracy at every layer: [results.json](results.json).

## What this does and does not show

- A small code model's hidden states hold a signal of whether a comment allows two readings, and a linear probe can read it on new kinds of phrases better than a word-based classifier can. A probe like this is cheap: it needs one forward pass and no generated text, so it could flag comments for review before tests are written.
- It does not show that the model "knows" a comment is ambiguous, or that it uses this signal when it writes code or tests. A probe shows that the information can be read out, not that the model uses it.
- The comments were written for this probe; real comments are longer and messier. 240 comments is small, and the intervals are wide.
- The settling sentences often use words such as "exactly", "counts" or "itself" that the ambiguous versions rarely use. Leaving whole families out limits this, but some of what the probe reads may still be wording rather than meaning; the layer-0 result shows how much.
- Only 0.5B models were tested.

## Run it

Needs Python 3.9+ and about 2 GB of disk for the two models.

```
python3 -m venv probe/.venv
probe/.venv/bin/pip install -r probe/requirements.txt   # torch, transformers, scikit-learn, numpy
probe/.venv/bin/python probe/make_data.py                  # writes probe/data/comments.jsonl
probe/.venv/bin/python probe/extract.py Qwen/Qwen2.5-Coder-0.5B base
probe/.venv/bin/python probe/extract.py Qwen/Qwen2.5-Coder-0.5B-Instruct instruct
probe/.venv/bin/python probe/probe.py base instruct        # writes probe/results.json
```

`extract.py` takes a Hugging Face model name or a local folder. It uses the Apple GPU (MPS) if there is one, otherwise the CPU; on an M-series laptop each model takes under a minute.

## Files

| path | what |
|---|---|
| `make_data.py` | the 24 families and how each comment is built |
| `data/comments.jsonl` | the 240 comments and snippets, with labels |
| `extract.py` | runs a model and saves the hidden states (to `cache/`, not in git) |
| `probe.py` | probes, baselines, controls and intervals |
| `results.json` | all results |
