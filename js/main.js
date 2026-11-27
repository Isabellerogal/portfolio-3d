
// =============================================
// PORTFÓLIO — ISABELLE ROGALEWSKI MARQUES
// CASES, INTERAÇÕES E RESPONSIVIDADE FINAL
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.matchMedia(
        "(max-width: 900px)"
    );

    // =========================================
    // CASES PROFISSIONAIS
    // =========================================

    const cases = [

        {
            numero: "01",
            categoria: "GESTÃO DE ATIVOS",
            titulo: "Localização de equipamento perdido",
            simbolo: "⌕",
            status: "Equipamento localizado",

            resumo: `
                Investigação para identificar a localização
                física de um computador dentro de uma operação.
            `,

            problema: `
                Um computador não estava localizado na posição
                de atendimento esperada. Era necessário
                encontrar o equipamento dentro da operação.
            `,

            investigacao: `
                Realizei uma busca presencial pelas posições
                de atendimento (PAs), verificando as informações
                de identificação dos computadores e seus
                respectivos domínios no ambiente Windows.
            `,

            acao: `
                Percorri as posições de atendimento de forma
                sistemática, utilizando as informações de
                identificação das máquinas como referência
                até encontrar o equipamento procurado.
            `,

            resultado: `
                Equipamento localizado por meio de uma
                investigação organizada, aplicando conhecimentos
                de infraestrutura e identificação de computadores.
            `,

            aprendizado: `
                A importância da organização, da atenção aos
                detalhes e da identificação correta dos ativos
                tecnológicos para solucionar problemas.
            `,

            habilidades: [
                "Infraestrutura",
                "Windows",
                "Gestão de ativos",
                "Pensamento analítico"
            ]
        },

        {
            numero: "02",
            categoria: "DIAGNÓSTICO DE HARDWARE",
            titulo: "Falha nas conexões de um notebook",
            simbolo: "⌘",
            status: "Equipamento substituído",

            resumo: `
                Diagnóstico de uma falha envolvendo um
                adaptador e as portas de conexão de um notebook.
            `,

            problema: `
                Um notebook apresentava problemas no
                funcionamento de um adaptador, prejudicando
                a utilização do equipamento.
            `,

            investigacao: `
                Iniciamos o diagnóstico verificando as tomadas
                utilizadas e as conexões físicas do adaptador.

                Investigamos a possibilidade de mau contato
                e realizamos testes nas diferentes portas
                do notebook, buscando identificar se a falha
                estava restrita a uma conexão específica.
            `,

            acao: `
                Como nenhuma das portas testadas apresentou
                funcionamento adequado com o adaptador,
                realizamos a substituição do notebook
                por outro equipamento.
            `,

            resultado: `
                Disponibilização de outro computador como
                solução de contingência para permitir a
                continuidade das atividades.

                A causa interna da falha não foi confirmada.
            `,

            aprendizado: `
                Aplicar testes progressivos, eliminar hipóteses
                e considerar soluções de contingência quando
                não é possível realizar a correção imediata
                de um equipamento.
            `,

            habilidades: [
                "Hardware",
                "Troubleshooting",
                "Diagnóstico técnico",
                "Continuidade operacional"
            ]
        },

        {
            numero: "03",
            categoria: "SUPORTE ERP",
            titulo: "Correção de falha de acesso ao KORP",
            simbolo: "◈",
            status: "Atualização realizada",

            resumo: `
                Atendimento remoto para solucionar uma
                dificuldade de acesso ao sistema corporativo.
            `,

            problema: `
                Durante um atendimento relacionado à liberação
                de acesso, foi identificada uma dificuldade
                para iniciar o sistema KORP ERP.
            `,

            investigacao: `
                Avaliei a situação e consultei a equipe de
                infraestrutura sobre a necessidade de
                reinstalação ou atualização do sistema.
            `,

            acao: `
                Com a orientação recebida, realizei o atendimento
                remoto e instalei a versão correta do sistema
                sobre a instalação existente, sem necessidade
                de desinstalação prévia.
            `,

            resultado: `
                Atualização da instalação do sistema,
                evitando uma desinstalação desnecessária.
            `,

            aprendizado: `
                Avaliar alternativas de correção antes
                de executar procedimentos mais invasivos
                e buscar orientação técnica quando necessário.
            `,

            habilidades: [
                "KORP ERP",
                "AnyDesk",
                "Suporte remoto",
                "Instalação de software"
            ]
        },

        {
            numero: "04",
            categoria: "SISTEMAS CORPORATIVOS",
            titulo: "Gerenciamento de acessos e permissões",
            simbolo: "◇",
            status: "Atividade recorrente",

            resumo: `
                Análise e configuração de permissões
                conforme as necessidades dos usuários.
            `,

            problema: `
                Colaboradores necessitavam de acesso a
                determinados módulos do ERP para executar
                suas atividades operacionais.
            `,

            investigacao: `
                Identifiquei os módulos solicitados, os
                caminhos de acesso, as necessidades dos
                setores e os usuários de referência para
                análise de permissões e espelhamento.
            `,

            acao: `
                Realizei a configuração dos acessos autorizados,
                considerando as necessidades apresentadas
                e os procedimentos internos de liberação.

                Também acompanhei a validação dos acessos
                com os usuários.
            `,

            resultado: `
                Adequação das permissões às necessidades
                operacionais, respeitando as autorizações
                e os procedimentos estabelecidos.
            `,

            aprendizado: `
                Compreender a relação entre segurança,
                permissões, regras de negócio e
                continuidade das atividades.
            `,

            habilidades: [
                "ERP",
                "Controle de acessos",
                "Permissões",
                "Regras de negócio"
            ]
        },

        {
            numero: "05",
            categoria: "MELHORIA DE PROCESSOS",
            titulo: "Padronização da triagem de chamados",
            simbolo: "↗",
            status: "Padronização desenvolvida",

            resumo: `
                Organização das informações necessárias
                para análise e direcionamento dos chamados.
            `,

            problema: `
                Alguns chamados necessitavam de informações
                complementares para compreender corretamente
                a situação, a urgência e o impacto operacional.
            `,

            investigacao: `
                Identifiquei quais informações deveriam ser
                confirmadas durante o contato com o usuário,
                incluindo impacto, prioridade, prazo e
                existência de atendimentos anteriores.
            `,

            acao: `
                Estruturei mensagens padronizadas de triagem,
                acompanhamento, validação e encerramento
                dos chamados, facilitando o registro das
                informações necessárias para o atendimento.
            `,

            resultado: `
                Criação de um padrão de comunicação
                e documentação para apoiar a organização
                e o direcionamento das demandas de TI.
            `,

            aprendizado: `
                A padronização contribui para a clareza
                das informações e para uma condução
                mais organizada dos atendimentos.
            `,

            habilidades: [
                "GLPI",
                "ITSM",
                "Padronização",
                "Melhoria contínua",
                "Comunicação"
            ]
        },

        {
            numero: "06",
            categoria: "ANÁLISE DE SISTEMAS",
            titulo: "Investigação de integração ERP e WMS",
            simbolo: "⇄",
            status: "Participação na investigação",

            resumo: `
                Apoio à análise de ocorrências relacionadas
                à integração entre sistemas corporativos.
            `,

            problema: `
                Ocorrência de problemas relacionados à
                integração entre o ERP e o sistema WMS,
                com impacto em atividades operacionais.
            `,

            investigacao: `
                Levantamento das informações apresentadas
                pelos usuários, identificação dos processos
                envolvidos e análise inicial da situação.
            `,

            acao: `
                Realizei a triagem da ocorrência, o registro
                das evidências disponíveis e o acompanhamento
                da demanda para direcionamento técnico.
            `,

            resultado: `
                Apoio à investigação e ao encaminhamento
                do incidente.

                A resolução técnica definitiva não está
                confirmada neste relato.
            `,

            aprendizado: `
                Compreender a importância das integrações
                entre sistemas, das regras de negócio e
                da comunicação entre equipes durante
                a investigação de incidentes.
            `,

            habilidades: [
                "KORP ERP",
                "WMS",
                "Integrações",
                "Gestão de incidentes"
            ]
        }

    ];

    // =========================================
    // ESTILO DOS CASES PROFISSIONAIS
    // =========================================

    function criarEstiloCases() {

        document.getElementById("casesStyles")?.remove();

        const style = document.createElement("style");

        style.id = "casesStyles";

        style.textContent = `

            #cases {
                position: relative;
                background: radial-gradient(
                    ellipse at 80% 20%,
                    #21160f,
                    #101010 55%
                );
                border-top: 1px solid #f9731615;
                border-bottom: 1px solid #f9731615;
            }

            .cases-grid {
                display: grid;
                grid-template-columns:
                    repeat(2, minmax(0, 1fr));
                gap: 24px;
                align-items: start;
            }

            .case-card {
                position: relative;
                min-width: 0;
                overflow: hidden;
                background: #171717;
                border: 1px solid #302a25;
                border-radius: 15px;
                transition:
                    border-color .3s,
                    box-shadow .3s;
            }

            .case-card:hover {
                border-color: #f9731670;
                box-shadow: 0 12px 35px #f973160a;
            }

            .case-card[open] {
                border-color: #f9731670;
            }

            .case-card summary {
                padding: 28px;
                list-style: none;
                cursor: pointer;
            }

            .case-card summary::-webkit-details-marker {
                display: none;
            }

            .case-card summary:focus-visible {
                outline: 2px solid #f97316;
                outline-offset: -4px;
            }

            .case-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 24px;
            }

            .case-icon {
                display: grid;
                place-items: center;
                width: 55px;
                height: 55px;
                color: #f97316;
                background: #f9731610;
                border: 1px solid #f9731630;
                border-radius: 12px;
                font-size: 2rem;
                transition: .3s;
            }

            .case-card:hover .case-icon {
                background: #f9731620;
                box-shadow: 0 0 20px #f9731620;
            }

            .case-number {
                color: #f97316;
                font-family: "Space Grotesk", Arial, sans-serif;
                font-size: 3rem;
                font-weight: 700;
                line-height: 1;
            }

            @supports (-webkit-text-stroke: 1px orange) {

                .case-number {
                    color: transparent;
                    -webkit-text-stroke: 1px #f9731670;
                }

            }

            .case-category {
                display: block;
                color: #f97316;
                font-size: .65rem;
                font-weight: 800;
                letter-spacing: 2px;
                margin-bottom: 12px;
            }

            .case-title {
                color: #f5f5f5;
                font-family: "Space Grotesk", Arial, sans-serif;
                font-size: 1.5rem;
                line-height: 1.35;
                margin-bottom: 14px;
            }

            .case-summary {
                color: #aaa;
                font-size: .88rem;
                line-height: 1.8;
                margin-bottom: 22px;
            }

            .case-status {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                color: #ffad72;
                background: #f973160c;
                border: 1px solid #f9731630;
                border-radius: 5px;
                font-size: .68rem;
                font-weight: 700;
                padding: 7px 10px;
                margin-bottom: 22px;
            }

            .case-status::before {
                content: "";
                width: 6px;
                height: 6px;
                flex-shrink: 0;
                border-radius: 50%;
                background: #f97316;
                box-shadow: 0 0 8px #f97316;
            }

            .case-expand {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding-top: 18px;
                border-top: 1px solid #ffffff0d;
                color: #f97316;
                font-size: .82rem;
                font-weight: 800;
            }

            .case-expand-icon {
                font-size: 1.5rem;
                transition: transform .3s;
            }

            .case-card[open] .case-expand-icon {
                transform: rotate(45deg);
            }

            .case-card[open] .case-open-text {
                display: none;
            }

            .case-close-text {
                display: none;
            }

            .case-card[open] .case-close-text {
                display: inline;
            }

            .case-body {
                padding: 0 28px 28px;
            }

            .case-step {
                position: relative;
                padding: 0 0 24px 25px;
                border-left: 1px solid #f9731630;
            }

            .case-step::before {
                content: "";
                position: absolute;
                top: 3px;
                left: -5px;
                width: 9px;
                height: 9px;
                border-radius: 50%;
                background: #f97316;
                box-shadow: 0 0 10px #f9731650;
            }

            .case-step h4 {
                color: #f97316;
                font-size: .78rem;
                font-weight: 800;
                letter-spacing: 1px;
                margin-bottom: 10px;
            }

            .case-step p {
                color: #b8b8b8;
                font-size: .87rem;
                line-height: 1.85;
            }

            .case-learning {
                background: #f9731609;
                border: 1px solid #f9731625;
                border-left: 3px solid #f97316;
                border-radius: 8px;
                padding: 18px;
                margin: 5px 0 25px;
            }

            .case-learning h4 {
                color: #f97316;
                font-size: .8rem;
                margin-bottom: 10px;
            }

            .case-learning p {
                color: #b8b8b8;
                font-size: .85rem;
                line-height: 1.8;
            }

            .case-skills-title {
                color: #f5f5f5;
                font-size: .72rem;
                font-weight: 800;
                letter-spacing: 1.5px;
                margin-bottom: 14px;
            }

            .cases-note {
                display: flex;
                align-items: flex-start;
                gap: 15px;
                background: #f9731607;
                border: 1px solid #f9731620;
                border-radius: 10px;
                padding: 22px;
                margin-top: 35px;
            }

            .cases-note-icon {
                color: #f97316;
                font-size: 1.5rem;
            }

            .cases-note p {
                color: #999;
                font-size: .8rem;
                line-height: 1.8;
            }

        `;

        document.head.appendChild(style);

    }

    criarEstiloCases();

    // =========================================
    // CRIAÇÃO DOS CARDS
    // =========================================

    function criarCardCase(item) {

        return `

            <details class="case-card reveal">

                <summary>

                    <div class="case-top">

                        <div class="case-icon"
                             aria-hidden="true">
                            ${item.simbolo}
                        </div>

                        <span class="case-number"
                              aria-hidden="true">
                            ${item.numero}.
                        </span>

                    </div>

                    <span class="case-category">
                        ${item.categoria}
                    </span>

                    <h3 class="case-title">
                        ${item.titulo}
                    </h3>

                    <p class="case-summary">
                        ${item.resumo}
                    </p>

                    <span class="case-status">
                        ${item.status}
                    </span>

                    <div class="case-expand">

                        <span class="case-open-text">
                            Conhecer o case
                        </span>

                        <span class="case-close-text">
                            Fechar detalhes
                        </span>

                        <span class="case-expand-icon"
                              aria-hidden="true">+</span>

                    </div>

                </summary>

                <div class="case-body">

                    <div class="case-step">
                        <h4>01 — PROBLEMA</h4>
                        <p>${item.problema}</p>
                    </div>

                    <div class="case-step">
                        <h4>02 — INVESTIGAÇÃO</h4>
                        <p>${item.investigacao}</p>
                    </div>

                    <div class="case-step">
                        <h4>03 — AÇÃO REALIZADA</h4>
                        <p>${item.acao}</p>
                    </div>

                    <div class="case-step">
                        <h4>04 — RESULTADO</h4>
                        <p>${item.resultado}</p>
                    </div>

                    <div class="case-learning">

                        <h4>
                            O que aprendi com esse case?
                        </h4>

                        <p>${item.aprendizado}</p>

                    </div>

                    <p class="case-skills-title">
                        COMPETÊNCIAS DEMONSTRADAS
                    </p>

                    <div class="skills-tags">

                        ${item.habilidades.map(habilidade => `
                            <span>${habilidade}</span>
                        `).join("")}

                    </div>

                </div>

            </details>

        `;

    }

    // =========================================
    // INSERIR SEÇÃO DOS CASES
    // =========================================

    function criarSecaoCases() {

        if (document.getElementById("cases")) return;

        const projetos = document.getElementById(
            "projetos"
        );

        if (!projetos) return;

        const secao = document.createElement("section");

        secao.id = "cases";

        secao.className = "section cases-profissionais";

        secao.innerHTML = `

            <div class="section-heading reveal">

                <p class="section-tag">
                    04 / CASES PROFISSIONAIS
                </p>

                <h2 class="section-title">
                    Da investigação à <span>solução.</span>
                </h2>

                <p class="section-description">

                    Situações reais da minha trajetória
                    profissional, nas quais apliquei
                    pensamento analítico, investigação técnica,
                    resolução de problemas e melhoria
                    de processos.

                </p>

                <div class="section-line"></div>

            </div>

            <div class="cases-grid">

                ${cases.map(criarCardCase).join("")}

            </div>

            <div class="cases-note reveal">

                <span class="cases-note-icon"
                      aria-hidden="true">◇</span>

                <p>

                    Os relatos foram apresentados de forma
                    resumida e anonimizada, preservando a
                    confidencialidade das organizações,
                    dos usuários e das informações internas.

                    Os casos demonstram experiências de
                    resolução, investigação e participação
                    em atendimentos técnicos.

                </p>

            </div>

        `;

        projetos.before(secao);

        const nav = document.querySelector(".nav");

        if (nav && !nav.querySelector('[href="#cases"]')) {

            const link = document.createElement("a");

            link.href = "#cases";
            link.textContent = "Cases";

            const linkProjetos = nav.querySelector(
                '[href="#projetos"]'
            );

            if (linkProjetos) {

                linkProjetos.before(link);

            } else {

                nav.appendChild(link);

            }

        }

    }

    criarSecaoCases();

    // =========================================
    // RESPONSIVIDADE COMPLETA
    // =========================================

    function criarEstiloMobile() {

        document.getElementById("mobileStyles")?.remove();

        const style = document.createElement("style");

        style.id = "mobileStyles";

        style.textContent = `

            .mobile-menu-button,
            #pixelMobileToggle {
                display: none;
            }

            @media (max-width: 900px) {

                /* CONFIGURAÇÃO GERAL */

                html {
                    scroll-padding-top:
                        var(--mobile-header-height, 76px);
                }

                body {
                    width: 100%;
                    max-width: 100%;
                }

                body main {
                    width: 100%;
                    max-width: 100%;
                    min-width: 0;
                    overflow-x: clip;
                }

                body main section[id] {
                    scroll-margin-top: 10px;
                }

                /* CABEÇALHO */

                .header.mobile-ready {
                    position: sticky;
                    top: 0;
                    z-index: 1700;
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: nowrap;
                    gap: 15px;
                    min-height: 68px;
                    width: 100%;
                    box-sizing: border-box;
                    padding: 12px 6%;
                    background: #101010f5;
                    border-bottom: 1px solid #ffffff0d;
                    overflow: visible;
                }

                .header.mobile-ready .logo {
                    flex-shrink: 0;
                    font-size: 1.8rem;
                    margin: 0;
                }

                .header.mobile-ready .header-contact {
                    display: none;
                }

                /* MENU HAMBÚRGUER */

                .header .mobile-menu-button {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;
                    width: 44px;
                    height: 44px;
                    flex-shrink: 0;
                    padding: 10px;
                    background: #f973160a;
                    border: 1px solid #f9731650;
                    border-radius: 9px;
                    cursor: pointer;
                }

                .mobile-menu-button span {
                    display: block;
                    width: 22px;
                    height: 2px;
                    background: #f97316;
                    border-radius: 2px;
                    transition: transform .25s, opacity .25s;
                }

                .mobile-menu-button[aria-expanded="true"]
                span:nth-child(1) {
                    transform: translateY(7px) rotate(45deg);
                }

                .mobile-menu-button[aria-expanded="true"]
                span:nth-child(2) {
                    opacity: 0;
                }

                .mobile-menu-button[aria-expanded="true"]
                span:nth-child(3) {
                    transform: translateY(-7px) rotate(-45deg);
                }

                .header.mobile-ready .nav {
                    display: none;
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 4%;
                    right: 4%;
                    width: auto;
                    max-height: calc(100vh - 100px);
                    max-height: calc(100dvh - 100px);
                    overflow-y: auto;
                    box-sizing: border-box;
                    margin: 0;
                    padding: 12px;
                    background: #181818;
                    border: 1px solid #f9731635;
                    border-radius: 12px;
                    box-shadow: 0 15px 40px #0008;
                    flex-direction: column;
                    align-items: stretch;
                    gap: 5px;
                }

                .header.mobile-ready.mobile-nav-open .nav {
                    display: flex;
                }

                .header.mobile-ready .nav a {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    min-height: 44px;
                    width: 100%;
                    box-sizing: border-box;
                    margin: 0;
                    padding: 12px 16px;
                    color: #d0d0d0;
                    font-size: .9rem;
                    font-weight: 600;
                    border-radius: 6px;
                    text-align: left;
                }

                .header.mobile-ready .nav a::after {
                    display: none;
                }

                .header.mobile-ready .nav a.active,
                .header.mobile-ready .nav a:hover {
                    color: #f97316;
                    background: #f9731610;
                }

                .mobile-menu-button:focus-visible,
                #pixelMobileToggle:focus-visible {
                    outline: 2px solid #ffad72;
                    outline-offset: 4px;
                }

                /* =================================
                   CORREÇÃO DA LARGURA DO HERO
                ================================= */

                body main .hero {
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    justify-content: flex-start;
                    width: 100%;
                    max-width: none;
                    min-width: 0;
                    min-height: auto;
                    height: auto;
                    box-sizing: border-box;
                    padding: 36px 6% 30px;
                    gap: 28px;
                }

                body .hero .hero-content {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr);
                    align-items: start;
                    width: 100%;
                    max-width: none;
                    min-width: 0;
                    flex: none;
                    box-sizing: border-box;
                    margin: 0;
                    padding: 0;
                    gap: 30px;
                }

                body .hero .hero-left {
                    width: 100%;
                    max-width: none;
                    min-width: 0;
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                /* NOME EM DESTAQUE */

                body .hero .hero-name {
                    width: 100%;
                    max-width: none;
                    margin: 18px 0 26px;
                }

                body .hero .hero-name .outline-name {
                    display: block;
                    width: 100%;
                    font-size: clamp(38px, 12vw, 82px);
                    line-height: 1.05;
                    letter-spacing: -.035em;
                }

                body .hero .hero-name .solid-name {
                    display: block;
                    width: 100%;
                    font-size: clamp(30px, 9.5vw, 68px);
                    line-height: 1.08;
                    letter-spacing: -.045em;
                }

                body .hero .hero-greeting {
                    font-size: .9rem;
                    margin-bottom: 15px;
                }

                body .hero .hero-role {
                    width: 100%;
                    max-width: none;
                    font-size: clamp(20px, 5vw, 29px);
                    line-height: 1.4;
                }

                body .hero .hero-description {
                    width: 100%;
                    max-width: none;
                    font-size: 15px;
                    line-height: 1.85;
                }

                /* BOTÕES */

                body .hero .hero-buttons {
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    width: 100%;
                    max-width: none;
                    gap: 12px;
                    margin-top: 26px;
                }

                body .hero .hero-buttons .btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-height: 49px;
                    box-sizing: border-box;
                    text-align: center;
                    white-space: normal;
                    padding: 14px 18px;
                }

                body .hero .hero-socials {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    gap: 12px;
                    margin-top: 20px;
                    line-height: 1.6;
                }

                /* JANELA DE PROGRAMAÇÃO */

                body .hero .hero-visual {
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    justify-content: flex-start;
                    position: relative;
                    width: 100%;
                    max-width: none;
                    min-width: 0;
                    min-height: 0;
                    height: auto;
                    box-sizing: border-box;
                    padding: 10px 0;
                    margin: 0;
                    gap: 14px;
                }

                .hero-visual .orbit,
                .hero-visual .floating-tag {
                    display: none;
                }

                .hero-visual .visual-label {
                    position: static;
                    transform: none;
                    font-size: .65rem;
                    letter-spacing: 2px;
                    margin: 0;
                }

                body .hero .code-window {
                    position: relative;
                    inset: auto;
                    width: 100%;
                    max-width: 100%;
                    min-width: 0;
                    box-sizing: border-box;
                    margin: 0;
                    transform: none !important;
                }

                body .hero .code-content {
                    width: 100%;
                    min-width: 0;
                    max-width: 100%;
                    box-sizing: border-box;
                    overflow-x: auto;
                }

                .code-line {
                    font-size: clamp(10px, 2.7vw, 13px);
                    line-height: 1.8;
                }

                /* INDICADOR DE ROLAGEM */

                body .hero .hero-bottom {
                    position: relative;
                    inset: auto;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex: none;
                    width: 100%;
                    box-sizing: border-box;
                    margin: 8px 0 0;
                    padding: 0;
                    transform: none;
                }

                /* =================================
                   ORGANIZAÇÃO DAS SEÇÕES
                ================================= */

                .section {
                    width: 100%;
                    min-width: 0;
                    box-sizing: border-box;
                }

                .section .section-heading {
                    min-width: 0;
                }

                .section .section-title {
                    font-size: clamp(28px, 6.8vw, 46px);
                    line-height: 1.15;
                    overflow-wrap: break-word;
                }

                .section-description {
                    line-height: 1.8;
                }

                .about-content {
                    grid-template-columns: minmax(0, 1fr);
                    gap: 25px;
                }

                .projects .projects-grid,
                .cases-grid {
                    grid-template-columns: minmax(0, 1fr);
                    width: 100%;
                    gap: 18px;
                }

                .project-card,
                .case-card,
                .info-card,
                .timeline-card,
                .education-card,
                .certification-card,
                .contact-card {
                    width: 100%;
                    min-width: 0;
                    max-width: 100%;
                    box-sizing: border-box;
                }

                .skills-tags {
                    flex-wrap: wrap;
                    max-width: 100%;
                    gap: 7px;
                }

                .skills-tags span {
                    max-width: 100%;
                    white-space: normal;
                    overflow-wrap: anywhere;
                }

                .project-content,
                .job-content,
                .education-content {
                    min-width: 0;
                    overflow-wrap: anywhere;
                }

                .project-card .project-cover {
                    width: 100%;
                    max-width: 100%;
                    box-sizing: border-box;
                    overflow: hidden;
                }

                .github-cta {
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 20px;
                }

                /* EXPERIÊNCIA PROFISSIONAL */

                .timeline-card .job-content {
                    padding-top: 20px;
                }

                .timeline-card .activities {
                    line-height: 1.8;
                }

                .timeline-card .activities li {
                    overflow-wrap: break-word;
                }

                /* =================================
                   PIXEL MOBILE
                ================================= */

                body.mobile-pixel-ready #pixelMobileToggle {
                    position: fixed;

                    right: max(
                        12px,
                        env(safe-area-inset-right, 0px)
                    );

                    bottom: calc(
                        12px + env(safe-area-inset-bottom, 0px)
                    );

                    z-index: 1600;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 7px;
                    min-height: 44px;
                    padding: 8px 14px;
                    border-radius: 30px;
                    border: 1px solid #f9731670;
                    background: #1d1713f5;
                    color: #ffad72;
                    font-family: Manrope, Arial, sans-serif;
                    font-weight: 800;
                    font-size: 12px;
                    cursor: pointer;
                    box-shadow: 0 4px 20px #0006;
                }

                #pixelMobileToggle .pixel-toggle-emoji {
                    font-size: 21px;
                    line-height: 1;
                }

                #pixelMobileToggle .pixel-toggle-arrow {
                    font-size: 14px;
                    color: #f97316;
                }

                body.mobile-pixel-recolhido
                #pixelMascot.is-docked {
                    display: none !important;
                }

                body #pixelMascot.is-docked {

                    right: max(
                        12px,
                        env(safe-area-inset-right, 0px)
                    );

                    bottom: calc(
                        65px + env(safe-area-inset-bottom, 0px)
                    );

                    width: 82px;
                    z-index: 1500;
                }

                /* BALÃO AO LADO DO PIXEL */

                body #pixelMascot.is-docked .pixel-bubble {

                    position: absolute;
                    left: auto;
                    top: auto;

                    right: calc(100% + 10px);
                    bottom: 14px;

                    width: min(
                        215px,
                        calc(100vw - 125px)
                    );

                    max-width: calc(100vw - 125px);
                    box-sizing: border-box;

                    padding: 12px 14px;

                    font-size: 12px;
                    line-height: 1.6;

                    border-radius: 13px;
                    overflow-wrap: anywhere;
                }

                body #pixelMascot.is-docked
                .pixel-bubble::after {

                    left: auto;
                    top: auto;
                    right: -7px;
                    bottom: 18px;

                    width: 12px;
                    height: 12px;

                    background: #fff1e4;

                    border: 0;
                    border-top: 1px solid #f4c499;
                    border-right: 1px solid #f4c499;

                    transform: rotate(45deg);
                }

                body #pixelMascot.is-docked .pixel-name {
                    font-size: 9px;
                    letter-spacing: 3px;
                }

                /* ESPAÇO PARA O PIXEL NO RODAPÉ */

                body .footer {
                    padding-bottom: calc(
                        90px + env(safe-area-inset-bottom, 0px)
                    );
                }

            }

            /* =====================================
               CELULARES
            ===================================== */

            @media (max-width: 600px) {

                body main .hero {
                    padding-top: 32px;
                }

                .hero .hero-socials {
                    font-size: .78rem;
                }

                .section {
                    padding-left: 6%;
                    padding-right: 6%;
                }

                .about-cards,
                .certification-grid,
                .contact-links {
                    grid-template-columns: minmax(0, 1fr);
                    gap: 15px;
                }

                .tech-grid {
                    grid-template-columns:
                        repeat(2, minmax(0, 1fr));
                    gap: 10px;
                }

                .tech-card {
                    min-width: 0;
                    padding: 18px 10px;
                }

                .tech-card h4 {
                    font-size: .8rem;
                    overflow-wrap: anywhere;
                }

                .tech-symbol {
                    max-width: 100%;
                    font-size: .85rem;
                }

                /* CARDS PROFISSIONAIS */

                .timeline-card summary {
                    gap: 10px;
                    flex-wrap: nowrap;
                }

                .company-icon {
                    flex-shrink: 0;
                }

                .job-heading {
                    flex: 1;
                    min-width: 0;
                }

                .job-heading h3 {
                    font-size: 1rem;
                    line-height: 1.4;
                }

                .timeline-card .job-content {
                    padding: 20px;
                }

                /* FORMAÇÃO ACADÊMICA */

                .education-card {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 15px;
                }

                .education-content h3 {
                    font-size: 1.05rem;
                    line-height: 1.4;
                }

                .education-content h4 {
                    line-height: 1.5;
                    overflow-wrap: anywhere;
                }

                /* CASES */

                .case-card summary {
                    padding: 22px;
                }

                .case-body {
                    padding: 0 22px 22px;
                }

                .case-title {
                    font-size: 1.25rem;
                }

                .case-number {
                    font-size: 2.5rem;
                }

                /* BOTÕES DOS CARDS */

                .job-content .hero-buttons,
                .project-content .hero-buttons {
                    display: flex;
                    flex-direction: column;
                    align-items: stretch;
                    width: 100%;
                    gap: 12px;
                }

                .hero-buttons .btn,
                .github-cta .btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-height: 48px;
                    box-sizing: border-box;
                    text-align: center;
                    white-space: normal;
                    padding: 14px 18px;
                    font-size: .85rem;
                }

                /* CONTATO */

                .contact-title {
                    font-size: clamp(30px, 8vw, 46px);
                    line-height: 1.1;
                }

                .contact-card {
                    min-height: 75px;
                }

                .contact-card > div {
                    min-width: 0;
                }

                .contact-card h3,
                .contact-card p {
                    overflow-wrap: anywhere;
                }

                /* RODAPÉ */

                .footer {
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    gap: 20px;
                }

            }

            /* =====================================
               CELULARES MUITO PEQUENOS
            ===================================== */

            @media (max-width: 360px) {

                body main .hero {
                    padding-left: 5%;
                    padding-right: 5%;
                }

                body .hero .hero-name .outline-name {
                    font-size: clamp(32px, 10.5vw, 37px);
                }

                body .hero .hero-name .solid-name {
                    font-size: clamp(26px, 9vw, 30px);
                }

                body .hero .hero-description {
                    font-size: 14px;
                }

                body .hero .hero-socials {
                    gap: 8px;
                    font-size: 12px;
                }

                .code-content {
                    padding-left: 8px;
                    padding-right: 8px;
                }

                .code-line {
                    font-size: 10px;
                }

                .section .section-title {
                    font-size: 27px;
                }

                .case-card summary {
                    padding: 18px;
                }

                .case-body {
                    padding: 0 18px 18px;
                }

                body #pixelMascot.is-docked {
                    width: 70px;
                }

                body #pixelMascot.is-docked .pixel-bubble {
                    width: min(
                        185px,
                        calc(100vw - 110px)
                    );
                    max-width: calc(100vw - 110px);
                    font-size: 11px;
                    padding: 10px 12px;
                }

            }

            @media (prefers-reduced-motion: reduce) {

                #cases *,
                .mobile-menu-button span {
                    transition: none !important;
                    animation: none !important;
                }

            }

        `;

        document.head.appendChild(style);

    }

    criarEstiloMobile();

    // =========================================
    // MENU MOBILE
    // =========================================

    const header = document.querySelector(".header");

    const nav = document.querySelector(".nav");

    let menuButton = null;

    function atualizarAlturaHeader() {

        if (!header) return;

        document.documentElement.style.setProperty(
            "--mobile-header-height",
            `${header.offsetHeight + 10}px`
        );

    }

    function fecharMenu(devolverFoco = false) {

        if (!header || !menuButton) return;

        header.classList.remove("mobile-nav-open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Abrir menu de navegação"
        );

        if (devolverFoco && mobile.matches) {

            menuButton.focus({
                preventScroll: true
            });

        }

    }

    function criarMenuMobile() {

        if (!header || !nav) return;

        nav.id = nav.id || "mobileNavigation";

        menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-button";

        menuButton.type = "button";

        menuButton.setAttribute(
            "aria-label",
            "Abrir menu de navegação"
        );

        menuButton.setAttribute(
            "aria-controls",
            nav.id
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.innerHTML = `
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
        `;

        nav.before(menuButton);

        header.classList.add("mobile-ready");

        atualizarAlturaHeader();

        menuButton.addEventListener("click", () => {

            const aberto = header.classList.contains(
                "mobile-nav-open"
            );

            if (aberto) {

                fecharMenu();

            } else {

                header.classList.add("mobile-nav-open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "true"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Fechar menu de navegação"
                );

            }

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                fecharMenu(mobile.matches);

            });

        });

        document.addEventListener("click", evento => {

            if (
                header.classList.contains("mobile-nav-open") &&
                !header.contains(evento.target)
            ) {

                fecharMenu();

            }

        });

        document.addEventListener("keydown", evento => {

            if (
                evento.key === "Escape" &&
                header.classList.contains("mobile-nav-open")
            ) {

                fecharMenu(true);

            }

        });

        if ("ResizeObserver" in window) {

            const observadorHeader = new ResizeObserver(
                atualizarAlturaHeader
            );

            observadorHeader.observe(header);

        }

    }

    criarMenuMobile();

    // =========================================
    // PIXEL RECOLHÍVEL
    // =========================================

    function configurarPixelMobile() {

        const mascote = document.getElementById(
            "pixelMascot"
        );

        const personagem = document.getElementById(
            "pixelCharacter"
        );

        if (!mascote || !personagem) return;

        if (document.getElementById("pixelMobileToggle")) {
            return;
        }

        const botao = document.createElement("button");

        botao.id = "pixelMobileToggle";

        botao.type = "button";

        botao.setAttribute(
            "aria-controls",
            "pixelMascot"
        );

        document.body.appendChild(botao);

        let expandido = false;

        let pausadoAutomaticamente = false;

        function atualizarBotao() {

            botao.innerHTML = `

                <span class="pixel-toggle-emoji"
                      aria-hidden="true">🦊</span>

                <span>
                    ${expandido ? "Recolher Pixel" : "Pixel"}
                </span>

                <span class="pixel-toggle-arrow"
                      aria-hidden="true">

                    ${expandido ? "⌄" : "⌃"}

                </span>

            `;

            botao.setAttribute(
                "aria-expanded",
                String(expandido)
            );

            botao.setAttribute(
                "aria-label",
                expandido
                    ? "Recolher o assistente Pixel"
                    : "Expandir o assistente Pixel"
            );

        }

        function estaSilenciado() {

            return personagem.getAttribute(
                "aria-pressed"
            ) === "true";

        }

        function pausarAutomaticamente() {

            if (!estaSilenciado()) {

                pausadoAutomaticamente = true;

                personagem.click();

            }

        }

        function retomarAutomaticamente() {

            if (pausadoAutomaticamente) {

                pausadoAutomaticamente = false;

                if (estaSilenciado()) {

                    personagem.click();

                }

            }

        }

        function sincronizarPixel() {

            // Preserva completamente a abertura.

            if (!mascote.classList.contains("is-docked")) {
                return;
            }

            document.body.classList.add(
                "mobile-pixel-ready"
            );

            // DESKTOP

            if (!mobile.matches) {

                document.body.classList.remove(
                    "mobile-pixel-recolhido"
                );

                retomarAutomaticamente();

                return;

            }

            // MOBILE

            document.body.classList.toggle(
                "mobile-pixel-recolhido",
                !expandido
            );

            if (expandido) {

                retomarAutomaticamente();

            } else {

                pausarAutomaticamente();

            }

            atualizarBotao();

        }

        botao.addEventListener("click", () => {

            if (!mobile.matches) return;

            expandido = !expandido;

            sincronizarPixel();

        });

        mobile.addEventListener("change", () => {

            if (mobile.matches) {

                expandido = false;

            }

            sincronizarPixel();

        });

        atualizarBotao();

        if (mascote.classList.contains("is-docked")) {

            sincronizarPixel();

        } else {

            const observadorPixel = new MutationObserver(() => {

                if (
                    mascote.classList.contains("is-docked")
                ) {

                    observadorPixel.disconnect();

                    sincronizarPixel();

                }

            });

            observadorPixel.observe(mascote, {

                attributes: true,

                attributeFilter: ["class"]

            });

        }

    }

    configurarPixelMobile();

    // =========================================
    // ANIMAÇÕES DE ROLAGEM
    // =========================================

    const elementos = document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reduzido.matches
    ) {

        const observador = new IntersectionObserver(

            entradas => {

                entradas.forEach(entrada => {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add(
                            "is-visible"
                        );

                        observador.unobserve(
                            entrada.target
                        );

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        elementos.forEach(elemento => {

            elemento.classList.add("is-pending");

            observador.observe(elemento);

        });

        reduzido.addEventListener("change", evento => {

            if (evento.matches) {

                observador.disconnect();

                elementos.forEach(elemento => {

                    elemento.classList.remove("is-pending");

                    elemento.classList.add("is-visible");

                });

            }

        });

    }

    // =========================================
    // BARRA DE PROGRESSO E MENU ATIVO
    // =========================================

    const progresso = document.getElementById(
        "readingProgress"
    );

    const secoes = [
        ...document.querySelectorAll("main section[id]")
    ];

    const linksMenu = document.querySelectorAll(
        ".nav a[href^='#']"
    );

    const heroIndex = document.querySelector(
        ".hero-index"
    );

    if (heroIndex) {

        heroIndex.textContent =
            `01 / ${String(secoes.length).padStart(2, "0")}`;

    }

    function atualizarPagina() {

        const alturaTotal =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const porcentagem = alturaTotal > 0
            ? window.scrollY / alturaTotal
            : 0;

        if (progresso) {

            progresso.style.transform =
                `scaleX(${Math.max(
                    0,
                    Math.min(1, porcentagem)
                )})`;

        }

        const alturaHeader =
            header?.offsetHeight || 76;

        let secaoAtual = "inicio";

        for (const secao of secoes) {

            const posicao =
                secao.getBoundingClientRect().top;

            if (posicao <= alturaHeader + 130) {

                secaoAtual = secao.id;

            }

        }

        if (
            alturaTotal > 0 &&
            window.scrollY >= alturaTotal - 30
        ) {

            secaoAtual =
                secoes.at(-1)?.id || secaoAtual;

        }

        linksMenu.forEach(link => {

            const ativo =
                link.getAttribute("href") ===
                `#${secaoAtual}`;

            link.classList.toggle("active", ativo);

            if (ativo) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    let atualizando = false;

    window.addEventListener("scroll", () => {

        if (atualizando) return;

        atualizando = true;

        requestAnimationFrame(() => {

            atualizarPagina();

            atualizando = false;

        });

    }, { passive: true });

    window.addEventListener("resize", () => {

        atualizarAlturaHeader();

        atualizarPagina();

    });

    mobile.addEventListener("change", () => {

        fecharMenu();

        atualizarAlturaHeader();

        atualizarPagina();

    });

    atualizarPagina();

    // =========================================
    // EFEITO 3D DA JANELA DE PROGRAMAÇÃO
    // =========================================

    const visual = document.getElementById(
        "heroVisual"
    );

    const janelaCodigo = document.querySelector(
        ".code-window"
    );

    const mouseDisponivel = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (visual && janelaCodigo) {

        visual.addEventListener("pointermove", evento => {

            if (
                reduzido.matches ||
                mobile.matches ||
                !mouseDisponivel.matches
            ) return;

            const area = visual.getBoundingClientRect();

            if (!area.width || !area.height) return;

            const x =
                (evento.clientX - area.left) /
                area.width;

            const y =
                (evento.clientY - area.top) /
                area.height;

            janelaCodigo.style.setProperty(
                "--rotate-x",
                `${(.5 - y) * 12}deg`
            );

            janelaCodigo.style.setProperty(
                "--rotate-y",
                `${(x - .5) * 12}deg`
            );

        });

        function resetarJanela() {

            janelaCodigo.style.setProperty(
                "--rotate-x",
                "0deg"
            );

            janelaCodigo.style.setProperty(
                "--rotate-y",
                "0deg"
            );

        }

        visual.addEventListener(
            "pointerleave",
            resetarJanela
        );

        mobile.addEventListener(
            "change",
            resetarJanela
        );

        reduzido.addEventListener(
            "change",
            resetarJanela
        );

    }

    // =========================================
    // EXPERIÊNCIA PROFISSIONAL INTERATIVA
    // =========================================

    const experiencias = document.querySelectorAll(
        ".timeline-card"
    );

    experiencias.forEach(experiencia => {

        experiencia.addEventListener("toggle", () => {

            if (experiencia.open) {

                experiencias.forEach(outra => {

                    if (outra !== experiencia) {

                        outra.open = false;

                    }

                });

            }

            atualizarPagina();

        });

    });

    // =========================================
    // ATUALIZAÇÃO DOS CARDS EXPANSÍVEIS
    // =========================================

    document.querySelectorAll(
        ".case-card, .project-details"
    ).forEach(card => {

        card.addEventListener(
            "toggle",
            atualizarPagina
        );

    });

    // =========================================
    // ANO AUTOMÁTICO NO RODAPÉ
    // =========================================

    const ano = document.getElementById(
        "currentYear"
    );

    if (ano) {

        ano.textContent = new Date().getFullYear();

    }

});