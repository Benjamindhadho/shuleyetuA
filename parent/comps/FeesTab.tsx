import { EmptyState } from "@/common/comps/EmptyState";
import { FeeCard } from "@/fee/comps/StudentFee";



export function FeesTab({ fees = [] }) {
  if (!fees.length) {
    return <EmptyState text="No fee records available." />;
  }

  return fees.map((fee) => (
    <FeeCard key={fee.id} fee={fee} />
  ));
}
