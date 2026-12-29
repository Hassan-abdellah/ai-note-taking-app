import NewChatButton from "@/components/chats/NewChatButton";

const HomePage = () => {
  return (
    <section className="w-full h-screen">
      <div className="flex justify-end">
        <NewChatButton />
      </div>
    </section>
  );
};

export default HomePage;
