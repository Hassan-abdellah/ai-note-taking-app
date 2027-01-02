import { ArrowUpIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import { SubmitEvent, useState } from "react";

const SendMessageForm = ({
  handleSendMessage,
  isBusy,
}: {
  handleSendMessage: (message: string) => void;
  isBusy: boolean;
}) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleFormSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;
    handleSendMessage(trimmedValue);
    setInputValue("");
  };
  return (
    <form onSubmit={handleFormSubmit} className="w-full">
      <InputGroup className="bg-dark-muted has-[[data-slot=input-group-control]:focus-visible]:ring-peach">
        <InputGroupInput
          placeholder="Enter Your Note..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="text-gray placeholder:text-gray"
          autoComplete="off"
        />

        <InputGroupAddon align="block-end" className="pt-1">
          {/* Dropdown */}
          {/* <ChatInputDropdown /> */}
          <InputGroupButton
            type="submit"
            variant="default"
            size="icon-sm"
            disabled={isBusy}
            className="ml-auto cursor-pointer bg-peach hover:bg-light-peach text-white"
          >
            <ArrowUpIcon />
            <span className="sr-only">Send</span>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
};

export default SendMessageForm;
