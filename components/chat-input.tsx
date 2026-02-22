"use client";

import {Textarea} from "@/components/ui/textarea";
import {Button} from "@/components/ui/button";
import {ArrowUp} from "lucide-react";
import {ModeToggle} from "@/components/mode-toggle";
import {useTranslations} from "next-intl";

export default function ChatInput() {
    const t = useTranslations();
    return <div className="container max-w-5xl mx-auto">
            <div className="relative">
                <Textarea placeholder={t('askAnythingDot')}
                          className="min-h-38"/>
                <div className="absolute z-1 bottom-2 end-2">
                    <Button className="rounded-full"
                            size="icon-lg"
                    onClick={() => {
                        console.log("clicked");
                    }}>
                        <ArrowUp/>
                    </Button>
                </div>
                <div className="absolute z-1 bottom-2 start-2">
                    <ModeToggle/>
                </div>
            </div>
        </div>
}