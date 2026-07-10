import Link from "next/link";

import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Eye, ExternalLink, FileText, Mail, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ContractStatusBadge } from "./contract-status-badge";
import type { Contract } from "@/pages/api/teams/[teamId]/contracts";

interface ContractsTableProps {
  contracts: Contract[];
  isLoading: boolean;
}

export function ContractsTable({ contracts, isLoading }: ContractsTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
        Carregando contratos...
      </div>
    );
  }

  if (contracts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full border bg-muted p-4 mb-4">
          <FileText className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          Nenhum contrato encontrado
        </h3>
        <p className="mt-1 text-sm text-muted-foreground max-w-xs">
          Crie um link com &quot;Acordo&quot; habilitado em um documento para que ele
          apareça aqui.
        </p>
        <Button asChild className="mt-4" size="sm">
          <Link href="/documents">Ir para documentos</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[35%]">Documento</TableHead>
            <TableHead className="w-[25%]">Destinatário</TableHead>
            <TableHead className="w-[15%]">Status</TableHead>
            <TableHead className="w-[12%] text-center">Visualizações</TableHead>
            <TableHead className="w-[13%]">Enviado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contracts.map((contract) => (
            <TableRow
              key={contract.id}
              className="group hover:bg-muted/30 transition-colors"
            >
              {/* Documento */}
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="rounded border bg-muted p-1.5 shrink-0">
                    <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {contract.documentName}
                    </p>
                    {contract.linkName && (
                      <p className="truncate text-xs text-muted-foreground">
                        {contract.linkName}
                      </p>
                    )}
                  </div>
                  {/* Ações rápidas ao hover */}
                  <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {contract.documentId && (
                      <Button
                        asChild
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        title="Ver analytics"
                      >
                        <Link href={`/documents/${contract.documentId}`}>
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    )}
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      title="Ver link"
                    >
                      <Link href={`/links/${contract.id}`}>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </TableCell>

              {/* Destinatário */}
              <TableCell>
                {contract.viewerEmail ? (
                  <div className="flex items-center gap-1.5 text-sm">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate text-foreground">
                      {contract.viewerEmail}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground">
                    — não identificado
                  </span>
                )}
              </TableCell>

              {/* Status */}
              <TableCell>
                <ContractStatusBadge status={contract.status} />
              </TableCell>

              {/* Visualizações */}
              <TableCell className="text-center">
                <span className="text-sm font-medium text-foreground">
                  {contract.viewCount}
                </span>
              </TableCell>

              {/* Data de envio */}
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {formatDistanceToNow(new Date(contract.createdAt), {
                    addSuffix: true,
                    locale: ptBR,
                  })}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
