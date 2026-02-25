import {ChatbotRepository} from "@/lib/chatbot-repository";
import {getTranslations} from "next-intl/server";
import {notFound} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Plus} from "lucide-react";
import ContinueChat from "@/components/continue-chat";

export default async function Chat({params}: {
    params: Promise<{ sessionId: string }>
}) {
    const t = await getTranslations();
    const {sessionId} = await params;

    const messages = (await ChatbotRepository
        .listMessages(sessionId)).result;

    if (messages.length < 1) {
        return notFound();
    }

    return <main className="mx-auto max-w-5xl container px-4"
                 style={{padding: '48px 0'}}>
        <div className="flex flex-col gap-4 overflow-x-auto">
            <header className="flex justify-between items-center">
                <h1 className="text-3xl text-primary">
                    {messages[0].sessionTitle}
                </h1>
                <Button variant="outline"
                        size="lg">
                    <Plus/>
                    <span>{t('newChat')}</span>
                </Button>
            </header>
            <ul>
                {messages.map(message => {
                    return <li key={message.id}>
                        <div dangerouslySetInnerHTML={{__html: message.response}}/>
                    </li>
                })}
            </ul>
            <ContinueChat sessionId={sessionId}/>
        </div>
    </main>
}