import ChatForm from "@/components/chats/ChatForm";
import ChatPageSkeleton from "@/components/chats/ChatPageSkeleton";
import { loadChat, loadMessages } from "@/db/queries";
import { Suspense } from "react";

const ChatLoader = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  await new Promise((resolve) => setTimeout(resolve, 3000)); // remove later

  const initialMessages = await loadMessages(id);
  const chatData = await loadChat(id);
  return (
    <ChatForm
      key={id}
      id={id}
      initialMessages={initialMessages}
      title={chatData?.title}
      isPinned={chatData?.isPinned}
    />
  );
};

const SingleChatPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  return (
    <section className="w-full h-screen">
      <Suspense fallback={<ChatPageSkeleton />}>
        <ChatLoader params={params} />
      </Suspense>
    </section>
  );
};

export default SingleChatPage;
