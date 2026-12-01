// Sends you somewhere sensible if a screen opens without the data it needs
// (for example a refresh on /confirm with no booking in progress).
// It only redirects while the screen is on top. Screens further down the stack
// lose their data on purpose (after booking), and must not jump anywhere.
import { Redirect, useIsFocused, type Href } from 'expo-router';

export function GuardRedirect({ to }: { to: Href }) {
  const focused = useIsFocused();
  return focused ? <Redirect href={to} /> : null;
}
