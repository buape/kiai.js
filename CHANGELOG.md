# kiai.js

## 4.1.0

### Minor Changes

- 8988f4d: feat: Add API application webhook payload types and a `verifyKiaiWebhook` signature verification helper
- f48b601: feat: Add the `getInstance` handler for the private `GET /{guildId}/instance` route.
- f7fca93: feat: Add support for reward paths

### Patch Changes

- 71c5e74: fix: Add the verified-only guild setting.

## 4.0.1

### Patch Changes

- 7482310: Restore the exported `ApiPermission` enum for API application permission bit flags.

## 4.0.0

### Major Changes

- bc301b2: feat: update to v3 of the Kiai API

    - There shouldn't be any major breaking changes to any routes, with the exception of the rewards routes. Rewards have very different response payloads now and will need adjusting.

## 3.1.0

### Minor Changes

- dc41a71: fix: update the base url to our new location

## 3.0.1

### Patch Changes

- efbd3f1: fix: make leaderboard params optional instead of requiring undefined
- 50f2529: feat: message id and content for virtual messages

## 3.0.0

### Major Changes

- 9ddea48: feat: Kiai API v2

    This release supports the new v2 of Kiai's API, which has several breaking changes from v1.

## 2.2.0

### Minor Changes

- Change kiaibot.com to kiai.app

## 2.1.0

### Minor Changes

- 635723c: chore: update kiai-api-types
  Adds the new parentId property to the virtual message endpoint

## 2.0.0

### Major Changes

- 653f3e8: Bump the required Node.js version to v18.19.0 (LTS)

## 1.1.5

### Patch Changes

- 77f59b7: Rename `Blacklist` to `Denylist`

## 1.1.4

### Patch Changes

- 1542a8d: chore: switch to biome for formatting

## 1.1.3

### Patch Changes

- Support Pagination for API wrapper

## 1.1.2

### Patch Changes

- Bump kiai-api-types to properly support cjs

## 1.1.1

### Patch Changes

- 413feb6: Fix kiai.js to work in CJS by fixing an error
- e7be584: Downgrade node-fetch from v3 to v2 to ensure CJS compatibility

## 1.1.0

### Minor Changes

- 7b0ea3a: Add an option to include a fetchFunction for the client which changes the function RequestHandler uses to contact the API

### Patch Changes

- 42a9c69: Fix a typo in KiaiClient.ts that caused the version field to be required when the options object was included

## 1.0.1

- Fix bad links to documentation

## 1.0.0

### Major Changes

- 700caf3: Implement all v1 API features

    **This is a major release**, and thus, is a breaking change from previous early releases of Kiai.js.

## 0.1.3

### Patch Changes

- d7935bc: Switched to unbuild for compiling

## 0.1.2

### Patch Changes

- 85d2abd: Add documentation and rename getRank to getData

## 0.1.1

### Patch Changes

- be68093: readme.md adjustments

## 0.1.0

### Minor Changes

- 33fa1ee: Initial implementation of kiai.js
