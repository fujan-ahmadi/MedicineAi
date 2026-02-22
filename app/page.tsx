import ChatInput from "@/components/chat-input";
import Image from "next/image";
import {getTranslations} from "next-intl/server";

export default async function Page() {
    const t = await getTranslations();
    return <div className="page-center gap-12">
        <div className="flex items-center gap-2">
            <Image src={"/logo.png"}
                   alt={"Medicine Ai"}
                   width={48}
                   height={48}/>
            <h1 className="text-3xl">{t('howCanIHelpYou')}</h1>
        </div>
        <ChatInput/>
    </div>
}