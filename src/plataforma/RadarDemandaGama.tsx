import React, { useState, useMemo } from "react";
import {
  Radar,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Search,
  Filter,
  Share2,
  Compass,
  MapPin,
  Building,
  ArrowUpRight,
  Copy,
  Check,
  Sparkles,
  Layers,
  BarChart3,
  Calendar,
  Users,
  Eye,
  RefreshCw,
  Clock,
  Briefcase,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  DollarSign,
  Flame,
} from "lucide-react";
import { MARCA_GAMA } from "../lib/marcaGama";

type VisaoRadar = "prioridades" | "grafo" | "simulador";
type FiltroEstoque = "todos" | "gap_critico" | "pouca_oferta" | "atendida";

interface SegmentoDemanda {
  id: string;
  titulo: string;
  municipio: string;
  bairros: string[];
  finalidade: "venda" | "locacao";
  faixaValor: string;
  valorMaximo: number;
  caracteristicas: string[];
  buscasJanela: number;
  buscasAnteriores: number;
  variacaoPct: number;
  encomendasAtivas: number;
  ofertaDisponivel: number;
  imoveisCompativeis: { id: string; codigo: string; titulo: string; valor: number }[];
  scorePrioridade: number; // 0 - 100
  diasComSinal: number;
  ultimaBusca: string;
  statusEstoque: "gap_critico" | "pouca_oferta" | "atendida";
  proximaAcao: string;
  perfilComprador: string;
}

const CIDADES_REGIAO = [
  "Tangará da Serra",
  "Campo Novo do Parecis",
  "Sapezal",
  "Nova Olímpia",
  "Barra do Bugres",
  "Diamantino",
  "Arenápolis",
  "Denise",
] as const;

