# ShuleYetu

ShuleYetu is an Expo React Native school management app. It connects the parent to the school, making him/her have access to child's results, fees and school events. Teachers, School Admins can upload data through dedicated dashboards.

It uses Expo Router for file-based navigation, Apollo Client for GraphQL data, React Native Paper for UI primitives, and AsyncStorage for token persistence.

## Tech Stack

- Expo SDK 54
- React 19 and React Native 0.81
- Expo Router 6
- Apollo Client 4 with GraphQL
- React Native Paper
- AsyncStorage
- TypeScript

## Project Structure

```text
app/                    Expo Router screens and layouts
auth/                   Authentication context and logout helpers
common/                 Shared components, hooks, providers, and network state
graphql/                GraphQL queries and mutations by feature
myApollo/               Apollo client, auth link, error link, and token storage
schoolAdmin/            School admin hooks and components
teacher/                Teacher hooks
classTeacher/           Class teacher hooks and components
student/                Student hooks and components
fee/                    Fee hooks and components
result/                 Result hooks, utilities, and components
event/                  Event hooks and components
parent/                 Parent dashboard hooks and components
grades/                 Grade hooks and components
search/                 Search hooks
utils/                  Shared utilities such as role route resolution
assets/                 App icons, splash image, and fonts
```

## Features

- Login and role-aware redirect after authentication
- Protected routes for role-specific app sections
- School admin dashboard for students, teachers, parents, grades, and class teachers
- Teacher and class teacher dashboards
- Fee dashboard, fee structure management, and student fee updates
- Exam creation and student result entry
- Parent view for student results, fees, subjects, and events
- Event creation and event detail screens
- Network-aware offline/error screen
- Shared loading, empty, error, search, snackbar, and confirmation UI components

## Prerequisites

- Node.js
- npm
- Expo CLI support through `npx expo`
- A running GraphQL backend - ShuleYetuB`

## Getting Started

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

Run in a browser:

```bash
npm run web
```

## Backend Configuration

Apollo Client is configured in `myApollo/myClient.tsx`:

```ts
const httpLink = new HttpLink({
  uri: "http://127.0.0.1:8000/graphql/",
  fetch,
});
```

Common local development values:

- Web or local simulator: `http://127.0.0.1:8000/graphql/`
- Android emulator: `http://10.0.2.2:8000/graphql/`
- Physical device: use your computer's LAN IP, for example `http://192.168.1.20:8000/graphql/`

## Authentication

Access and refresh tokens are stored with AsyncStorage in `myApollo/tokenStorage.ts`. The Apollo auth link attaches the access token as a Bearer token on GraphQL requests.

After startup, `auth/authContext.tsx` runs the `me` query and redirects users based on their roles through `utils/resolveRoleRoute.ts`.

Supported role routes include:

- `SCHOOL_ADMIN` -> `/(pages)/school-admin/dashboard`
- `TEACHER` -> `/(pages)/teacher/teacher-dashboard`
- `BURSAR` -> `/(pages)/fee/dashboard`
- `PARENT` -> `/(pages)/parent/myChild`
- `SUPER_ADMIN` -> `/super-admin/dashboard`

## Available Scripts

```bash
npm start       # Start Expo
npm run android # Start Expo for Android
npm run ios     # Start Expo for iOS
npm run web     # Start Expo for web
```

## Development Notes

- Path aliases use `@/*` for imports from the project root.
- TypeScript is enabled with strict mode in `tsconfig.json`.
- The app uses Expo Router route groups such as `(home)`, `(pages)`, `(auth)`, and `(teacher)`.
- Network state is provided by `common/context/NetworkContext.js` and displayed through `common/comps/NetworkErrorScreen.js`.

## Troubleshooting

If GraphQL requests fail, confirm that the backend is running and that `myApollo/myClient.tsx` points to the correct URL for your target device.

If the app loads on web but not on a device, replace `127.0.0.1` with an address reachable from that device.
