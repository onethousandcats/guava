# Guava

Guava is a native desktop music player for self-hosted music servers like Navidrome. This phase-1 scaffold delivers a working vertical slice with Electron, React, TypeScript, Vite, Tailwind, Zustand, and TanStack Query.

## Phase 1 scope

- Login with a Navidrome/Subsonic server URL, username, and password
- Test and save a server profile
- Browse artists and albums
- Open album detail and play tracks
- Manage a lightweight queue
- Search artists, albums, and tracks
- Persist server profile, queue, and volume locally

## File tree

```text
.
|-- README.md
|-- index.html
|-- package.json
|-- postcss.config.cjs
|-- tailwind.config.cjs
|-- tsconfig.base.json
|-- tsconfig.json
|-- tsconfig.main.json
|-- tsconfig.preload.json
|-- vite.config.ts
`-- src
    |-- main
    |   `-- main.ts
    |-- preload
    |   `-- preload.ts
    |-- renderer
    |   |-- App.tsx
    |   |-- main.tsx
    |   |-- styles.css
    |   |-- components
    |   |   |-- AppShell.tsx
    |   |   |-- NowPlayingBar.tsx
    |   |   `-- Sidebar.tsx
    |   |-- features
    |   |   |-- auth
    |   |   |   `-- LoginView.tsx
    |   |   |-- library
    |   |   |   |-- AlbumsView.tsx
    |   |   |   |-- ArtistsView.tsx
    |   |   |   `-- components
    |   |   |       |-- AlbumDetailView.tsx
    |   |   |       `-- ArtistDetailPanel.tsx
    |   |   |-- queue
    |   |   |   `-- QueueView.tsx
    |   |   `-- search
    |   |       `-- SearchView.tsx
    |   |-- services
    |   |   |-- player
    |   |   |   `-- playerService.ts
    |   |   |-- subsonic
    |   |   |   `-- subsonicClient.ts
    |   |   `-- queryClient.ts
    |   |-- store
    |   |   |-- authStore.ts
    |   |   |-- navigationStore.ts
    |   |   |-- playerStore.ts
    |   |   `-- queueStore.ts
    |   `-- utils
    |       `-- format.ts
    |-- shared
    |   `-- types.ts
    `-- vite-env.d.ts
```

## Architecture notes

- `src/main`: Electron lifecycle and BrowserWindow bootstrapping
- `src/preload`: secure bridge for renderer-safe MD5 token generation and environment info
- `src/renderer/services/subsonic`: centralized Subsonic/Navidrome API client
- `src/renderer/services/player`: `HTMLAudioElement` wrapper for playback and queue advancement
- `src/renderer/store`: persisted Zustand state for profile, queue, navigation, and volume

## Run instructions

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app in development:

   ```bash
   npm run dev
   ```

3. Build production assets:

   ```bash
   npm run build
   ```

4. Preview the packaged renderer + Electron shell:

   ```bash
   npm run preview
   ```

## Notes

- The API layer uses Subsonic token authentication (`u`, `t`, `s`, `v`, `c`, `f=json`) rather than sending the plain password with stream URLs.
- `getAlbumList2` is included in addition to the required endpoints so the album browsing view has a direct data source.
- Queue persistence currently uses renderer storage for speed and simplicity in this first slice.

## Suggested next steps

1. Add React Router or a dedicated view router if you want deep-linkable album and artist pages.
2. Move persistence into the Electron main process if you want encrypted credentials or file-backed storage.
3. Improve queue behavior with drag-and-drop, repeat, shuffle, and deduping.
4. Add image preloading and optimistic loading states for cover art-heavy libraries.
5. Package the app with `electron-builder` or `electron-forge`.
