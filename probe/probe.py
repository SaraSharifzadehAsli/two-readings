"""Trains linear probes on the saved hidden states and compares them with baselines.

Question: can a simple linear classifier tell, from a model's hidden states,
whether a doc comment allows two readings (ambiguous) or not (precise)?

Evaluation: leave one family out. The classifier is trained on 23 families and
tested on the 24th, which it has never seen; this is repeated for every family.
So a classifier cannot pass by remembering the words of one family.

Compared with:
  majority  always the same answer (50%)
  length    number of words in the comment
  words     TF-IDF of words and word pairs in the comment (logistic regression)
  shuffled  the probe at the pre-chosen layer, trained on labels shuffled within
            each family (should land near 50%)
  layer 0   the same probe on layer 0 (the token embeddings, before any
            attention layer): how much is already in the words themselves

Uncertainty: 95% intervals from resampling the 24 families (10,000 draws).

The layer for the headline number is chosen before looking at results: the
middle layer. The best layer is also reported, but choosing it after seeing the
test results makes it look better than it is.

Usage: python probe/probe.py base instruct
Output: probe/results.json and a table on stdout
"""
import json
import os
import sys
import warnings

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import LeaveOneGroupOut
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

HERE = os.path.dirname(os.path.abspath(__file__))
rows = [json.loads(l) for l in open(os.path.join(HERE, "data", "comments.jsonl"))]
y = np.array([1 if r["label"] == "ambiguous" else 0 for r in rows])
groups = np.array([r["family"] for r in rows])
texts = [r["comment"] for r in rows]
logo = LeaveOneGroupOut()
FAMS = sorted(set(groups))
DRAWS = np.random.default_rng(1).integers(0, len(FAMS), (10000, len(FAMS)))

# numpy 2.0 on macOS (Accelerate) prints false "encountered in matmul" warnings
# inside scikit-learn. The saved features have no NaN or inf values (checked).
warnings.filterwarnings("ignore", message=".*encountered in matmul", category=RuntimeWarning)


def interval(per_family, minus=None):
    """95% interval of the mean accuracy (or of a difference) over families."""
    v = np.array([per_family[f] for f in FAMS])
    if minus is not None:
        v = v - np.array([minus[f] for f in FAMS])
    return [round(float(x), 3) for x in np.percentile(v[DRAWS].mean(1), [2.5, 97.5])]


def cv_accuracy(make, X, labels=None):
    labels = y if labels is None else labels
    correct = 0
    per_family = {}
    for tr, te in logo.split(X, labels, groups):
        clf = make()
        clf.fit(X[tr] if not isinstance(X, list) else [X[i] for i in tr], labels[tr])
        pred = clf.predict(X[te] if not isinstance(X, list) else [X[i] for i in te])
        ok = int((pred == labels[te]).sum())
        correct += ok
        per_family[groups[te][0]] = ok / len(te)
    return correct / len(y), per_family


def probe():
    return make_pipeline(StandardScaler(), LogisticRegression(C=0.1, max_iter=5000))


def main(names):
    out = {"n": len(rows), "families": int(len(set(groups)))}
    lengths = np.array([[len(t.split())] for t in texts], dtype=float)
    out["majority"] = 0.5
    out["length"], _ = cv_accuracy(lambda: make_pipeline(StandardScaler(), LogisticRegression()), lengths)
    out["words"], out["words_per_family"] = cv_accuracy(
        lambda: make_pipeline(TfidfVectorizer(ngram_range=(1, 2)), LogisticRegression(C=10, max_iter=5000)), texts)
    rng = np.random.default_rng(0)
    for name in names:
        z = np.load(os.path.join(HERE, "cache", f"{name}.npz"))
        res = {}
        for pool in ("mean", "last"):
            H = z[pool].astype(np.float32)  # layers x N x dim
            L = H.shape[0]
            mid = L // 2
            curve = [cv_accuracy(probe, H[l])[0] for l in range(L)]
            acc_mid, fam_mid = cv_accuracy(probe, H[mid])
            # shuffled-label control at the middle layer
            ys = y.copy()
            for g in FAMS:  # sorted, so the shuffle is the same on every run
                idx = np.where(groups == g)[0]
                ys[idx] = rng.permutation(ys[idx])
            shuffled, _ = cv_accuracy(probe, H[mid], ys)
            acc0, fam0 = cv_accuracy(probe, H[0])
            best = int(np.argmax(curve))
            res[pool] = dict(layers=L, middle_layer=mid, middle=acc_mid, middle_per_family=fam_mid,
                             middle_ci=interval(fam_mid), layer0=acc0,
                             middle_minus_layer0_ci=interval(fam_mid, fam0),
                             middle_minus_words_ci=interval(fam_mid, out["words_per_family"]),
                             best_layer=best, best=curve[best], curve=curve, shuffled_middle=shuffled)
        out[name] = res
    with open(os.path.join(HERE, "results.json"), "w") as fh:
        json.dump(out, fh, indent=1)
    print(f"{out['n']} comments, {out['families']} families, leave-one-family-out accuracy")
    print(f"  majority {out['majority']:.2f}   length {out['length']:.2f}   words {out['words']:.2f}")
    for name in names:
        for pool in ("mean", "last"):
            r = out[name][pool]
            print(f"  {name:8s} {pool:4s}  middle layer {r['middle_layer']}: {r['middle']:.2f} {r['middle_ci']}   "
                  f"layer 0: {r['layer0']:.2f}   best layer {r['best_layer']}: {r['best']:.2f}   "
                  f"shuffled labels: {r['shuffled_middle']:.2f}")
            print(f"  {'':13s}  middle minus words {r['middle_minus_words_ci']}   "
                  f"middle minus layer 0 {r['middle_minus_layer0_ci']}")


if __name__ == "__main__":
    main(sys.argv[1:])
