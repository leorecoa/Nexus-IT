# 🛰️ Nexus IT Dashboard - Enterprise Operations Suite

O **Nexus IT Dashboard** é uma plataforma de monitoramento e orquestração de infraestrutura de alto desempenho, projetada para fornecer visibilidade total sobre ecossistemas de TI complexos. Da saúde física dos servidores à governança de deploys críticos, o sistema integra métricas em tempo real com uma interface customizável e orientada a dados.

## 🛠️ Arquitetura e Engenharia de Software

O projeto foi construído sob princípios de **Engenharia de Frontend Moderna**, priorizando performance, manutenibilidade e escalabilidade:

- **Core Engine:** React 19 com arquitetura funcional e Hooks customizados.
- **State Management:** Implementação de **Zustand** para gerenciamento de estado atômico com persistência local (LocalStorage), garantindo que a configuração do dashboard do usuário sobreviva a recarregamentos.
- **UI/UX Framework:** Tailwind CSS para design system utility-first, permitindo um "Dark Mode" nativo e responsividade extrema.
- **Visualização de Dados:** 
    - **Recharts** para telemetria de performance (CPU/RAM/Network).
    - **SVG DAG (Directed Acyclic Graph):** Motor gráfico customizado para visualização de pipelines CI/CD, permitindo rastrear o fluxo de dados em estruturas complexas.
- **Layout Engine:** Integração com `react-grid-layout` para permitir que o operador personalize sua estação de trabalho (NOC style).

## 🚀 Funcionalidades de Engenharia de Destaque

### 1. Orquestração CI/CD (Automation Module)
O "padrão ouro" deste dashboard. Diferente de listas estáticas, implementamos um motor de simulação que suporta:
- **Multi-Runner Fleet:** Visualização de múltiplos builds paralelos em máquinas virtuais distintas.
- **Stochastic Failure Engine:** Simulação de falhas aleatórias para testes de resiliência e resposta a incidentes.
- **Governance Gates:** Sistema de RBAC (Role-Based Access Control) onde apenas usuários com a role `OWNER` podem aprovar deploys em produção.

### 2. Monitoramento de NOC (Network Operations Center)
- Visualização de infraestrutura híbrida (AWS, Azure, On-Premise).
- Telemetria live com indicadores de saúde (Healthy, Warning, Critical).

### 3. Gestão de Incidentes e Auditoria
- Exportação dinâmica de logs em CSV para conformidade e auditoria.
- Linha do tempo de pós-morte (Post-Mortem) para análise de causa raiz.

## 🎨 Design System
- **Estética NOC (Nerve Center):** Interface limpa com alto contraste em pontos de atenção (alertas).
- **Micro-interações:** Feedback visual em botões, estados de hover e transições suaves de layout.
- **Acessibilidade:** Uso de padrões ARIA e contraste de cores verificado para operações de longa duração.

## 💡 Sugestões de Evolução Profissional

Para transformar este dashboard em um produto de produção real, as seguintes integrações são sugeridas:

1. **Observabilidade (Full Stack):** Conexão via WebSockets com Prometheus ou Datadog para dados reais de telemetria.
2. **Autenticação Segura:** Implementação de Auth0 ou Okta para gestão de identidades e MFA.
3. **Log Aggregation:** Integração com ELK Stack (Elasticsearch, Logstash, Kibana) para busca profunda nos logs de pipeline.
4. **Infraestrutura como Código (IaC):** Botões para disparar planos do Terraform ou Ansible diretamente da aba de "Capacity".

---

**Desenvolvido com foco em excelência técnica e design minimalista.** 🚀
