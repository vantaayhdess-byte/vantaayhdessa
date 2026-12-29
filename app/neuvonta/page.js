import AdvicePage, { adviceMetadata } from "./AdvicePage";
export const metadata = adviceMetadata("fi");
export default function Page() { return <AdvicePage lang="fi" />; }
