function selecionarTema() {
  let opcao = prompt(
    "Escolha o número do tema que você deseja explorar:\n" +
    "1 - Desenvolvimento Web\n" +
    "2 - Inteligência Artificial\n" +
    "3 - Cibersegurança\n" +
    "4 - Análise de Dados\n" +
    "5 - Desenvolvimento de Jogos\n" +
    "6 - Robótica"
  );

  let tema;
  let mensagem;

  switch (opcao) {
    case "1":
      tema = "Desenvolvimento Web";
      mensagem = "Explore o mundo do HTML, CSS e JavaScript para criar sites incríveis!";
      break;
    case "2":
      tema = "Inteligência Artificial";
      mensagem = "Mergulhe em algoritmos de aprendizado de máquina e redes neurais!";
      break;
    case "3":
      tema = "Cibersegurança";
      mensagem = "Aprenda a proteger sistemas e informações contra ameaças digitais!";
      break;
    case "4":
      tema = "Análise de Dados";
      mensagem = "Descubra como transformar dados em insights valiosos!";
      break;
    case "5":
      tema = "Desenvolvimento de Jogos";
      mensagem = "Use sua criatividade para criar experiências interativas e divertidas!";
      break;
    case "6":
      tema = "Robótica";
      mensagem = "Combine hardware e software para dar vida a máquinas inteligentes!";
      break;
    default:
      alert("Opção inválida! Por favor, escolha um número de 1 a 6.");
      tema = null;
  }

  if (tema) {
    document.getElementById("resultado").innerText =
      `Seu tema escolhido é: ${tema}.\n${mensagem}\nContinue estudando e desenvolvendo suas habilidades nessa área!`;
  } else {
    document.getElementById("resultado").innerText = "";
  }
}
