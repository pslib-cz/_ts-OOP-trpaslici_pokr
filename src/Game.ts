import { Player } from './Player';
import { Round } from './Round';

/** Nastavení hry. */
export interface GameConfig {
  diceCount: number;
  diceSize: number;
  rollsPerRound: number;
}

/** Výsledek jednoho kola hry. */
export interface RoundResult {
  /** Kola v pořadí hráčů. */
  rounds: Round[];
  /** Jeden hráč = vítěz, více hráčů = remíza. */
  winners: Player[];
}

export const DEFAULT_CONFIG: GameConfig = {
  diceCount: 5,
  diceSize: 6,
  rollsPerRound: 2,
};

/**
 * Řízení celé hry. NEPOUŽÍVÁ konzoli – rozhodnutí hráčů získá přes player.chooseLocks().
 *
 * TODO: Doplňte privátní atributy a implementujte všechny členy.
 */
export class Game {
  /**
   * @param players hráči (alespoň 2, jinak Error)
   * @param config nastavení; chybějící hodnoty se doplní z DEFAULT_CONFIG
   */
  constructor(players: Player[], config: Partial<GameConfig> = {}) {
    throw new Error('TODO: Game.constructor');
  }

  /** Hráči v pořadí, v jakém hrají. */
  get players(): readonly Player[] {
    throw new Error('TODO: Game.players');
  }

  /** Použité nastavení. */
  get config(): Readonly<GameConfig> {
    throw new Error('TODO: Game.config');
  }

  /** Počet odehraných kol. */
  get roundsPlayed(): number {
    throw new Error('TODO: Game.roundsPlayed');
  }

  /** Výhry hráčů v pořadí podle hráčů. */
  get playerWins(): number[] {
    throw new Error('TODO: Game.playerWins');
  }

  /**
   * Odehraje jedno kolo všech hráčů:
   * pro každého vytvoří Round, hodí, dokud lze házet nechá hráče zvolit zámky a hodí znovu,
   * kolo ukončí. Pak určí vítěze, přičte výhru (ne při remíze) a zvýší roundsPlayed.
   */
  playRound(): RoundResult {
    throw new Error('TODO: Game.playRound');
  }

  /** Text se stavem hry: počet kol a výhry jednotlivých hráčů. */
  getScores(): string {
    throw new Error('TODO: Game.getScores');
  }
}