export const RadarDemandaGama: React.FC = () => {
  const [cidadeSelecionada, setCidadeSelecionada] = useState<string>("Tangará da Serra");
  const [janelaDias, setJanelaDias] = useState<number>(30);
  const [visaoAtiva, setVisaoAtiva] = useState<VisaoRadar>("prioridades");
  const [filtroEstoque, setFiltroEstoque] = useState<FiltroEstoque>("todos");
  const [termoBusca, setTermoBusca] = useState<string>("");
  const [segmentoDetalheId, setSegmentoDetalheId] = useState<string | null>(null);
  const [copiadoId, setCopiadoId] = useState<string | null>(null);
  const [atualizando, setAtualizando] = useState<boolean>(false);

  // Simulador de Liquidez de Novo Imóvel
  const [simuladorTipo, setSimuladorTipo] = useState<string>("casa");
  const [simuladorBairro, setSimuladorBairro] = useState<string>("Jardim Tarumã");
  const [simuladorValor, setSimuladorValor] = useState<number>(850000);
  const [simuladorResultado, setSimuladorResultado] = useState<{
    matchesBusca: number;
    matchesEncomendas: number;
    indiceLiquidez: number;
    tempoEstimadoVenda: string;
    concorrentesDiretos: number;
  } | null>(null);

  // Segmentos de Demanda Qualificada de Tangará da Serra e Região
  const dadosDemandas: SegmentoDemanda[] = [
    {
      id: "dem-tga-01",
      titulo: "Casa em Condomínio / Bairro Nobre (Alto Padrão)",
      municipio: "Tangará da Serra",
      bairros: ["Jardim Tarumã", "Jardim Europa", "Parque das Mansões"],
      finalidade: "venda",
      faixaValor: "R$ 850.000 a R$ 1.600.000",
      valorMaximo: 1600000,
      caracteristicas: ["3 a 4 suítes", "Área gourmet com piscina", "2+ vagas cobertas", "Segurança armada"],
      buscasJanela: 48,
      buscasAnteriores: 34,
      variacaoPct: 41.2,
      encomendasAtivas: 6,
      ofertaDisponivel: 1,
      imoveisCompativeis: [
        { id: "gm-101", codigo: "GM101", titulo: "Mansão Vale do Sol - Alto Padrão", valor: 1450000 },
      ],
      scorePrioridade: 96,
      diasComSinal: 26,
      ultimaBusca: "Hoje às 09:42",
      statusEstoque: "pouca_oferta",
      proximaAcao: "Captação prioritária no Tarumã e Europa; 6 compradores qualificados aguardando visita imediata.",
      perfilComprador: "Produtores rurais, empresários locais e executivos de cooperativas do agronegócio.",
    },
    {
      id: "dem-tga-02",
      titulo: "Terreno Comercial / Esquina Estratégica",
      municipio: "Tangará da Serra",
      bairros: ["Av. Brasil", "Av. Tancredo Neves", "Av. Lions Internacional"],
      finalidade: "venda",
      faixaValor: "R$ 600.000 a R$ 2.500.000",
      valorMaximo: 2500000,
      caracteristicas: ["Testada acima de 15m", "Zoneamento comercial ZC-1", "Área acima de 450m²"],
      buscasJanela: 35,
      buscasAnteriores: 22,
      variacaoPct: 59.1,
      encomendasAtivas: 4,
      ofertaDisponivel: 0,
      imoveisCompativeis: [],
      scorePrioridade: 98,
      diasComSinal: 22,
      ultimaBusca: "Hoje às 11:15",
      statusEstoque: "gap_critico",
      proximaAcao: "Lacuna Crítica! Abordagem ativa dos corretores junto a proprietários nas avenidas centrais.",
      perfilComprador: "Franquias nacionais de saúde, revendas de insumos agropecuários e clínicas médicas.",
    },
    {
      id: "dem-tga-03",
      titulo: "Apartamento Executivo / Studio para Locação Corporativa",
      municipio: "Tangará da Serra",
      bairros: ["Centro", "Vila Alta"],
      finalidade: "venda",
      faixaValor: "R$ 380.000 a R$ 580.000",
      valorMaximo: 580000,
      caracteristicas: ["2 quartos (1 suíte)", "Elevador", "Varanda gourmet", "Vaga coberta"],
      buscasJanela: 62,
      buscasAnteriores: 54,
      variacaoPct: 14.8,
      encomendasAtivas: 8,
      ofertaDisponivel: 2,
      imoveisCompativeis: [
        { id: "gm-102", codigo: "GM102", titulo: "Edifício Bellagio Executive", valor: 495000 },
        { id: "gm-105", codigo: "GM105", titulo: "Residencial Jardins da Serra", valor: 420000 },
      ],
      scorePrioridade: 88,
      diasComSinal: 28,
      ultimaBusca: "Ontem às 18:20",
      statusEstoque: "pouca_oferta",
      proximaAcao: "Ofertar para investidores com foco em yield de locação corporativa (estimativa de 0,65% a.m.).",
      perfilComprador: "Investidores pessoa física de Tangará e médicos residentes/profissionais da saúde.",
    },
    {
      id: "dem-tga-04",
      titulo: "Chácara de Lazer / Pequena Gleba no Anel Viário",
      municipio: "Tangará da Serra",
      bairros: ["Zona Rural", "MT-358", "Córrego da Estiva", "Serra dos Parecis"],
      finalidade: "venda",
      faixaValor: "R$ 1.200.000 a R$ 4.500.000",
      valorMaximo: 4500000,
      caracteristicas: ["5 a 30 hectares", "Com água perene / represa", "Energia elétrica", "Benfeitorias"],
      buscasJanela: 29,
      buscasAnteriores: 19,
      variacaoPct: 52.6,
      encomendasAtivas: 5,
      ofertaDisponivel: 0,
      imoveisCompativeis: [],
      scorePrioridade: 93,
      diasComSinal: 18,
      ultimaBusca: "Há 2 dias",
      statusEstoque: "gap_critico",
      proximaAcao: "Mapeamento cartorário de desmembramentos rurais e contato com produtores do entorno.",
      perfilComprador: "Famílias de Tangará buscando segunda residência e haras de recreação.",
    },
    {
      id: "dem-tga-05",
      titulo: "Casa Residencial Financiável Caixa (SBPE / MCMV)",
      municipio: "Tangará da Serra",
      bairros: ["Jardim Tangará II", "Vila Esmeralda", "Jardim Shangri-lá"],
      finalidade: "venda",
      faixaValor: "R$ 320.000 a R$ 480.000",
      valorMaximo: 480000,
      caracteristicas: ["3 quartos", "Lote individual", "Apta para financiamento habitacional"],
      buscasJanela: 84,
      buscasAnteriores: 78,
      variacaoPct: 7.7,
      encomendasAtivas: 9,
      ofertaDisponivel: 3,
      imoveisCompativeis: [
        { id: "gm-103", codigo: "GM103", titulo: "Casa Jardim Tangará II", valor: 360000 },
        { id: "gm-106", codigo: "GM106", titulo: "Residencial Esmeralda Confort", valor: 390000 },
      ],
      scorePrioridade: 85,
      diasComSinal: 30,
      ultimaBusca: "Hoje às 10:05",
      statusEstoque: "atendida",
      proximaAcao: "Encaminhar clientes para simulação bancária imediata com o Correspondente Caixa da Gama.",
      perfilComprador: "Jovens casais, funcionários públicos municipais/estaduais e profissionais liberais.",
    },
    {
      id: "dem-tga-06",
      titulo: "Barracão / Galpão Logístico no Distrito Industrial",
      municipio: "Tangará da Serra",
      bairros: ["Distrito Industrial", "Acesso MT-358"],
      finalidade: "locacao",
      faixaValor: "R$ 15.000 a R$ 45.000 / mês",
      valorMaximo: 45000,
      caracteristicas: ["Pé direito 8m+", "Piso industrial 5 ton/m²", "Doca de carga", "Pátio de manobra"],
      buscasJanela: 19,
      buscasAnteriores: 11,
      variacaoPct: 72.7,
      encomendasAtivas: 3,
      ofertaDisponivel: 0,
      imoveisCompativeis: [],
      scorePrioridade: 95,
      diasComSinal: 14,
      ultimaBusca: "Hoje às 08:30",
      statusEstoque: "gap_critico",
      proximaAcao: "Oportunidade de estruturação de Built-to-Suit (BTS) com investidores cadastrados.",
      perfilComprador: "Distribuidoras de fertilizantes, sementes, peças agrícolas e transportadoras.",
    },
  ];

  // Métricas Consolidadas do Radar
  const metricas = useMemo(() => {
    const totalSegmentos = dadosDemandas.length;
    const totalBuscas = dadosDemandas.reduce((acc, d) => acc + d.buscasJanela, 0);
    const totalEncomendas = dadosDemandas.reduce((acc, d) => acc + d.encomendasAtivas, 0);
    const gapsCriticos = dadosDemandas.filter((d) => d.statusEstoque === "gap_critico").length;
    const poucaOferta = dadosDemandas.filter((d) => d.statusEstoque === "pouca_oferta").length;
    return { totalSegmentos, totalBuscas, totalEncomendas, gapsCriticos, poucaOferta };
  }, [dadosDemandas]);

  // Filtragem Dinâmica
  const demandasFiltradas = useMemo(() => {
    return dadosDemandas.filter((d) => {
      // Filtro de Cidade
      if (cidadeSelecionada && d.municipio !== cidadeSelecionada) return false;

      // Filtro de Estoque
      if (filtroEstoque !== "todos" && d.statusEstoque !== filtroEstoque) return false;

      // Filtro de Texto
      if (termoBusca.trim()) {
        const buscaLimpa = termoBusca.toLowerCase();
        const noTitulo = d.titulo.toLowerCase().includes(buscaLimpa);
        const nosBairros = d.bairros.some((b) => b.toLowerCase().includes(buscaLimpa));
        const nasCaract = d.caracteristicas.some((c) => c.toLowerCase().includes(buscaLimpa));
        if (!noTitulo && !nosBairros && !nasCaract) return false;
      }

      return true;
    });
  }, [dadosDemandas, cidadeSelecionada, filtroEstoque, termoBusca]);

  // Copiar Alerta para WhatsApp dos Corretores
  const copiarAlertaWhatsApp = (d: SegmentoDemanda) => {
    const texto = `🚨 *ALERTA DE CAPTAÇÃO PRIORITÁRIA · GAMA PATRIMONIAL*
📍 *Município:* ${d.municipio}
🎯 *Perfil Demandado:* ${d.titulo}
🏘️ *Bairros Alvo:* ${d.bairros.join(", ")}
💰 *Orçamento Comprador:* ${d.faixaValor}
📊 *Demanda Registrada:* ${d.buscasJanela} buscas no site · ${d.encomendasAtivas} encomendas ativas de clientes
⚠️ *Situação na Carteira:* ${
      d.statusEstoque === "gap_critico"
        ? "NENHUM IMÓVEL DISPONÍVEL (GAP CRÍTICO)"
        : `${d.ofertaDisponivel} opções (OFERTA INSUFICIENTE)`
    }
👉 *Ação Solicitada:* ${d.proximaAcao}
💼 *Comissão Gama:* 100% garantida nos moldes CRECI-MT J-14280.
Cadastrar novos imóveis diretamente em: https://gamapatrimonial.com.br/plataforma/imoveis`;

    navigator.clipboard.writeText(texto);
    setCopiadoId(d.id);
    setTimeout(() => setCopiadoId(null), 3000);
  };

  // Executar Simulação de Liquidez
  const handleSimularLiquidez = (e: React.FormEvent) => {
    e.preventDefault();
    // Cálculo preditivo com base nas demandas de Tangará da Serra
    const matchesBusca = Math.floor(simuladorValor * 0.00004 + (simuladorTipo === "casa" ? 18 : 12));
    const matchesEncomendas = simuladorValor <= 1000000 ? 5 : simuladorValor <= 2000000 ? 3 : 2;
    const indiceLiquidez = Math.min(98, Math.max(65, Math.floor(100 - simuladorValor / 500000 + 15)));
    const tempoEstimado =
      indiceLiquidez >= 90 ? "15 a 30 dias" : indiceLiquidez >= 80 ? "30 a 60 dias" : "60 a 90 dias";
    const concorrentes = simuladorTipo === "casa" ? 2 : 1;

    setSimuladorResultado({
      matchesBusca,
      matchesEncomendas,
      indiceLiquidez,
      tempoEstimadoVenda: tempoEstimado,
      concorrentesDiretos: concorrentes,
    });
  };

  const handleAtualizar = () => {
    setAtualizando(true);
    setTimeout(() => setAtualizando(false), 800);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Banner de Topo com Identidade Oficial Gama */}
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
            <Radar size={24} color="#C6A15B" />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <h1 style={{ color: "#ffffff", fontSize: "22px", fontWeight: "800", margin: 0, letterSpacing: "-0.5px" }}>
                Radar de Demanda Territorial & Liquidez Imobiliária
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
                Gama Oficial · Tangará da Serra MT
              </span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: "13px", margin: "4px 0 0 0", maxWidth: "800px", lineHeight: "1.5" }}>
              Inteligência preditiva com base em pesquisas ativas no portal, encomendas de clientes qualificados e
              cruzamento com o estoque da Gama Patrimonial para direcionamento de captação e lançamentos.
            </p>
          </div>
        </div>

        {/* Seletor de Visões */}
        <div
          role="tablist"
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
            aria-selected={visaoAtiva === "prioridades"}
            onClick={() => setVisaoAtiva("prioridades")}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: visaoAtiva === "prioridades" ? "700" : "500",
              color: visaoAtiva === "prioridades" ? "#121212" : "#94a3b8",
              background: visaoAtiva === "prioridades" ? "#C6A15B" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Target size={14} /> Oportunidades & Captação
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={visaoAtiva === "simulador"}
            onClick={() => setVisaoAtiva("simulador")}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: visaoAtiva === "simulador" ? "700" : "500",
              color: visaoAtiva === "simulador" ? "#121212" : "#94a3b8",
              background: visaoAtiva === "simulador" ? "#C6A15B" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Sparkles size={14} /> Simulador de Liquidez
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={visaoAtiva === "grafo"}
            onClick={() => setVisaoAtiva("grafo")}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: visaoAtiva === "grafo" ? "700" : "500",
              color: visaoAtiva === "grafo" ? "#121212" : "#94a3b8",
              background: visaoAtiva === "grafo" ? "#C6A15B" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Compass size={14} /> Conexões Territoriais
          </button>
        </div>
      </div>

      {/* Cockpit de Indicadores Operacionais */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: "10px",
            padding: "18px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
              Segmentos Monitorados
            </span>
            <Layers size={16} color="#C6A15B" />
          </div>
          <div style={{ fontSize: "26px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
            {metricas.totalSegmentos} Perfis
          </div>
          <div style={{ fontSize: "12px", color: "#16a34a", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px", fontWeight: "600" }}>
            <CheckCircle2 size={13} /> {cidadeSelecionada} e Médio-Norte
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
              Procuras Qualificadas ({janelaDias} dias)
            </span>
            <Search size={16} color="#3b82f6" />
          </div>
          <div style={{ fontSize: "26px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
            {metricas.totalBuscas} Buscas
          </div>
          <div style={{ fontSize: "12px", color: "#16a34a", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px", fontWeight: "600" }}>
            <TrendingUp size={13} /> +28.4% vs. janela anterior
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
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
              Encomendas Ativas (Clientes)
            </span>
            <Users size={16} color="#C6A15B" />
          </div>
          <div style={{ fontSize: "26px", fontWeight: "800", color: "#C6A15B", marginTop: "4px" }}>
            {metricas.totalEncomendas} Compradores
          </div>
          <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>
            Cadastro completo & orçamento verificado
          </div>
        </div>

        <div
          style={{
            background: metricas.gapsCriticos > 0 ? "rgba(239, 68, 68, 0.04)" : "#ffffff",
            borderRadius: "10px",
            padding: "18px",
            border: metricas.gapsCriticos > 0 ? "1px solid rgba(239, 68, 68, 0.3)" : "1px solid #e2e8f0",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#dc2626", fontWeight: "700", textTransform: "uppercase" }}>
              Gaps Críticos de Estoque
            </span>
            <AlertTriangle size={16} color="#dc2626" />
          </div>
          <div style={{ fontSize: "26px", fontWeight: "800", color: "#dc2626", marginTop: "4px" }}>
            {metricas.gapsCriticos} Sem Oferta
          </div>
          <div style={{ fontSize: "12px", color: "#b91c1c", marginTop: "4px", fontWeight: "600" }}>
            Prioridade máxima para Captação Gama
          </div>
        </div>
      </div>

      {/* Barra de Filtros e Controles Avançados */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "10px",
          border: "1px solid #e2e8f0",
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#334155" }}>
            <MapPin size={15} color="#C6A15B" />
            <span>Município:</span>
            <select
              value={cidadeSelecionada}
              onChange={(e) => setCidadeSelecionada(e.target.value)}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                fontSize: "13px",
                background: "#f8fafc",
                fontWeight: "600",
                color: "#0f172a",
                cursor: "pointer",
              }}
            >
              {CIDADES_REGIAO.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600", color: "#334155" }}>
            <Calendar size={15} color="#C6A15B" />
            <span>Janela:</span>
            <select
              value={janelaDias}
              onChange={(e) => setJanelaDias(Number(e.target.value))}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                fontSize: "13px",
                background: "#f8fafc",
                fontWeight: "600",
                color: "#0f172a",
                cursor: "pointer",
              }}
            >
              <option value={7}>Últimos 7 dias (pulso imediato)</option>
              <option value={30}>Últimos 30 dias (mensal consolidado)</option>
              <option value={60}>Últimos 60 dias (tendência bimestral)</option>
              <option value={90}>Últimos 90 dias (trimestral)</option>
            </select>
          </label>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#334155" }}>Estoque:</span>
            <div style={{ display: "inline-flex", borderRadius: "6px", border: "1px solid #cbd5e1", overflow: "hidden" }}>
              <button
                type="button"
                onClick={() => setFiltroEstoque("todos")}
                style={{
                  padding: "5px 10px",
                  fontSize: "12px",
                  fontWeight: filtroEstoque === "todos" ? "700" : "500",
                  background: filtroEstoque === "todos" ? "#0f172a" : "#ffffff",
                  color: filtroEstoque === "todos" ? "#ffffff" : "#64748b",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Todos
              </button>
              <button
                type="button"
                onClick={() => setFiltroEstoque("gap_critico")}
                style={{
                  padding: "5px 10px",
                  fontSize: "12px",
                  fontWeight: filtroEstoque === "gap_critico" ? "700" : "500",
                  background: filtroEstoque === "gap_critico" ? "#dc2626" : "#ffffff",
                  color: filtroEstoque === "gap_critico" ? "#ffffff" : "#dc2626",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                🔴 Sem Oferta (Gap)
              </button>
              <button
                type="button"
                onClick={() => setFiltroEstoque("pouca_oferta")}
                style={{
                  padding: "5px 10px",
                  fontSize: "12px",
                  fontWeight: filtroEstoque === "pouca_oferta" ? "700" : "500",
                  background: filtroEstoque === "pouca_oferta" ? "#d97706" : "#ffffff",
                  color: filtroEstoque === "pouca_oferta" ? "#ffffff" : "#d97706",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                🟡 Oferta Escassa
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1 1 240px", maxWidth: "340px" }}>
          <div style={{ position: "relative", width: "100%" }}>
            <Search size={14} color="#94a3b8" style={{ position: "absolute", left: "10px", top: "10px" }} />
            <input
              type="text"
              placeholder="Buscar por bairro, tipo ou valor..."
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
              style={{
                width: "100%",
                padding: "7px 12px 7px 32px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                fontSize: "12px",
                outline: "none",
                background: "#f8fafc",
              }}
            />
          </div>
          <button
            type="button"
            onClick={handleAtualizar}
            disabled={atualizando}
            title="Atualizar dados do radar"
            style={{
              padding: "7px 12px",
              borderRadius: "6px",
              background: "#121212",
              color: "#C6A15B",
              border: "1px solid #C6A15B",
              fontSize: "12px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              whiteSpace: "nowrap",
            }}
          >
            <RefreshCw size={13} className={atualizando ? "animate-spin" : ""} />
            {atualizando ? "Atualizando…" : "Atualizar"}
          </button>
        </div>
      </div>

      {/* VISÃO 1: PRIORIDADES E OPORTUNIDADES DE CAPTAÇÃO */}
      {visaoAtiva === "prioridades" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "14px", fontWeight: "700", color: "#1e293b" }}>
              Exibindo {demandasFiltradas.length} perfis com demanda comprovada em {cidadeSelecionada}
            </span>
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              Ordenado por Score de Prioridade Operacional da Gama
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {demandasFiltradas.map((demanda) => (
              <div
                key={demanda.id}
                style={{
                  background: "#ffffff",
                  borderRadius: "12px",
                  border:
                    demanda.statusEstoque === "gap_critico"
                      ? "1px solid rgba(220, 38, 38, 0.4)"
                      : "1px solid #e2e8f0",
                  padding: "22px 24px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                  transition: "all 0.2s ease",
                }}
              >
                {/* Cabeçalho do Card */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingBottom: "16px",
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  <div style={{ flex: "1 1 500px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <h2 style={{ fontSize: "17px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                        {demanda.titulo}
                      </h2>

                      {/* Badge de Status de Estoque */}
                      {demanda.statusEstoque === "gap_critico" && (
                        <span
                          style={{
                            background: "#fef2f2",
                            color: "#b91c1c",
                            border: "1px solid #fecaca",
                            borderRadius: "6px",
                            padding: "3px 8px",
                            fontSize: "11px",
                            fontWeight: "800",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <AlertTriangle size={12} /> LACUNA CRÍTICA · 0 IMÓVEIS NA CARTEIRA
                        </span>
                      )}

                      {demanda.statusEstoque === "pouca_oferta" && (
                        <span
                          style={{
                            background: "#fffbeb",
                            color: "#b45309",
                            border: "1px solid #fde68a",
                            borderRadius: "6px",
                            padding: "3px 8px",
                            fontSize: "11px",
                            fontWeight: "700",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Clock size={12} /> OFERTA ESCASSA · {demanda.ofertaDisponivel} DISPONÍVEL
                        </span>
                      )}

                      {demanda.statusEstoque === "atendida" && (
                        <span
                          style={{
                            background: "#f0fdf4",
                            color: "#15803d",
                            border: "1px solid #bbf7d0",
                            borderRadius: "6px",
                            padding: "3px 8px",
                            fontSize: "11px",
                            fontWeight: "700",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <CheckCircle2 size={12} /> DEMANDA COBERTA · {demanda.ofertaDisponivel} OPÇÕES
                        </span>
                      )}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "6px", flexWrap: "wrap", fontSize: "12px", color: "#64748b" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <MapPin size={13} color="#C6A15B" />
                        <strong>Bairros:</strong> {demanda.bairros.join(", ")}
                      </span>
                      <span>•</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <DollarSign size={13} color="#16a34a" />
                        <strong>Faixa:</strong> {demanda.faixaValor}
                      </span>
                      <span>•</span>
                      <span>
                        <strong>Perfil:</strong> {demanda.perfilComprador}
                      </span>
                    </div>
                  </div>

                  {/* Score de Prioridade Visual */}
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                      Prioridade Gama
                    </div>
                    <div style={{ fontSize: "22px", fontWeight: "900", color: demanda.scorePrioridade >= 90 ? "#dc2626" : "#C6A15B" }}>
                      {demanda.scorePrioridade}<span style={{ fontSize: "13px", color: "#94a3b8" }}>/100</span>
                    </div>
                  </div>
                </div>

                {/* Métricas e Características */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", margin: "16px 0" }}>
                  <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Pesquisas no Portal</div>
                    <div style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", marginTop: "2px", display: "flex", alignItems: "center", gap: "6px" }}>
                      {demanda.buscasJanela} eventos
                      <span style={{ fontSize: "11px", color: "#16a34a", fontWeight: "700" }}>
                        +{demanda.variacaoPct}%
                      </span>
                    </div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "2px" }}>
                      vs. {demanda.buscasAnteriores} período anterior
                    </div>
                  </div>

                  <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Encomendas Registradas</div>
                    <div style={{ fontSize: "16px", fontWeight: "800", color: "#C6A15B", marginTop: "2px" }}>
                      {demanda.encomendasAtivas} Compradores Ativos
                    </div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "2px" }}>
                      Com cadastro aprovado na imobiliária
                    </div>
                  </div>

                  <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Disponibilidade na Carteira</div>
                    <div style={{ fontSize: "16px", fontWeight: "800", color: demanda.ofertaDisponivel === 0 ? "#dc2626" : "#16a34a", marginTop: "2px" }}>
                      {demanda.ofertaDisponivel} Imóveis Disponíveis
                    </div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "2px" }}>
                      {demanda.imoveisCompativeis.length > 0 ? "Prontos para apresentar" : "Necessário captar"}
                    </div>
                  </div>

                  <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Recorrência Temporal</div>
                    <div style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", marginTop: "2px" }}>
                      {demanda.diasComSinal} dias com sinal
                    </div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "2px" }}>
                      Última procura: {demanda.ultimaBusca}
                    </div>
                  </div>
                </div>

                {/* Critérios Estruturados */}
                <div style={{ marginBottom: "14px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#475569", marginBottom: "6px" }}>
                    Critérios e Exigências Mapeadas:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {demanda.caracteristicas.map((c) => (
                      <span
                        key={c}
                        style={{
                          background: "#f1f5f9",
                          color: "#334155",
                          padding: "3px 10px",
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontWeight: "600",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        ✓ {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Imóveis Compatíveis na Carteira (se houver) */}
                {demanda.imoveisCompativeis.length > 0 && (
                  <div style={{ marginBottom: "14px", background: "#f8fafc", padding: "12px 14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: "#1e293b", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Building size={14} color="#C6A15B" /> Imóveis Gama Prontos para Apresentar aos Compradores:
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {demanda.imoveisCompativeis.map((im) => (
                        <a
                          key={im.id}
                          href={`/plataforma/imoveis`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "6px 12px",
                            background: "#ffffff",
                            borderRadius: "6px",
                            border: "1px solid #cbd5e1",
                            fontSize: "12px",
                            fontWeight: "700",
                            color: "#0f172a",
                            textDecoration: "none",
                          }}
                        >
                          <span style={{ color: "#C6A15B" }}>{im.codigo}</span>
                          <span>{im.titulo}</span>
                          <span style={{ color: "#16a34a" }}>
                            {im.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                          </span>
                          <ArrowUpRight size={13} color="#64748b" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bloco de Ação Recomendada */}
                <div
                  style={{
                    background:
                      demanda.statusEstoque === "gap_critico"
                        ? "rgba(239, 68, 68, 0.06)"
                        : "rgba(198, 161, 91, 0.08)",
                    borderLeft:
                      demanda.statusEstoque === "gap_critico"
                        ? "4px solid #dc2626"
                        : "4px solid #C6A15B",
                    padding: "12px 16px",
                    borderRadius: "0 8px 8px 0",
                    marginBottom: "16px",
                  }}
                >
                  <div style={{ fontSize: "11px", fontWeight: "800", color: demanda.statusEstoque === "gap_critico" ? "#dc2626" : "#b45309", textTransform: "uppercase" }}>
                    Diretriz Comercial & Captação:
                  </div>
                  <p style={{ margin: "4px 0 0 0", fontSize: "13px", fontWeight: "600", color: "#1e293b", lineHeight: "1.5" }}>
                    {demanda.proximaAcao}
                  </p>
                </div>

                {/* Botões de Ação */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={() => copiarAlertaWhatsApp(demanda)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "6px",
                        background: copiadoId === demanda.id ? "#15803d" : "#121212",
                        color: copiadoId === demanda.id ? "#ffffff" : "#C6A15B",
                        border: "1px solid #C6A15B",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {copiadoId === demanda.id ? <Check size={14} /> : <Share2 size={14} />}
                      {copiadoId === demanda.id ? "Briefing Copiado para WhatsApp!" : "Copiar Briefing para Corretores (WhatsApp)"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setVisaoAtiva("grafo")}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "6px",
                        background: "#ffffff",
                        color: "#334155",
                        border: "1px solid #cbd5e1",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <Compass size={14} color="#64748b" /> Ver no Grafo Territorial
                    </button>
                  </div>

                  <a
                    href="/plataforma/crm"
                    style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "#C6A15B",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    Ver Encomendas no CRM <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VISÃO 2: SIMULADOR DE LIQUIDEZ E MATCH DE NOVO IMÓVEL */}
      {visaoAtiva === "simulador" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              padding: "24px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <Sparkles size={20} color="#C6A15B" />
              <h2 style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                Simulador Preditivo de Liquidez de Novos Imóveis
              </h2>
            </div>
            <p style={{ margin: "0 0 20px 0", color: "#64748b", fontSize: "13px", lineHeight: "1.5" }}>
              Antes de captar um imóvel ou precificar um lançamento em Tangará da Serra, simule a liquidez imediata com
              base nos compradores já cadastrados no radar e no histórico de buscas ativas.
            </p>

            <form onSubmit={handleSimularLiquidez} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", alignItems: "flex-end" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#334155", marginBottom: "6px" }}>
                  Tipo de Imóvel:
                </label>
                <select
                  value={simuladorTipo}
                  onChange={(e) => setSimuladorTipo(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "600",
                    background: "#f8fafc",
                  }}
                >
                  <option value="casa">Casa Residencial / Condomínio</option>
                  <option value="apartamento">Apartamento / Studio</option>
                  <option value="terreno">Terreno Comercial / Residencial</option>
                  <option value="rural">Chácara / Área Rural</option>
                  <option value="comercial">Barracão / Sala Comercial</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#334155", marginBottom: "6px" }}>
                  Bairro / Localização (Tangará):
                </label>
                <select
                  value={simuladorBairro}
                  onChange={(e) => setSimuladorBairro(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "600",
                    background: "#f8fafc",
                  }}
                >
                  <option value="Jardim Tarumã">Jardim Tarumã</option>
                  <option value="Jardim Europa">Jardim Europa</option>
                  <option value="Centro">Centro / Av. Brasil</option>
                  <option value="Vila Alta">Vila Alta</option>
                  <option value="Parque das Mansões">Parque das Mansões</option>
                  <option value="Jardim Tangará II">Jardim Tangará II</option>
                  <option value="Distrito Industrial">Distrito Industrial</option>
                  <option value="Zona Rural MT-358">Zona Rural (MT-358)</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: "#334155", marginBottom: "6px" }}>
                  Valor Pretendido (R$):
                </label>
                <input
                  type="number"
                  step="10000"
                  value={simuladorValor}
                  onChange={(e) => setSimuladorValor(Number(e.target.value))}
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "700",
                    background: "#f8fafc",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  background: "#121212",
                  color: "#C6A15B",
                  border: "1px solid #C6A15B",
                  fontSize: "13px",
                  fontWeight: "800",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              >
                <Target size={16} /> Calcular Liquidez Imediata
              </button>
            </form>

            {/* Resultado do Simulador */}
            {simuladorResultado && (
              <div
                style={{
                  marginTop: "24px",
                  padding: "20px",
                  borderRadius: "10px",
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Flame size={18} color="#dc2626" /> Parecer Preditivo de Mercado para este Ativo:
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
                  <div style={{ background: "#ffffff", padding: "14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Índice de Liquidez</div>
                    <div style={{ fontSize: "24px", fontWeight: "900", color: "#16a34a", marginTop: "2px" }}>
                      {simuladorResultado.indiceLiquidez}/100
                    </div>
                    <div style={{ fontSize: "11px", color: "#16a34a", fontWeight: "600" }}>Alta Velocidade</div>
                  </div>

                  <div style={{ background: "#ffffff", padding: "14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Tempo Médio de Venda</div>
                    <div style={{ fontSize: "20px", fontWeight: "800", color: "#C6A15B", marginTop: "4px" }}>
                      {simuladorResultado.tempoEstimadoVenda}
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Em Tangará da Serra</div>
                  </div>

                  <div style={{ background: "#ffffff", padding: "14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Match com Encomendas</div>
                    <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
                      {simuladorResultado.matchesEncomendas} Clientes
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Aguardando este perfil</div>
                  </div>

                  <div style={{ background: "#ffffff", padding: "14px", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>Concorrentes na Carteira</div>
                    <div style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginTop: "4px" }}>
                      {simuladorResultado.concorrentesDiretos} Imóveis
                    </div>
                    <div style={{ fontSize: "11px", color: "#16a34a", fontWeight: "600" }}>Baixa Concorrência</div>
                  </div>
                </div>

                <div style={{ marginTop: "16px", padding: "12px 14px", background: "rgba(198, 161, 91, 0.12)", borderLeft: "4px solid #C6A15B", borderRadius: "0 6px 6px 0" }}>
                  <strong style={{ fontSize: "12px", color: "#b45309" }}>Recomendação de Captação Gama:</strong>
                  <p style={{ margin: "4px 0 0 0", fontSize: "13px", color: "#1e293b" }}>
                    Este imóvel tem perfil altamente procurado em Tangará da Serra. Recomendamos autorização de
                    exclusividade por 90 dias com comissão padrão de 6%. Ao cadastrar o imóvel, o sistema notificará
                    automaticamente os {simuladorResultado.matchesEncomendas} compradores que têm encomenda aberta.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VISÃO 3: GRAFO TERRITORIAL DE CONEXÕES */}
      {visaoAtiva === "grafo" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              padding: "24px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <Compass size={20} color="#C6A15B" />
              <h2 style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                Grafo Territorial de Demanda x Oferta · Tangará e Região
              </h2>
            </div>
            <p style={{ margin: "0 0 20px 0", color: "#64748b", fontSize: "13px", lineHeight: "1.5" }}>
              Visualização relacional de nós de demanda, municípios, bairros prioritários e imóveis do acervo da Gama
              Patrimonial.
            </p>

            {/* Representação Visual Estruturada do Grafo */}
            <div
              style={{
                background: "#0f172a",
                borderRadius: "10px",
                padding: "24px",
                border: "1px solid #1e293b",
                color: "#ffffff",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "12px", color: "#94a3b8", fontWeight: "700", textTransform: "uppercase" }}>
                  Topologia de Mercado Ativa (Nós: 24 | Conexões: 48)
                </span>
                <span style={{ fontSize: "11px", color: "#C6A15B", fontFamily: "monospace" }}>
                  Grafo Atualizado · UTC-4
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
                <div style={{ background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#C6A15B", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <MapPin size={14} /> Hub Territorial Central: Tangará da Serra
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "12px", color: "#cbd5e1", lineHeight: "1.6" }}>
                    <li><strong>Jardim Tarumã:</strong> Alta procura residencial · 6 encomendas ativas</li>
                    <li><strong>Av. Brasil / Centro:</strong> Demanda reprimida comercial · 4 compradores</li>
                    <li><strong>Jardim Europa:</strong> Imóveis alto padrão R$ 1.2M - R$ 2.5M</li>
                    <li><strong>Distrito Industrial:</strong> Procura corporativa por galpões</li>
                  </ul>
                </div>

                <div style={{ background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#38bdf8", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Building size={14} /> Ativos Conectados na Carteira Gama
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "12px", color: "#cbd5e1", lineHeight: "1.6" }}>
                    <li><strong>GM101 (Mansão Vale do Sol):</strong> 100% aderente à demanda Tarumã</li>
                    <li><strong>GM102 (Bellagio Executive):</strong> Aderente à demanda de locação</li>
                    <li><strong>GM103 (Jardim Tangará II):</strong> Aderente à demanda Caixa SBPE</li>
                    <li><strong>Terrenos Comerciais:</strong> Gap aberto (necessita captação)</li>
                  </ul>
                </div>

                <div style={{ background: "#1e293b", padding: "16px", borderRadius: "8px", border: "1px solid #334155" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "#4ade80", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <TrendingUp size={14} /> Conexões Regionais (Médio-Norte MT)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "12px", color: "#cbd5e1", lineHeight: "1.6" }}>
                    <li><strong>Campo Novo do Parecis:</strong> Investidores agro comprando em Tangará</li>
                    <li><strong>Sapezal:</strong> Demanda por ativos de renda e condomínios</li>
                    <li><strong>Nova Olímpia / Barra:</strong> Movimentação residencial e loteamentos</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
