"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMetricsSettings } from "../state/useMetricsSettings";
import type { MetricRange } from "../lib/types";
import { segmentCriteriaSchema } from "../lib/segmentCriteria";

const defaultSegmentCriteria = {
  VIP: { minAOV: 600, minFrequency: 12 },
  Promissor: { minAOV: 300, minFrequency: 6 },
  Esporadico: { minFrequency: 2, maxFrequency: 5 },
};

const validateRanges = (ranges: MetricRange[]): MetricRange[] => {
  // Ordenar e impedir overlaps
  const sorted = [...ranges].sort((a, b) => a.min - b.min);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].min <= (sorted[i - 1].max || Infinity)) {
      throw new Error("Ranges se sobrepõem");
    }
  }
  return sorted;
};

interface RangeInputProps {
  range: MetricRange;
  onChange: (range: MetricRange) => void;
  onRemove: () => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

const RangeInput = ({
  range,
  onChange,
  onRemove,
  inputRef,
}: RangeInputProps) => (
  <div className="flex gap-2 items-center">
    <Input
      ref={inputRef}
      placeholder="Label"
      value={range.label}
      onChange={(e) => onChange({ ...range, label: e.target.value })}
    />
    <Input
      type="number"
      placeholder="Min"
      value={range.min}
      onChange={(e) => onChange({ ...range, min: Number(e.target.value) })}
    />
    <Input
      type="number"
      placeholder="Max (null for +)"
      value={range.max ?? ""}
      onChange={(e) =>
        onChange({
          ...range,
          max: e.target.value ? Number(e.target.value) : null,
        })
      }
    />
    <Button variant="outline" onClick={onRemove}>
      Remover
    </Button>
  </div>
);

export const MetricsSettingsModal = ({
  isOpen,
  onClose,
  onClosed,
}: {
  isOpen: boolean;
  onClose: () => void;
  onClosed?: () => void;
}) => {
  const { settings, setSettings, applyPreset, resetToDefault } =
    useMetricsSettings();
  const [tempSettings, setTempSettings] = useState({
    ...settings,
    segmentCriteria: settings.segmentCriteria ?? defaultSegmentCriteria,
  });
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempSettings({
      ...settings,
      segmentCriteria: settings.segmentCriteria ?? defaultSegmentCriteria,
    });
  }, [settings]);

  useEffect(() => {
    if (!isOpen && onClosed) {
      // Pequeno delay para garantir que o modal esteja fechado
      setTimeout(() => {
        onClosed();
      }, 100);
    }
  }, [isOpen, onClosed]);

  const updateRanges = (
    key: keyof typeof tempSettings,
    ranges: MetricRange[]
  ) => {
    setTempSettings({ ...tempSettings, [key]: ranges });
  };

  const addRange = (key: keyof typeof tempSettings) => {
    const ranges = [...(tempSettings[key] as MetricRange[])];
    ranges.push({ label: "", min: 0, max: null });
    updateRanges(key, ranges);
  };

  const save = () => {
    try {
      // Validar e ordenar as faixas
      const validatedSettings = {
        ...tempSettings,
        visitPeriods: validateRanges(tempSettings.visitPeriods),
        frequencyRanges: validateRanges(tempSettings.frequencyRanges),
        ticketRanges: validateRanges(tempSettings.ticketRanges),
      };
      // Validar critérios de segmento com Zod
      segmentCriteriaSchema.parse(validatedSettings.segmentCriteria);
      setSettings(validatedSettings);
      onClose();
    } catch (error) {
      toast.error("Erro na validação: " + (error as Error).message);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Configurações de Métricas</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="visitPeriods">
          <TabsList>
            <TabsTrigger value="visitPeriods">Período de Visita</TabsTrigger>
            <TabsTrigger value="frequencyRanges">Frequência</TabsTrigger>
            <TabsTrigger value="ticketRanges">Ticket Médio</TabsTrigger>
            <TabsTrigger value="params">Parâmetros</TabsTrigger>
            <TabsTrigger value="segmentCriteria">
              Critérios Segmentos
            </TabsTrigger>
            <TabsTrigger value="presets">Presets</TabsTrigger>
            <TabsContent value="segmentCriteria">
              <div className="space-y-4">
                <div>
                  <Label className="font-bold">VIP</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      min={0}
                      value={tempSettings.segmentCriteria.VIP.minAOV}
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            VIP: {
                              ...tempSettings.segmentCriteria.VIP,
                              minAOV: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="AOV mínimo"
                    />
                    <Input
                      type="number"
                      min={0}
                      value={tempSettings.segmentCriteria.VIP.minFrequency}
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            VIP: {
                              ...tempSettings.segmentCriteria.VIP,
                              minFrequency: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="Frequência mínima"
                    />
                  </div>
                </div>
                <div>
                  <Label className="font-bold">Promissor</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      min={0}
                      value={tempSettings.segmentCriteria.Promissor.minAOV}
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            Promissor: {
                              ...tempSettings.segmentCriteria.Promissor,
                              minAOV: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="AOV mínimo"
                    />
                    <Input
                      type="number"
                      min={0}
                      value={
                        tempSettings.segmentCriteria.Promissor.minFrequency
                      }
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            Promissor: {
                              ...tempSettings.segmentCriteria.Promissor,
                              minFrequency: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="Frequência mínima"
                    />
                  </div>
                </div>
                <div>
                  <Label className="font-bold">Esporádico</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      min={0}
                      value={
                        tempSettings.segmentCriteria.Esporadico.minFrequency
                      }
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            Esporadico: {
                              ...tempSettings.segmentCriteria.Esporadico,
                              minFrequency: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="Frequência mínima"
                    />
                    <Input
                      type="number"
                      min={0}
                      value={
                        tempSettings.segmentCriteria.Esporadico.maxFrequency
                      }
                      onChange={(e) =>
                        setTempSettings({
                          ...tempSettings,
                          segmentCriteria: {
                            ...tempSettings.segmentCriteria,
                            Esporadico: {
                              ...tempSettings.segmentCriteria.Esporadico,
                              maxFrequency: Number(e.target.value),
                            },
                          },
                        })
                      }
                      placeholder="Frequência máxima"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
          </TabsList>

          <TabsContent value="visitPeriods">
            <div className="space-y-2">
              {tempSettings.visitPeriods.map((range, i) => (
                <RangeInput
                  key={i}
                  range={range}
                  inputRef={i === 0 ? firstInputRef : undefined}
                  onChange={(r) => {
                    const newRanges = [...tempSettings.visitPeriods];
                    newRanges[i] = r;
                    updateRanges("visitPeriods", newRanges);
                  }}
                  onRemove={() => {
                    const newRanges = tempSettings.visitPeriods.filter(
                      (_, idx) => idx !== i
                    );
                    updateRanges("visitPeriods", newRanges);
                  }}
                />
              ))}
              <Button onClick={() => addRange("visitPeriods")}>
                Adicionar Faixa
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="frequencyRanges">
            <div className="space-y-2">
              {tempSettings.frequencyRanges.map((range, i) => (
                <RangeInput
                  key={i}
                  range={range}
                  onChange={(r) => {
                    const newRanges = [...tempSettings.frequencyRanges];
                    newRanges[i] = r;
                    updateRanges("frequencyRanges", newRanges);
                  }}
                  onRemove={() => {
                    const newRanges = tempSettings.frequencyRanges.filter(
                      (_, idx) => idx !== i
                    );
                    updateRanges("frequencyRanges", newRanges);
                  }}
                />
              ))}
              <Button onClick={() => addRange("frequencyRanges")}>
                Adicionar Faixa
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="ticketRanges">
            <div className="space-y-2">
              {tempSettings.ticketRanges.map((range, i) => (
                <RangeInput
                  key={i}
                  range={range}
                  onChange={(r) => {
                    const newRanges = [...tempSettings.ticketRanges];
                    newRanges[i] = r;
                    updateRanges("ticketRanges", newRanges);
                  }}
                  onRemove={() => {
                    const newRanges = tempSettings.ticketRanges.filter(
                      (_, idx) => idx !== i
                    );
                    updateRanges("ticketRanges", newRanges);
                  }}
                />
              ))}
              <Button onClick={() => addRange("ticketRanges")}>
                Adicionar Faixa
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="params">
            <div className="space-y-4">
              <div>
                <Label>Vida Útil (anos)</Label>
                <Input
                  type="number"
                  value={tempSettings.lifetimeYears}
                  onChange={(e) =>
                    setTempSettings({
                      ...tempSettings,
                      lifetimeYears: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <Label>CAC</Label>
                <Input
                  type="number"
                  value={tempSettings.cac}
                  onChange={(e) =>
                    setTempSettings({
                      ...tempSettings,
                      cac: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <Label>Vertical</Label>
                <Select
                  value={tempSettings.vertical}
                  onValueChange={(v: "petshop" | "clinica" | "agro") =>
                    setTempSettings({ ...tempSettings, vertical: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="petshop">Pet Shop</SelectItem>
                    <SelectItem value="clinica">Clínica</SelectItem>
                    <SelectItem value="agro">Agro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="presets">
            <div className="space-y-2">
              <Button onClick={() => applyPreset("petshop")}>
                Aplicar Preset Pet Shop
              </Button>
              <Button onClick={() => applyPreset("clinica")}>
                Aplicar Preset Clínica
              </Button>
              <Button onClick={() => applyPreset("agro")}>
                Aplicar Preset Agro
              </Button>
              <Button variant="outline" onClick={resetToDefault}>
                Reset para Default
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={save}>Salvar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
