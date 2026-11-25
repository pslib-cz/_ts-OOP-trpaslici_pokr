import readlineSync from 'readline-sync';
import { Player } from '../Player';
import { Round } from '../Round';

/**
 * Hráč ovládaný z klávesnice. Jediná třída hráče, která smí používat konzoli.
 *
 * TODO: Přepište chooseLocks:
 *  - vypište stav kola (round.state) a čísla kostek 1..n,
 *  - načtěte vstup, např. "1 3 5" (prázdný vstup = nic nezamykat),
 *    viz readlineSync.prompt() a src/libs/inputs.ts,
 *  - převeďte čísla 1..n na indexy 0..n-1,
 *  - při neplatném vstupu vypište nápovědu a zeptejte se znovu.
 */
export class HumanPlayer extends Player {
  chooseLocks(round: Round): number[] {
    throw new Error('TODO: HumanPlayer.chooseLocks');
  }
}
