# B09 evidence and authoring history

The final editable artifact is `design/DumpIt-Admin-B09-A46-49-v0.1.figcraft`.
`model.json`, the actual native readback in `native-trees.json`/`native-vars.json`, `check-results.json`, `native-playback.json`, `reopen-evidence.json` and `delivery-manifest.json` describe the delivered result.

The build and correction scripts are authoring history, not an idempotent rebuild command. **Do not replay `build-job.json`, the original build, setup, generator or correction jobs against the existing document.** Their aliases and session IDs represent different stages. `build-original-job.json` and `native-alias-map.json` retain the original successful build mapping; later files record targeted mutations already applied. Inspect the native document before any new edit.

`checks.mjs` is read-only against saved native action readback and writes only check/capture evidence. It uses direct action sequences without synthetic re-entry delays between in-place actions. FigCraft playback is reported separately in `native-playback.json`. None of these checks certifies a coded frontend, keyboard/screen-reader operation, payroll system, provider or backend.

B09 awaits owner visual approval. A50 onward remains held.
