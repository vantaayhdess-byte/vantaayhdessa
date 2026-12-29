import View, { viewMeta } from "../views";
export const metadata = viewMeta("fi", "/ajankohtaista");
export default function Page() { return <View path="/ajankohtaista" />; }
