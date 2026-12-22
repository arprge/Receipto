Receipto
========

Just a uni project.

Receipt scanning runs locally using a quantized and optimized
PP-OCRv6 tiny (det + rec) tested with benchmarks, on
onnxruntime-web in a Web Worker.

* Pruned the recognition classifier head down to the Latin/symbol
  subset plus space (6906 -> 618 classes).
* Applied per-channel int8 weight-only quantization with
  DequantizeLinear nodes (6.24 MB -> 1.18 MB total).
* Kept full int8 QDQ disabled since it ran slower on WASM.
* Lowered the detector input size while keeping sharp crops for
  recognition, and tightened recognition batching.
* Minor loop cleanups and model cache bump.
