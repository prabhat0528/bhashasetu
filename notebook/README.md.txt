# BhashaSetu AI: Colab Notebook (GenAI pipeline)

Runs the full learning cycle in Google Colab: vernacular adapter, story + audio,
JSON quiz generator, progress tracking, lesson planner, speech input, Gradio UI
and evaluation.

## Run it
1. Open `BhashaSetu_AI.ipynb` in Google Colab.
2. Get a Gemini API key at https://aistudio.google.com/apikey
3. In Colab: Secrets (key icon) -> add `GEMINI_API_KEY`, enable Notebook access.
4. Run cells top to bottom (Runtime -> Run all).

Colab-only: uses `google.colab.userdata` and Google Drive for `progress.csv`.
Model names change often; edit `MODEL` and `FALLBACK_MODELS` in the setup cells.
Use fictional student names only.