import { listChats } from "@/db/queries";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "../ui/sidebar";
import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "../ui/skeleton";
import ChatActionDropdown from "../chats/ChatActionDropdown";
import NewChatButton from "../chats/NewChatButton";
import { MessageCircle } from "lucide-react";

const ChatsList = async () => {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // remove later
  const chats = await listChats();
  return chats.map((chat) => (
    <SidebarMenuItem
      key={chat.id}
      className="flex items-center justify-between hover:bg-dark-muted rounded-md"
    >
      <SidebarMenuButton
        className="hover:bg-transparent transition-colors duration-150 text-peach hover:text-peach text-lg"
        render={<Link href={`/chat/${chat.id}`}></Link>}
      >
        <MessageCircle />
        <span>{chat.title}</span>
      </SidebarMenuButton>
      <ChatActionDropdown
        id={chat.id}
        title={chat.title}
        isPinned={chat.isPinned}
      />
    </SidebarMenuItem>
  ));
};

const ChatListLoader = () => {
  return (
    <div className="space-y-4">
      {Array.from({ length: 10 }).map((_, index) => (
        <SidebarMenuItem key={index}>
          <Skeleton className="bg-dark-muted h-6 w-full rounded-md" />
        </SidebarMenuItem>
      ))}
    </div>
  );
};
const AppSidebar = () => {
  return (
    <Sidebar className="border-peach">
      <SidebarHeader className="pt-4  flex-row items-center">
        <SidebarTrigger className="cursor-pointer text-white" />
        <Link href="/" className="text-xl">
          AI Note APP
        </Link>
      </SidebarHeader>
      <SidebarContent className="mt-6">
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<NewChatButton />} />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        {/* Chats */}
        <SidebarGroup>
          <SidebarMenu className="space-y-3">
            <Suspense fallback={<ChatListLoader />}>
              <ChatsList />
            </Suspense>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
};

export default AppSidebar;
