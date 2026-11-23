import OfflineNotice from "@/components/OfflineNotice";
interface SimpleFormProps { defaultSellingType?: string | null; defaultModel?: string; defaultModelId?: string; onSuccess?: (orderNumber?: string) => void; }
export default function SimpleForm(_props: SimpleFormProps) { return <OfflineNotice />; }
