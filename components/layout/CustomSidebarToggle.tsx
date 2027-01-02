"use client";
import { PanelLeftIcon } from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";

const CustomSidebarToggle = () => {
  const { state, isMobile, openMobile, toggleSidebar } = useSidebar();

  const isOpen = isMobile ? openMobile : state === "expanded";
  if (isOpen) return null;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      aria-label="Open sidebar"
      className="text-white cursor-pointer fixed top-3 left-0 z-10"
    >
      <PanelLeftIcon />
    </Button>
  );
};

export default CustomSidebarToggle;
