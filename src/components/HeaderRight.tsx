"use client";

import { useState } from "react";
import { HelpCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MetricsSettingsModal } from "./MetricsSettingsModal";
import { useExportAudience } from "../hooks/useExportAudience";

export const HeaderRight = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { exportCsv } = useExportAudience();

  return (
    <>
      <div className="flex gap-2">
        <Button
          variant="default"
          className="bg-blue-600 text-white hover:bg-blue-700"
          onClick={exportCsv}
        >
          Criar Lista de Audiência
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <HelpCircle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Tutorial de informações sobre a página</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              className="border-gray-600 text-gray-600 hover:bg-gray-50"
              onClick={() => setIsModalOpen(true)}
            >
              <Settings className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Configurar métricas e faixas</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <MetricsSettingsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};
