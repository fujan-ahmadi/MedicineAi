"use client";

import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {Globe} from "lucide-react";
import * as React from "react";
import Cookies from "js-cookie";
import {useRouter} from "next/navigation";
import {AppRouterInstance} from "next/dist/shared/lib/app-router-context.shared-runtime";

export default function LanguageToggle() {
    const router = useRouter();
    return <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="outline"
                    className="rounded-full"
                    size="icon-lg">
                <Globe/>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => {
                setLanguage("en", router);
            }}>
                English
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
                setLanguage("de", router);
            }}>
                German
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
}

function setLanguage(locale: string, router: AppRouterInstance) {
    Cookies.set("locale", locale);
    router.refresh();
}