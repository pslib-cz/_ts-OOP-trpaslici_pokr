import { describe, it, expect, vi, beforeEach } from 'vitest';
import readlineSync from 'readline-sync';
import { HumanPlayer } from './HumanPlayer';
import { Player } from '../Player';
import { Round } from '../Round';

vi.mock('readline-sync');

describe('HumanPlayer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
  });

  it('dědí z Player', () => {
    expect(new HumanPlayer('Eva')).toBeInstanceOf(Player);
  });

  it('převede čísla kostek 1..n na indexy 0..n-1', () => {
    vi.mocked(readlineSync.prompt).mockReturnValue('2 4');
    expect(new HumanPlayer('Eva').chooseLocks(new Round(5, 6, 2))).toEqual([
      1, 3,
    ]);
  });

  it('prázdný vstup = nic nezamykat', () => {
    vi.mocked(readlineSync.prompt).mockReturnValue('');
    expect(new HumanPlayer('Eva').chooseLocks(new Round(5, 6, 2))).toEqual([]);
  });

  it('při neplatném vstupu se ptá znovu', () => {
    vi.mocked(readlineSync.prompt)
      .mockReturnValueOnce('x')
      .mockReturnValueOnce('9')
      .mockReturnValueOnce('0')
      .mockReturnValueOnce('5');
    expect(new HumanPlayer('Eva').chooseLocks(new Round(5, 6, 2))).toEqual([4]);
    expect(readlineSync.prompt).toHaveBeenCalledTimes(4);
  });
});
