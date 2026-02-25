"use client";

import ChatInput from "@/components/chat-input";

export default function ContinueChat({sessionId}: {
    sessionId: string;
}) {
    return <ChatInput onClick={() => {
        console.log("Clicked");
    }}/>
}