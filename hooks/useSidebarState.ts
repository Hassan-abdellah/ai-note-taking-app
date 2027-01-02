import { useSidebar } from "@/components/ui/sidebar";

export const useSidebarState = () => {
  const { state, isMobile, openMobile } = useSidebar();
  const isOpen = isMobile ? openMobile : state === "expanded";

  return {
    isCustomToggles: !isOpen,
  };
};
