
(() => {

    // ==========================================
    // PIXEL 3.0 — GUIA INTERATIVO DO PORTFÓLIO
    // ==========================================

    ["assistantWrapper", "pixelMascot", "pixelStyles", "pixelWelcome"]
        .forEach(id => document.getElementById(id)?.remove());

    const reduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ==========================================
    // FALAS POR SEÇÃO
    // ==========================================

    const frasesSecoes = {

        inicio: [
            ["Bem-vindo ao universo da chefe! Vou mostrar tudo para você.", "feliz"]
        ],

        sobre: [
            ["Essa é a minha chefe! Ela gosta de transformar problemas em soluções.", "feliz"],
            ["Ela estuda tecnologia. Eu estudo maneiras de conseguir um aumento.", "debochado"],
            ["Sabia que a chefe já é técnica em Desenvolvimento de Sistemas? Pois é, ela não para de estudar!", "feliz"]
        ],

        experiencia: [
            ["Enquanto eu fico aqui, a chefe resolve chamados, cuida do ERP e ajuda os usuários.", "feliz"],
            ["KORP, GLPI, AnyDesk... Já ouvi tanto esses nomes que decorei todos!", "surpreso"],
            ["A chefe resolve incidentes. Eu supervisiono. Trabalho em equipe!", "debochado"]
        ],

        cases: [
            ["Olha só! Aqui estão situações reais que a chefe enfrentou. Pode abrir os cards que eu explico!", "welcome"],
            ["Aqui não é só teoria, não! A chefe colocou seus conhecimentos em prática.", "feliz"],
            ["Investigação, diagnóstico e solução. Acho que trabalho com uma detetive da tecnologia!", "pensativo"]
        ],

        projetos: [
            ["Chegamos à minha parte favorita! Dá uma olhada nos projetos da chefe.", "welcome"],
            ["O DevSpace tem até banco de dados! Será que existe uma tabela só para raposas?", "pensativo"],
            ["Esse portfólio também é um projeto. E eu sou a estrela convidada!", "debochado"]
        ],

        tecnologias: [
            ["HTML, CSS, JavaScript, PHP... Eu mesmo fui criado com alguns deles!", "feliz"],
            ["A chefe sabe conversar com bancos de dados. Eu ainda estou aprendendo a conversar com humanos.", "pensativo"],
            ["Não sou contratado CLT. Sou contratado CSS!", "debochado"]
        ],

        contato: [
            ["Você está recrutando? Tenho uma chefe para recomendar!", "welcome"],
            ["Pode entrar em contato com ela. Prometo que não vou cobrar comissão!", "debochado"],
            ["Já chegou ao final? Obrigado pela visita! A chefe vai adorar conhecer você.", "feliz"]
        ]

    };

    // ==========================================
    // FALAS ESPECÍFICAS DOS CASES
    // ==========================================

    const falasCases = {

        "01": [
            "A chefe virou detetive nesse dia! Encontrou uma máquina perdida no meio da operação. Sherlock Holmes que se cuide!",
            "surpreso"
        ],

        "02": [
            "Ela verificou as tomadas, as conexões e todas as portas! Eu provavelmente teria colocado a culpa no Windows.",
            "debochado"
        ],

        "03": [
            "Desinstalar tudo? Nada disso! A chefe encontrou uma alternativa mais simples.",
            "feliz"
        ],

        "04": [
            "Aqui ninguém ganha acesso sem autorização. Nem eu, que sou o assistente oficial!",
            "bravo"
        ],

        "05": [
            "Urgência, impacto e prioridade! A chefe gosta de tudo organizado. Minha mesa que lute.",
            "debochado"
        ],

        "06": [
            "Quando dois sistemas param de conversar, começa a investigação! Será que eles brigaram?",
            "pensativo"
        ]

    };

    // ==========================================
    // FALAS DOS PROJETOS
    // ==========================================

    const falasProjetos = {

        devspace: [
            "Esse projeto tem login, cadastro e banco de dados! Estou esperando criarem uma conta para mim.",
            "pensativo"
        ],

        chamados: [
            "Um sistema de chamados! Será que posso abrir um solicitando aumento de salário?",
            "debochado"
        ],

        imc: [
            "Uma calculadora de IMC! Será que ela também calcula para raposas?",
            "pensativo"
        ],

        helpbeautiful: [
            "A chefe também desenvolveu um site de cosméticos! Será que tem algum produto para cuidar do meu pelo?",
            "feliz"
        ],

        pixel: [
            "OPA! Esse sou eu! Finalmente um projeto em que posso assumir os créditos pela minha participação.",
            "welcome"
        ]

    };

    // ==========================================
    // FALAS ALEATÓRIAS
    // ==========================================

    const frases = [

        ["Opa, você ainda está aqui? Continue lendo, deve estar gostando...", "debochado"],
        ["A chefe disse que eu precisava ser profissional. Estou tentando.", "desconfiado"],
        ["Será que vou ganhar um aumento depois desse portfólio?", "pensativo"],
        ["Pode olhar tudo. Só não mexe no código!", "bravo"],
        ["Eu queria férias, mas aparentemente sou uma variável constante.", "cansado"],
        ["Você está recrutando? Tenho uma chefe para recomendar.", "feliz"],
        ["Será que a chefe sabe que estou conversando com você?", "desconfiado"],
        ["Meu salário? Três linhas de código e um elogio.", "cansado"],
        ["Você chegou até aqui?! Vou colocar isso no meu relatório.", "surpreso"],
        ["Estou supervisionando o site. Alguém precisa trabalhar aqui.", "debochado"],
        ["Não conta pra chefe, mas estou fazendo uma pausa.", "desconfiado"],
        ["Já tomou água hoje? Até desenvolvedor precisa de manutenção.", "feliz"],
        ["Eu não sou contratado CLT. Sou contratado CSS.", "debochado"],
        ["A chefe não me paga hora extra. Precisamos conversar.", "bravo"],
        ["Será que raposas também podem trabalhar em home office?", "pensativo"],
        ["Às vezes me pergunto... será que sou front-end ou back-end?", "pensativo"],
        ["A chefe resolve chamados. Eu só observo.", "feliz"],
        ["Já visitou os projetos? Vale a pena, eu prometo!", "feliz"],
        ["Um momento... estou fingindo que trabalho.", "cansado"],
        ["Você voltou para me ver, né? Pode admitir.", "debochado"],
        ["Meu cargo oficial é supervisor de visitantes.", "feliz"],
        ["Preciso conversar com o RH sobre meus benefícios.", "bravo"],
        ["Vou ficar quietinho agora. Talvez.", "debochado"],
        ["Já vai embora? Mas acabamos de virar amigos!", "triste"],
        ["Acho que mereço uma promoção. Você não acha?", "pensativo"],
        ["Estou de olho em você. Literalmente!", "debochado"],
        ["Fui desenvolvido em JavaScript. Minha personalidade veio de fábrica.", "feliz"]

    ];

    // ==========================================
    // ESTILIZAÇÃO COMPLETA
    // ==========================================

    const style = document.createElement("style");

    style.id = "pixelStyles";

    style.textContent = `

        body.pixel-welcome-open {
            overflow: hidden;
        }

        /* TELA DE ABERTURA */

        #pixelWelcome {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            max-width: none;
            max-height: none;
            margin: 0;
            padding: 0;
            border: 0;
            overflow-x: hidden;
            overflow-y: auto;
            color: #f5f5f5;
            font-family: Manrope, Arial, sans-serif;

            background: radial-gradient(
                ellipse at 50% 60%,
                #382012,
                #181310 32%,
                #101010 72%
            );
        }

        #pixelWelcome::backdrop {
            background: #101010;
        }

        .pixel-welcome-content {
            position: relative;
            min-height: 100%;
            padding: 35px 5%;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            isolation: isolate;
            overflow: hidden;
        }

        .pixel-intro-heading {
            position: relative;
            width: 100%;
            z-index: 1;
            animation: pixelTitleEnter 1s ease both;
        }

        .pixel-intro-label {
            color: #f97316;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 6px;
            margin-bottom: 22px;
            text-transform: uppercase;
            text-shadow: 0 0 12px #f9731640;
        }

        .pixel-welcome-title {
            color: #eeeeee;
            font-size: clamp(13px, 1.8vw, 28px);
            font-weight: 600;
            letter-spacing: 4px;
            text-transform: uppercase;
            margin-bottom: 20px;
        }

        .pixel-owner-name {
            margin: 0;
            font-family: Manrope, Arial, sans-serif;
            font-weight: 900;
            line-height: 1;
        }

        .pixel-owner-firstname {
            display: block;
            font-size: clamp(52px, 10vw, 160px);
            line-height: .98;
            letter-spacing: .035em;
            color: #ffad72;
        }

        @supports (-webkit-text-stroke: 1px orange) {

            .pixel-owner-firstname {
                color: transparent;
                -webkit-text-fill-color: transparent;
                -webkit-text-stroke: 2px #ffad72;

                filter:
                    drop-shadow(0 0 3px #ff8b38)
                    drop-shadow(0 0 12px #f9731660);

                animation: pixelNeon 5s ease-in-out infinite;
            }

        }

        .pixel-owner-surname {
            display: block;
            margin-top: 12px;
            color: #f97316;
            font-size: clamp(24px, 5.8vw, 100px);
            font-weight: 900;
            line-height: 1.05;
            letter-spacing: -.045em;

            text-shadow:
                0 3px 0 #0003,
                0 0 30px #f9731615;
        }

        .pixel-intro-decoration {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 12px;
            margin-top: 22px;
        }

        .pixel-intro-decoration span {
            width: 65px;
            height: 1px;

            background: linear-gradient(
                90deg,
                transparent,
                #f97316
            );
        }

        .pixel-intro-decoration span:last-child {
            transform: rotate(180deg);
        }

        .pixel-intro-decoration i {
            width: 6px;
            height: 6px;
            background: #f97316;
            transform: rotate(45deg);
            box-shadow: 0 0 12px #f97316;
        }

        #pixelWelcomeStage {
            position: relative;
            z-index: 2;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: -20px;
        }

        /* MASCOTE */

        .pixel-mascot {
            position: relative;
            width: clamp(210px, 22vw, 320px);
            font-family: Manrope, Arial, sans-serif;
        }

        .pixel-character {
            display: block;
            width: 100%;
            border: 0;
            padding: 0;
            background: transparent;
            filter: drop-shadow(0 10px 15px #0006);
        }

        .pixel-character:disabled {
            opacity: 1;
        }

        .pixel-character svg {
            display: block;
            width: 100%;
            height: auto;
            overflow: visible;
        }

        .pixel-name {
            color: #f97316;
            font-size: 12px;
            font-weight: 800;
            text-align: center;
            letter-spacing: 5px;
            margin-top: 5px;
        }

        /* BALÃO DE FALA */

        .pixel-bubble {
            position: absolute;
            box-sizing: border-box;
            z-index: 5;
            left: calc(100% + 15px);
            top: 12%;
            width: 260px;
            padding: 18px 20px;
            background: #fff1e4;
            color: #38251c;
            border: 1px solid #f4c499;
            border-radius: 18px;
            text-align: left;
            font-size: 14px;
            font-weight: 600;
            line-height: 1.65;
            box-shadow: 0 15px 35px #0003;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px) scale(.95);

            transition:
                opacity .3s,
                visibility .3s,
                transform .3s;
        }

        .pixel-bubble.visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0) scale(1);
        }

        .pixel-bubble::after {
            content: "";
            position: absolute;
            left: -9px;
            top: 35px;
            width: 16px;
            height: 16px;
            background: #fff1e4;
            border-left: 1px solid #f4c499;
            border-bottom: 1px solid #f4c499;
            transform: rotate(45deg);
        }

        /* BOTÃO DE ENTRADA */

        .pixel-enter-button {
            position: relative;
            z-index: 5;
            margin-top: 24px;
            padding: 16px 34px;
            border: 1px solid #ff9c55;
            border-radius: 8px;
            background: #f97316;
            color: #101010;
            font-family: inherit;
            font-size: 14px;
            font-weight: 800;
            cursor: pointer;

            box-shadow:
                0 0 25px #f9731625,
                0 8px 25px #0004;

            transition: .3s ease;
        }

        .pixel-enter-button:hover {
            background: #ffad69;
            transform: translateY(-4px);
            box-shadow: 0 0 35px #f9731650;
        }

        .pixel-enter-button:focus-visible {
            outline: 2px solid white;
            outline-offset: 5px;
        }

        .pixel-welcome-footer {
            font-size: 10px;
            letter-spacing: 3px;
            color: #999;
            margin-top: 20px;
        }

        /* POSIÇÕES */

        .pixel-profile-body,
        .pixel-profile-head,
        .pixel-front-body,
        .pixel-front-head {
            display: none;
        }

        [data-pose="side"] .pixel-profile-body,
        [data-pose="side"] .pixel-profile-head,
        [data-pose="peek"] .pixel-profile-body,
        [data-pose="peek"] .pixel-front-head,
        [data-pose="front"] .pixel-front-body,
        [data-pose="front"] .pixel-front-head {
            display: inline;
        }

        /* CAMINHADA */

        .pixel-mascot.is-walking {
            animation: pixelWalkAcross 4s linear both;
        }

        .is-walking .pixel-character {
            animation: pixelWalkBounce .3s ease-in-out infinite;
        }

        .profile-leg-near {
            transform-origin: 95px 121px;
        }

        .profile-leg-far {
            transform-origin: 82px 121px;
        }

        .is-walking .profile-leg-near {
            animation: pixelLegStep .6s ease-in-out infinite;
        }

        .is-walking .profile-leg-far {
            animation: pixelLegStep .6s ease-in-out infinite reverse;
        }

        .profile-arm {
            transform-origin: 104px 106px;
        }

        .is-walking .profile-arm {
            animation: pixelArmStep .6s ease-in-out infinite reverse;
        }

        .profile-tail {
            transform-origin: 71px 118px;
            animation: pixelTail 1s ease-in-out infinite;
        }

        .profile-head-motion {
            transform-origin: 92px 100px;
        }

        .is-walking .profile-head-motion {
            animation: pixelHeadWalk .6s ease-in-out infinite;
        }

        .is-walking .pixel-name {
            opacity: 0;
        }

        .profile-note {
            animation: pixelNote 1.8s ease-in-out infinite;
        }

        /* GIRO */

        .pixel-front-head {
            transform-origin: 85px 115px;
            transition: transform .35s;
        }

        .pixel-front-body {
            transform-origin: 85px 130px;
        }

        [data-pose="peek"] .pixel-front-head {
            animation: pixelHeadTurn .35s ease-out both;
        }

        .is-turning .pixel-front-body {
            animation: pixelBodyTurn .4s ease-out both;
        }

        /* PARTES ANIMADAS */

        .pixel-front-tail {
            transform-origin: 115px 132px;
            animation: pixelTail 2.5s ease-in-out infinite;
        }

        .pixel-ear-left {
            transform-origin: 55px 58px;
            transition: transform .3s;
        }

        .pixel-ear-right {
            transform-origin: 125px 58px;
            transition: transform .3s;
        }

        .pixel-eyes {
            transform-box: fill-box;
            transform-origin: center;
            animation: pixelBlink 5s infinite;
        }

        .pixel-paw {
            transform-origin: 49px 130px;
        }

        #pixelMouth {
            transform-box: fill-box;
            transform-origin: center;
        }

        .pixel-mascot.is-speaking #pixelMouth {
            animation: pixelTalk .32s ease-in-out infinite;
        }

        /* SURPRESA */

        [data-mood="surpreso"] .pixel-character {
            animation: pixelScaredJump .6s ease;
        }

        [data-mood="surpreso"] .pixel-ear-left {
            transform: rotate(-15deg);
        }

        [data-mood="surpreso"] .pixel-ear-right {
            transform: rotate(15deg);
        }

        [data-mood="surpreso"] .pixel-eyes {
            animation: none;
        }

        /* FELICIDADE */

        [data-mood="welcome"] .pixel-character {
            animation: pixelHappyJump 2.5s ease-in-out infinite;
        }

        [data-mood="welcome"] .pixel-paw {
            animation: pixelWave .85s ease-in-out infinite;
        }

        [data-mood="welcome"] .pixel-front-tail,
        [data-mood="feliz"] .pixel-front-tail {
            animation-duration: .65s;
        }

        [data-mood="feliz"] .pixel-front-head {
            transform: rotate(-5deg);
        }

        /* EXPRESSÕES */

        [data-mood="debochado"] .pixel-front-head {
            transform: rotate(9deg);
        }

        [data-mood="debochado"] .pixel-ear-right {
            transform: rotate(15deg);
        }

        [data-mood="desconfiado"] .pixel-front-head {
            transform: rotate(-8deg);
        }

        [data-mood="pensativo"] .pixel-front-head {
            transform: rotate(10deg);
        }

        [data-mood="bravo"] .pixel-front-head {
            animation: pixelAngry .5s ease;
        }

        [data-mood="bravo"] .pixel-front-tail {
            animation-duration: .5s;
        }

        [data-mood="cansado"] .pixel-front-head,
        [data-mood="triste"] .pixel-front-head,
        [data-mood="dormindo"] .pixel-front-head {
            transform: translateY(5px) rotate(-6deg);
        }

        [data-mood="cansado"] .pixel-ear-left,
        [data-mood="triste"] .pixel-ear-left,
        [data-mood="dormindo"] .pixel-ear-left {
            transform: rotate(-25deg);
        }

        [data-mood="cansado"] .pixel-ear-right,
        [data-mood="triste"] .pixel-ear-right,
        [data-mood="dormindo"] .pixel-ear-right {
            transform: rotate(25deg);
        }

        [data-mood="cansado"] .pixel-front-tail {
            animation-duration: 7s;
        }

        /* DORMINDO */

        [data-mood="dormindo"] .pixel-character {
            animation: pixelBreathing 3s ease-in-out infinite;
            transform-origin: center bottom;
        }

        [data-mood="dormindo"] .pixel-front-tail,
        [data-mood="dormindo"] .pixel-eyes {
            animation: none;
        }

        .pixel-sleep-symbol {
            animation: pixelSleep 2.5s ease-in-out infinite;
        }

        /* CAFÉ */

        .pixel-coffee {
            display: none;
        }

        [data-mood="cafe"][data-pose="front"] .pixel-coffee {
            display: inline;
            transform-origin: 83px 145px;
            animation: pixelDrink 3s ease-in-out infinite;
        }

        [data-mood="cafe"] .pixel-paw {
            visibility: hidden;
        }

        .pixel-steam {
            animation: pixelSteam 1.6s ease-in-out infinite;
        }

        .pixel-steam.second {
            animation-delay: -.8s;
        }

        /* ANIMAÇÕES */

        @keyframes pixelTitleEnter {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes pixelNeon {
            0%, 100% {
                filter:
                    drop-shadow(0 0 3px #ff8b38)
                    drop-shadow(0 0 12px #f9731660);
            }

            50% {
                filter:
                    drop-shadow(0 0 5px #ffad72)
                    drop-shadow(0 0 22px #f9731680);
            }
        }

        @keyframes pixelWalkAcross {
            0% {
                transform: translateX(calc(-50vw - 190px));
            }

            93% {
                transform: translateX(-8px);
            }

            100% {
                transform: translateX(0);
            }
        }

        @keyframes pixelWalkBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }

        @keyframes pixelLegStep {
            0%, 100% { transform: rotate(27deg); }
            50% { transform: rotate(-27deg); }
        }

        @keyframes pixelArmStep {
            0%, 100% { transform: rotate(-24deg); }
            50% { transform: rotate(24deg); }
        }

        @keyframes pixelHeadWalk {
            0%, 100% { transform: rotate(-4deg); }
            50% { transform: rotate(3deg); }
        }

        @keyframes pixelHeadTurn {
            from { transform: scaleX(.4) rotate(-6deg); }
            to { transform: scaleX(1) rotate(0); }
        }

        @keyframes pixelBodyTurn {
            from { transform: scaleX(.55); }
            to { transform: scaleX(1); }
        }

        @keyframes pixelScaredJump {
            0% { transform: translateY(0); }
            20% { transform: scale(1.1, .85); }
            45% { transform: translateY(-35px) scale(.9, 1.1); }
            75% { transform: scale(1.08, .9); }
            100% { transform: translateY(0); }
        }

        @keyframes pixelHappyJump {
            0%, 30%, 60%, 100% {
                transform: translateY(0);
            }

            15%, 45% {
                transform: translateY(-12px);
            }
        }

        @keyframes pixelWave {
            0%, 100% { transform: rotate(85deg); }
            50% { transform: rotate(125deg); }
        }

        @keyframes pixelTail {
            0%, 100% { transform: rotate(-6deg); }
            50% { transform: rotate(10deg); }
        }

        @keyframes pixelBlink {
            0%, 94%, 100% { transform: scaleY(1); }
            97% { transform: scaleY(.1); }
        }

        @keyframes pixelAngry {
            0%, 100% { transform: rotate(0); }
            25%, 75% { transform: rotate(-7deg); }
            50% { transform: rotate(7deg); }
        }

        @keyframes pixelNote {
            0% {
                opacity: 0;
                transform: translateY(8px);
            }

            40% {
                opacity: 1;
            }

            100% {
                opacity: 0;
                transform: translateY(-15px);
            }
        }

        @keyframes pixelTalk {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(.65); }
        }

        @keyframes pixelBreathing {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(.96); }
        }

        @keyframes pixelSleep {
            0% {
                opacity: 0;
                transform: translateY(5px);
            }

            40% {
                opacity: 1;
            }

            100% {
                opacity: 0;
                transform: translateY(-12px);
            }
        }

        @keyframes pixelDrink {
            0%, 100% {
                transform: translateY(0);
            }

            35%, 60% {
                transform: translateY(-12px) rotate(-6deg);
            }
        }

        @keyframes pixelSteam {
            0% {
                opacity: 0;
                transform: translateY(4px);
            }

            40% {
                opacity: .8;
            }

            100% {
                opacity: 0;
                transform: translateY(-10px);
            }
        }

        @keyframes pixelArrival {
            from {
                opacity: 0;
                transform: translateY(25px) scale(.8);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        /* PIXEL NO CANTO DA TELA */

        .pixel-mascot.is-docked {
            position: fixed;
            right: 25px;
            bottom: 18px;
            width: 145px;
            z-index: 1500;
            pointer-events: none;
            animation: pixelArrival .6s ease;
        }

        .is-docked .pixel-character {
            pointer-events: auto;
            cursor: pointer;
        }

        .is-docked .pixel-character:focus-visible {
            outline: 2px solid #f97316;
            border-radius: 15px;
        }

        .is-docked .pixel-name {
            font-size: 10px;
        }

        .is-docked .pixel-bubble {
            left: auto;
            top: auto;
            right: 5px;
            bottom: calc(100% + 15px);
            width: max-content;
            max-width: min(270px, calc(100vw - 45px));
            font-size: 13px;
            padding: 16px 19px;
        }

        .is-docked .pixel-bubble::after {
            left: auto;
            top: auto;
            right: 25px;
            bottom: -9px;
            border-left: none;
            border-right: 1px solid #f4c499;
        }

        .pixel-mascot.is-paused {
            opacity: .75;
        }

        /* RESPONSIVIDADE */

        @media (max-width: 1000px) {

            .pixel-owner-firstname {
                font-size: clamp(42px, 10vw, 100px);
                -webkit-text-stroke-width: 1.5px;
            }

            #pixelWelcomeStage {
                margin-top: 10px;
            }

            .pixel-mascot:not(.is-docked) {
                width: min(240px, 65vw);
                padding-top: 135px;
            }

            .pixel-mascot:not(.is-docked) .pixel-bubble {
                position: absolute;
                top: 0;
                left: 50%;
                width: min(280px, 85vw);
                font-size: 13px;
                text-align: center;
                transform: translateX(-50%) translateY(8px);
            }

            .pixel-mascot:not(.is-docked) .pixel-bubble.visible {
                transform: translateX(-50%);
            }

            .pixel-mascot:not(.is-docked) .pixel-bubble::after {
                top: auto;
                left: 50%;
                bottom: -9px;
                border-left: none;
                border-right: 1px solid #f4c499;
            }

        }

        @media (max-width: 600px) {

            .pixel-welcome-content {
                padding: 25px 15px;
            }

            .pixel-intro-label {
                font-size: 9px;
                letter-spacing: 2px;
            }

            .pixel-welcome-title {
                font-size: 12px;
                letter-spacing: 2px;
            }

            .pixel-owner-firstname {
                font-size: clamp(34px, 10.5vw, 65px);
                letter-spacing: .015em;
                -webkit-text-stroke-width: 1px;
            }

            .pixel-owner-surname {
                font-size: clamp(18px, 5.6vw, 36px);
                margin-top: 10px;
            }

            .pixel-mascot.is-docked {
                width: 100px;
                right: 12px;
                bottom: 12px;
            }

            .is-docked .pixel-bubble {
                font-size: 12px;
                max-width: min(210px, calc(100vw - 35px));
            }

            .pixel-welcome-footer {
                font-size: 9px;
                letter-spacing: 1px;
            }

        }

        @media (min-width: 1001px) and (max-height: 800px) {

            .pixel-welcome-content {
                padding: 20px 5%;
            }

            .pixel-owner-firstname {
                font-size: clamp(65px, 9vw, 125px);
            }

            .pixel-owner-surname {
                font-size: clamp(30px, 5vw, 80px);
            }

            .pixel-mascot:not(.is-docked) {
                width: 250px;
            }

            .pixel-intro-label {
                margin-bottom: 12px;
            }

            .pixel-enter-button {
                margin-top: 12px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            #pixelWelcome *,
            .pixel-mascot,
            .pixel-mascot * {
                animation: none !important;
                transition: none !important;
            }

        }

    `;

    document.head.appendChild(style);

    // ==========================================
    // TELA DE ABERTURA
    // ==========================================

    const welcome = document.createElement("dialog");

    welcome.id = "pixelWelcome";

    welcome.setAttribute(
        "aria-labelledby",
        "pixelWelcomeTitle"
    );

    welcome.innerHTML = `

        <div class="pixel-welcome-content">

            <div class="pixel-intro-heading">

                <p class="pixel-intro-label">
                    UMA EXPERIÊNCIA INTERATIVA
                </p>

                <p class="pixel-welcome-title">
                    Seja bem-vindo ao portfólio de
                </p>

                <h1 class="pixel-owner-name"
                    id="pixelWelcomeTitle">

                    <span class="pixel-owner-firstname">
                        ISABELLE
                    </span>

                    <span class="pixel-owner-surname">
                        ROGALEWSKI MARQUES.
                    </span>

                </h1>

                <div class="pixel-intro-decoration"
                     aria-hidden="true">

                    <span></span>
                    <i></i>
                    <span></span>

                </div>

            </div>

            <div id="pixelWelcomeStage"></div>

            <button class="pixel-enter-button"
                    id="pixelEnter"
                    type="button">

                Explorar portfólio →

            </button>

            <p class="pixel-welcome-footer">
                TECNOLOGIA • SISTEMAS • CRIATIVIDADE
            </p>

        </div>

    `;

    document.body.appendChild(welcome);

    // ==========================================
    // DESENHO ORIGINAL DO PIXEL
    // ==========================================

    const mascote = document.createElement("div");

    mascote.id = "pixelMascot";
    mascote.className = "pixel-mascot";
    mascote.dataset.pose = "side";
    mascote.dataset.mood = "distraido";

    mascote.innerHTML = `

        <div class="pixel-bubble"
             id="pixelBubble"></div>

        <button class="pixel-character"
                id="pixelCharacter"
                type="button"
                aria-label="Pausar falas do Pixel"
                aria-pressed="false"
                disabled>

            <svg viewBox="0 0 190 175"
                 xmlns="http://www.w3.org/2000/svg"
                 aria-hidden="true">

                <defs>

                    <linearGradient id="pixelOrange"
                        x1="0%" y1="0%"
                        x2="100%" y2="100%">

                        <stop offset="0%" stop-color="#ffb45d"/>
                        <stop offset="55%" stop-color="#f58225"/>
                        <stop offset="100%" stop-color="#b83f12"/>

                    </linearGradient>

                    <linearGradient id="pixelCream"
                        x1="0%" y1="0%"
                        x2="0%" y2="100%">

                        <stop offset="0%" stop-color="#fff3d9"/>
                        <stop offset="100%" stop-color="#f3c58d"/>

                    </linearGradient>

                </defs>

                <ellipse cx="90" cy="165"
                         rx="62" ry="7"
                         fill="#f97316"
                         opacity=".13"/>

                <!-- CORPO DE PERFIL -->

                <g class="pixel-profile-body">

                    <g class="profile-tail">

                        <path d="M76 138 C25 165 0 131 15 91
                            Q21 72 40 58 Q31 86 47 100
                            Q58 115 79 110 Z"
                            fill="url(#pixelOrange)"
                            stroke="#bd581e"
                            stroke-width="2"/>

                        <path d="M40 58 Q12 77 12 109
                            L27 102 L38 108 Q25 84 40 58"
                            fill="url(#pixelCream)"/>

                    </g>

                    <g class="profile-leg-far">

                        <path d="M82 121 L81 150"
                            stroke="#a94920"
                            stroke-width="15"
                            stroke-linecap="round"/>

                        <ellipse cx="86" cy="155"
                            rx="15" ry="9"
                            fill="#352019"/>

                    </g>

                    <ellipse cx="91" cy="122"
                        rx="29" ry="33"
                        fill="url(#pixelOrange)"/>

                    <ellipse cx="107" cy="123"
                        rx="15" ry="24"
                        fill="url(#pixelCream)"/>

                    <g class="profile-leg-near">

                        <path d="M95 121 L94 150"
                            stroke="#db7027"
                            stroke-width="17"
                            stroke-linecap="round"/>

                        <ellipse cx="100" cy="155"
                            rx="16" ry="9"
                            fill="#45291f"/>

                    </g>

                    <g class="profile-arm">

                        <path d="M104 106 Q114 119 119 132"
                            stroke="#e27a2b"
                            stroke-width="14"
                            stroke-linecap="round"
                            fill="none"/>

                        <ellipse cx="119" cy="132"
                            rx="8" ry="10"
                            fill="#45291f"/>

                    </g>

                    <path d="M65 99 Q90 112 120 100
                        L116 112 Q91 122 67 111 Z"
                        fill="#292525"/>

                    <path d="M72 108 L49 124 L74 129 Z"
                        fill="#292525"/>

                    <circle cx="110" cy="110"
                        r="4.5"
                        fill="#f97316"/>

                </g>

                <!-- CABEÇA DE PERFIL -->

                <g class="pixel-profile-head">

                    <g class="profile-head-motion">

                        <path d="M91 47 L111 13
                            Q128 21 120 61 Z"
                            fill="#bc571e"
                            stroke="#a94d20"
                            stroke-width="2"/>

                        <path d="M58 54 Q38 13 55 9
                            Q74 12 93 42 Z"
                            fill="url(#pixelOrange)"
                            stroke="#a94d20"
                            stroke-width="2"/>

                        <path d="M59 39 Q48 18 57 19
                            Q72 25 79 41 Z"
                            fill="#704032"/>

                        <path d="M52 67 Q49 39 87 37
                            Q125 35 132 64 L157 82
                            Q147 107 109 108 Q58 110 52 67 Z"
                            fill="url(#pixelOrange)"
                            stroke="#c75d20"
                            stroke-width="1.5"/>

                        <path d="M104 82 Q130 72 157 82
                            Q146 107 111 108 Q96 97 104 82 Z"
                            fill="url(#pixelCream)"/>

                        <path d="M72 39 Q80 18 97 25
                            Q88 30 106 38"
                            fill="#f99b40"/>

                        <path d="M109 68 Q119 78 129 68"
                            stroke="#41291f"
                            stroke-width="4"
                            stroke-linecap="round"
                            fill="none"/>

                        <path d="M109 58 Q119 54 129 58"
                            stroke="#8c4825"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            fill="none"/>

                        <ellipse cx="154" cy="83"
                            rx="6" ry="4"
                            fill="#38231d"/>

                        <path d="M134 93 Q141 98 148 91"
                            stroke="#593226"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            fill="none"/>

                        <ellipse cx="110" cy="86"
                            rx="10" ry="5"
                            fill="#e98972"
                            opacity=".7"/>

                    </g>

                    <g class="profile-note">

                        <text x="150" y="34"
                            font-size="22"
                            fill="#f9b777">♪</text>

                        <text x="169" y="18"
                            font-size="15"
                            fill="#f9b777">♫</text>

                    </g>

                </g>

                <!-- CORPO DE FRENTE -->

                <g class="pixel-front-body">

                    <g class="pixel-front-tail">

                        <path d="M114 149 Q175 159 177 100
                            Q176 76 157 56 Q162 83 142 91
                            Q159 113 115 120 Z"
                            fill="url(#pixelOrange)"
                            stroke="#ba511b"
                            stroke-width="2"/>

                        <path d="M159 60 Q185 89 174 111
                            Q165 98 155 101 L148 92
                            Q165 78 159 60"
                            fill="url(#pixelCream)"/>

                    </g>

                    <ellipse cx="83" cy="127"
                        rx="36" ry="34"
                        fill="url(#pixelOrange)"/>

                    <ellipse cx="83" cy="133"
                        rx="21" ry="24"
                        fill="url(#pixelCream)"/>

                    <ellipse cx="60" cy="153"
                        rx="16" ry="10"
                        fill="#45291f"/>

                    <ellipse cx="105" cy="153"
                        rx="16" ry="10"
                        fill="#45291f"/>

                    <path d="M116 125 Q123 135 124 144"
                        stroke="#d86b24"
                        stroke-width="13"
                        stroke-linecap="round"
                        fill="none"/>

                    <ellipse cx="124" cy="144"
                        rx="8" ry="9"
                        fill="#45291f"/>

                    <g class="pixel-paw">

                        <path d="M49 130 Q40 141 34 149"
                            stroke="#d86b24"
                            stroke-width="13"
                            stroke-linecap="round"
                            fill="none"/>

                        <ellipse cx="34" cy="149"
                            rx="8" ry="9"
                            fill="#45291f"/>

                    </g>

                    <path d="M53 117 Q83 129 113 117
                        L107 130 Q80 139 57 128 Z"
                        fill="#292525"/>

                    <path d="M100 129 L113 147
                        L124 133 L109 121 Z"
                        fill="#292525"/>

                    <circle cx="83" cy="127"
                        r="5"
                        fill="#f97316"/>

                </g>

                <!-- CABEÇA DE FRENTE -->

                <g class="pixel-front-head">

                    <g class="pixel-ear-left">

                        <path d="M37 66 Q16 26 29 10
                            Q52 13 75 41 Z"
                            fill="url(#pixelOrange)"
                            stroke="#a94d20"
                            stroke-width="2"/>

                        <path d="M39 47 Q29 28 34 22
                            Q50 26 61 43 Z"
                            fill="#704032"/>

                    </g>

                    <g class="pixel-ear-right">

                        <path d="M104 39 Q135 12 151 16
                            Q155 42 133 69 Z"
                            fill="url(#pixelOrange)"
                            stroke="#a94d20"
                            stroke-width="2"/>

                        <path d="M120 43 Q137 26 145 26
                            Q146 43 135 51 Z"
                            fill="#704032"/>

                    </g>

                    <path d="M26 81 Q21 39 83 34
                        Q145 36 145 79 L155 90
                        Q135 121 85 121 Q36 120 16 91 Z"
                        fill="url(#pixelOrange)"
                        stroke="#c75d20"
                        stroke-width="1.5"/>

                    <path d="M62 40 Q72 18 91 23
                        Q82 31 100 38"
                        fill="#f99b40"/>

                    <path d="M19 88 Q42 64 69 88
                        L84 103 L100 88 Q129 65 151 88
                        Q131 119 84 119 Q39 118 19 88"
                        fill="url(#pixelCream)"/>

                    <g id="pixelBrows"></g>

                    <g id="pixelEyes"
                       class="pixel-eyes"></g>

                    <ellipse cx="83" cy="97"
                        rx="7" ry="4.5"
                        fill="#38231d"/>

                    <g id="pixelMouth"></g>

                    <ellipse cx="42" cy="94"
                        rx="10" ry="5"
                        fill="#e98972"
                        opacity=".7"/>

                    <ellipse cx="127" cy="94"
                        rx="10" ry="5"
                        fill="#e98972"
                        opacity=".7"/>

                    <g id="pixelExtras"></g>

                </g>

                <!-- CANECA DE CAFÉ -->

                <g class="pixel-coffee">

                    <path class="pixel-steam"
                        d="M76 119 Q70 114 77 108
                            Q82 103 76 98"
                        stroke="#e6c9ae"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        fill="none"/>

                    <path class="pixel-steam second"
                        d="M90 119 Q84 114 91 108
                            Q96 103 90 98"
                        stroke="#e6c9ae"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        fill="none"/>

                    <path d="M101 130 Q118 124 115 138
                        Q110 147 101 140"
                        stroke="#ffe2b8"
                        stroke-width="5"
                        stroke-linecap="round"
                        fill="none"/>

                    <path d="M65 126 L102 126
                        L98 148 Q84 154 69 148 Z"
                        fill="#fff1dc"
                        stroke="#d9b58b"
                        stroke-width="1.5"/>

                    <ellipse cx="83.5" cy="126"
                        rx="18.5" ry="5"
                        fill="#fff1dc"/>

                    <ellipse cx="83.5" cy="126"
                        rx="15" ry="3"
                        fill="#5b3325"/>

                    <text x="84" y="141"
                        text-anchor="middle"
                        font-size="9"
                        font-weight="bold"
                        fill="#f97316">IM.</text>

                    <path d="M49 132 Q57 139 68 139"
                        stroke="#d86b24"
                        stroke-width="12"
                        stroke-linecap="round"
                        fill="none"/>

                    <ellipse cx="67" cy="139"
                        rx="7" ry="8"
                        fill="#45291f"/>

                </g>

            </svg>

        </button>

        <div class="pixel-name">PIXEL</div>

    `;

    document.getElementById("pixelWelcomeStage")
        .appendChild(mascote);

    // ==========================================
    // VARIÁVEIS DO MASCOTE
    // ==========================================

    const olhos = document.getElementById("pixelEyes");
    const boca = document.getElementById("pixelMouth");
    const sobrancelhas = document.getElementById("pixelBrows");
    const extras = document.getElementById("pixelExtras");
    const balao = document.getElementById("pixelBubble");
    const personagem = document.getElementById("pixelCharacter");

    let entrou = false;
    let pausado = false;
    let timersIntro = [];

    let ultimaInteracao = Date.now();
    let fimFala = 0;
    let proximaFala = 0;
    let inicioSilencio = 0;

    let modoDescanso = "ativo";

    let secaoObservada = "inicio";
    let secaoPendente = null;
    let mudouSecaoEm = Date.now();

    const secoesVisitadas = new Set(["inicio"]);

    let ultimoIndice = -1;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let quadroMouse = null;

    // ==========================================
    // DESENHO DAS EXPRESSÕES
    // ==========================================

    function linha(d, largura = 3) {

        return `
            <path d="${d}"
                fill="none"
                stroke="#41291f"
                stroke-width="${largura}"
                stroke-linecap="round"
                stroke-linejoin="round"/>
        `;

    }

    function olhoAberto(x, y, tamanho = 9) {

        return `

            <ellipse cx="${x}" cy="${y}"
                rx="${tamanho}"
                ry="${tamanho + 2}"
                fill="#fff2dc"/>

            <g data-pupil>

                <ellipse cx="${x}" cy="${y}"
                    rx="${tamanho * .72}"
                    ry="${(tamanho + 2) * .76}"
                    fill="#38231d"/>

                <circle cx="${x + 2}"
                    cy="${y - 3}"
                    r="2.3"
                    fill="#fff"/>

            </g>

        `;

    }

    function sorriso() {

        return `

            <path d="M70 103 Q83 110 96 103
                Q83 126 70 103 Z"
                fill="#593226"/>

            <ellipse cx="83" cy="113"
                rx="6" ry="3"
                fill="#ed9390"/>

        `;

    }

    function mudarExpressao(expressao) {

        mascote.dataset.mood = expressao;

        olhos.innerHTML = "";
        boca.innerHTML = "";
        sobrancelhas.innerHTML = "";
        extras.innerHTML = "";

        switch (expressao) {

            // SURPRESO

            case "surpreso":

                olhos.innerHTML =
                    olhoAberto(54, 76, 11) +
                    olhoAberto(115, 76, 11);

                sobrancelhas.innerHTML = linha(
                    "M42 55 Q54 43 66 55 M102 55 Q115 43 128 55"
                );

                boca.innerHTML = `
                    <ellipse cx="83" cy="109"
                        rx="8" ry="9"
                        fill="#593226"/>
                `;

                extras.innerHTML = `

                    <text x="151" y="37"
                        font-size="31"
                        font-weight="900"
                        fill="#f97316">!</text>

                    <path d="M10 44 L2 36 M15 28 L10 17
                        M158 15 L167 6"
                        stroke="#fbb66d"
                        stroke-width="3.5"
                        stroke-linecap="round"/>

                `;

                break;

            // FELIZ

            case "welcome":
            case "feliz":

                olhos.innerHTML = linha(
                    "M43 80 Q53 65 65 80 M103 80 Q115 65 126 80",
                    4
                );

                boca.innerHTML = sorriso();

                extras.innerHTML = `
                    <path d="M163 30 V44 M156 37 H170"
                        stroke="#fbb66d"
                        stroke-width="2.5"
                        stroke-linecap="round"/>
                `;

                break;

            // DEBOCHADO

            case "debochado":

                olhos.innerHTML =
                    linha("M43 77 Q54 72 65 77", 4) +
                    olhoAberto(115, 76, 7);

                sobrancelhas.innerHTML =
                    linha("M103 61 Q114 53 126 60");

                boca.innerHTML =
                    linha("M77 106 Q88 113 96 101");

                break;

            // DESCONFIADO

            case "desconfiado":

                olhos.innerHTML = linha(
                    "M42 76 L66 73 M103 73 L127 76",
                    4
                );

                sobrancelhas.innerHTML = linha(
                    "M42 63 L65 68 M103 68 L127 63"
                );

                boca.innerHTML =
                    linha("M76 108 Q83 104 91 108");

                break;

            // CANSADO

            case "cansado":

                olhos.innerHTML = linha(
                    "M43 77 Q54 87 65 77 M103 77 Q115 87 126 77"
                );

                boca.innerHTML = `
                    <ellipse cx="83" cy="109"
                        rx="7" ry="7"
                        fill="#593226"/>
                `;

                break;

            // BRAVO

            case "bravo":

                olhos.innerHTML =
                    olhoAberto(54, 78, 6) +
                    olhoAberto(115, 78, 6);

                sobrancelhas.innerHTML = linha(
                    "M42 59 L65 70 M103 70 L127 59",
                    4
                );

                boca.innerHTML =
                    linha("M73 112 Q83 101 93 112");

                extras.innerHTML = `
                    <path d="M145 24 L151 30 M158 24 L152 30
                        M145 37 L151 31 M158 37 L152 31"
                        stroke="#e8573f"
                        stroke-width="3"
                        stroke-linecap="round"/>
                `;

                break;

            // TRISTE

            case "triste":

                olhos.innerHTML =
                    olhoAberto(54, 79, 8) +
                    olhoAberto(115, 79, 8);

                sobrancelhas.innerHTML = linha(
                    "M44 66 L65 58 M103 58 L125 66"
                );

                boca.innerHTML =
                    linha("M74 113 Q83 102 92 113");

                extras.innerHTML = `
                    <path d="M63 85 Q73 98 63 101
                        Q53 98 63 85"
                        fill="#80d5fa"/>
                `;

                break;

            // PENSATIVO

            case "pensativo":

                olhos.innerHTML =
                    olhoAberto(57, 73, 8) +
                    olhoAberto(118, 73, 8);

                sobrancelhas.innerHTML =
                    linha("M103 60 Q115 52 127 60");

                boca.innerHTML =
                    linha("M80 108 L90 105");

                extras.innerHTML = `
                    <text x="151" y="38"
                        font-size="24"
                        font-weight="bold"
                        fill="#f9a34c">?</text>
                `;

                break;

            // TOMANDO CAFÉ

            case "cafe":

                olhos.innerHTML = linha(
                    "M43 78 Q54 67 65 78 M103 78 Q115 67 126 78",
                    3.5
                );

                boca.innerHTML =
                    linha("M78 107 Q83 112 89 107");

                break;

            // DORMINDO

            case "dormindo":

                olhos.innerHTML = linha(
                    "M43 76 Q54 86 65 76 M103 76 Q115 86 126 76",
                    3.5
                );

                boca.innerHTML = `
                    <ellipse cx="83" cy="109"
                        rx="4" ry="3"
                        fill="#593226"/>
                `;

                extras.innerHTML = `

                    <g class="pixel-sleep-symbol">

                        <text x="143" y="46"
                            font-size="17"
                            font-weight="bold"
                            fill="#f9b777">Z</text>

                        <text x="159" y="29"
                            font-size="14"
                            font-weight="bold"
                            fill="#f9b777">z</text>

                        <text x="174" y="14"
                            font-size="11"
                            fill="#f9b777">z</text>

                    </g>

                `;

                break;

            // EXPRESSÃO NORMAL

            default:

                olhos.innerHTML =
                    olhoAberto(54, 76, 9) +
                    olhoAberto(115, 76, 9);

                boca.innerHTML = linha(
                    "M83 101 Q83 110 74 106 M83 101 Q83 110 92 106",
                    2
                );

        }

        atualizarOlhos();

    }

    // ==========================================
    // OLHOS ACOMPANHANDO O MOUSE
    // ==========================================

    function atualizarOlhos() {

        if (!entrou || reduzido || pausado) return;

        if (
            mascote.dataset.mood === "dormindo" ||
            mascote.dataset.mood === "cafe"
        ) return;

        const pupilas = olhos.querySelectorAll(
            "[data-pupil]"
        );

        pupilas.forEach(pupila => {

            const area =
                pupila.getBoundingClientRect();

            const centroX =
                area.left + area.width / 2;

            const centroY =
                area.top + area.height / 2;

            const dx = mouseX - centroX;
            const dy = mouseY - centroY;

            const distancia = Math.max(
                60,
                Math.hypot(dx, dy)
            );

            const x = (dx / distancia) * 2.5;
            const y = (dy / distancia) * 2.5;

            pupila.setAttribute(
                "transform",
                `translate(${x} ${y})`
            );

        });

    }

    window.addEventListener("pointermove", evento => {

        if (!entrou) return;

        registrarInteracao();

        mouseX = evento.clientX;
        mouseY = evento.clientY;

        if (quadroMouse === null) {

            quadroMouse = requestAnimationFrame(() => {

                atualizarOlhos();

                quadroMouse = null;

            });

        }

    }, { passive: true });

    // ==========================================
    // CONTROLE DOS BALÕES
    // ==========================================

    function mostrarBalao(texto, expressao) {

        mudarExpressao(expressao);

        balao.textContent = texto;

        balao.classList.add("visible");

        mascote.classList.toggle(
            "is-speaking",
            !["cafe", "dormindo"].includes(expressao)
        );

    }

    function esconderBalao() {

        balao.classList.remove("visible");

        mascote.classList.remove("is-speaking");

    }

    function falar(texto, expressao, duracao = 8000) {

        if (!entrou || pausado) return;

        mostrarBalao(texto, expressao);

        fimFala = Date.now() + duracao;

        proximaFala = fimFala + 10000;

    }

    // Interações prioritárias, como abrir um case.

    function falarInteracao(
        texto,
        expressao,
        duracao = 10000
    ) {

        if (!entrou || pausado) return;

        modoDescanso = "ativo";

        ultimaInteracao = Date.now();

        falar(texto, expressao, duracao);

    }

    function fraseAleatoria() {

        let indice;

        do {

            indice = Math.floor(
                Math.random() * frases.length
            );

        } while (indice === ultimoIndice);

        ultimoIndice = indice;

        falar(...frases[indice]);

    }

    // ==========================================
    // IDENTIFICAÇÃO DA SEÇÃO ATUAL
    // ==========================================

    function detectarSecao() {

        const secoes = document.querySelectorAll(
            "main section[id]"
        );

        const limite = Math.max(
            150,
            window.innerHeight * .38
        );

        let atual = "inicio";

        secoes.forEach(secao => {

            if (
                secao.getBoundingClientRect().top <= limite
            ) {

                atual = secao.id;

            }

        });

        const alturaTotal =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (
            alturaTotal > 0 &&
            window.scrollY >= alturaTotal - 30
        ) {

            atual =
                secoes[secoes.length - 1]?.id || atual;

        }

        return atual;

    }

    function acompanharNavegacao(agora) {

        const atual = detectarSecao();

        if (atual !== secaoObservada) {

            secaoObservada = atual;

            mudouSecaoEm = agora;

            secaoPendente = null;

        }

        if (
            agora - mudouSecaoEm >= 1500 &&
            !secoesVisitadas.has(atual) &&
            frasesSecoes[atual]
        ) {

            secaoPendente = atual;

        }

    }

    function comentarSecao() {

        if (!secaoPendente) return;

        const secao = secaoPendente;

        const opcoes = frasesSecoes[secao];

        if (!opcoes) return;

        const frase = opcoes[
            Math.floor(Math.random() * opcoes.length)
        ];

        secoesVisitadas.add(secao);

        secaoPendente = null;

        falar(...frase, 8500);

    }

    // ==========================================
    // NOVO — PIXEL REAGE AOS CASES
    // ==========================================

    document.addEventListener("toggle", evento => {

        const card = evento.target;

        if (!(card instanceof HTMLDetailsElement)) {
            return;
        }

        if (!card.open || !entrou || pausado) {
            return;
        }

        // CASES PROFISSIONAIS

        if (card.classList.contains("case-card")) {

            const numero = card
                .querySelector(".case-number")
                ?.textContent
                .replace(/\D/g, "");

            const frase = falasCases[numero];

            if (!frase) return;

            secoesVisitadas.add("cases");

            if (secaoPendente === "cases") {

                secaoPendente = null;

            }

            falarInteracao(
                frase[0],
                frase[1],
                11000
            );

            return;

        }

        // PROJETOS DE PROGRAMAÇÃO

        if (card.classList.contains("project-details")) {

            const projeto = card.closest(
                ".project-card"
            );

            const titulo = projeto
                ?.querySelector(".project-content h3")
                ?.textContent
                .trim()
                .toLowerCase() || "";

            let frase = null;

            if (titulo.includes("devspace")) {

                frase = falasProjetos.devspace;

            } else if (titulo.includes("chamados")) {

                frase = falasProjetos.chamados;

            } else if (titulo.includes("imc")) {

                frase = falasProjetos.imc;

            } else if (titulo.includes("helpbeautiful")) {

                frase = falasProjetos.helpbeautiful;

            } else if (titulo.includes("pixel")) {

                frase = falasProjetos.pixel;

            }

            if (!frase) return;

            secoesVisitadas.add("projetos");

            if (secaoPendente === "projetos") {

                secaoPendente = null;

            }

            falarInteracao(
                frase[0],
                frase[1],
                10000
            );

        }

    }, true);

    // ==========================================
    // NOVO — INTERAÇÕES COM LINKS E CURRÍCULO
    // ==========================================

    document.addEventListener("click", evento => {

        if (!entrou || pausado) return;

        if (!(evento.target instanceof Element)) {
            return;
        }

        const link = evento.target.closest(
            "a[href]"
        );

        if (!link) return;

        const href =
            link.getAttribute("href") || "";

        const endereco = href.toLowerCase();

        // DOWNLOAD DO CURRÍCULO

        if (
            endereco.includes("curriculo.pdf") ||
            link.hasAttribute("download") &&
            endereco.includes("curriculo")
        ) {

            falarInteracao(
                "OPA! Baixando o currículo da chefe? Será que vem uma entrevista por aí? Vou preparar meu relatório!",
                "welcome",
                11000
            );

            return;

        }

        // CÓDIGO-FONTE DO SISTEMA DE CHAMADOS

        if (
            endereco.includes("github.com") &&
            endereco.includes("sistema-chamados-ti")
        ) {

            falarInteracao(
                "Vai conhecer o sistema de chamados? Aproveita e abre uma solicitação de férias para mim!",
                "debochado",
                10000
            );

            return;

        }

        // CÓDIGO-FONTE DA CALCULADORA DE IMC

        if (
            endereco.includes("github.com") &&
            endereco.includes("calculadora-imc")
        ) {

            falarInteracao(
                "Boa escolha! Você vai conhecer mais um dos projetos da chefe. Depois me conta o que achou!",
                "feliz",
                10000
            );

            return;

        }

        // OUTROS LINKS DE CÓDIGO-FONTE

        if (
            link.closest(".project-card") &&
            endereco.includes("github.com")
        ) {

            falarInteracao(
                "Explorando o código da chefe? Cuidado para não encontrar minha folha de pagamento!",
                "debochado",
                10000
            );

            return;

        }

        // LINKEDIN

        if (endereco.includes("linkedin.com")) {

            falarInteracao(
                "Vai conhecer o LinkedIn da chefe? Excelente! Vou considerar isso uma missão cumprida.",
                "welcome",
                10000
            );

            return;

        }

        // GITHUB

        if (endereco.includes("github.com")) {

            falarInteracao(
                "O GitHub é onde a chefe compartilha seus projetos e aprendizados. Pode explorar à vontade!",
                "feliz",
                10000
            );

            return;

        }

        // EMAIL

        if (endereco.startsWith("mailto:")) {

            falarInteracao(
                "Um e-mail para a chefe? Finalmente, uma oportunidade de mostrar meu trabalho de assistente!",
                "welcome",
                10000
            );

        }

    });

    // ==========================================
    // CAFÉ E DESCANSO
    // ==========================================

    function tomarCafe() {

        modoDescanso = "cafe";

        falar(
            "Um cafezinho porque até mascote precisa de energia...",
            "cafe",
            8000
        );

    }

    function dormir() {

        modoDescanso = "dormindo";

        mostrarBalao(
            "Zzz... me acorda quando voltar.",
            "dormindo"
        );

        fimFala = Date.now() + 4000;

    }

    function registrarInteracao() {

        if (!entrou) return;

        ultimaInteracao = Date.now();

        if (pausado) return;

        if (modoDescanso === "dormindo") {

            modoDescanso = "ativo";

            falar(
                "Opa?! Você voltou! Eu não estava dormindo... estava testando o modo de economia de energia!",
                "surpreso",
                8500
            );

        } else if (modoDescanso === "cafe") {

            modoDescanso = "ativo";

            if (mascote.dataset.mood === "cafe") {

                esconderBalao();

                mudarExpressao("normal");

                fimFala = 0;

                inicioSilencio = Date.now();

                proximaFala = Date.now() + 5000;

            }

        }

    }

    window.addEventListener(
        "scroll",
        registrarInteracao,
        { passive: true }
    );

    window.addEventListener(
        "keydown",
        registrarInteracao
    );

    window.addEventListener(
        "pointerdown",
        registrarInteracao,
        { passive: true }
    );

    window.addEventListener(
        "touchstart",
        registrarInteracao,
        { passive: true }
    );

    document.addEventListener("visibilitychange", () => {

        if (!document.hidden && entrou) {

            registrarInteracao();

        }

    });

    // ==========================================
    // COMPORTAMENTO AUTOMÁTICO
    // ==========================================

    function controlarPixel() {

        if (!entrou || pausado || document.hidden) {
            return;
        }

        const agora = Date.now();

        const inatividade =
            agora - ultimaInteracao;

        acompanharNavegacao(agora);

        // FINALIZAR FALA

        if (fimFala && agora >= fimFala) {

            esconderBalao();

            fimFala = 0;

            inicioSilencio = agora;

            if (modoDescanso !== "dormindo") {

                mudarExpressao("normal");

            }

        }

        // RESPEITAR FALA ATUAL

        if (fimFala > agora) return;

        // DORMIR

        if (inatividade >= 50000) {

            if (modoDescanso !== "dormindo") {

                dormir();

            }

            return;

        }

        // TOMAR CAFÉ

        if (inatividade >= 25000) {

            if (modoDescanso === "ativo") {

                tomarCafe();

            }

            return;

        }

        if (modoDescanso === "dormindo") return;

        // COMENTAR SOBRE A SEÇÃO

        if (
            secaoPendente &&
            secaoPendente === secaoObservada &&
            agora - inicioSilencio >= 1500
        ) {

            comentarSecao();

            return;

        }

        // FALAS ALEATÓRIAS

        if (agora >= proximaFala) {

            fraseAleatoria();

        }

    }

    // ==========================================
    // HISTÓRIA ORIGINAL DA ABERTURA
    // ==========================================

    function agendarIntro(funcao, tempo) {

        const id = setTimeout(() => {

            if (!entrou) funcao();

        }, tempo);

        timersIntro.push(id);

    }

    function iniciarCena() {

        if (reduzido) {

            mascote.dataset.pose = "front";

            mostrarBalao(
                "Opa! Temos visita! Pode entrar, vou acompanhar você pelo portfólio da minha chefe!",
                "feliz"
            );

            return;

        }

        // CENA 01 — CAMINHADA

        mascote.dataset.pose = "side";

        mascote.dataset.mood = "distraido";

        mascote.classList.add("is-walking");

        agendarIntro(() => {

            mostrarBalao(
                "Hmm... tudo organizado por aqui...",
                "distraido"
            );

        }, 1800);

        agendarIntro(
            esconderBalao,
            3500
        );

        // CENA 02 — PERCEBE O VISITANTE

        agendarIntro(() => {

            mascote.classList.remove("is-walking");

            mascote.dataset.pose = "peek";

            mostrarBalao(
                "OPA?!",
                "surpreso"
            );

        }, 4000);

        // CENA 03 — VIRA DE FRENTE

        agendarIntro(() => {

            mascote.dataset.pose = "front";

            mascote.classList.add("is-turning");

            mostrarBalao(
                "Temos um visitante?! Nossa, você me pegou desprevenido!",
                "surpreso"
            );

        }, 4750);

        agendarIntro(() => {

            mascote.classList.remove("is-turning");

        }, 5200);

        // CENA 04 — DISFARÇA O SUSTO

        agendarIntro(() => {

            mostrarBalao(
                "Ah, peraí... preciso ser profissional. A chefe está contando comigo!",
                "debochado"
            );

        }, 8500);

        // CENA 05 — BOAS-VINDAS

        agendarIntro(() => {

            mostrarBalao(
                "OBAAA! Seja bem-vindo! Eu sou o Pixel, assistente oficial da chefe Isabelle!",
                "welcome"
            );

        }, 12500);

        // CENA 06 — CONVITE

        agendarIntro(() => {

            mostrarBalao(
                "Entra aí! Vou acompanhar você enquanto conhece o trabalho da minha chefe. Vem comigo!",
                "welcome"
            );

        }, 17500);

        agendarIntro(() => {

            mostrarBalao(
                "Pode clicar ali embaixo. Prometo que não vou cobrar ingresso!",
                "debochado"
            );

        }, 28000);

    }

    // ==========================================
    // ENTRAR NO PORTFÓLIO
    // ==========================================

    function entrarPortfolio() {

        if (entrou) return;

        entrou = true;

        timersIntro.forEach(id => clearTimeout(id));

        timersIntro = [];

        mascote.classList.remove(
            "is-walking",
            "is-turning"
        );

        mascote.dataset.pose = "front";

        welcome.close();

        document.body.classList.remove(
            "pixel-welcome-open"
        );

        document.body.appendChild(mascote);

        mascote.classList.add("is-docked");

        personagem.disabled = false;

        personagem.title =
            "Clique para silenciar ou retomar o Pixel";

        welcome.remove();

        const inicio =
            document.getElementById("inicio");

        if (inicio) {

            inicio.setAttribute("tabindex", "-1");

            inicio.focus({
                preventScroll: true
            });

        }

        ultimaInteracao = Date.now();

        secaoObservada = detectarSecao();

        mudouSecaoEm = Date.now();

        falar(
            "Ebaaa! Agora somos parceiros de exploração. Vou ficar aqui no cantinho acompanhando você!",
            "feliz",
            7500
        );

        setInterval(
            controlarPixel,
            400
        );

    }

    document.getElementById("pixelEnter")
        .addEventListener(
            "click",
            entrarPortfolio
        );

    welcome.addEventListener("cancel", evento => {

        evento.preventDefault();

        entrarPortfolio();

    });

    // ==========================================
    // SILENCIAR E RETOMAR
    // ==========================================

    personagem.addEventListener("click", () => {

        if (!entrou) return;

        pausado = !pausado;

        mascote.classList.toggle(
            "is-paused",
            pausado
        );

        personagem.setAttribute(
            "aria-pressed",
            String(pausado)
        );

        personagem.setAttribute(
            "aria-label",

            pausado
                ? "Retomar falas do Pixel"
                : "Pausar falas do Pixel"
        );

        personagem.title = pausado
            ? "Clique para retomar as falas"
            : "Clique para silenciar as falas";

        modoDescanso = "ativo";

        fimFala = 0;

        if (pausado) {

            esconderBalao();

            mudarExpressao("normal");

        } else {

            ultimaInteracao = Date.now();

            falar(
                "Sentiu minha falta? Voltei ao trabalho!",
                "debochado"
            );

        }

    });

    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================

    document.body.classList.add(
        "pixel-welcome-open"
    );

    welcome.showModal();

    iniciarCena();

})();