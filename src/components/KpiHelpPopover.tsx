import { Popover, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { HelpCircle } from "lucide-react";

export function KpiHelpPopover({ children }: { children: React.ReactNode }) {
  return (
    <Popover className="relative">
      <Popover.Button className="ml-1 text-blue-500 hover:text-blue-700 focus:outline-none">
        <HelpCircle className="h-4 w-4" />
      </Popover.Button>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <Popover.Panel className="absolute z-10 w-64 max-w-xs px-4 py-2 mt-2 text-sm bg-white border border-gray-200 rounded shadow-lg left-1/2 -translate-x-1/2">
          {children}
        </Popover.Panel>
      </Transition>
    </Popover>
  );
}
