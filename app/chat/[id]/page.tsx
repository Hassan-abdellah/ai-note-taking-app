import ChatForm from "@/components/chats/ChatForm";
import { loadMessages } from "@/db/queries";
import { Suspense } from "react";

const ChatLoader = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const initialMessages = await loadMessages(id);

  return <ChatForm key={id} id={id} initialMessages={initialMessages} />;
};

const SingleChatPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  return (
    <section className="w-full h-screen">
      <Suspense fallback={<p className="p-4">Loading chat...</p>}>
        <ChatLoader params={params} />
      </Suspense>
    </section>
  );
};

export default SingleChatPage;
