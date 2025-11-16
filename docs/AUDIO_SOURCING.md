# AUDIO SOURCING STRATEGY (Mock/Binaural Player v1)

## Overview
This document describes the sourcing and licensing for mock binaural beats audio files used in Zendy's binaural player foundation.

## Test Audio Files (assets/audio/binaural/)
| File Name               | Hz (Wave) | Category   | Source              | License        | Duration | Notes |
|-------------------------|-----------|------------|---------------------|---------------|----------|-------|
| focus_14hz.mp3          | 14-30Hz   | Focus      | Freesound.org (Mock)| CC0/Public    | 45s      | Placeholder for beta waves |
| sleep_2hz.mp3           | 0.5-4Hz   | Sleep      | Freesound.org (Mock)| CC0/Public    | 60s      | Placeholder for delta waves |
| healing_10hz.mp3        | 8-12Hz    | Healing    | Freesound.org (Mock)| CC0/Public    | 30s      | Placeholder for alpha waves |
| meditation_6hz.mp3      | 4-8Hz     | Meditation | Freesound.org (Mock)| CC0/Public    | 30s      | Placeholder for theta waves |
| custom_mixer.mp3        | User-select| Custom    | Freesound.org (Mock)| CC0/Public    | 60s      | Placeholder, user-defined |

All files above are currently mock/test files for development only. Actual URLs and production audio should be CC0/Public Domain or custom-generated.

## License & Sourcing Guidance
- ONLY use CC0/Public Domain audio for production.
- Preferred source: Freesound.org, filter for 'binaural' + wave type + CC0 license.
- For each category, select a representative recording matching the Hz range.
- Update metadata here if files are swapped.

## Swapping for Production
1. Replace mock files in assets/audio/binaural/ using same filenames.
2. Update audioURLs.ts mapping if filenames change.
3. Validate source licenses before distributing.
4. Document Hz range and intended use for each category.

## Access in Code
Use `AUDIO_URLS[category]` for playback.
Require statement ensures proper Expo AV compatibility.

## Notes
- All files should be 30-60s for testing. Production files may be longer.
- If using remote URLs, update documentation and verify streaming support (see Expo AV docs).