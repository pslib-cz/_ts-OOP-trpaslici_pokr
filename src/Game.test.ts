import { describe, it, expect, vi, afterEach } from 'vitest';
import { Game } from './Game';
import { Player } from './Player';
import { Round } from './Round';

class FixedPlayer extends Player {
  calls = 0;

  constructor(
    name: string,
    private readonly locks: number[] = [],
  ) {
    super(name);
  }

  chooseLocks(round: Round): number[] {
    this.calls++;
    return this.locks;
  }
}

describe('Game', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('potřebuje alespoň dva hráče', () => {
    expect(() => new Game([new Player('Eva')])).toThrow();
  });

  it('výchozí nastavení: 5 kostek, 6 stran, 2 hody', () => {
    const p1 = new FixedPlayer('Eva');
    const game = new Game([p1, new FixedPlayer('Petr')]);
    const { rounds } = game.playRound();
    expect(rounds).toHaveLength(2);
    expect(rounds[0].dices).toHaveLength(5);
    expect(rounds[0].dices[0].size).toBe(6);
    expect(p1.calls).toBe(1);
  });

  it('respektuje vlastní nastavení', () => {
    const p1 = new FixedPlayer('Eva');
    const game = new Game([p1, new FixedPlayer('Petr')], {
      diceCount: 3,
      diceSize: 20,
      rollsPerRound: 3,
    });
    const { rounds } = game.playRound();
    expect(rounds[0].dices).toHaveLength(3);
    expect(rounds[0].dices[0].size).toBe(20);
    expect(p1.calls).toBe(2);
  });

  it('zamčené kostky podle volby hráče zůstanou', () => {
    const game = new Game(
      [new FixedPlayer('Eva', [0]), new FixedPlayer('Petr')],
      {
        diceCount: 3,
      },
    );
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    random
      .mockReturnValueOnce(0.9999)
      .mockReturnValueOnce(0.9999)
      .mockReturnValueOnce(0.9999);
    random.mockReturnValueOnce(0).mockReturnValueOnce(0);
    const { rounds } = game.playRound();
    expect(rounds[0].dices.map((dice) => dice.value)).toEqual([6, 1, 1]);
  });

  it('kola jsou po odehrání ukončená', () => {
    const game = new Game([new FixedPlayer('Eva'), new FixedPlayer('Petr')]);
    const { rounds } = game.playRound();
    rounds.forEach((round) => expect(round.finished).toBe(true));
  });

  it('vyšší součet vyhrává a dostane výhru', () => {
    const eva = new FixedPlayer('Eva');
    const petr = new FixedPlayer('Petr');
    const game = new Game([eva, petr], { diceCount: 1, rollsPerRound: 1 });
    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.9999);
    const { winners } = game.playRound();
    expect(winners).toEqual([petr]);
    expect(petr.wins).toBe(1);
    expect(eva.wins).toBe(0);
    expect(game.playerWins).toEqual([0, 1]);
    expect(game.roundsPlayed).toBe(1);
  });

  it('remíza nepřičte výhru nikomu', () => {
    const eva = new FixedPlayer('Eva');
    const petr = new FixedPlayer('Petr');
    const game = new Game([eva, petr], { diceCount: 1, rollsPerRound: 1 });
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const { winners } = game.playRound();
    expect(winners).toHaveLength(2);
    expect(game.playerWins).toEqual([0, 0]);
    expect(game.roundsPlayed).toBe(1);
  });

  it('getScores() obsahuje jména, výhry a počet kol', () => {
    const game = new Game([new FixedPlayer('Eva'), new FixedPlayer('Petr')]);
    game.playRound();
    game.playRound();
    const scores = game.getScores();
    expect(scores).toContain('Eva');
    expect(scores).toContain('Petr');
    expect(scores).toContain('2');
  });
});
