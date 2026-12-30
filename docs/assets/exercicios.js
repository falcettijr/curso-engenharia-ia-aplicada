// Exercícios interativos: salva respostas e autoavaliação no navegador
// (localStorage), mostra progresso e exporta as respostas em Markdown.
(function () {
  "use strict";

  function iniciar() {
    var painel = document.querySelector("[data-exercicios-pagina]");
    if (!painel) return;

    var pagina = painel.getAttribute("data-exercicios-pagina");
    var chaveStorage = "curso-ia:" + pagina;
    var formularios = Array.prototype.slice.call(
      document.querySelectorAll(".exercicio-form")
    );
    var progresso = painel.querySelector(".exercicios-progresso");

    function ler() {
      try {
        return JSON.parse(localStorage.getItem(chaveStorage)) || {};
      } catch (e) {
        return {};
      }
    }

    function salvar(dados) {
      try {
        localStorage.setItem(chaveStorage, JSON.stringify(dados));
      } catch (e) {
        /* armazenamento indisponível: segue sem salvar */
      }
    }

    function coletar() {
      var dados = {};
      formularios.forEach(function (form) {
        var id = form.getAttribute("data-exercicio");
        var textarea = form.querySelector(".exercicio-resposta");
        var marcada = form.querySelector(
          'input[type="radio"]:checked'
        );
        dados[id] = {
          resposta: textarea ? textarea.value : "",
          avaliacao: marcada ? marcada.value : "",
        };
      });
      return dados;
    }

    function atualizarProgresso(dados) {
      var respondidos = 0;
      var avaliados = 0;
      Object.keys(dados).forEach(function (id) {
        if (dados[id].resposta.trim()) respondidos += 1;
        if (dados[id].avaliacao) avaliados += 1;
      });
      progresso.textContent =
        respondidos + " de " + formularios.length + " respondidos · " +
        avaliados + " conferidos";
    }

    // Restaura o que já estava salvo neste navegador.
    var salvos = ler();
    formularios.forEach(function (form) {
      var id = form.getAttribute("data-exercicio");
      var item = salvos[id];
      if (!item) return;
      var textarea = form.querySelector(".exercicio-resposta");
      if (textarea && item.resposta) textarea.value = item.resposta;
      if (item.avaliacao) {
        var radio = form.querySelector(
          'input[type="radio"][value="' + item.avaliacao + '"]'
        );
        if (radio) radio.checked = true;
      }
    });
    atualizarProgresso(coletar());

    document.addEventListener("input", function (evento) {
      if (!evento.target.closest(".exercicio-form")) return;
      var dados = coletar();
      salvar(dados);
      atualizarProgresso(dados);
    });

    painel
      .querySelector(".exercicios-exportar")
      .addEventListener("click", function () {
        var dados = coletar();
        var titulo = document.querySelector("h1");
        var linhas = [
          "# " + (titulo ? titulo.textContent.trim() : pagina),
          "",
        ];
        formularios.forEach(function (form) {
          var id = form.getAttribute("data-exercicio");
          var cabecalho = form.previousElementSibling;
          while (cabecalho && cabecalho.tagName !== "H2") {
            cabecalho = cabecalho.previousElementSibling;
          }
          linhas.push(
            "## " + (cabecalho ? cabecalho.textContent.trim() : id),
            "",
            dados[id].resposta.trim() || "_Sem resposta._",
            ""
          );
          if (dados[id].avaliacao) {
            linhas.push("Autoavaliação: " + dados[id].avaliacao, "");
          }
        });
        var blob = new Blob([linhas.join("\n")], {
          type: "text/markdown;charset=utf-8",
        });
        var link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "respostas-" + pagina + ".md";
        link.click();
        URL.revokeObjectURL(link.href);
      });

    painel
      .querySelector(".exercicios-limpar")
      .addEventListener("click", function () {
        if (!confirm("Apagar as respostas salvas desta página?")) return;
        localStorage.removeItem(chaveStorage);
        formularios.forEach(function (form) {
          var textarea = form.querySelector(".exercicio-resposta");
          if (textarea) textarea.value = "";
          form
            .querySelectorAll('input[type="radio"]:checked')
            .forEach(function (radio) {
              radio.checked = false;
            });
        });
        atualizarProgresso(coletar());
      });
  }

  // Material for MkDocs troca de página sem recarregar (instant loading
  // pode estar ligado no futuro): document$ cobre os dois casos.
  if (typeof document$ !== "undefined") {
    document$.subscribe(iniciar);
  } else {
    document.addEventListener("DOMContentLoaded", iniciar);
  }
})();
