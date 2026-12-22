Receipto
========

Just a uni project.

OCR notes
_________

Receipt scanning runs locally in the browser using PP-OCRv6 tiny
(det + rec) on onnxruntime-web inside a Web Worker.

What we changed to shrink and speed up the models:

- Pruned the recognition classifier head in ppocrv6-tiny-rec.onnx
  from 6906 classes down to 617 (blank + 616 Latin/symbol classes
  actually used by dict.ts). Argmax order over the remaining
  classes stays the same.

- Packed Conv and MatMul weights as per-output-channel int8 with
  DequantizeLinear nodes (weight-only quantization). Full int8 QDQ
  (activations too) was tested and skipped because it ran about
  40% slower on the onnxruntime-web WASM backend.

- Total model size dropped from 6.24 MB to 1.18 MB (5.3x):
  det: 1.78 MB -> 0.51 MB
  rec: 4.46 MB -> 0.66 MB

- Accuracy and speed:
  same decoded text (CER 0 on a 14-line holdout)
  det IoU 0.98
  rec inference 275 ms vs 299 ms on single-thread WASM

- Download and caching:
  first scan transfer dropped from ~10 MB to ~5 MB, with a
  service worker caching the runtime and models for offline use.

- Receipt parsing:
  added handling for glued brand names and multi-line item blocks
  when extracting fields from OCR lines.
