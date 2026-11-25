import { Player } from './Player';
import { Round } from './Round';

/**
 * Počítačový hráč.
 *
 * TODO: Přepište chooseLocks – zamkněte kostky s hodnotou vyšší než polovina počtu stran.
 */
export class ComputerPlayer extends Player {
  constructor(name = 'Počítač') {
    super(name);
  }

  chooseLocks(round: Round): number[] {
    throw new Error('TODO: ComputerPlayer.chooseLocks');
  }
}
