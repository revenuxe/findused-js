import OfflineNotice from "@/components/OfflineNotice";
export function ModelBookingCard({ brand, model }: { category: string; brand: string; model: string; modelId: string; modelImage?: string }) { return <div className="mx-auto max-w-2xl space-y-4"><h2 className="text-xl font-semibold">{brand} {model}</h2><OfflineNotice /></div>; }
