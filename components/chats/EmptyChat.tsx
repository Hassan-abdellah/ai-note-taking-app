import { MessageCircleDashedIcon } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../ui/empty";

const EmptyChat = () => {
  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-light-peach text-gray">
          <MessageCircleDashedIcon />
        </EmptyMedia>
        <EmptyTitle className="text-gray">Morning, User!</EmptyTitle>
        <EmptyDescription className="text-light-peach">
          What are we working on today? Press send to start a new conversation
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
};

export default EmptyChat;
