"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import {QueryClientProvider} from "@tanstack/react-query";
import {QueryClient} from "@tanstack/query-core";

export function ThemeProvider({
                                  children,
                                  ...props
                              }: React.ComponentProps<typeof NextThemesProvider>) {
    return <NextThemesProvider {...props}>
        <QueryClientProvider client={new QueryClient()}>
        {children}
        </QueryClientProvider>
    </NextThemesProvider>
}