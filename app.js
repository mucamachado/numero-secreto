window.alert('Esse é o jogo do número secreto.');

let nMax = 10000;
let nSecreto = parseInt(Math.random()*nMax + 1);
console.log(nSecreto);
let guess;
let totalGuesses = 1;
console.log(`O valor do chute: ${guess}`);



while (guess != nSecreto) {
    guess = window.prompt(`Escolha um número entre 1 e ${nMax}`);
    if (nSecreto == guess) {
        break;
        
    } else {
        if (nSecreto > guess) {
            alert(`O número secreto é maior que ${guess}`);
        } else {
            alert(`O número secreto é menor que ${guess}`);
        }
        totalGuesses++;
    }
}

let wordGuess = totalGuesses > 1 ? 'tentativas' : 'tentativa';
alert(`Parabéns você acertou o número secreto: ${nSecreto} com ${totalGuesses} ${wordGuess}.`);

    // if (totalGuesses > 1) {
    //     alert(`Parabéns você acertou o número secreto: ${nSecreto} com ${totalGuesses} tentativas.`);
    // } else {
    //     alert(`Parabéns você acertou o número secreto: ${nSecreto} com ${totalGuesses} tentativa.`);
    // }

