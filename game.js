import readlineSync from "readline-sync";
import { gerarNumeroAleatorio } from "./randomNumber.js";
import { verificarTentativa } from "./checkGuess.js";

export function iniciarJogo() {
  const numeroSecreto = gerarNumeroAleatorio(1, 100);
  const maxTentativas = 7;

  console.log("🎯 Bem-vindo ao Jogo de Adivinhação!");
  console.log(`Você tem ${maxTentativas} tentativas para adivinhar o número entre 1 e 100.`);

  for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
    const palpite = parseInt(readlineSync.question(`Tentativa ${tentativa}: `));

    const resultado = verificarTentativa(palpite, numeroSecreto);
    console.log(resultado);

    if (palpite === numeroSecreto) {
      console.log(`✅ Você venceu em ${tentativa} tentativas!`);
      return;
    }
  }

  console.log(`❌ Você perdeu! O número secreto era ${numeroSecreto}.`);
}
