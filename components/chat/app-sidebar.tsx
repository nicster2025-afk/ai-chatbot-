"use client";

import {
  PanelLeftIcon,
  PenSquareIcon,
  TrashIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "next-auth";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useSWRConfig } from "swr";
import { unstable_serialize } from "swr/infinite";
import {
  getChatHistoryPaginationKey,
  SidebarHistory,
} from "@/components/chat/sidebar-history";
import { SidebarUserNav } from "@/components/chat/sidebar-user-nav";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

function ArchMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 54V30C10 17.85 19.85 8 32 8s22 9.85 22 22v24"
        stroke="#AD8234"
        strokeWidth="5"
        strokeLinecap="square"
      />
      <path
        d="M19 54V31C19 23.82 24.82 18 32 18s13 5.82 13 13v23"
        stroke="#D2AD63"
        strokeWidth="3"
      />
      <path d="M6 54h52M6 59h52" stroke="#AD8234" strokeWidth="2" />
      <path d="M5 27h10M49 27h10" stroke="#AD8234" strokeWidth="2" />
    </svg>
  );
}

export function AppSidebar({ user }: { user: User | undefined }) {
  const router = useRouter();
  const { setOpenMobile, toggleSidebar } = useSidebar();
  const { mutate } = useSWRConfig();
  const [showDeleteAllDialog, setShowDeleteAllDialog] = useState(false);

  const closeMobile = useCallback(() => {
    setOpenMobile(false);
  }, [setOpenMobile]);

  const handleNewChat = useCallback(() => {
    setOpenMobile(false);
    router.push("/");
  }, [router, setOpenMobile]);

  const handleDeleteAll = useCallback(() => {
    setShowDeleteAllDialog(false);
    router.replace("/");

    mutate(unstable_serialize(getChatHistoryPaginationKey), [], {
      revalidate: false,
    });

    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/history`, {
      method: "DELETE",
    });

    toast.success("All chats deleted");
  }, [mutate, router]);

  return (
    <>
      <Sidebar collapsible="icon">
        <SidebarHeader className="px-3 pb-3 pt-4">
          <div className="flex h-12 items-center justify-between">
            <Link
              href="/"
              onClick={closeMobile}
              aria-label="ARCH home"
              className="flex min-w-0 items-center gap-2.5 overflow-hidden"
            >
              <ArchMark className="size-9 shrink-0" />
              <span className="whitespace-nowrap font-serif text-[25px] tracking-[0.12em] text-[#9B7028] group-data-[collapsible=icon]:hidden">
                ARCH
              </span>
            </Link>

            <div className="group-data-[collapsible=icon]:hidden">
              <SidebarTrigger className="text-[#80602a]/70 hover:bg-[#e9dfca] hover:text-[#493a24]" />
            </div>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={toggleSidebar}
                  aria-label="Expand sidebar"
                  className="hidden size-8 shrink-0 items-center justify-center rounded-lg text-[#80602a] hover:bg-[#e9dfca] group-data-[collapsible=icon]:flex"
                >
                  <PanelLeftIcon className="size-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Expand sidebar</TooltipContent>
            </Tooltip>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup className="pt-2">
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    className="h-10 rounded-xl border border-[#d8c49b] bg-[#fffaf0] text-[#80602a] hover:bg-[#eee3ca] hover:text-[#493a24]"
                    onClick={handleNewChat}
                    tooltip="New chat"
                  >
                    <PenSquareIcon className="size-4" />
                    <span className="font-medium">New chat</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>

                {user && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      className="h-9 rounded-xl text-[#83765e] hover:bg-[#f0e5d1] hover:text-[#8b682c]"
                      onClick={() => setShowDeleteAllDialog(true)}
                      tooltip="Delete all chats"
                    >
                      <TrashIcon className="size-4" />
                      <span>Delete all</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarHistory user={user} />
        </SidebarContent>

        <SidebarFooter className="border-t border-[#e2d6bd] px-3 py-3">
          {user ? <SidebarUserNav user={user} /> : null}
        </SidebarFooter>

        <SidebarRail />
      </Sidebar>

      <AlertDialog
        open={showDeleteAllDialog}
        onOpenChange={setShowDeleteAllDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete all chats?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete all
              your chats and remove them from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAll}>
              Delete All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}