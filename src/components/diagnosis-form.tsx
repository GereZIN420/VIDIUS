import { useState } from "react";
import { X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const WHATSAPP_NUMBER = "555491006651";

const businessTypes = [
  "Clínica estética",
  "Restaurante",
  "Imobiliária",
  "Eventos",
  "Academia",
  "Loja local",
  "Marca de cosméticos",
  "Infoprodutos",
  "Prestação de serviços",
  "Outro",
];

const objectives = [
  "Presença digital",
  "Anúncios pagos",
  "Lançamento",
  "Vendas",
  "Autoridade",
];

interface DiagnosisFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DiagnosisForm({ open, onOpenChange }: DiagnosisFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    whatsapp: "",
    instagram: "",
    businessType: "",
    quantity: "",
    objective: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `*Diagnóstico Vision Studio*%0A%0A*Nome:* ${formData.name}%0A*Empresa:* ${formData.company}%0A*WhatsApp:* ${formData.whatsapp}%0A*Instagram:* ${formData.instagram}%0A*Tipo de negócio:* ${formData.businessType}%0A*Criativos desejados/mês:* ${formData.quantity}%0A*Principal objetivo:* ${formData.objective}%0A%0A*Mensagem:*%0A${formData.message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );

    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl glass-strong p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Solicitar diagnóstico
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Preencha para receber uma análise da Vision Studio.
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Seu nome"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="company">Empresa</Label>
              <Input
                id="company"
                required
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Nome da empresa"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                required
                value={formData.whatsapp}
                onChange={(e) =>
                  setFormData({ ...formData, whatsapp: e.target.value })
                }
                placeholder="(54) 9100-6651"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="instagram">Instagram da empresa</Label>
              <Input
                id="instagram"
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value })
                }
                placeholder="@suaempresa"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tipo de negócio</Label>
            <Select
              value={formData.businessType}
              onValueChange={(v) =>
                setFormData({ ...formData, businessType: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {businessTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quantity">
              Quantidade aproximada de criativos/mês
            </Label>
            <Input
              id="quantity"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              placeholder="Ex: 8 a 12"
            />
          </div>

          <div className="space-y-1.5">
            <Label>Principal objetivo</Label>
            <Select
              value={formData.objective}
              onValueChange={(v) =>
                setFormData({ ...formData, objective: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                {objectives.map((o) => (
                  <SelectItem key={o} value={o}>
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">Mensagem</Label>
            <Textarea
              id="message"
              rows={3}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Conte mais sobre sua necessidade..."
            />
          </div>

          <Button type="submit" className="w-full gap-2">
            <Send size={16} />
            Enviar pelo WhatsApp
          </Button>
        </form>
      </div>
    </div>
  );
}
