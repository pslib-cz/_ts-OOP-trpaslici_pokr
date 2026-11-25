# Cvičení: Trpasličí poker

_Navazuje na témata **Třída**, **Dědičnost** a **Zapouzdření**_

## Cíl cvičení

Vytvoříte konzolovou hru v TypeScriptu inspirovanou minihrou **Trpasličí poker** z první hry **Zaklínač**.

Hodnotí se hlavně **objektový návrh**, ne vzhled konzole. Při práci si procvičíte:

| Téma        | Kde ho použijete                                                                          |
| ----------- | ----------------------------------------------------------------------------------------- |
| Třída       | `Dice`, `Round`, `Game`, `Player` – atributy, konstruktory, metody, gettery               |
| Zapouzdření | `private` atributy, gettery jen pro čtení, setter s validací, kontrola neplatných operací |
| Dědičnost   | `HumanPlayer` a `ComputerPlayer` dědí z `Player` a přepisují jeho metodu                  |
| Rozhraní    | `GameConfig`, `RoundResult` – popis tvaru dat                                             |
| Kompozice   | `Game` obsahuje hráče a kola, `Round` obsahuje kostky                                     |

---

## Pravidla hry

- Hrají **dva hráči**, každý má **5 kostek se 6 stranami**.
- V jednom kole má každý hráč **dva hody**:
  1. hodí všemi kostkami,
  2. vybere kostky, které si chce **ponechat (zamknout)**,
  3. znovu hodí, ale jen **nezamčenými** kostkami.
- Vyhrává hráč s **vyšším součtem**. Při rovnosti je **remíza** a nikdo nezíská bod.
- Po každém kole se hráči rozhodnou, jestli chtějí hrát další kolo.

---

## Začínáme

```
npm install
npm test
```

Projekt obsahuje **kostry tříd** s připraveným veřejným rozhraním a **testy**. Na začátku testy neprocházejí – vaším úkolem je třídy doplnit tak, aby prošly všechny.

| Příkaz                | Význam                                 |
| --------------------- | -------------------------------------- |
| `npm run start:input` | spustí hru                             |
| `npm test`            | spustí testy                           |
| `npm run test:watch`  | testy se spouští znovu při každé změně |
| `npm run typecheck`   | kontrola typů (musí projít bez chyb)   |
| `npm run format`      | zformátuje kód (Prettier)              |

> ⚠️ Hra čte vstup z klávesnice, proto ji **nespouštějte přes `npm run dev`** – hot-reload (`tsx watch`) by ji při psaní restartoval. Použijte `npm run start:input` nebo F5 ve VS Code („Run (ts-node)“).

### Struktura souborů

```text
src/
├── Dice.ts             ← Úkol 1
├── Round.ts            ← Úkol 2
├── Player.ts           ← Úkol 3
├── ComputerPlayer.ts   ← Úkol 3
├── ui/
│   └── HumanPlayer.ts  ← Úkol 3
├── Game.ts             ← Úkol 4
├── index.ts            ← Úkol 5
├── libs/inputs.ts      – hotové funkce pro čtení vstupu (askString, askNumber, askBoolean)
└── **/*.test.ts        – testy, neupravujte je
```

**Pravidla:**

- Veřejné rozhraní tříd (názvy a typy členů v kostrách) **neměňte** – podle něj se testuje.
- Atributy si doplňte sami a všechny budou `private`.
- Konzoli (`console.log`, čtení vstupu) smí používat **jen** `ui/HumanPlayer.ts` a `index.ts`. Herní logika (`Dice`, `Round`, `Player`, `ComputerPlayer`, `Game`) s konzolí nepracuje.
- Doporučené pořadí: `Dice` → `Round` → `Player` → `ComputerPlayer` → `Game` → `HumanPlayer` → `index.ts`. Testy jedné třídy spustíte např. `npx vitest run src/Dice.test.ts`.

---

## Úkol 1: Třída `Dice`

Reprezentuje jednu hrací kostku.

| Člen                    | Druh            | Popis                                         |
| ----------------------- | --------------- | --------------------------------------------- |
| `constructor(size = 6)` | konstruktor     | vytvoří kostku s daným počtem stran           |
| `size`                  | getter + setter | počet stran kostky                            |
| `value`                 | getter          | aktuální hodnota, **jen pro čtení**           |
| `locked`                | getter          | `true` = kostka je zamčená, **jen pro čtení** |
| `frozen`                | getter          | je kostka zmrazená?                           |
| `roll()`                | metoda          | hodí kostkou; zamčená kostka se nezmění       |
| `lock()` / `unlock()`   | metody          | zamkne / odemkne kostku                       |
| `toggleLock()`          | metoda          | přepne zámek (zamčená ↔ odemčená)             |
| `freeze()`              | metoda          | „zmrazí“ kostku po vyhodnocení kola           |

