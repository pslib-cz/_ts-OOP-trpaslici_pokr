import { Round } from './Round';

/**
 * Předek všech hráčů.
 *
 * TODO: Doplňte privátní atribut pro počet výher a implementujte členy.
 */
export class Player {
  constructor(public readonly name: string) {}

  /** Počet výher (jen pro čtení). */
  get wins(): number {
    throw new Error('TODO: Player.wins');
  }

  /** Přičte výhru. */
  addWin(): void {
    throw new Error('TODO: Player.addWin');
  }

  /**
   * Rozhodne, které kostky si hráč po hodu ponechá.
   * Vrací INDEXY kostek (0..n-1), které se mají zamknout.
   * Výchozí chování: nic nezamyká. Potomci tuto metodu přepisují.
   */
  chooseLocks(round: Round): number[] {
    throw new Error('TODO: Player.chooseLocks');
  }
}
