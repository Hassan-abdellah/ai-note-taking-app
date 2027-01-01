import { RotateCwIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const ResetChatButton = ({
  isButtonDisabled,
  resetChat,
}: {
  isButtonDisabled: boolean;
  resetChat: () => void;
}) => {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset conversation"
            onClick={resetChat}
            disabled={isButtonDisabled}
            className="cursor-pointer border-gray text-gray hover:bg-gray hover:text-dark"
          >
            <RotateCwIcon />
          </Button>
        }
      />
      <TooltipContent className="bg-gray text-dark">
        <p>Reset</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default ResetChatButton;
