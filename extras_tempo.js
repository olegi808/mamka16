/* Темп: бытовые сцены-«близнецы» (одна и та же нота: тело, быт, малышка). За одно прохождение показываем не все,
   а несколько из группы; в следующем прохождении — другие. Порядок в группе: сначала самые сильные.
   [сколько показать, 'id id id'] — id без «nastya_». Сцены здесь не ставят флагов и нигде не упоминаются. */
(function(){
  const h = (typeof HEROES !== 'undefined') && HEROES.find(x => x.id === 'nastya'); if(!h) return;
  const G = [
    [2, 'c6_craving c6_jeans c6_flu c6_sleep c6_stretch c6_heartburn'],
    [3, 'c6c_snowman c6c_hockey c6c_library c6c_liver c6c_corridor'],
    [3, 'c6r_ermitage c6r_babysit c6r_den_late c6r_metro c6r_mold'],
    [2, 'c7_birth_video c7_photo c7_dentist c7_cramps c7_bandage c7_glucose'],
    [2, 'c7a_belly_photo c7a_den_tired c7a_ashot_wife'],
    [1, 'c7b_igor_shoes c7b_hair'],
    [3, 'c7r_night_talk c7r_itch c7r_fortress c7r_doctor c7r_neighbor'],
    [2, 'c8_toenails c8_night_kicks c8_navel c8_hiccups c8_swelling c8_weight'],
    [3, 'c8a_borscht c8a_stroller_walk c8a_fishing c8a_dirty_pram c8a_grades'],
    [2, 'c8b_classmates c8b_alone_talk c8b_gulya'],
    [3, 'c8r_faint c8r_ice c8r_guard_visit c8r_lisa_visit'],
    [2, 'c9_belly_moves c9_colostrum c9_belly_paint c9_braxton'],
    [2, 'c9_april1 c9_rain c9_easter c9_subbotnik'],
    [3, 'c9r_bread c9r_white_nights c9r_nurik_family c9r_metro'],
    [2, 'c10_fears c10_strawberry c10_feet'],
    [3, 'c11_false_alarm c11_nesting c11_doll c11_kick_count c11_heat'],
    [4, 'c12_night1 c12_milk c12_shower c12_tests c12_stitches c12_weight c12_pediatrician'],
    [4, 'c13_smell c13_baby_blues c13_mirror c13_colic c13_friends c13_sleep c13_navel'],
    [5, 'c14_agu c14_porridge c14_stairs c14_vacc2 c14_night_feed c14_colic c14_sling'],
    [3, 'c15_hands c15_regress c15_photo c15_snot'],
    [3, 'c16_spoon c16_bath_toys c16_shoes c16_mirror2 c16_sleep_train'],
    [4, 'c17_banana c17_rain c17_stairs2 c17_photos c17_crawl_fast c17_sick'],
  ];
  h.rotate = {};   // id → [номер в группе, сколько всего, сколько показать]
  G.forEach(([keep, ids]) => ids.split(' ').forEach((id, i, a) => h.rotate['nastya_' + id] = [i, a.length, keep]));
})();
