/**
 * Jedna hrací kostka.
 *
 * TODO: Doplňte privátní atributy (např. `_size`, `_value`, `_locked`, `_frozen`)
 * a implementujte všechny členy. Veřejné rozhraní (názvy a typy) neměňte.
 */
export class Dice {
  /** Vytvoří kostku se zadaným počtem stran (výchozí 6). */
  constructor(size = 6) {
    throw new Error('TODO: Dice.constructor');
  }

  /** Počet stran kostky. */
  get size(): number {
    throw new Error('TODO: Dice.size (get)');
  }

  /**
   * Změní počet stran.
   * Vyhodí Error, pokud hodnota není celé číslo ≥ 2 nebo je kostka zmrazená.
   */
  set size(value: number) {
    throw new Error('TODO: Dice.size (set)');
  }

  /** Aktuální hodnota na kostce (jen pro čtení). */
  get value(): number {
    throw new Error('TODO: Dice.value');
  }

  /** Je kostka zamčená? (jen pro čtení) */
  get locked(): boolean {
    throw new Error('TODO: Dice.locked');
  }

  /** Je kostka zmrazená po vyhodnocení kola? */
  get frozen(): boolean {
    throw new Error('TODO: Dice.frozen');
  }

  /** Hodí kostkou: nová hodnota 1..size. Zamčená kostka se nemění. */
  roll(): void {
    throw new Error('TODO: Dice.roll');
  }

  /** Zamkne kostku. */
  lock(): void {
    throw new Error('TODO: Dice.lock');
  }

  /** Odemkne kostku. */
  unlock(): void {
    throw new Error('TODO: Dice.unlock');
  }

  /** Přepne zámek: zamčená ↔ odemčená. */
  toggleLock(): void {
    throw new Error('TODO: Dice.toggleLock');
  }

  /** Zmrazí kostku – poté už nejde měnit počet stran. */
  freeze(): void {
    throw new Error('TODO: Dice.freeze');
  }
}
