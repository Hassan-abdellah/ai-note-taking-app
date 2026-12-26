import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  GlobeIcon,
  ImageIcon,
  PaperclipIcon,
  PlusIcon,
  TelescopeIcon,
} from "lucide-react";
import { InputGroupButton } from "../ui/input-group";
const ChatInputDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <InputGroupButton
            aria-label="Add files"
            type="button"
            size="icon-sm"
            variant="outline"
            className="cursor-pointer"
          >
            <PlusIcon />
          </InputGroupButton>
        }
      />
      <DropdownMenuContent align="start" side="top" className="w-44">
        <DropdownMenuItem>
          <PaperclipIcon />
          Add Photos & Files
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ImageIcon />
          Create Image
        </DropdownMenuItem>
        <DropdownMenuItem>
          <TelescopeIcon />
          Deep Research
        </DropdownMenuItem>
        <DropdownMenuItem>
          <GlobeIcon />
          Web Search
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChatInputDropdown;
