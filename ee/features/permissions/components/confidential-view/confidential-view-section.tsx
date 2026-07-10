import { useEffect, useState } from "react";

import { DEFAULT_LINK_TYPE } from "@/components/links/link-sheet";
import LinkItem from "@/components/links/link-sheet/link-item";
import { LinkUpgradeOptions } from "@/components/links/link-sheet/link-options";

export default function ConfidentialViewSection({
  data,
  setData,
  isAllowed,
  handleUpgradeStateChange,
}: {
  data: DEFAULT_LINK_TYPE;
  setData: React.Dispatch<React.SetStateAction<DEFAULT_LINK_TYPE>>;
  isAllowed: boolean;
  handleUpgradeStateChange: ({
    state,
    trigger,
    plan,
    highlightItem,
  }: LinkUpgradeOptions) => void;
}) {
  const { enableConfidentialView } = data;
  const [enabled, setEnabled] = useState<boolean>(!!enableConfidentialView);

  useEffect(() => {
    setEnabled(!!enableConfidentialView);
  }, [enableConfidentialView]);

  const handleToggle = () => {
    const updated = !enabled;
    setData({ ...data, enableConfidentialView: updated });
    setEnabled(updated);
  };

  return (
    <div className="pb-5">
      <LinkItem
        title="Enable confidential view"
        tooltipContent="Prevent users from copying, printing or forwarding the document content."
        enabled={enabled}
        action={handleToggle}
        isAllowed={isAllowed}
        requiredPlan="business"
        upgradeAction={() =>
          handleUpgradeStateChange({
            state: true,
            trigger: "link_sheet_confidential_view_section",
            plan: "Business",
            highlightItem: ["confidential"],
          })
        }
      />
    </div>
  );
}
