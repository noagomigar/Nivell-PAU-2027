import { describe, it, expect } from 'vitest';
import {
  createInitialSrsState,
  ratingToSm2Quality,
  computeNextEaseFactor,
  addLocalDays,
  formatLocalDate,
  isCardDue,
  scheduleCard,
  sm2Scheduler,
  INITIAL_EASE_FACTOR,
  MIN_EASE_FACTOR,
} from '../Scheduler';

describe('Scheduler SRS (SM-2 adaptat)', () => {
  it('1. crea l’estat inicial correctament', () => {
    const state = createInitialSrsState();
    expect(state).toEqual({
      repetitions: 0,
      interval_days: 0,
      ease_factor: INITIAL_EASE_FACTOR,
      lapses: 0,
      due_date: null,
      last_review_date: null,
      last_day_outcome: null,
    });
    expect(isCardDue(state, '2026-11-29')).toBe(false);
  });

  it('2. primer encert fixa interval d’1 dia i repetitions = 1', () => {
    const s0 = createInitialSrsState();
    const s1 = scheduleCard(s0, 3, '2026-11-29'); // Bé (q=4)

    expect(s1.repetitions).toBe(1);
    expect(s1.interval_days).toBe(1);
    expect(s1.ease_factor).toBe(2.5);
    expect(s1.lapses).toBe(0);
    expect(s1.due_date).toBe('2026-11-30');
    expect(s1.last_review_date).toBe('2026-11-29');
    expect(s1.last_day_outcome).toBe('positive');
  });

  it('3. segon encert fixa interval de 6 dies i repetitions = 2', () => {
    const s0 = createInitialSrsState();
    const s1 = scheduleCard(s0, 3, '2026-11-29');
    const s2 = scheduleCard(s1, 3, '2026-11-30');

    expect(s2.repetitions).toBe(2);
    expect(s2.interval_days).toBe(6);
    expect(s2.ease_factor).toBe(2.5);
    expect(s2.due_date).toBe('2026-12-06');
  });

  it('4. tercer encert multiplica interval anterior pel nou factor de facilitat', () => {
    const s0 = createInitialSrsState();
    const s1 = scheduleCard(s0, 3, '2026-11-29'); // 1d -> 2026-11-30
    const s2 = scheduleCard(s1, 3, '2026-11-30'); // 6d -> 2026-12-06
    const s3 = scheduleCard(s2, 4, '2026-12-06'); // Fàcil (q=5): EF = 2.6, 6 * 2.6 = 15.6 -> 16d

    expect(s3.repetitions).toBe(3);
    expect(s3.ease_factor).toBe(2.6);
    expect(s3.interval_days).toBe(16);
    expect(s3.due_date).toBe('2026-12-22');
  });

  it('5. aplica les quatre valoracions amb correspondència 2, 3, 4, 5 (Difícil és encert)', () => {
    expect(ratingToSm2Quality(1)).toBe(2);
    expect(ratingToSm2Quality(2)).toBe(3);
    expect(ratingToSm2Quality(3)).toBe(4);
    expect(ratingToSm2Quality(4)).toBe(5);

    // Difícil (2 -> q=3) compta com a encert i NO reinicia repetitions
    const base = scheduleCard(createInitialSrsState(), 3, '2026-11-01'); // rep=1, int=1, EF=2.5
    const hard = scheduleCard(base, 2, '2026-11-02');
    expect(hard.repetitions).toBe(2);
    expect(hard.interval_days).toBe(6);
    expect(hard.ease_factor).toBe(2.36); // 2.5 - 0.14
    expect(hard.lapses).toBe(0);
    expect(hard.last_day_outcome).toBe('positive');

    // Oblidada (1 -> q=2) reinicia repetitions i incrementa lapses
    const forgot = scheduleCard(hard, 1, '2026-11-08');
    expect(forgot.repetitions).toBe(0);
    expect(forgot.interval_days).toBe(1);
    expect(forgot.lapses).toBe(1);
    expect(forgot.ease_factor).toBe(2.04); // 2.36 - 0.32
    expect(forgot.last_day_outcome).toBe('negative');

    // Fàcil (4 -> q=5) suma +0.10 a EF
    const easy = scheduleCard(createInitialSrsState(), 4, '2026-11-01');
    expect(easy.ease_factor).toBe(2.6);
    expect(easy.repetitions).toBe(1);
    expect(easy.interval_days).toBe(1);
  });

  it('6. respecta el límit mínim 1.3 del factor de facilitat, arrodoneix a 2 decimals i no té sostre màxim', () => {
    let state = createInitialSrsState();
    // Baixades successives amb Oblidada en dies diferents
    for (let i = 0; i < 6; i++) {
      state = scheduleCard(state, 1, addLocalDays('2026-11-01', i));
    }
    expect(state.ease_factor).toBe(MIN_EASE_FACTOR);

    // Sense sostre màxim arbitrari: Fàcil repetit supera 2.8
    let highState = createInitialSrsState();
    for (let i = 0; i < 5; i++) {
      highState = scheduleCard(highState, 4, addLocalDays('2026-11-01', i));
    }
    expect(highState.ease_factor).toBe(3); // 2.5 + 5 * 0.10 = 3.00
    expect(computeNextEaseFactor(2.5, 3)).toBe(2.36);
  });

  it('7. repàs anticipat recalcula des de la data del repàs sense fórmula proporcional', () => {
    const s1 = scheduleCard(createInitialSrsState(), 3, '2026-11-01'); // due 2026-11-02
    const s2 = scheduleCard(s1, 3, '2026-11-02'); // interval 6, due 2026-11-08

    // Repàs voluntari anticipat 4 dies abans del venciment (el 2026-11-04)
    const early = scheduleCard(s2, 3, '2026-11-04');
    expect(early.repetitions).toBe(3);
    expect(early.interval_days).toBe(15); // round(6 * 2.5)
    expect(early.due_date).toBe('2026-11-19'); // 2026-11-04 + 15 dies
  });

  it('8. repàs tardà recalcula des de la data del repàs sense bo per retard', () => {
    const s1 = scheduleCard(createInitialSrsState(), 3, '2026-11-01');
    const s2 = scheduleCard(s1, 3, '2026-11-02'); // due 2026-11-08

    expect(isCardDue(s2, '2026-11-20')).toBe(true);

    // Repàs 12 dies tard (el 2026-11-20)
    const late = scheduleCard(s2, 3, '2026-11-20');
    expect(late.repetitions).toBe(3);
    expect(late.interval_days).toBe(15); // round(6 * 2.5), sense bo extra
    expect(late.due_date).toBe('2026-12-05'); // 2026-11-20 + 15 dies
  });

  it('9. repàs positiu repetit el mateix dia no augmenta repetitions, interval_days ni EF', () => {
    const s1 = scheduleCard(createInitialSrsState(), 3, '2026-11-29');
    const repeatSameDay = scheduleCard(s1, 4, '2026-11-29'); // Fàcil el mateix dia

    expect(repeatSameDay).toEqual(s1);
  });

  it('10. repàs negatiu després d’un positiu el mateix dia empitjora l’estat SRS', () => {
    const s1 = scheduleCard(createInitialSrsState(), 3, '2026-11-29'); // rep=1, int=1, EF=2.5
    const s2 = scheduleCard(s1, 3, '2026-11-30'); // rep=2, int=6, EF=2.5, outcome='positive'

    // Mateix dia (2026-11-30): la usuaria s'adona que l'ha oblidada (Bé -> Oblidada)
    const worsened = scheduleCard(s2, 1, '2026-11-30');
    expect(worsened.repetitions).toBe(0);
    expect(worsened.interval_days).toBe(1);
    expect(worsened.lapses).toBe(1);
    expect(worsened.ease_factor).toBe(2.18); // 2.5 - 0.32
    expect(worsened.due_date).toBe('2026-12-01');
    expect(worsened.last_review_date).toBe('2026-11-30');
    expect(worsened.last_day_outcome).toBe('both');
  });

  it('11. repassos negatius repetits el mateix dia no provoquen penalitzacions il·limitades', () => {
    const s1 = scheduleCard(createInitialSrsState(), 1, '2026-11-29'); // 1r negatiu: lapses=1, EF=2.18
    const s2 = scheduleCard(s1, 1, '2026-11-29'); // 2n negatiu el mateix dia
    const s3 = scheduleCard(s2, 1, '2026-11-29'); // 3r negatiu el mateix dia

    expect(s2).toEqual(s1);
    expect(s3).toEqual(s1);
    expect(s3.lapses).toBe(1);
    expect(s3.ease_factor).toBe(2.18);
    expect(s3.last_day_outcome).toBe('negative');
  });

  it('12. Oblidada -> Bé i seqüències mixtes (Oblidada -> Bé -> Oblidada, Bé -> Oblidada -> Fàcil) el mateix dia', () => {
    // Oblidada -> Bé el mateix dia: 1 penalització + 1 avanç positiu -> 'both'
    const negFirst = scheduleCard(createInitialSrsState(), 1, '2026-11-29');
    expect(negFirst.lapses).toBe(1);
    expect(negFirst.repetitions).toBe(0);
    expect(negFirst.ease_factor).toBe(2.18);
    expect(negFirst.last_day_outcome).toBe('negative');

    const posAfterNeg = scheduleCard(negFirst, 3, '2026-11-29'); // Bé (q=4, EF +0.00)
    expect(posAfterNeg.repetitions).toBe(1);
    expect(posAfterNeg.interval_days).toBe(1);
    expect(posAfterNeg.lapses).toBe(1);
    expect(posAfterNeg.ease_factor).toBe(2.18);
    expect(posAfterNeg.due_date).toBe('2026-11-30');
    expect(posAfterNeg.last_day_outcome).toBe('both');

    // Oblidada -> Bé -> Oblidada el mateix dia: el 2n negatiu queda bloquejat
    const secondNeg = scheduleCard(posAfterNeg, 1, '2026-11-29');
    expect(secondNeg).toEqual(posAfterNeg);

    // Bé -> Oblidada -> Fàcil el mateix dia: 1 avanç + 1 penalització; Fàcil queda bloquejat
    const posFirst = scheduleCard(createInitialSrsState(), 3, '2026-11-29'); // positive
    const negAfterPos = scheduleCard(posFirst, 1, '2026-11-29'); // both
    expect(negAfterPos.last_day_outcome).toBe('both');
    const secondPos = scheduleCard(negAfterPos, 4, '2026-11-29'); // Fàcil ignorat perquè ja hi ha positiu avui
    expect(secondPos).toEqual(negAfterPos);
  });

  it('13. canvi de dia després d’un estat both reinicia el control intradiari', () => {
    const pos = scheduleCard(createInitialSrsState(), 3, '2026-11-29');
    const both = scheduleCard(pos, 1, '2026-11-29');
    expect(both.last_day_outcome).toBe('both');
    expect(both.lapses).toBe(1);
    expect(both.repetitions).toBe(0);

    // L'endemà (2026-11-30) es reinicia el control intradiari: Bé torna a avançar
    const nextDayPos = sm2Scheduler.schedule(both, 3, '2026-11-30');
    expect(nextDayPos.repetitions).toBe(1);
    expect(nextDayPos.interval_days).toBe(1);
    expect(nextDayPos.last_review_date).toBe('2026-11-30');
    expect(nextDayPos.last_day_outcome).toBe('positive');

    // Un altre dia posterior torna a fallar: nova penalització
    const laterNeg = scheduleCard(nextDayPos, 1, '2026-12-01');
    expect(laterNeg.lapses).toBe(2);
    expect(laterNeg.last_day_outcome).toBe('negative');
  });

  it('14. suma dies naturals sense errors en canvis d’horari (DST), finals de mes i anys de traspàs', () => {
    // Canvi d'horari d'estiu a Europa (últim diumenge de març 2026: 29/03)
    expect(addLocalDays('2026-03-28', 2)).toBe('2026-03-30');
    // Canvi d'horari d'hivern a Europa (últim diumenge d'octubre 2026: 25/10)
    expect(addLocalDays('2026-10-24', 2)).toBe('2026-10-26');
    // Any de traspàs vs no traspàs
    expect(addLocalDays('2024-02-28', 2)).toBe('2024-03-01');
    expect(addLocalDays('2027-02-28', 1)).toBe('2027-03-01');
    // Canvi d'any
    expect(addLocalDays('2026-12-30', 5)).toBe('2027-01-04');

    // formatLocalDate amb hora local
    const localEvening = new Date(2026, 10, 29, 23, 55, 0); // 29 nov 2026 23:55 local
    expect(formatLocalDate(localEvening)).toBe('2026-11-29');
  });

  it('15. rebutja dates invàlides, comprova límits de isCardDue i manté immutabilitat amb Object.freeze', () => {
    const frozenState = Object.freeze(createInitialSrsState());
    expect(() => scheduleCard(frozenState, 3, '2026-02-29')).toThrow();
    expect(() => scheduleCard(frozenState, 3, '2026-13-01')).toThrow();
    expect(() => scheduleCard(frozenState, 3, 'invalid-date')).toThrow();
    expect(() => addLocalDays('2026-04-31', 1)).toThrow();
    expect(() => isCardDue(frozenState, '29-11-2026')).toThrow();

    // L'estat congelat no ha patit cap mutació i un repàs vàlid retorna un objecte nou
    const nextState = scheduleCard(frozenState, 3, '2026-11-29'); // due_date = 2026-11-30
    expect(nextState).not.toBe(frozenState);
    expect(frozenState.repetitions).toBe(0);

    // Límits de isCardDue
    expect(isCardDue(nextState, '2026-11-29')).toBe(false); // abans del venciment
    expect(isCardDue(nextState, '2026-11-30')).toBe(true);  // el mateix dia del venciment
    expect(isCardDue(nextState, '2026-12-05')).toBe(true);  // després del venciment
  });
});
