import {Textarea} from "@/components/ui/textarea";
import {Button} from "@/components/ui/button";
import {ArrowUp} from "lucide-react";
import {ModeToggle} from "@/components/mode-toggle";
import {useTranslations} from "next-intl";
import LanguageToggle from "@/components/language-toggle";
import {useState} from "react";

export default function ChatInput({onClick}: {
    onClick: (message: string) => void;
}) {
    const t = useTranslations();
    const [message, setMessage] = useState<string>("");

    return <div className="container max-w-5xl mx-auto px-4">
        <div className="relative">
            <Textarea placeholder={t('askAnythingDot')}
                      className="min-h-38"
                      value={message}
                      onChange={e => setMessage(e.target.value)}/>
            <div className="absolute z-1 bottom-2 end-2">
                <Button className="rounded-full"
                        size="icon-lg"
                        onClick={() => onClick(message)}
                        disabled={message.length < 1}>
                    <ArrowUp/>
                </Button>
            </div>
            <div className="absolute z-1 bottom-2 start-2">
                <div className="flex gap-1">
                    <ModeToggle/>
                    <LanguageToggle/>
                </div>
            </div>
        </div>
    </div>
}