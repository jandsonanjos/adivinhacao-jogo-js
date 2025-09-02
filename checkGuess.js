export function verificarTentativa(palpite, numeroSecreto) {
  if (palpite === numeroSecreto) {
    return "Parabéns! Você acertou!";
  } else if (palpite < numeroSecreto) {
    return "O número secreto é MAIOR.";
  } else {
    return "O número secreto é MENOR.";
  }
}
