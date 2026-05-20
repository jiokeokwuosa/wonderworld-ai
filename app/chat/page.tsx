import { ChatBox } from "@/components/chatbox";
import { SiteHeader } from "@/components/layout/site-header";

export default function ChatPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center bg-background px-4 py-6">
      <div className="flex w-full max-w-2xl flex-col gap-6">
        <SiteHeader
          title="Park Assistant"
          subtitle="Ask about tickets, rides, hours, and planning your WonderWorld visit."
        />
        <ChatBox />
      </div>
    </main>
  );
}
