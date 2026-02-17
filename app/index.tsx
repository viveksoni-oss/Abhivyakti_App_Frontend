import { Redirect } from "expo-router";
import "setimmediate";
export default function Index() {
  // Always redirect to onboarding first
  return <Redirect href="/onboarding" />;
}
