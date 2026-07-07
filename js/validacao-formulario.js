/* ================================================
   DoaJá - Validação de Formulários
   Funções próprias (sem bibliotecas externas) para
   validar campos de formulário e mostrar mensagens
   de erro claras ao utilizador.
   ================================================ */

(function () {
    'use strict';

    // ============================================================
    // FUNÇÕES DE VALIDAÇÃO
    // Cada função recebe um valor e devolve um objeto:
    // { valido: true/false, mensagem: 'texto do erro' }
    // ============================================================

    // Validar nome completo (pelo menos 2 palavras, só letras e espaços)
    function validarNome(valor) {
        var texto = valor.trim();

        if (texto.length === 0) {
            return { valido: false, mensagem: 'O nome é obrigatório.' };
        }
        if (texto.length < 3) {
            return { valido: false, mensagem: 'O nome deve ter pelo menos 3 caracteres.' };
        }
        if (texto.length > 100) {
            return { valido: false, mensagem: 'O nome não pode ter mais de 100 caracteres.' };
        }
        // Regex: aceita letras (incluindo acentos), espaços, hífens e apóstrofos
        var padraoNome = /^[a-zA-ZáàâãäéèêëíìîïóòôõöúùûüçÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ\s'\-]+$/;
        if (!padraoNome.test(texto)) {
            return { valido: false, mensagem: 'O nome só pode conter letras e espaços.' };
        }
        // Verificar se tem pelo menos nome e apelido
        var partes = texto.split(/\s+/);
        if (partes.length < 2) {
            return { valido: false, mensagem: 'Indica o nome completo (nome e apelido).' };
        }

        return { valido: true, mensagem: '' };
    }

    // Validar endereço de e-mail
    function validarEmail(valor) {
        var texto = valor.trim().toLowerCase();

        if (texto.length === 0) {
            return { valido: false, mensagem: 'O e-mail é obrigatório.' };
        }
        // Regex simples mas eficaz para e-mails
        var padraoEmail = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;
        if (!padraoEmail.test(texto)) {
            return { valido: false, mensagem: 'Introduz um e-mail válido (ex: nome@exemplo.com).' };
        }
        if (texto.length > 254) {
            return { valido: false, mensagem: 'O e-mail é demasiado longo.' };
        }

        return { valido: true, mensagem: '' };
    }

    // Validar número de telefone angolano (9 dígitos, começa por 9)
    function validarTelefone(valor) {
        // Remove espaços, hífens, parênteses e o prefixo +244
        var texto = valor.replace(/[\s\-\(\)]/g, '').replace(/^\+?244/, '');

        if (texto.length === 0) {
            return { valido: false, mensagem: 'O telefone é obrigatório.' };
        }
        if (!/^\d+$/.test(texto)) {
            return { valido: false, mensagem: 'O telefone só pode conter números.' };
        }
        if (texto.length !== 9) {
            return { valido: false, mensagem: 'Um número angolano tem 9 dígitos.' };
        }
        if (texto.charAt(0) !== '9') {
            return { valido: false, mensagem: 'Um número angolano de telemóvel começa por 9.' };
        }

        return { valido: true, mensagem: '' };
    }

    // Validar mensagem (texto longo)
    function validarMensagem(valor) {
        var texto = valor.trim();

        if (texto.length === 0) {
            return { valido: false, mensagem: 'A mensagem é obrigatória.' };
        }
        if (texto.length < 10) {
            return { valido: false, mensagem: 'A mensagem deve ter pelo menos 10 caracteres.' };
        }
        if (texto.length > 2000) {
            return { valido: false, mensagem: 'A mensagem não pode ter mais de 2000 caracteres.' };
        }

        return { valido: true, mensagem: '' };
    }

    // Validar campo obrigatório genérico (select, etc.)
    function validarObrigatorio(valor) {
        if (!valor || valor.trim().length === 0) {
            return { valido: false, mensagem: 'Este campo é obrigatório.' };
        }
        return { valido: true, mensagem: '' };
    }

    // Validar checkbox obrigatório (política de privacidade, etc.)
    function validarCheckbox(elemento) {
        if (!elemento.checked) {
            return { valido: false, mensagem: 'Tens de aceitar para continuar.' };
        }
        return { valido: true, mensagem: '' };
    }

    // ============================================================
    // MOSTRAR / OCULTAR ERROS NO ECRÃ
    // ============================================================

    function mostrarErro(campo, mensagem) {
        campo.classList.add('formulario__campo--erro');
        var containerPai = campo.closest('.formulario__grupo') || campo.parentElement;

        // Remove erro anterior se existir
        var erroExistente = containerPai.querySelector('.formulario__erro');
        if (erroExistente) {
            erroExistente.remove();
        }

        // Cria novo elemento de erro
        var elementoErro = document.createElement('span');
        elementoErro.className = 'formulario__erro';
        elementoErro.textContent = mensagem;
        containerPai.appendChild(elementoErro);
    }

    function limparErro(campo) {
        campo.classList.remove('formulario__campo--erro');
        var containerPai = campo.closest('.formulario__grupo') || campo.parentElement;
        var erroExistente = containerPai.querySelector('.formulario__erro');
        if (erroExistente) {
            erroExistente.remove();
        }
    }

    function mostrarSucesso(formulario, mensagem) {
        // Remove mensagem anterior
        var mensagemExistente = formulario.querySelector('.formulario__sucesso');
        if (mensagemExistente) {
            mensagemExistente.remove();
        }

        var elemento = document.createElement('div');
        elemento.className = 'formulario__sucesso';
        elemento.innerHTML = '✓ ' + mensagem;
        formulario.insertBefore(elemento, formulario.firstChild);

        // Scroll para a mensagem
        elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Auto-remove após 5 segundos
        setTimeout(function () {
            elemento.style.opacity = '0';
            setTimeout(function () { elemento.remove(); }, 400);
        }, 5000);
    }

    // ============================================================
    // VALIDAÇÃO DO FORMULÁRIO DE CONTACTO
    // ============================================================

    function iniciarFormularioContacto() {
        var formulario = document.getElementById('formulario-contacto');
        if (!formulario) {
            return;
        }

        // Validação em tempo real ao sair de cada campo (blur)
        var campoNome = formulario.querySelector('#campo-nome');
        var campoEmail = formulario.querySelector('#campo-email');
        var campoTelefone = formulario.querySelector('#campo-telefone');
        var campoAssunto = formulario.querySelector('#campo-assunto');
        var campoMensagem = formulario.querySelector('#campo-mensagem');
        var campoAceito = formulario.querySelector('#campo-aceito');

        if (campoNome) {
            campoNome.addEventListener('blur', function () {
                var resultado = validarNome(this.value);
                resultado.valido ? limparErro(this) : mostrarErro(this, resultado.mensagem);
            });
        }
        if (campoEmail) {
            campoEmail.addEventListener('blur', function () {
                var resultado = validarEmail(this.value);
                resultado.valido ? limparErro(this) : mostrarErro(this, resultado.mensagem);
            });
        }
        if (campoTelefone) {
            campoTelefone.addEventListener('blur', function () {
                var resultado = validarTelefone(this.value);
                resultado.valido ? limparErro(this) : mostrarErro(this, resultado.mensagem);
            });
        }
        if (campoMensagem) {
            campoMensagem.addEventListener('blur', function () {
                var resultado = validarMensagem(this.value);
                resultado.valido ? limparErro(this) : mostrarErro(this, resultado.mensagem);
            });
        }

        // Validação ao submeter
        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            var temErro = false;

            if (campoNome) {
                var vNome = validarNome(campoNome.value);
                if (!vNome.valido) { mostrarErro(campoNome, vNome.mensagem); temErro = true; }
            }
            if (campoEmail) {
                var vEmail = validarEmail(campoEmail.value);
                if (!vEmail.valido) { mostrarErro(campoEmail, vEmail.mensagem); temErro = true; }
            }
            if (campoTelefone) {
                var vTel = validarTelefone(campoTelefone.value);
                if (!vTel.valido) { mostrarErro(campoTelefone, vTel.mensagem); temErro = true; }
            }
            if (campoAssunto) {
                var vAss = validarObrigatorio(campoAssunto.value);
                if (!vAss.valido) { mostrarErro(campoAssunto, vAss.mensagem); temErro = true; }
            }
            if (campoMensagem) {
                var vMsg = validarMensagem(campoMensagem.value);
                if (!vMsg.valido) { mostrarErro(campoMensagem, vMsg.mensagem); temErro = true; }
            }
            if (campoAceito) {
                var vCheck = validarCheckbox(campoAceito);
                if (!vCheck.valido) { mostrarErro(campoAceito, vCheck.mensagem); temErro = true; }
            }

            if (temErro) {
                // Foca o primeiro campo com erro
                var primeiroErro = formulario.querySelector('.formulario__campo--erro');
                if (primeiroErro) {
                    primeiroErro.focus();
                    primeiroErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }

            // Sucesso: em produção enviaria os dados para o servidor
            mostrarSucesso(formulario, 'Mensagem enviada com sucesso! Responderemos em menos de 24 horas.');
            formulario.reset();
        });
    }

    // ============================================================
    // VALIDAÇÃO DO FORMULÁRIO DE NEWSLETTER
    // ============================================================

    function iniciarFormularioNewsletter() {
        var formulario = document.getElementById('formulario-newsletter');
        if (!formulario) {
            return;
        }

        var campoNome = formulario.querySelector('#campo-nome-newsletter');
        var campoEmail = formulario.querySelector('#campo-email-newsletter');
        var campoAceito = formulario.querySelector('#campo-aceito-news');

        formulario.addEventListener('submit', function (evento) {
            evento.preventDefault();
            var temErro = false;

            if (campoNome) {
                var vN = validarNome(campoNome.value);
                if (!vN.valido) { mostrarErro(campoNome, vN.mensagem); temErro = true; }
            }
            if (campoEmail) {
                var vE = validarEmail(campoEmail.value);
                if (!vE.valido) { mostrarErro(campoEmail, vE.mensagem); temErro = true; }
            }
            if (campoAceito) {
                var vC = validarCheckbox(campoAceito);
                if (!vC.valido) { mostrarErro(campoAceito, vC.mensagem); temErro = true; }
            }

            // Verificar se pelo menos uma opção de interesse está marcada
            var checkboxesInteresse = formulario.querySelectorAll('input[name="interesses"]:checked');
            if (checkboxesInteresse.length === 0) {
                var checkboxes = formulario.querySelector('.opcoes-checkbox');
                if (checkboxes) {
                    var erro = document.createElement('span');
                    erro.className = 'formulario__erro';
                    erro.textContent = 'Escolhe pelo menos uma opção.';
                    checkboxes.parentElement.appendChild(erro);
                    temErro = true;
                }
            }

            if (temErro) {
                return;
            }

            mostrarSucesso(formulario, 'Subscrição confirmada! Vais receber a newsletter no teu e-mail.');
            formulario.reset();
        });
    }

    // ============================================================
    // VALIDAÇÃO DO NEWSLETTER DO RODAPÉ (formulário pequeno)
    // ============================================================

    function iniciarNewsletterRodape() {
        var formularios = document.querySelectorAll('.rodape-newsletter');

        for (var i = 0; i < formularios.length; i++) {
            (function (formulario) {
                formulario.addEventListener('submit', function (evento) {
                    evento.preventDefault();
                    var campo = formulario.querySelector('input[type="email"]');
                    if (!campo) return;

                    var resultado = validarEmail(campo.value);
                    if (!resultado.valido) {
                        campo.style.borderColor = '#EF4444';
                        alert(resultado.mensagem);
                        campo.focus();
                        return;
                    }

                    campo.style.borderColor = '';
                    alert('Obrigado por subscreveres a newsletter DoaJá!');
                    campo.value = '';
                });
            })(formularios[i]);
        }
    }

    // ============================================================
    // INICIALIZAÇÃO
    // ============================================================

    function iniciar() {
        iniciarFormularioContacto();
        iniciarFormularioNewsletter();
        iniciarNewsletterRodape();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }

})();
