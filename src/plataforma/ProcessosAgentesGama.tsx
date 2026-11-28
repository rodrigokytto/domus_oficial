import React, { useState } from "react";
import {
  Workflow,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Cpu,
  Layers,
  Code2,
  FileCheck2,
  Lock,
  GitBranch,
  ExternalLink,
  Smartphone,
  ChevronRight,
  Database,
  Cloud,
} from "lucide-react";
import { MARCA_GAMA } from "../lib/marcaGama";

type AbaProcessos = "processos" | "base";

export const ProcessosAgentesGama: React.FC = () => {
  // Diretriz de negócio: no git domus_oficial e no link oficial da Gama, a aba "Agentes" é oculta.
  // Somente as abas [Processos] e [Base técnica] ficam disponíveis para navegação.
  const [abaAtiva, setAbaAtiva] = useState<AbaProcessos>("processos");

  const processosEsteira = [
    {
      id: "proc-locacao",
      titulo: "Esteira de Locação Residencial & Comercial",
      codigo: "PROC-LOC-2026",
      status: "Ativo · Produção",
      descricao:
        "Fluxo ponta a ponta desde captação, vistoria pericial WebRTC com GPS/UTC-4, análise de score cadastral, emissão de minuta LOC padrão ABNT com caução em conta de custódia segregada, até assinatura avançada Lei 14.063/2020.",
      etapas: [
        { nome: "Vistoria Inicial Cautelar", responsavel: "Perito / Vistoriador", tempoMedio: "2h", status: "concluido" },
        { nome: "Análise Cadastral & Score IA", responsavel: "Robô de Compliance", tempoMedio: "15min", status: "concluido" },
        { nome: "Geração de Minuta com Guardrails", responsavel: "IA Jurídica / Kytto", tempoMedio: "5min", status: "concluido" },
        { nome: "Aprovação Formal Executiva", responsavel: "Diretoria (Dr. Rodrigo / Guilherme Gama)", tempoMedio: "1h", status: "concluido" },
        { nome: "Assinatura Criptográfica Touch", responsavel: "Locador & Locatário", tempoMedio: "4h", status: "em_andamento" },
        { nome: "Depósito Caução & Entrega de Chaves", responsavel: "Financeiro Kytto", tempoMedio: "24h", status: "pendente" },
      ],
      indicadores: { execucoesMes: 142, taxaSucesso: "99.4%", tempoMedioDias: "1.8 dias" },
    },
    {
      id: "proc-venda",
      titulo: "Esteira de Compra e Venda de Imóveis & Terrenos",
      codigo: "PROC-VND-2026",
      status: "Ativo · Produção",
      descricao:
        "Processamento de Promessas de Compra e Venda (VND) com due diligence imobiliária, validação de certidões CND/COAF, retenção de arras, mediação de comissão CRECI 6% e preparação de escritura pública definitiva.",
      etapas: [
        { nome: "Due Diligence de Matrícula & Vendedores", responsavel: "Jurídico / COAF", tempoMedio: "24h", status: "concluido" },
        { nome: "Proposta Formal & Arras", responsavel: "Corretor Credenciado", tempoMedio: "6h", status: "concluido" },
        { nome: "Emissão de Contrato de Venda", responsavel: "IA Contratos Gama", tempoMedio: "10min", status: "concluido" },
        { nome: "Assinatura Digital Avançada", responsavel: "Comprador & Vendedor", tempoMedio: "12h", status: "concluido" },
        { nome: "Liquidação Financeira & Repasse", responsavel: "ERP Kytto Financeiro", tempoMedio: "48h", status: "em_andamento" },
      ],
      indicadores: { execucoesMes: 38, taxaSucesso: "100%", tempoMedioDias: "4.2 dias" },
    },
    {
      id: "proc-vistoria",
      titulo: "Módulo Pericial de Vistorias WebRTC & Carimbo Forense",
      codigo: "PROC-VIS-2026",
      status: "Ativo · Produção",
      descricao:
        "Captura de fotos periciais em tempo real com acesso direto à câmera do dispositivo (frontal/traseira), metadados indeléveis (GPS Tangará da Serra MT, Data/Hora UTC-4, Hash SHA-256) e termo de aceite com assinatura manuscrita touch em canvas Retina.",
      etapas: [
        { nome: "Check-in Georreferenciado", responsavel: "App WebRTC Mobile", tempoMedio: "Imediato", status: "concluido" },
        { nome: "Inspeção Cômodo a Cômodo", responsavel: "Vistoriador em Campo", tempoMedio: "45min", status: "concluido" },
        { nome: "Carimbo Criptográfico Indelével", responsavel: "Motor WebGL / Canvas", tempoMedio: "Automático", status: "concluido" },
        { nome: "Assinatura Manuscrita das Partes", responsavel: "Locador / Inquilino", tempoMedio: "5min", status: "concluido" },
        { nome: "Emissão de Certidão Criptográfica", responsavel: "Validador SHA-256", tempoMedio: "3seg", status: "concluido" },
      ],
      indicadores: { execucoesMes: 215, taxaSucesso: "99.8%", tempoMedioDias: "45 min" },
    },
    {
      id: "proc-fiscal",
      titulo: "Compliance Fiscal, DIMOB & Monitoramento COAF",
      codigo: "PROC-FSC-2026",
      status: "Ativo · Produção",
      descricao:
        "Varredura preventiva contra lavagem de dinheiro em transações acima de R$ 100.000,00 ou em espécie, emissão automatizada de NFS-e Tangará da Serra e consolidação anual da Declaração de Informações sobre Atividades Imobiliárias (DIMOB/Receita Federal).",
      etapas: [
        { nome: "Consulta Cadastro PEP / Siscoaf", responsavel: "Robô COAF", tempoMedio: "10seg", status: "concluido" },
        { nome: "Geração de NFS-e de Intermediação", responsavel: "Gateway Fazenda", tempoMedio: "2min", status: "concluido" },
        { nome: "Lançamento no Livro Caixa / DIMOB", responsavel: "ERP Kytto Contábil", tempoMedio: "Automático", status: "concluido" },
      ],
      indicadores: { execucoesMes: 460, taxaSucesso: "100%", tempoMedioDias: "Automático" },
    },
  ];

  const baseTecnica = [
    {
      camada: "Frontend & Experiência Mobile",
      descricao: "Interface responsiva de alta performance homologada para desktop e smartphones.",
      tecnologias: [
        { nome: "React 19 & TypeScript 5.8", papel: "Renderização declarativa de alta precisão", licenca: "MIT" },
        { nome: "Tailwind CSS & Lucide Icons", papel: "Estilização modular e tipografia executiva", licenca: "MIT" },
        { nome: "WebRTC MediaStream API", papel: "Acesso de baixa latência à câmera com alternância de lente", licenca: "W3C" },
        { nome: "HTML5 Canvas Retina 2x", papel: "Assinatura digital manuscrita multi-ponteiro", licenca: "W3C" },
      ],
    },
    {
      camada: "Segurança, Criptografia & Assinatura Digital",
      descricao: "Conformidade estrita com a Lei Federal 14.063/2020 e MP 2.200-2/2001.",
      tecnologias: [
        { nome: "Web Cryptography API (SubtleCrypto)", papel: "Geração de hashes SHA-256 e digest digital no cliente", licenca: "W3C" },
        { nome: "Carimbo Forense Indelével", papel: "Queima de coordenadas GPS e timestamp UTC-4 no bitmap", licenca: "Proprietário Gama" },
        { nome: "Validador Criptográfico Público", papel: "Verificação instantânea de integridade de instrumentos", licenca: "Proprietário Gama" },
      ],
    },
    {
      camada: "Backend & Infraestrutura de Nuvem",
      descricao: "Infraestrutura de microsserviços escaláveis em Google Cloud Run.",
      tecnologias: [
        { nome: "Fastify 4 & tRPC 11", papel: "API HTTP de altíssima vazão com validação tipada de ponta a ponta", licenca: "MIT" },
        { nome: "Google Cloud Run (GCP us-central1)", papel: "Execução serverless com TLS 1.3 e auto-recuperação", licenca: "GCP" },
        { nome: "ERP Kytto Connectors", papel: "Sincronização de conciliação bancária, DRE e repasses PIX", licenca: "Kytto" },
      ],
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Banner de Topo com Seletor de Abas Oficial */}
      <div
        style={{
          background: "#121212",
          border: "1px solid #C6A15B",
          borderRadius: "12px",
          padding: "20px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              background: "rgba(198, 161, 91, 0.15)",
              border: "1px solid rgba(198, 161, 91, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Workflow size={24} color="#C6A15B" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <h1 style={{ color: "#ffffff", fontSize: "22px", fontWeight: "800", margin: 0, letterSpacing: "-0.5px" }}>
                Agentes e processos
              </h1>
              <span
                style={{
                  background: "rgba(198, 161, 91, 0.2)",
                  color: "#C6A15B",
                  border: "1px solid rgba(198, 161, 91, 0.4)",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Gama Oficial
              </span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: "13px", margin: "4px 0 0 0", maxWidth: "760px", lineHeight: "1.5" }}>
              Os processos mostram quem faz cada etapa e onde os pedidos estão parados. Custo, rastros, instruções e avaliações dos modelos ficam em Cérebro e IA.
            </p>
          </div>
        </div>

        {/* Abas: na Gama Oficial e no domus_oficial a aba 'Agentes' está oculta */}
        <div
          role="tablist"
          aria-label="Seções"
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: "#1e293b",
            padding: "4px",
            borderRadius: "8px",
            border: "1px solid #334155",
            gap: "4px",
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={abaAtiva === "processos"}
            onClick={() => setAbaAtiva("processos")}
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: abaAtiva === "processos" ? "700" : "500",
              color: abaAtiva === "processos" ? "#121212" : "#94a3b8",
              background: abaAtiva === "processos" ? "#C6A15B" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Processos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={abaAtiva === "base"}
            onClick={() => setAbaAtiva("base")}
            style={{
              padding: "8px 18px",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: abaAtiva === "base" ? "700" : "500",
              color: abaAtiva === "base" ? "#121212" : "#94a3b8",
              background: abaAtiva === "base" ? "#C6A15B" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Base técnica
          </button>
        </div>
      </div>

      {/* Conteúdo Aba Processos */}
      {abaAtiva === "processos" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Métricas Operacionais */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>
                Processos Ativos em Produção
              </div>
              <div style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
                4 Esteiras
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#16a34a", fontSize: "12px", marginTop: "4px", fontWeight: "600" }}>
                <CheckCircle2 size={14} /> 100% Homologadas
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>
                Tempo Médio de Fechamento
              </div>
              <div style={{ fontSize: "24px", fontWeight: "800", color: "#C6A15B", marginTop: "4px" }}>
                1.8 Dias
              </div>
              <div style={{ color: "#64748b", fontSize: "12px", marginTop: "4px" }}>
                vs. 14 dias média tradicional
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>
                Segurança Jurídica & Integridade
              </div>
              <div style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
                SHA-256
              </div>
              <div style={{ color: "#16a34a", fontSize: "12px", marginTop: "4px", fontWeight: "600" }}>
                Lei 14.063/2020 Ativa
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: "10px",
                padding: "18px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" }}>
                Responsável Técnico
              </div>
              <div style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a", marginTop: "8px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                Dr. Rodrigo Gonçalves
              </div>
              <div style={{ color: "#64748b", fontSize: "12px", marginTop: "4px" }}>
                CRECI J-14280 MT
              </div>
            </div>
          </div>

          {/* Cards de Cada Processo */}
          {processosEsteira.map((proc) => (
            <div
              key={proc.id}
              style={{
                background: "#ffffff",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                padding: "24px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  paddingBottom: "16px",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <h2 style={{ fontSize: "17px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                      {proc.titulo}
                    </h2>
                    <span
                      style={{
                        background: "#f1f5f9",
                        color: "#475569",
                        border: "1px solid #cbd5e1",
                        borderRadius: "4px",
                        padding: "2px 8px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        fontWeight: "600",
                      }}
                    >
                      {proc.codigo}
                    </span>
                  </div>
                  <p style={{ margin: "6px 0 0 0", color: "#64748b", fontSize: "13px", lineHeight: "1.5", maxWidth: "900px" }}>
                    {proc.descricao}
                  </p>
                </div>
                <div>
                  <span
                    style={{
                      background: "#f0fdf4",
                      color: "#166534",
                      border: "1px solid #bbf7d0",
                      padding: "6px 14px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      fontWeight: "700",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#16a34a" }} />
                    {proc.status}
                  </span>
                </div>
              </div>

              {/* Etapas */}
              <div style={{ marginTop: "18px" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", color: "#475569", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>
                  Fases da Esteira Operacional
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "12px" }}>
                  {proc.etapas.map((etapa, idx) => (
                    <div
                      key={etapa.nome}
                      style={{
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        padding: "12px 14px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: etapa.status === "concluido" ? "#dcfce7" : etapa.status === "em_andamento" ? "rgba(198, 161, 91, 0.2)" : "#e2e8f0",
                          color: etapa.status === "concluido" ? "#15803d" : etapa.status === "em_andamento" ? "#C6A15B" : "#64748b",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                          fontWeight: "800",
                          flexShrink: 0,
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: "13px", fontWeight: "700", color: "#1e293b" }}>{etapa.nome}</div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px", fontSize: "11px", color: "#64748b" }}>
                          <span>{etapa.responsavel}</span>
                          <span style={{ fontFamily: "monospace", color: "#94a3b8" }}>{etapa.tempoMedio}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rodapé do Processo */}
              <div
                style={{
                  marginTop: "16px",
                  paddingTop: "12px",
                  borderTop: "1px solid #f1f5f9",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  fontSize: "12px",
                  color: "#64748b",
                }}
              >
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                  <span>
                    Execuções no mês: <strong style={{ color: "#0f172a" }}>{proc.indicadores.execucoesMes}</strong>
                  </span>
                  <span>
                    Conformidade: <strong style={{ color: "#16a34a" }}>{proc.indicadores.taxaSucesso}</strong>
                  </span>
                  <span>
                    Ciclo médio: <strong style={{ color: "#C6A15B" }}>{proc.indicadores.tempoMedioDias}</strong>
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "monospace", fontSize: "11px", color: "#94a3b8" }}>
                  <Lock size={12} color="#C6A15B" /> Auditoria Criptográfica Ativa
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Conteúdo Aba Base Técnica */}
      {abaAtiva === "base" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <p style={{ margin: 0, color: "#64748b", fontSize: "13px", lineHeight: "1.6" }}>
            Stack tecnológica homologada e integrada na plataforma da Gama Patrimonial. Todos os componentes
            operam sob licenças permissivas conferidas (MIT, Apache, BSD, W3C) e integração nativa com Google Cloud Run e ERP Kytto.
          </p>

          {baseTecnica.map((camada) => (
            <div
              key={camada.camada}
              style={{
                background: "#ffffff",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                padding: "20px 24px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <Layers size={18} color="#C6A15B" />
                <h2 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                  {camada.camada}
                </h2>
              </div>
              <p style={{ margin: "0 0 16px 0", color: "#64748b", fontSize: "13px" }}>
                {camada.descricao}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {camada.tecnologias.map((tec) => (
                  <div
                    key={tec.nome}
                    style={{
                      background: "#f8fafc",
                      borderRadius: "6px",
                      padding: "10px 14px",
                      border: "1px solid #e2e8f0",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "10px",
                      fontSize: "12px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Code2 size={14} color="#64748b" />
                      <span style={{ fontFamily: "monospace", fontWeight: "700", color: "#0f172a" }}>{tec.nome}</span>
                    </div>
                    <span style={{ color: "#475569", flex: "1 1 200px" }}>{tec.papel}</span>
                    <span
                      style={{
                        background: "#e2e8f0",
                        color: "#475569",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        fontSize: "10px",
                        fontFamily: "monospace",
                        fontWeight: "600",
                      }}
                    >
                      {tec.licenca}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
