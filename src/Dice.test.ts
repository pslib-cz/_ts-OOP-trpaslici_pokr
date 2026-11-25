import { describe, it, expect, vi, afterEach } from 'vitest';
import { Dice } from './Dice';

describe('Dice', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('má výchozí 6 stran a je odemčená', () => {
    const dice = new Dice();
    expect(dice.size).toBe(6);
    expect(dice.locked).toBe(false);
  });

  it('roll() dává hodnoty v rozsahu 1..size', () => {
    const dice = new Dice(10);
    for (let i = 0; i < 200; i++) {
      dice.roll();
      expect(dice.value).toBeGreaterThanOrEqual(1);
      expect(dice.value).toBeLessThanOrEqual(10);
      expect(Number.isInteger(dice.value)).toBe(true);
    }
  });

  it('roll() pokrývá krajní hodnoty 1 a size', () => {
    const dice = new Dice(6);
    vi.spyOn(Math, 'random').mockReturnValue(0);
    dice.roll();
    expect(dice.value).toBe(1);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    dice.roll();
    expect(dice.value).toBe(6);
  });

  it('zamčená kostka se při hodu nemění', () => {
    const dice = new Dice(6);
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    dice.roll();
    dice.lock();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    dice.roll();
    expect(dice.value).toBe(6);
  });

  it('lock(), unlock() a toggleLock() mění zámek', () => {
    const dice = new Dice();
    dice.lock();
    expect(dice.locked).toBe(true);
    dice.unlock();
    expect(dice.locked).toBe(false);
    dice.toggleLock();
    expect(dice.locked).toBe(true);
    dice.toggleLock();
    expect(dice.locked).toBe(false);
  });

  it('počet stran lze změnit', () => {
    const dice = new Dice(6);
    dice.size = 20;
    expect(dice.size).toBe(20);
  });

  it('neplatný počet stran vyhodí výjimku', () => {
    expect(() => new Dice(1)).toThrow();
    expect(() => new Dice(2.5)).toThrow();
    const dice = new Dice();
    expect(() => (dice.size = 0)).toThrow();
    expect(dice.size).toBe(6);
  });

  it('po freeze() nelze měnit počet stran', () => {
    const dice = new Dice(6);
    dice.freeze();
    expect(() => (dice.size = 10)).toThrow();
    expect(dice.size).toBe(6);
  });

  it('value nelze nastavit zvenčí', () => {
    const dice = new Dice();
    expect(() => {
      // @ts-expect-error – value musí být jen pro čtení
      dice.value = 3;
    }).toThrow(TypeError);
  });

  it('locked nelze nastavit zvenčí', () => {
    const dice = new Dice();
    expect(() => {
      // @ts-expect-error – locked musí být jen pro čtení
      dice.locked = true;
    }).toThrow(TypeError);
  });
});
