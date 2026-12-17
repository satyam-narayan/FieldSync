# FieldSync

Log a shop visit in the field, even without signal. The home list opens on today. Log a shop name, outcome and optional note on the second screen. Built with React Native and TypeScript using the existing shared component library.

[Watch the demo video](https://drive.google.com/file/d/1QeJte4sKyvzH0Fg9DstWEGtDPtnwo8bN/view?usp=sharing)

## Screenshots

| Today’s visits | Log a visit | Saved offline |
| :---: | :---: | :---: |
| ![Four synced visits](docs/screenshots/visits.png) | ![Choosing a shop visit outcome](docs/screenshots/log-visit.png) | ![An offline visit pending sync](docs/screenshots/offline.png) |

| Retry a failed upload | Filter by outcome | Hindi in dark mode |
| :---: | :---: | :---: |
| ![Failed visit with a Retry now button](docs/screenshots/retry.png) | ![Available outcome filters](docs/screenshots/filter.png) | ![All-time visits in Hindi](docs/screenshots/hindi-dark.png) |

## Run

Use Node 22.11+ and Yarn Classic. The default Axios mock runs on the device. No account, credentials, environment file or server is needed.

From the repository root, run:

```sh
yarn app
```

That one command installs dependencies, prepares the native app, and launches it. On macOS it uses Xcode and an iPhone simulator. On other machines it uses a running Android emulator. To simulate a dropped connection while keeping Metro available, use the connection button at the top right.

## Browse visits and change preferences

Tap **Today’s visits** to view all visits or filter by date, week or month. Use **Filter** to select an outcome. Tap the displayed date to choose a day in the desired period, or use the arrows to move between periods. Weeks start on Monday. The three counters follow the filter. Sync always covers the entire log, and saving a new visit returns you to today.

Tap the gear for **Dark mode** and **English / हिन्दी**. Both choices are saved locally. Switching language translates the interface and outcome labels while leaving shop names and notes as entered.

## Try it

1. Tap the connection icon, turn **Online** off, then **Log visit**. Save a shop and outcome. The row should show **Pending**.
2. Terminate the app and reopen it. The visit stays visible. The development switch resets on launch, so the app syncs if the device is online. With a real outage it waits for connectivity.
3. In a development build with the mock API, open the connection menu, choose **Fail next upload**, and save another visit. The visit shows **Failed** and stays on the phone. The app retries automatically when online. You can also choose **Retry now**.
4. Pull the list down to refresh. Start a new entry, go back, and choose **Keep editing** to check that your draft stays intact.

## Design

- [Home](src/screens/home/index.tsx) uses a virtualized list, memoized rows, and pull to refresh. The [form](src/screens/logvisit/index.tsx) uses React Hook Form with the starter's text and dropdown inputs, buttons, toast and discard modal.
- [SQLite](src/storage/visits.ts) is the phone store. Every visit is written locally first, including while online, and stays after a restart. The list always reads from that local table.
- Sync uploads unsynced rows to the mock API. Failures stay on the phone, back off from 4 seconds to 5 minutes, and retry when the network returns or the agent taps retry.
- [Axios](src/services/api/visits.ts) reads `GET /visits` and sends each upload with the same visit ID as the idempotency key. The [mock](src/services/api/mock/mockAdapter.ts) keeps the fake server list in SQLite. For a real backend set `API_BASE_URL` and implement `GET /visits` plus `POST /visits` with `{ "result": true, "payload": { "id": "<visit id>" } }`. The server must deduplicate by ID.
- Language and appearance stay in MMKV. Pull to refresh reloads the local list and, when online, merges the latest server rows.

## Checks

Run `yarn test --runInBand` and `yarn typecheck`. The tests exercise local reload, backoff, queue ordering, mock failure, retry identity, receipt matching, date boundaries, and English/Hindi translation coverage.

## Next change

For a large visit history I would page the local SQLite query and upload queued rows from a native background task. This version keeps the full local list and syncs while the JavaScript process is alive.