**Požadavky:**

- Hodnotu `value` **nejde nastavit zvenčí**, mění se jen hodem.
- Po hodu platí `1 ≤ value ≤ size` (náhodné číslo: `Math.random()`).
- Setter `size` vyhodí `Error`, pokud hodnota není celé číslo nebo je menší než 2, nebo pokud je kostka zmrazená. Počet stran se tedy smí měnit jen **do vyhodnocení kola**.

```ts
const k = new Dice(6);
k.roll(); // value je 1–6
k.lock();
k.roll(); // value se nezmění
k.value = 6; // ✗ chyba překladu – jen getter
k.size = 1; // ✗ Error
```

---

## Úkol 2: Třída `Round`

Reprezentuje **jedno kolo jednoho hráče**. Obsahuje pole kostek (kompozice).

| Člen                                         | Druh        | Popis                                               |
| -------------------------------------------- | ----------- | --------------------------------------------------- |
| `constructor(diceCount, diceSize, maxRolls)` | konstruktor | vytvoří kostky a nastaví počet povolených hodů      |
| `dices`                                      | getter      | kostky kola (`readonly Dice[]`)                     |
| `total`                                      | getter      | součet hodnot všech kostek (odvozená vlastnost)     |
| `state`                                      | getter      | textový stav kola, např. `* 6 \| _ 3 \| _ 5`        |
| `rollsLeft`                                  | getter      | kolik hodů zbývá                                    |
| `canRoll`                                    | getter      | lze ještě házet?                                    |
| `finished`                                   | getter      | je kolo ukončené?                                   |
| `roll()`                                     | metoda      | hodí všemi nezamčenými kostkami a sníží `rollsLeft` |
| `setLock(index, locked)`                     | metoda      | zamkne nebo odemkne kostku na indexu                |
| `finish()`                                   | metoda      | ukončí kolo a zmrazí všechny kostky                 |

**Požadavky:**

- `state` používá `*` pro zamčenou a `_` pro odemčenou kostku, kostky odděluje `|`.
- `roll()` vyhodí `Error`, pokud už nezbývá žádný hod nebo je kolo ukončené.
- `setLock()` vyhodí `RangeError`, pokud kostka s daným indexem neexistuje.
- Po `finish()` už nejde házet, měnit zámky ani počet stran kostek.
- Volitelně doplňte pomocné metody `lock(index)`, `unlock(index)`, `toggleLock(index)`.

---

## Úkol 3: Hráči – dědičnost

### `Player` (předek)

| Člen                 | Druh        | Popis                                                                    |
| -------------------- | ----------- | ------------------------------------------------------------------------ |
| `constructor(name)`  | konstruktor | jméno hráče (`public readonly`)                                          |
| `wins`               | getter      | počet výher, **jen pro čtení**                                           |
| `addWin()`           | metoda      | přičte výhru                                                             |
| `chooseLocks(round)` | metoda      | vrátí **indexy** kostek, které chce hráč zamknout; výchozí chování: `[]` |

### `ComputerPlayer extends Player`

- Konstruktor s výchozím jménem `"Počítač"` je připravený.
- Přepište `chooseLocks()`: zamkne kostky s hodnotou **vyšší než polovina** počtu stran.

### `HumanPlayer extends Player` (složka `ui/`)

Přepište `chooseLocks()`:

- vypíše stav kola a čísla kostek,
- zeptá se, které kostky zamknout (např. `1 3 5`, prázdný vstup = žádné) – použijte `readlineSync.prompt()`,
- čísla zadaná uživatelem (**1–5**) převede na indexy (**0–4**),
- při neplatném vstupu (`x`, `9`, …) vypíše nápovědu a zeptá se znovu.

> Tip: Podívejte se, jak čte vstup funkce `askNumber` v `src/libs/inputs.ts`.

---

## Úkol 4: Třída `Game`

Řídí celou hru. **Nepracuje s konzolí** – rozhodnutí hráčů získá voláním `player.chooseLocks()`. Díky tomu je jí jedno, jestli hraje člověk, nebo počítač.

Nastavení popisuje rozhraní `GameConfig` (připravené v kostře, výchozí hodnoty v `DEFAULT_CONFIG`):

```ts
const game = new Game([hrac1, hrac2], { diceSize: 10 }); // ostatní hodnoty výchozí
```

