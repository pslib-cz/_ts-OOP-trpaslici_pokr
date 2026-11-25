import { Dice } from './Dice';

/**
 * Jedno kolo jednoho hráče – spravuje kolekci kostek.
 *
 * TODO: Doplňte privátní atributy a implementujte všechny členy.
 * Veřejné rozhraní (názvy a typy) neměňte.
 */
export class Round {
  /**
   * @param diceCount počet kostek
   * @param diceSize počet stran každé kostky
   * @param maxRolls kolik hodů má hráč v tomto kole
   */
  constructor(diceCount: number, diceSize: number, maxRolls: number) {
    throw new Error('TODO: Round.constructor');
  }

  /** Kostky tohoto kola. */
  get dices(): readonly Dice[] {
    throw new Error('TODO: Round.dices');
  }

  /** Kolik hodů zbývá. */
  get rollsLeft(): number {
    throw new Error('TODO: Round.rollsLeft');
  }

  /** Je kolo ukončené (vyhodnocené)? */
  get finished(): boolean {
    throw new Error('TODO: Round.finished');
  }

  /** Lze ještě házet? (kolo neskončilo a zbývá hod) */
  get canRoll(): boolean {
    throw new Error('TODO: Round.canRoll');
  }

  /** Součet hodnot všech kostek. */
  get total(): number {
    throw new Error('TODO: Round.total');
  }

  /** Textový stav kola, např. `* 6 | _ 3 | _ 5` (`*` = zamčená, `_` = odemčená). */
  get state(): string {
    throw new Error('TODO: Round.state');
  }

  /** Hodí všemi nezamčenými kostkami. Pokud už házet nelze, vyhodí Error. */
  roll(): void {
    throw new Error('TODO: Round.roll');
  }

  /**
   * Zamkne / odemkne kostku na indexu.
   * Neexistující index → RangeError, ukončené kolo → Error.
   */
  setLock(index: number, locked: boolean): void {
    throw new Error('TODO: Round.setLock');
  }

  /** Ukončí kolo a zmrazí všechny kostky. */
  finish(): void {
    throw new Error('TODO: Round.finish');
  }

  // Volitelně: lock(index), unlock(index), toggleLock(index)
}
