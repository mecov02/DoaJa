/* ================================================
   DoaJá - Carrossel / Slider
   Cria um carrossel de testemunhos com:
   - Auto-play a cada 5 segundos
   - Setas para navegação manual
   - Indicadores (bolinhas) clicáveis
   - Pausa automática ao passar o rato
   - Deslizar por toque em mobile (swipe)
   ================================================ */

(function () {
    'use strict';

    // Configuração
    var INTERVALO_AUTOMATICO = 5000; // 5 segundos entre slides

    function iniciarCarrossel(elemento) {
        var slides = elemento.querySelectorAll('.carrossel__slide');
        var indicadoresContainer = elemento.querySelector('.carrossel__indicadores');
        var botaoAnterior = elemento.querySelector('.carrossel__botao--anterior');
        var botaoSeguinte = elemento.querySelector('.carrossel__botao--seguinte');

        if (slides.length === 0) {
            return;
        }

        var slideAtual = 0;
        var temporizador = null;

        // ------ Criar indicadores (bolinhas) ------
        if (indicadoresContainer) {
            for (var i = 0; i < slides.length; i++) {
                var indicador = document.createElement('button');
                indicador.className = 'carrossel__indicador';
                indicador.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
                indicador.setAttribute('data-slide', i);
                indicadoresContainer.appendChild(indicador);
            }
        }
        var indicadores = elemento.querySelectorAll('.carrossel__indicador');

        // ------ Mostrar slide específico ------
        function mostrarSlide(indice) {
            // Retirar classe ativa de todos
            for (var i = 0; i < slides.length; i++) {
                slides[i].classList.remove('carrossel__slide--ativo');
                if (indicadores[i]) {
                    indicadores[i].classList.remove('carrossel__indicador--ativo');
                }
            }

            // Aplicar aos correctos
            slides[indice].classList.add('carrossel__slide--ativo');
            if (indicadores[indice]) {
                indicadores[indice].classList.add('carrossel__indicador--ativo');
            }
            slideAtual = indice;
        }

        // ------ Avançar/Recuar ------
        function slideSeguinte() {
            var proximo = (slideAtual + 1) % slides.length;
            mostrarSlide(proximo);
        }

        function slideAnterior() {
            var anterior = (slideAtual - 1 + slides.length) % slides.length;
            mostrarSlide(anterior);
        }

        // ------ Auto-play ------
        function iniciarAutoPlay() {
            pararAutoPlay();
            temporizador = setInterval(slideSeguinte, INTERVALO_AUTOMATICO);
        }

        function pararAutoPlay() {
            if (temporizador) {
                clearInterval(temporizador);
                temporizador = null;
            }
        }

        // ------ Eventos ------
        if (botaoAnterior) {
            botaoAnterior.addEventListener('click', function () {
                slideAnterior();
                iniciarAutoPlay(); // reinicia o timer
            });
        }

        if (botaoSeguinte) {
            botaoSeguinte.addEventListener('click', function () {
                slideSeguinte();
                iniciarAutoPlay();
            });
        }

        // Clicar num indicador
        for (var i = 0; i < indicadores.length; i++) {
            indicadores[i].addEventListener('click', function () {
                var indice = parseInt(this.getAttribute('data-slide'), 10);
                mostrarSlide(indice);
                iniciarAutoPlay();
            });
        }

        // Pausar auto-play ao passar o rato
        elemento.addEventListener('mouseenter', pararAutoPlay);
        elemento.addEventListener('mouseleave', iniciarAutoPlay);

        // Navegação por teclado (setas)
        elemento.setAttribute('tabindex', '0');
        elemento.addEventListener('keydown', function (evento) {
            if (evento.key === 'ArrowLeft') {
                slideAnterior();
                iniciarAutoPlay();
            } else if (evento.key === 'ArrowRight') {
                slideSeguinte();
                iniciarAutoPlay();
            }
        });

        // Deslizar por toque (swipe) em mobile
        var toqueInicioX = 0;
        var toqueFimX = 0;

        elemento.addEventListener('touchstart', function (evento) {
            toqueInicioX = evento.changedTouches[0].screenX;
        }, { passive: true });

        elemento.addEventListener('touchend', function (evento) {
            toqueFimX = evento.changedTouches[0].screenX;
            gerirSwipe();
        }, { passive: true });

        function gerirSwipe() {
            var diferenca = toqueInicioX - toqueFimX;
            var distanciaMinima = 50; // px

            if (Math.abs(diferenca) < distanciaMinima) {
                return;
            }

            if (diferenca > 0) {
                slideSeguinte(); // deslizou para a esquerda
            } else {
                slideAnterior(); // deslizou para a direita
            }
            iniciarAutoPlay();
        }

        // ------ Iniciar ------
        mostrarSlide(0);
        iniciarAutoPlay();
    }

    // Iniciar todos os carrosséis da página
    function iniciarTodos() {
        var carrosseis = document.querySelectorAll('.carrossel');
        for (var i = 0; i < carrosseis.length; i++) {
            iniciarCarrossel(carrosseis[i]);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarTodos);
    } else {
        iniciarTodos();
    }

})();
