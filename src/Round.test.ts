import { describe, it, expect, vi, afterEach } from 'vitest';
import { Round } from './Round';

describe('Round', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('vytvoří zadaný počet kostek se zadaným počtem stran', () => {
    const round = new Round(5, 8, 2);
    expect(round.dices).toHaveLength(5);
    round.dices.forEach((dice) => expect(dice.size).toBe(8));
    expect(round.rollsLeft).toBe(2);
    expect(round.canRoll).toBe(true);
    expect(round.finished).toBe(false);
  });

  it('total je součet hodnot kostek', () => {
    const round = new Round(3, 6, 1);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    round.roll();
    expect(round.total).toBe(18);
  });

  it('state zobrazuje zámek a hodnotu kostek', () => {
    const round = new Round(3, 6, 1);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    round.roll();
    round.setLock(0, true);
    expect(round.state).toBe('* 6 | _ 6 | _ 6');
  });

  it('roll() přehodí jen nezamčené kostky', () => {
    const round = new Round(3, 6, 2);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    round.roll();
    round.setLock(1, true);
    vi.spyOn(Math, 'random').mockReturnValue(0);
    round.roll();
    expect(round.dices.map((dice) => dice.value)).toEqual([1, 6, 1]);
  });

  it('roll() sníží počet zbývajících hodů a po vyčerpání vyhodí výjimku', () => {
    const round = new Round(2, 6, 2);
    round.roll();
    expect(round.rollsLeft).toBe(1);
    round.roll();
    expect(round.rollsLeft).toBe(0);
    expect(round.canRoll).toBe(false);
    expect(() => round.roll()).toThrow();
  });

  it('setLock() zamyká i odemyká', () => {
    const round = new Round(3, 6, 2);
    round.setLock(2, true);
    expect(round.dices[2].locked).toBe(true);
    round.setLock(2, false);
    expect(round.dices[2].locked).toBe(false);
  });

  it('setLock() s neplatným indexem vyhodí RangeError', () => {
    const round = new Round(3, 6, 2);
    expect(() => round.setLock(3, true)).toThrow(RangeError);
    expect(() => round.setLock(-1, true)).toThrow(RangeError);
  });

  it('po finish() nelze házet ani měnit zámky a počet stran', () => {
    const round = new Round(3, 6, 2);
    round.roll();
    round.finish();
    expect(round.finished).toBe(true);
    expect(round.canRoll).toBe(false);
    expect(() => round.roll()).toThrow();
    expect(() => round.setLock(0, true)).toThrow();
    expect(() => (round.dices[0].size = 10)).toThrow();
  });
});
