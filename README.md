# CyberMap 2077

A Cyberpunk 2077-inspired map application built for Android car headunits. CyberMap 2077 overlays the iconic Night City aesthetic — neon road glow, crimson buildings, CP2077 district boundaries, and game-authentic map icons — onto real-world map data, turning your daily drive into something straight out of 2077.

This is a personal passion project born from wanting a heads-up map that doesn't look like every other navigation app. It runs as a fullscreen WebView APK on aftermarket Android headunits (not Android Auto) using Mapbox GL JS for rendering.

### Regions

CyberMap 2077 is built around community-contributed regions. Each region maps CP2077 districts onto real-world cities with custom GeoJSON boundaries, local POI mappings, and district lore.

| Region | Area | Status |
|---|---|---|
| **CyberCoast** | Gold Coast, Logan & Brisbane, Australia | In development |

**Want to add your city?** Fork the repo, create your region's GeoJSON district boundaries and config, and open a pull request. See the CyberCoast region as a reference for structure and styling.

> **Early Development** — CyberMap 2077 is still in active development. Proper installation instructions and pre-built APKs will be available once the project reaches a stable release. For now, the project requires manual setup including your own Mapbox access token.

---

## Development Roadmap

### Phase 1: Map & Districts *(current)*
- [x] Custom Mapbox GL style replicating the CP2077 in-game map aesthetic
- [x] Neon road hierarchy with glow layers (motorway → primary → secondary → minor)
- [x] Semi-transparent crimson 3D building extrusions
- [x] CP2077 game-authentic POI icons (NCPD, Ripperdoc, Fixer, etc.)
- [x] District system with neon-bordered zones and CP2077 district icons
- [x] Sub-district support (e.g., Japantown)
- [x] GPS tracking with lock-to-position
- [ ] District/sub-district transition voicelines
- [ ] Refined organic district borders following coastlines, rivers, and suburb boundaries
- [ ] Community-contributed region support

### Phase 2: Social
- [ ] Life360 API integration — see friends on the map in real-time
- [ ] Friend status indicators (driving / walking / stationary)
- [ ] CP2077-styled friend markers with name labels

### Phase 3: Media & Comms
- [ ] Cyberpunk-styled music player overlay (album art, track info, visualiser)
- [ ] Phone call overlay in the style of CP2077 in-game calls
- [ ] Scanline / CRT overlay effect for atmosphere
- [ ] Offline tile caching for areas with poor connectivity
- [ ] Turn-by-turn navigation with CP2077-styled instruction panel

---

## Legal

### Disclaimer

CyberMap 2077 is an independent, non-commercial fan project. It is not affiliated with, endorsed by, or associated with CD Projekt S.A., CD Projekt Red, or any of their subsidiaries. This project is distributed free of charge and is not sold or monetised in any form.

### Cyberpunk 2077 Assets

Certain visual assets used in this project — including map pin icons, district icons, and district naming conventions — are inspired by or derived from **Cyberpunk 2077**, which is the intellectual property of **CD Projekt S.A.** These assets are used under fair use / fair dealing principles as part of a non-commercial fan project, consistent with transformative use for personal and educational purposes.

If any rights holder has concerns regarding the use of their intellectual property in this project, please open a GitHub issue or contact the maintainer directly. Infringing material will be promptly removed or replaced upon request.

### Third-Party Services

This project integrates with or relies on the following third-party services and tools. Each is subject to its own terms of service and licensing:

| Service | Usage | Terms |
|---|---|---|
| **Mapbox** | Map rendering, tile data, geocoding | [Mapbox ToS](https://www.mapbox.com/tos/) |
| **Life360** | Friend location tracking (planned) | [Life360 ToS](https://www.life360.com/terms/) |
| **Capacitor** | Android WebView APK packaging | [MIT License](https://github.com/nicolo-ribaudo/capacitor/blob/main/LICENSE) |

Users are responsible for providing their own API keys and credentials for third-party services. No API keys, tokens, or credentials are included in this repository.

### Australian Law Compliance

This project is maintained by an Australian resident and is intended to comply with applicable Australian law, including the *Copyright Act 1968 (Cth)* fair dealing provisions. The project is provided "as-is" without warranty. The maintainer assumes no liability for how the software is used, including any traffic offences or incidents arising from use while driving.

**Do not operate this application in a manner that contravenes road safety laws in your jurisdiction.**

---

## License

This project is provided for personal use. Source code (excluding third-party assets and game-derived artwork) is available under the [MIT License](LICENSE).

Game-derived visual assets remain the property of their respective rights holders and are not covered by this license.
