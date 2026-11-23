import OfflineNotice from "@/components/OfflineNotice";
interface Props { category: "laptop" | "desktop"; onEvaluate: () => void; onForm: () => void; }
export function SellMethodSelector(_props: Props) { return <div className="mx-auto max-w-2xl"><OfflineNotice /></div>; }
