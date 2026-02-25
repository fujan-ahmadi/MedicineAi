"use client";

import ChatInput from "@/components/chat-input";
import Image from "next/image";
import {useTranslations} from "next-intl";
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle} from "@/components/ui/dialog";
import {useRef} from "react";
import {Button} from "@/components/ui/button";
import {ChatbotRepository} from "@/lib/chatbot-repository";
import {useMutation} from "@tanstack/react-query";
import {MessageDto} from "@/lib/models";
import {useRouter} from "next/navigation";

export default function Page() {
    const t = useTranslations();
    const router = useRouter();
    const abortRef = useRef<AbortController | null>(null);

    const {mutate, isPending} = useMutation({
        mutationKey: ['initial-message'],
        mutationFn: async (message: string) => {
            abortRef.current?.abort();
            abortRef.current = new AbortController();

            return (await ChatbotRepository
                .initialMessage(abortRef.current.signal, message)).result;
        },
        onSuccess: (data: MessageDto) => {
            router.push("/chat/" + data.sessionId);
        }
    });

    return <>
        <div className="page-center gap-12">
            <div className="flex items-center gap-2">
                <Image src={"/logo.png"}
                       alt={"Medicine Ai"}
                       width={48}
                       height={48}/>
                <h1 className="text-3xl">{t('howCanIHelpYou')}</h1>
            </div>
            <div className="container max-w-5xl mx-auto px-4">
                <ChatInput onClick={(message: string) => {
                    mutate(message);
                }}/>
            </div>
        </div>
        <Dialog open={isPending} onOpenChange={() => {
            abortRef.current?.abort();
        }}>
            <DialogContent>
                <DialogTitle>{t('loadingDot')}</DialogTitle>
                <DialogDescription>
                    {t('loadingDescription')}
                </DialogDescription>
                <DialogFooter>
                    <Button variant={"destructive"}
                            className="w-full"
                            size={"lg"}
                            onClick={() => {
                                abortRef.current?.abort();
                            }}>
                        Cancel
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </>
}