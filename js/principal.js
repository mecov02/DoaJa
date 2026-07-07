/* ================================================
   DoaJá - JavaScript Principal
   Contém as funcionalidades globais do site:
   - Menu responsivo (mobile)
   - Botão voltar ao topo
   - Modo escuro (dark mode) com persistência
   - Deslocamento suave (smooth scroll)
   - Partilha em redes sociais
   - Detecção de link ativo no menu
   ================================================ */

(function () {
    'use strict';

    // ============================================================
    // 1. MENU RESPONSIVO MOBILE
    // Alterna o menu principal em ecrãs pequenos
    // ============================================================
    function iniciarMenuResponsivo() {
        var botaoMenu = document.querySelector('.menu-hamburger');
        var menuPrincipal = document.querySelector('#menu-principal');
        var checkboxMenu = document.querySelector('#menu-toggle');

        if (!botaoMenu || !menuPrincipal) {
            return;
        }

        // Fechar menu ao clicar num link (para navegação mobile)
        var linksMenu = menuPrincipal.querySelectorAll('a');
        for (var i = 0; i < linksMenu.length; i++) {
            linksMenu[i].addEventListener('click', function () {
                if (checkboxMenu && checkboxMenu.checked) {
                    checkboxMenu.checked = false;
                }
            });
        }

        // Fechar menu ao carregar ESC
        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape' && checkboxMenu && checkboxMenu.checked) {
                checkboxMenu.checked = false;
            }
        });
    }

    // ============================================================
    // 2. BOTÃO VOLTAR AO TOPO
    // Aparece quando o utilizador faz scroll para baixo
    // ============================================================
    function iniciarBotaoVoltarAoTopo() {
        // Criar o botão dinamicamente
        var botao = document.createElement('button');
        botao.id = 'botao-voltar-topo';
        botao.className = 'botao-voltar-topo';
        botao.setAttribute('aria-label', 'Voltar ao topo da página');
        botao.setAttribute('title', 'Voltar ao topo');
        botao.innerHTML = '&#8593;'; // seta para cima
        document.body.appendChild(botao);

        // Mostrar/esconder o botão consoante o scroll
        function verificarScroll() {
            if (window.pageYOffset > 300) {
                botao.classList.add('visivel');
            } else {
                botao.classList.remove('visivel');
            }
        }

        window.addEventListener('scroll', verificarScroll);
        verificarScroll();

        // Clicar no botão desloca suavemente até ao topo
        botao.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================================
    // 3. MODO ESCURO (DARK MODE)
    // Alterna entre tema claro e escuro, com persistência
    // ============================================================
    function iniciarModoEscuro() {
        // Criar botão de alternância no cabeçalho
        var cabecalhoContainer = document.querySelector('.cabecalho-container');
        if (!cabecalhoContainer) {
            return;
        }

        var botao = document.createElement('button');
        botao.id = 'botao-modo-escuro';
        botao.className = 'botao-modo-escuro';
        botao.setAttribute('aria-label', 'Alternar modo escuro');
        botao.setAttribute('title', 'Alternar modo escuro');
        botao.innerHTML = '🌙';

        // Inserir antes do menu hambúrguer
        var menuHamburger = cabecalhoContainer.querySelector('.menu-hamburger');
        if (menuHamburger) {
            cabecalhoContainer.insertBefore(botao, menuHamburger);
        } else {
            cabecalhoContainer.appendChild(botao);
        }

        // Recuperar preferência guardada ou detectar preferência do sistema
        var temaGuardado = obterItemArmazenamento('tema-doaja');
        var preferenciaEscura = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (temaGuardado === 'escuro' || (temaGuardado === null && preferenciaEscura)) {
            aplicarTema('escuro');
        } else {
            aplicarTema('claro');
        }

        // Clicar no botão alterna o tema
        botao.addEventListener('click', function () {
            var temaAtual = document.body.getAttribute('data-tema');
            var novoTema = temaAtual === 'escuro' ? 'claro' : 'escuro';
            aplicarTema(novoTema);
            guardarItemArmazenamento('tema-doaja', novoTema);
        });

        function aplicarTema(tema) {
            document.body.setAttribute('data-tema', tema);
            botao.innerHTML = tema === 'escuro' ? '☀' : '🌙';
        }
    }

    // Funções auxiliares para localStorage com verificação de segurança
    function obterItemArmazenamento(chave) {
        try {
            return localStorage.getItem(chave);
        } catch (erro) {
            return null;
        }
    }

    function guardarItemArmazenamento(chave, valor) {
        try {
            localStorage.setItem(chave, valor);
        } catch (erro) {
            // Ignorar erros de armazenamento (modo privado, etc.)
        }
    }

    // ============================================================
    // 4. DESLOCAMENTO SUAVE (SMOOTH SCROLL)
    // Aplica scroll suave a todos os links de âncora (#seccao)
    // ============================================================
    function iniciarDeslocamentoSuave() {
        var links = document.querySelectorAll('a[href^="#"]:not([href="#"])');

        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function (evento) {
                var alvoId = this.getAttribute('href');
                var elementoAlvo = document.querySelector(alvoId);

                if (elementoAlvo) {
                    evento.preventDefault();
                    var cabecalho = document.querySelector('#cabecalho-principal');
                    var alturaCabecalho = cabecalho ? cabecalho.offsetHeight : 0;
                    var posicaoAlvo = elementoAlvo.getBoundingClientRect().top + window.pageYOffset - alturaCabecalho;

                    window.scrollTo({
                        top: posicaoAlvo,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }

    // ============================================================
    // 5. PARTILHA EM REDES SOCIAIS
    // Adiciona botões de partilha em Facebook, Twitter, WhatsApp
    // ============================================================
    function iniciarPartilhaRedesSociais() {
        var botoesPartilha = document.querySelectorAll('[data-partilhar]');

        for (var i = 0; i < botoesPartilha.length; i++) {
            botoesPartilha[i].addEventListener('click', function (evento) {
                evento.preventDefault();
                var rede = this.getAttribute('data-partilhar');
                var url = encodeURIComponent(window.location.href);
                var titulo = encodeURIComponent(document.title);
                var linkPartilha = '';

                switch (rede) {
                    case 'facebook':
                        linkPartilha = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
                        break;
                    case 'twitter':
                        linkPartilha = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + titulo;
                        break;
                    case 'whatsapp':
                        linkPartilha = 'https://api.whatsapp.com/send?text=' + titulo + '%20' + url;
                        break;
                    case 'linkedin':
                        linkPartilha = 'https://www.linkedin.com/sharing/share-offsite/?url=' + url;
                        break;
                    default:
                        return;
                }

                window.open(linkPartilha, '_blank', 'width=600,height=400');
            });
        }
    }

    // ============================================================
    // 6. DETECÇÃO DE LINK ACTIVO NO MENU
    // Marca visualmente qual página está a ser visitada
    // ============================================================
    function marcarLinkAtivo() {
        var caminhoAtual = window.location.pathname.split('/').pop() || 'index.html';
        var linksMenu = document.querySelectorAll('.menu-lista a');

        for (var i = 0; i < linksMenu.length; i++) {
            var hrefLink = linksMenu[i].getAttribute('href');
            if (hrefLink && hrefLink.indexOf(caminhoAtual) !== -1) {
                linksMenu[i].classList.add('ativo');
            }
        }
    }

    // ============================================================
    // 7. ANIMAÇÃO AO SCROLL (fade-in de secções)
    // Faz aparecer suavemente elementos ao entrarem no ecrã
    // ============================================================
    function iniciarAnimacoesScroll() {
        // Verificar suporte a IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            return;
        }

        var elementosAnimados = document.querySelectorAll('.seccao, .cartao, .cartao-wf');

        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('aparecer');
                    observador.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.1
        });

        for (var i = 0; i < elementosAnimados.length; i++) {
            observador.observe(elementosAnimados[i]);
        }
    }

    // ============================================================
    // INICIALIZAÇÃO
    // Todas as funções são executadas quando a página estiver pronta
    // ============================================================
    function iniciarTudo() {
        iniciarMenuResponsivo();
        iniciarBotaoVoltarAoTopo();
        iniciarModoEscuro();
        iniciarDeslocamentoSuave();
        iniciarPartilhaRedesSociais();
        marcarLinkAtivo();
        iniciarAnimacoesScroll();

        console.log('%c DoaJá ', 'background: #E8743B; color: #FFF; padding: 5px 10px; border-radius: 3px; font-weight: bold;', 'JavaScript carregado com sucesso!');
    }

    // Executa quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarTudo);
    } else {
        iniciarTudo();
    }

})();
