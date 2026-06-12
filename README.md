# react-native-screens #4163 — minimal reproduction

**Issue:** https://github.com/software-mansion/react-native-screens/issues/4163

On iOS 26 (dark appearance), native-stack **header bar items** (`unstable_headerRightItems` / `headerRight`) are re-created whenever a native bottom tab regains focus, and the freshly created item's liquid-glass capsule paints its **first composited frame with the default (light) material** — a visible light flash on every tab switch back.

A custom `headerTitle` view persists across refocus and never flashes; push/pop within the stack doesn't flash either.

## Run

```bash
yarn install
cd ios && bundle install && bundle exec pod install && cd ..
yarn ios   # use an iOS 26+ simulator
```

## Reproduce

1. App forces dark appearance on launch (`Appearance.setColorScheme('dark')`).
2. Switch **Home ↔ Other** tabs repeatedly.
3. Watch the **gear capsule** in the Home header (top-right): it flashes light for ~1 frame on every refocus. The **TITLE CAPSULE** (custom `headerTitle` view) stays stable.

## Versions

| package | version |
| --- | --- |
| react-native | 0.84.1 (new architecture) |
| react-native-screens | 4.24.0 |
| @react-navigation/native-stack | 7.14.5 |
| react-native-bottom-tabs | 1.3.0 |
| iOS | 26.x |

All relevant code is in [`App.tsx`](./App.tsx).
