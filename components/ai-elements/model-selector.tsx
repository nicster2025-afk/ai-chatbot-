
import type { ComponentProps, ReactNode } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

export type ModelSelectorProps = React.ComponentProps<
  typeof PopoverPrimitive.Root
>;

export const ModelSelector = (props: ModelSelectorProps) => (
  <Popover {...props} />
);

export type ModelSelectorTriggerProps =
  ComponentProps<typeof PopoverTrigger>;

export const ModelSelectorTrigger = (
  props: ModelSelectorTriggerProps
) => <PopoverTrigger {...props} />;

export type ModelSelectorContentProps =
  ComponentProps<typeof PopoverContent> & {
    commandDefaultValue?: ComponentProps<typeof Command>["defaultValue"];
    title?: ReactNode;
  };

export const ModelSelectorContent = ({
  className,
  commandDefaultValue,
  children,
  title: _title,
  ...props
}: ModelSelectorContentProps) => (
  <PopoverContent
    align="start"
    className={cn(
      "w-[min(92vw,390px)] overflow-hidden rounded-2xl border border-[#dfd0b1] bg-[#fffdf8] p-0 shadow-[0_15px_45px_rgba(91,67,30,0.15)]",
      className
    )}
    side="top"
    sideOffset={10}
    {...props}
  >
    <Command
      className="**:data-[slot=command-input-wrapper]:h-auto"
      defaultValue={commandDefaultValue}
    >
      {children}
    </Command>
  </PopoverContent>
);

export type ModelSelectorInputProps =
  ComponentProps<typeof CommandInput>;

export const ModelSelectorInput = ({
  className,
  ...props
}: ModelSelectorInputProps) => (
  <CommandInput
    className={cn("h-auto py-2.5 text-[13px]", className)}
    {...props}
  />
);

export type ModelSelectorListProps =
  ComponentProps<typeof CommandList>;

export const ModelSelectorList = ({
  className,
  ...props
}: ModelSelectorListProps) => (
  <CommandList
    className={cn(
      "max-h-[min(65dvh,520px)] overflow-x-hidden overflow-y-auto px-2 pb-2",
      className
    )}
    {...props}
  />
);

export type ModelSelectorEmptyProps =
  ComponentProps<typeof CommandEmpty>;

export const ModelSelectorEmpty = (props: ModelSelectorEmptyProps) => (
  <CommandEmpty {...props} />
);

export type ModelSelectorGroupProps =
  ComponentProps<typeof CommandGroup>;

export const ModelSelectorGroup = ({
  className,
  ...props
}: ModelSelectorGroupProps) => (
  <CommandGroup
    className={cn("px-1 py-2", className)}
    {...props}
  />
);

export type ModelSelectorItemProps =
  ComponentProps<typeof CommandItem>;

export const ModelSelectorItem = ({
  className,
  ...props
}: ModelSelectorItemProps) => (
  <CommandItem
    className={cn(
      "my-1.5 min-h-14 w-full items-start gap-3 rounded-xl px-3.5 py-3 text-[13px] leading-5",
      className
    )}
    {...props}
  />
);

export type ModelSelectorShortcutProps =
  ComponentProps<typeof CommandShortcut>;

export const ModelSelectorShortcut = (
  props: ModelSelectorShortcutProps
) => <CommandShortcut {...props} />;

export type ModelSelectorSeparatorProps =
  ComponentProps<typeof CommandSeparator>;

export const ModelSelectorSeparator = (
  props: ModelSelectorSeparatorProps
) => <CommandSeparator {...props} />;

export type ModelSelectorLogoProps = Omit<
  ComponentProps<"img">,
  "src" | "alt"
> & {
  provider: string;
};

export const ModelSelectorLogo = ({
  provider,
  className,
  ...props
}: ModelSelectorLogoProps) => (
  <img
    {...props}
    alt={`${provider} logo`}
    className={cn("size-5 shrink-0", className)}
    height={20}
    loading="lazy"
    src={`https://models.dev/logos/${provider}.svg`}
    width={20}
  />
);

export type ModelSelectorLogoGroupProps =
  ComponentProps<"div">;

export const ModelSelectorLogoGroup = ({
  className,
  ...props
}: ModelSelectorLogoGroupProps) => (
  <div
    className={cn(
      "flex shrink-0 items-center -space-x-1 [&>img]:rounded-full [&>img]:bg-white [&>img]:p-0.5 [&>img]:ring-1 [&>img]:ring-[#e7dcc7]",
      className
    )}
    {...props}
  />
);

export type ModelSelectorNameProps =
  ComponentProps<"span">;

export const ModelSelectorName = ({
  className,
  ...props
}: ModelSelectorNameProps) => (
  <span
    className={cn(
      "min-w-0 flex-1 whitespace-normal break-words text-left font-semibold leading-5",
      className
    )}
    {...props}
  />
);
