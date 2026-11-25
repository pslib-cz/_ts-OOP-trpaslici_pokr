import { describe, it, expect, vi, afterEach } from 'vitest';
import { Player } from './Player';
import { ComputerPlayer } from './ComputerPlayer';
import { Round } from './Round';

describe('Player', () => {
  it('má jméno a začíná s 0 výhrami', () => {
    const player = new Player('Eva');
    expect(player.name).toBe('Eva');
    expect(player.wins).toBe(0);
  });

  it('addWin() přičte výhru', () => {
    const player = new Player('Eva');
    player.addWin();
    player.addWin();
    expect(player.wins).toBe(2);
  });

  it('wins nelze nastavit zvenčí', () => {
    const player = new Player('Eva');
    expect(() => {
      // @ts-expect-error – wins musí být jen pro čtení
      player.wins = 10;
    }).toThrow(TypeError);
  });

  it('ve výchozím stavu nic nezamyká', () => {
    expect(new Player('Eva').chooseLocks(new Round(5, 6, 2))).toEqual([]);
  });
});

describe('ComputerPlayer', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('dědí z Player a má výchozí jméno', () => {
    const computer = new ComputerPlayer();
    expect(computer).toBeInstanceOf(Player);
    expect(computer.name).toBe('Počítač');
    expect(new ComputerPlayer('Zoltan').name).toBe('Zoltan');
  });

  it('zamkne kostky s hodnotou vyšší než polovina stran', () => {
    const round = new Round(4, 6, 2);
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0) // 1
      .mockReturnValueOnce(0.4) // 3
      .mockReturnValueOnce(0.5) // 4
      .mockReturnValueOnce(0.9999); // 6
    round.roll();
    expect(new ComputerPlayer().chooseLocks(round)).toEqual([2, 3]);
  });
});