| Člen                            | Druh        | Popis                                         |
| ------------------------------- | ----------- | --------------------------------------------- |
| `constructor(players, config?)` | konstruktor | hráči (alespoň 2, jinak `Error`) a nastavení  |
| `players`                       | getter      | hráči v pořadí                                |
| `config`                        | getter      | použité nastavení                             |
| `roundsPlayed`                  | getter      | počet odehraných kol                          |
| `playerWins`                    | getter      | `number[]` – výhry hráčů v pořadí podle hráčů |
| `playRound()`                   | metoda      | odehraje jedno kolo a vrátí `RoundResult`     |
| `getScores()`                   | metoda      | vrátí text se stavem hry                      |

### Průběh `playRound()`

Pro každého hráče:

1. vytvoří nový `Round`,
2. provede první hod,
3. dokud lze házet: zjistí volbu hráče (`chooseLocks`), nastaví zámky, hodí znovu,
4. ukončí kolo (`finish()`).

Poté:

5. určí vítěze (nejvyšší `total`; při rovnosti remíza),
6. vítězi přičte výhru, zvýší `roundsPlayed`,
7. vrátí `{ rounds, winners }` – při remíze obsahuje `winners` více hráčů.

---

## Úkol 5: Konzolová aplikace (`index.ts`)

1. Zeptá se na jméno 1. hráče a zda se hraje **proti počítači**. Pokud ne, zeptá se na jméno 2. hráče.
2. Vytvoří hráče a instanci `Game`.
3. V cyklu:
   - vypíše číslo kola,
   - zavolá `playRound()`,
   - vypíše konečný stav kostek a součet každého hráče,
   - oznámí vítěze nebo remízu,
   - vypíše `getScores()`,
   - zeptá se, zda hrát další kolo.
4. Na konci se rozloučí.

Pro vstup použijte hotové funkce `askString` a `askBoolean` ze `src/libs/inputs.ts`.

### Ukázka běhu

```text
=== Trpasličí poker ===
Jméno hráče 1: Eva
Hrát proti počítači? (a/n): a

--- Kolo 1 ---

Eva (zbývá hodů: 1)
     1      2      3      4      5
  _ 4 | _ 2 | _ 1 | _ 4 | _ 4
Které kostky zamknout? (např. 1 3 5, Enter = žádné): x 9
Zadej čísla kostek 1–5 oddělená mezerou.
Které kostky zamknout? (např. 1 3 5, Enter = žádné): 2 4

Výsledky kola:
  Eva: _ 1 | * 2 | _ 5 | * 4 | _ 5  = 17
  Počítač: * 4 | _ 5 | * 5 | * 4 | _ 6  = 24
Kolo vyhrává Počítač!

Odehraná kola: 1
Eva: 0 výher
Počítač: 1 výhra

Hrát další kolo? (a/n): n
Díky za hru!
```

---

## Kontrolní seznam před odevzdáním

- [ ] `npm test` – všechny testy prochází.
- [ ] `npm run typecheck` proběhne bez chyb.
- [ ] `npm run start:input` spustí hru a jde odehrát více kol.
- [ ] Všechny atributy tříd jsou `private`; ven vedou jen gettery a metody.
- [ ] Herní logika (`Dice`, `Round`, `Player`, `ComputerPlayer`, `Game`) nepoužívá `console`.
- [ ] V kódu nezůstalo žádné `throw new Error('TODO…')`.

---

## Rozšíření (dobrovolné)

1. **Pokerové kombinace** – místo součtu vyhodnocujte kombinace jako ve Zaklínači (pár, dva páry, trojice, postupka, full house, čtveřice, pětice). Vytvořte rozhraní `Evaluator` s metodou `score(round: Round): number` a dvě implementace: `SumEvaluator` a `PokerEvaluator`. `Game` dostane evaluátor v konstruktoru.
2. **Chytřejší počítač** – třída `SmartComputerPlayer extends ComputerPlayer`, která zamyká podle aktuálního nejlepšího výsledku soupeře.
3. **Statistiky hráče** – `Player` eviduje i remízy, nejvyšší dosažený součet a průměr.
4. **Nastavení hry** – před začátkem si uživatel zvolí počet kostek, počet stran a počet hodů (`askNumber`).
5. **Více hráčů** – hra pro 2–4 hráče.

Pro rozšíření napište vlastní testy.

---

## Kontrolní otázky

1. Proč je `value` v `Dice` jen getter, a ne veřejný atribut?
2. Co by se stalo, kdyby `Game` volala `console.log` a `readline-sync` přímo? Jak by se pak dal přidat počítačový hráč?
3. Proč `ComputerPlayer` nepotřebuje znát nic o konzoli, a přesto ho `Game` použije stejně jako člověka?
4. Je `total` uložený údaj, nebo odvozená vlastnost? Proč?
5. Proč jsou `GameConfig` a `RoundResult` rozhraní, a ne třídy?
