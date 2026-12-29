import View, { viewMeta } from "./views";
export const metadata = viewMeta("fi", "/");
export default function Page() { return <View path="/" />; }
