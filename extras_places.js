/* Где происходит сцена: картинка места (img/place/*.jpg), погода и тихий звук места.
   Ключ — место, значение — id сцен (без «nastya_», если он есть). '?флаг:а|б' — место зависит от выбора. */
(function(){
  const h = (typeof HEROES !== 'undefined') && HEROES.find(x => x.id === 'nastya'); if(!h) return;
  const P = {
    "?g_car:|school":'c8g_open',
    "?den_defended:ward|garage":'c20j_open_out',
    "?run_back:river|spb":'c20r_city',
    "?run:|yard":'c11_night_walk',
    "?in_hosp:ward|":'c10_may9',
    "?kostya_wait:ward|stairs":'c17c_again',
    "yard2":'c3_den_job c3_shram_school c3_den_gift c4_baba_shura c8g_den_out_back c9_subbotnik c9a_married_debt c9b_window c9g_kostya c9g_open c9g_shram_back c17a_cliff c17j_cliff_long c17r_cliff c18r_open c18g_grandma c17_spring c17_park_moms c17b_dad c8c_den_tyre',
    "bakery":'c9r_new_job c11r_opening c14r_marina c16r_newjob',
    "?spb_own:kitchen|spbroom":'c9r_police_spb c16r_open',
    "?udo_granted:prison|office":'c18j_open',
    "ambulance":'c11c_open c5c_ambulance',
    "balcony":'c10c_den_kostya_balcony c11c_proposal_hint c14c_balcony c17g_den c4_igor_balcony c5g_lisa d_vape igor',
    "bath":'c11_doll c13_bath c13_mirror c13c_kostya_bath c13g_den_bath c14_hair c14_mirror c14a_bath c15_burnout c15b_pipe c16_bath_toys c18j_bath c20_word c4_bath c4_mirror c5b_belly_talk c7b_hair c8b_mom_cry',
    "bus":'c17_rain c1_rain c2_shram_ride c9_rain',
    "cafe":'c16b_dad c1_gulya c1_shram c4b_gulya c5b_cliff c5b_gulya c5g_alena_cafe c6b_open c8b_gulya',
    "church":'c17g_baptism c6g_candle c8g_church',
    "clinic":'=uzi c10_position c10r_ktg c11_36weeks c11a_courses c13_clinic c14_vacc2 c14r_polis c17_sick c4_consult c4_shram_count c4b_uzi c5_blood c5g_rhesus c6_screening c6c_corridor c6g_cliff c6r_clinic c7_dentist c7_glucose c7c_uzi_den c7g_open c7r_doctor c8_courses c8_weight c8r_cast c9b_girl c9c_girl d_doctor d_vacc uzi_alone',
    "court":'c11j_open =h_court c11j_sentence c11r_gena_trial c15c_cliff c15c_court c15c_decision c15g_alena_court c15g_cliff c15g_den_corridor c15g_hearing c15g_shram_mom c16c_open c16g_cliff c16g_trial c17g_open c17j_open_udo c17r_court c18b_open c19j_open_long c20g_open',
    "crib":'c15g_opeka c11a_den_room c13_colic c13_home c13_navel c13_smell c13a_den_night c13b_igor c13c_den_bath c13g_den c14_colic c14_job c14_night_feed c14_patronage c14a_cliff c14a_sleepthrough c14g_calls c15_igor_crib c15_roll c15_scroll c15a_cold_bed c15a_open c15b_first_night c16_tooth c16c_cliff c16g_open c17_photos c17a_vahta_night c17c_open c18b_cliff c19a_cliff c19a_open c19a_open_vahta c19j_floor c20_album c20a_open c8g_baby_room c9c_den_mobile c9g_den_pink',
    "delivery":'=born born_alone c12_contractions c12_epidural c12_first_touch c12_give_up c12_push c12c_kostya',
    "exit":'=discharge =discharge_p discharge_alone discharge_back discharge_quiet discharge_two spb_discharge',
    "garage":'c10g_cliff c11g_open c2_alena c4a_pacany c4a_tokha c5_igor_garage c5a_tokha_party c5c_den_yard c6a_igor_garage c9a_shram_open',
    "hall":'c8r_nurik_wedding wedding',
    "kitchen":'relapse_back c14_opeka_open c13b_gulya c9b_mom_kitchen =college =mom_finds =where c10c_luba_dinner c10c_shift c11_numbers c11a_mom_den c11b_den_father c11c_deal c11c_igor_toast c11g_mothers c11r_mom_den c13a_luba c13a_mom_den c14_budget c14_porridge c14a_vahta c14b_mom_chest c14b_nails c14c_money c14c_morning c14g_mom c15_chair c15_mom_talk c15a_money c15r_homesick c16_spoon c16a_cliff c16a_luba_photo c16a_open c17_banana c17_word c18_haircut c18_night_think c18a_dinner c18c_dad_tea c18c_tamara c18g_den_adopt c18r_luba_den c18r_mom c19b_cliff c19g_open c20_cake c20_guests c20_letter18 c20b_open c20g_open_hide c20r_open_back c2_den_college c2_dinner c2_dinner_invite c2_igor_caught c3_cravings c3_den_cooks c4_igor_knows c4a_mom_den c5_igor_lemons c5a_igor_den c5b_igor_said c5b_luba c6_mom_bday c6a_guests c6a_luba_dinner c6a_mom_sorry c6b_faucet c6c_mom_talk c6g_igor c6r_kommunalka c7c_dinner c7r_borscht c8a_borscht c8b_budget c8b_cliff_passport c8c_triangle c9a_igor_mom c9a_loan_open c9b_loan_open c9c_mom_tea c9c_open c9g_igor_watch c9g_mom_money c9r_nurik_family catch council d_igor d_lecture2 d_vahta igor_leave kostya2 wed_parents wed_vahta',
    "lake":'c3_lake_night c3_lake_quarrel lake_fight',
    "lakeday":'c3_lake_day c3_lake_return',
    "living":'=bday c11g_lisa_shower c15_newyear_prep c16_crawl c16_sit c17_crawl_fast c17_stand c17c_move c17r_luba c19c_boxes c2_cliff c5_tree c5a_cold c6a_svek_life c6c_hockey c7a_crib c7a_dance c8a_cart c8a_married c9a_flee c9b_tv_crew wed_money',
    "market":'c5a_luba_market c7a_luba_sick',
    "maternity":'c12_feeding c12_milk c12_mom_letter c12_night1 c12_pediatrician c12_photos c12_shower c12_stitches c12_tests c12_ward c12_weight c12_window c12a_ashot c12a_cliff c12a_den c12a_den_name c12a_grandmas c12a_night_window c12a_tokha c12b_cliff c12b_den c12b_igor c12b_luba c12b_mom c12b_vera c12c_cliff c12c_coffee c12c_den_window c12c_igor c12c_kostya_mom c12c_lisa c12c_night_shift c12g_alena c12g_alena2 c12g_cliff c12g_den c12g_face c12g_igor c12g_investigator c12g_mom c12j_ashot c12j_call c12j_cliff c12j_letter c12j_lisa c12j_luba c12j_mittens c12j_mom_night c12r_cake c12r_cliff c12r_den_bread c12r_dilnoza c12r_mom c12r_nina c12r_nurik c12r_valentina c13b_open c13c_open c13j_open c13r_open c6c_newborns c9_roddom',
    "metro":'c9r_metro c10r_metro_girl c6r_metro c7r_midwife c8r_faint',
    "minibus":'c4b_er c5b_ride_home c5g_song c7_belly c8a_conductor',
    "minibus2":'c11b_igor_car c12b_igor_night c2_igor_ride c9b_igor_drive',
    "office":'c10a_jail_open c10g_psych c10j_lawyer c13_registration c13g_lawyer c14a_zags c14b_alimony c14g_den_papers c14g_lawyer c15c_lawyer c15g_open c15g_statement c15j_udo c16a_psych c16g_psych c18g_open c5a_admin c6a_college c6b_mfc c6g_psych c7b_school_meeting c7g_lawyer c7r_open c8c_council c8r_social c9r_registration',
    "park":'c19_bunny c10a_walk c13_walk c13a_stroller c13b_lisa_walk c18g_cliff c18j_cliff_udo c19_bite c19g_second c19j_open_udo den_playground legit_life',
    "pharmacy":'c15b_dad_meds c3_pharmacy c4_vitamins c6c_stipend',
    "platform":'c15r_mom_train c5a_cliff_train c6a_run_open',
    "platform2":'c18a_vahta_back c18r_cliff c19c_cliff_no c20c_open_no c20r_open_stay c9r_station',
    "prison":'=h_visit c10j_queue c10j_women c14j_galya c14j_parcel c17j_open_long c20j_open_stay',
    "river":'c17r_town c19c_cliff_yes c20c_open_yes c4a_walk c9b_walk_mom',
    "roof":'c16a_roof c18c_cliff c19c_open c2_rain_roof',
    "salon":'c14b_college c16b_college c16r_admin c17b_practice c18b_bride c18b_salon2 c19b_date c19r_stay_life c3_nika_meet',
    "school":'=school c10c_exams c10j_school c18g_exam c2_ball c2_sept1 c3_chem c4_lisa c4_school c4b_katya c5_algebra c5b_class c5c_school_lecture c6b_katya c6b_toilet c6c_library c6g_alena c6g_flowers c7g_alena c7g_rumor c8a_grades c9g_alena_bruise d_energy',
    "shop":'c10c_kostya_mom_shop c16_shoes c6a_stroller c8_shoes c9c_stroller',
    "spb":'c6r_bridge c9r_white_nights c11r_bridge c11r_open c10r_rain c10r_white c11r_rebuild c14r_neva c15r_walk c6r_ermitage c6r_nina c6r_parcel c7r_courier c7r_fortress c8r_ice spb_choice',
    "spbroom":'c10r_alone c10r_bakery_boss c10r_mom c10r_nina c10r_nurik_bag c10r_valentina c11r_dilnoza c11r_mom c11r_nina c11r_nurik_wife c11r_valentina c13r_den_night c13r_grandpa c13r_grandpa_walk c13r_mom_leaves c13r_neighbors c13r_valentina c14r_asleep c14r_cliff c14r_grandpa c14r_nina c14r_rent c15r_grandpa c15r_marina c15r_nights c15r_open c15r_valentina c16r_grandpa c16r_nina_sick c19r_lost_life c20r_open_lost c6r_babysit c6r_call_igor c6r_cliff c6r_den_late c6r_dilnoza c6r_gosha c6r_mold c6r_money c6r_new_year c6r_site c6r_valera c7r_cliff c7r_dilnoza_leave c7r_gosha_fired c7r_itch c7r_neighbor c7r_night_talk c7r_nina c7r_nurik c8r_gena c8r_gosha_threat c8r_lisa_visit c8r_midwife c8r_mom_may c8r_names c8r_open c8r_returned c9r_bread c9r_cliff c9r_den_fear c9r_letter c9r_nurik_room c9r_open c9r_valentina spb_room',
    "stairs":'c7_gulya c9_easter c10c_open c10g_out_open c11a_open c13_cliff_opeka c13_shura c13c_kostya_soup c14_lisa_cry c14_stairs c14b_luba c14c_cliff c15b_bills c15c_den_stairs c16g_cliff_den c17_stairs2 c17b_cliff c17c_cliff c17g_open_den c18a_cliff c18c_open c19g_cliff_hide c20_lisa_arrives c20b_den c2_kostya c2_why c3_kostya_mom c3_palette c4_kostya_stairs c4a_socks c4c_cliff c5_olya c5a_cliff_pkg c5a_cliff_refused c5c_kostya_mom c5c_pressure c5g_gift c5g_kostya c6a_cliff c6a_palych2 c6c_cliff c6c_kostya_mom c6g_butt c6g_shram_meet c7c_den_letter c7c_exam_fail c7c_kostya_mom_cry c7c_luba c7c_open c7g_envelope c8_march8 c8a_dirty_pram c8c_cliff c8c_kiss c8r_cliff c9c_cliff c9g_cliff_out c9g_toy d_flowers luba_letter svek_alone',
    "store":'c8r_shop_rob c11r_cliff =birth birth_alone birth_spb birth_spb2 c16a_nika_shop c19_tantrum c7r_shop d_formula',
    "tires":'c11a_toha_ashot c16a_ashot c18a_ashot c4a_ashot c5a_shram_car c6a_ashot_raise c6a_ashot_warn c8a_shram_ashot c9a_ashot_brothers c9a_ashot_talk den_job',
    "train":'c17r_open c19r_open',
    "visit":'c10j_visit c16j_visit',
    "ward":'c10a_open c10b_cliff c10b_dasha_mom c10b_igor_night c10b_knit c10b_lisa_window c10b_open c10b_vera_birth c10h_alarm c10h_dasha c10h_den_visit c10h_discharge c10h_drip c10h_igor_window c10h_ktg c10h_mom c10h_round c10h_vera_story c10h_ward c10r_den_out c10r_open c10r_ward c11b_discharge c11b_open c11c_den_ward c11c_discharge c11c_kostya_mom c11c_ward c12_admission c13a_open c15b_open c15b_window c19b_open c4b_cliff c5b_open c5c_open c8b_igor_ward c8b_open',
    "winter":'c17a_open c5c_snow c16b_saturday c15_snow c15a_tokha c15b_cliff c16_moms c16a_boroda c16b_bench c16b_igor c16b_open c16b_open2 c16g_lurk c16j_nika c3_first_snow c4a_school_gate c5a_lombard c5a_palych c5a_rink c5b_shura c5b_tokha c5c_discharge c5g_den_out c5g_shram_school c6_shura_scarf c6a_wed_open c6b_igor_lesson c6b_leaflets c6b_tokha c6c_snowman c7a_palych_den c7b_igor_terminal c7b_shura_pram c7c_cliff c7c_window c7g_cliff c7g_shram_mother c7g_walk c8_shura_mimosa c8a_stroller_walk c8c_den_sorry c8c_open',
    "yard":'c10j_shram c12a_igor_den c14g_shram_mom c14j_palych c19b_den_talk c1_cliff c1_shawarma c2_den_kostya c2_den_school c2_palych date jealous meet new_guy relapse_test release school_wait',
  };
  h.places = {};
  for(const p in P) P[p].split(' ').forEach(id => h.places[id[0] === '=' ? id.slice(1) : 'nastya_' + id] = p);
  // большие картинки главных моментов: держатся всю сцену, пока говорит рассказчик (img/place/mom_*.jpg)
  Object.assign(h.places, {
    nastya_c1_rain:'mom_rain', nastya_c4_bath:'mom_bath', nastya_c5a_cliff_train:'mom_train',
    nastya_c11j_open:'mom_court', h_court:'mom_court', nastya_c12_first_touch:'mom_birth',
    nastya_c12a_den:'mom_dad', nastya_c12b_den:'maternity', discharge:'mom_balloon',
    nastya_c20a_open:'?den_defended:mom_horse|crib', bday:'mom_cake',
  });
  Object.assign(h.places, {
    nastya_svek:'living', nastya_c5c_exam:'kitchen', nastya_c12a_igor_den:'exit', nastya_c19_dress:'shop', nastya_c15c_kostya_testify:'court',
  });
  // лицо Насти: «pregnant» — коридор больницы, «labor» — магазин; дома и в родзале они не к месту
  const N = {
    worried:'c6_jeans c10b_open bag c12_admission c15j_open c15g_open c15g_hearing c15c_kostya_testify c15j_luba_visit c14g_lawyer relapse_back c16g_cliff_jail',
    happy:'c6b_flutter c9_wash',
    relief:'c8b_alone_talk c9r_metro c10_lullaby c10c_mobile_test c11_night_walk c18j_new_colony',
    thoughtful:'c6b_bag c7_belly c9g_name c10j_night c11_last_photo c15j_udo c15c_lawyer c18j_luba_long c20g_mom',
    crying:'c11c_open c12_contractions c12_epidural c12_give_up', determined:'c12_push c17g_open',
  };
  for(const m in N) N[m].split(' ').forEach(id => { h.art.scenes[id === 'bag' ? id : 'nastya_' + id] = m; });
  // «dad» — Дэн с малышкой на руках: до родов и в колонии так нельзя
  Object.assign(h.guy.art.scenes, {nastya_c11a_den_room:'happy', nastya_c11r_bridge:'tender', nastya_c17j_open_long:'prison'});
  // погода на картинке места
  h.placeWx = {winter:'snow', market:'snow', platform:'snow', bus:'rain', mom_rain:'rain', mom_train:'snow'};
  // звук места: audio/amb_*.mp3
  h.placeAmb = {
    yard:'yard', yard2:'yard', bakery:'cafe', park:'yard', river:'yard', exit:'yard', garage:'yard', roof:'yard', balcony:'yard', spb:'yard', platform2:'train',
    winter:'wind', market:'wind', platform:'wind', bus:'rain', mom_rain:'rain', mom_train:'wind', mom_court:'hall', mom_birth:'hospital', mom_dad:'hospital', mom_balloon:'yard',
    ward:'hospital', clinic:'hospital', maternity:'hospital', delivery:'hospital', ambulance:'hospital', pharmacy:'hospital',
    train:'train', metro:'train', lake:'lake', lakeday:'lake', cafe:'cafe', hall:'cafe',
    prison:'hall', visit:'hall', court:'hall', stairs:'hall', church:'hall',
  };
  // ссоры и удары: на этих словах экран вздрагивает
  h.shake = /бьёт (первым|кулаком)|Потом[ —]+удары|удар(ил|ила)? (кулаком|ногой)|хлопает? дверь|захлопнул[аи]? дверь|швырнул|НАСТЯ! (Настя, выйди|Я ДУРАК)|ТАНЯ!|в одной майке/;
})();

/* Фон на портрете должен совпадать с местом сцены. Если не совпадает — на экране остаётся место,
   пока не нарисован портрет с нужным фоном (index.html, artHTML). */
(function(){
  const h = (typeof HEROES !== 'undefined') && HEROES.find(x => x.id === 'nastya'); if(!h) return;
  // места для сцен, у которых их не было («=id» — id без «nastya_»)
  const P = {
    "bath": "cold =test c6_stretch c8_navel c9_wash c16a_medcheck c17a_legit_bath",
    "living": "chat c1_mom_photo c1_night_call control c2_den_phone c3_nika lake_stories c4_keep c4a_envelope c4a_father_letter c4b_lisa c4b_mom_story c5c_textbook c5g_den c5_price_list c5a_den_room c5_names c5b_tv c5b_lisa_party c5b_mom_dress c5c_room c5c_lisa_meets c5a_fight run_offer run_night c6a_refused_open c6a_pkg_open c6g_open c6_new_year c6a_den_gift c6g_den_count c6_craving c6_lisa_nails c6a_cot c6a_dress c6a_sneakers c6b_lisa_tokha c6c_lisa_tokha c6_flu c6c_flutter c6g_lisa c6g_den_name c6a_book c6g_alena_call c7g_den_stroller c7_valentine c7a_den_tired c7a_debt c7b_lisa_fight c7c_date c7g_lisa_file c7_bandage c7_photo c7a_belly_photo c7a_ashot_wife c7c_lisa_kostya c7a_cliff_wed c7a_cliff_cash c8a_gift_open c8a_cash_open c8a_dad_call c8c_night_shifts c8g_hide =money d_gaming =h_money c8a_den_nights c8c_paternity c8g_den_notice c8g_igor_iron c8_mom_photos c8a_shower c8b_crutches c8b_shower c8c_shower c8c_names c8c_igor_both c8g_shower c8a_cliff_shram c9_april1 c9a_shram_msg wed_fight c9b_igor_walk ultimatum d_nightout c9_classuha c9a_lisa_idea c9a_carving c9b_lisa_names c9c_kostya_job c9c_reads c9g_lisa_watch c9_belly_paint c9a_last_night c9c_absences c9g_cliff c10g_open c10a_den_home c10c_heat c10c_den_weekend c10c_restore c10c_mobile_test c10g_after c10g_den_out_stay c10g_lisa c10g_den_crib c10j_lisa c10c_lisa_tokha c10c_ambulance_story c10g_den_names c10g_kostya_guard c10c_cliff c11a_married_home c11b_vera_saha c11b_lisa c11g_den_knife c11g_test c11_lisa_camp c11a_den_reads c11j_lisa c11b_vera_call c11b_katya c11c_lisa_god c11g_den_father c14c_open c14c_anatomy c15_photo c15b_lisa_sleep c16_newyear c16_mirror2 c16c_exam c16c_room c17_bday17 c17b_steps c20c_final",
    "yard": "ring c2_den_jobhunt c3_after_lake c11g_alena_free c11b_shura",
    "garage": "c3_lake_road c5g_cliff c8r_guard_visit c9a_tokha_warn c10a_toha c11a_igor_drive",
    "kitchen": "c3_den18 den_gone c4a_cliff c4b_silence c4b_igor_goes c5a_open c5_mom_feet c5b_mom_jobs c5c_igor_kostya c5g_mom c5c_cliff c6_jan1 c6g_mom_alena c6b_mom_date c6g_nightmare c6_heartburn c6b_bag c6c_liver c7a_parents_meeting c7a_igor_job d_sleep c7_kick c7a_names c7a_wed_eve c7a_mom_finds_out c7b_igor_shoes c7g_igor_follow c7_cramps c7b_mom_salary c7b_school_finish c7c_igor_man c7g_gift_den c8g_tell_mom c8a_where_live c8b_igor_home c8b_shura_money c8_toenails c8a_luba_ring c8a_fishing c8g_cliff c9b_passport_open c9_belly_moves c9a_igor_with c9c_den_schedule c9a_luba_icon c9b_pink c9b_luba c9c_crib c9a_mom_sees c9c_igor_fishing c9b_cliff c10j_mom c10j_luba c10j_igor c10g_mom c10g_igor c10j_money c10c_mom_kostya c11_mom_birth c11j_luba c11g_samara =bag c11j_mom_peace c11j_ashot c11j_luba_colony c11b_mom_den c11c_kostya_mom_gift c11g_luba c11g_igor c13j_mom c13b_den c13c_kostya_mom c13a_ashot c13j_luba c13j_igor c13g_cliff c14a_salary c14a_luba_swaddle c14a_ashot c14j_luba c14j_mom c14b_mom_jobs c14b_igor c14b_dad c14g_luba c15a_luba c15a_dinner c15j_luba_visit c15b_igor c15b_luba c15c_kostya_mom c15c_luba c16_mom_job c16j_luba c16b_luba c16b_mom_back c16c_kostya_mom c17b_open c18a_anniv c17j_room c17b_igor c17c_tamara =night d_svek igor2 c18j_luba_long c19a_luba_flat c20a_luba c20j_luba c20c_tamara c20g_mom c20b_final",
    "roof": "c4a_roof proposal",
    "stairs": "c4a_den_late c6c_open c7b_katya luba_help c8b_classmates c9a_palych c9c_kostya_mom_blanket c9g_alena_testify =h_police c9a_cliff c10a_case c10j_palych c10g_alena c10g_alena_mom c10a_cliff c11_last_photo c11a_shram_arrest c11a_palych_bear c11c_restored c13_lisa c13c_den c13g_grandma c13c_cliff c14b_den_sat c14c_kostya_mom c14c_den_kostya c15j_open c16j_palych c16c_den_order c17b_den_luba c17c_den d_neighbor c18j_curfew c18b_den_sat c19c_den c19g_caught",
    "spbroom": "c6r_lisa c7r_mom_video c7r_crash c7r_luba_call c7r_shram_call spb_mom c8r_igor_news c9r_dilnoza_call c9r_mom_video c10r_dilnoza c10r_den_dad spb_boss c10r_cliff c14r_mom_call c15r_cliff c16r_mom c16r_cliff c17r_room c17r_lisa c19r_back_life c19r_cliff",
    "winter": "c6a_shram_bday c7b_den_left c7a_tokha_caught",
    "shop": "c6a_rings c14j_photos",
    "river": "c6a_confront c8a_honeymoon",
    "office": "c8b_insurance c10g_investigator c10r_gena_case c11g_shram_jailed c14g_open",
    "yard2": "c8a_tokha_free c9g_april_week c9a_running c9b_tokha_news c9g_den_out_visit",
    "store": "c9b_overwork",
    "cafe": "c9c_lisa_double",
    "tires": "c10a_ashot_job c11a_ashot_gift c17j_ashot",
    "ward": "c10b_den_msg c10b_mom_night",
    "church": "c10c_kostya_dad_grave",
    "clinic": "c11_false_alarm",
    "minibus2": "c11b_igor_den",
    "bakery": "c11r_den_exam",
    "maternity": "c12b_katya",
    "crib": "c13g_open c13_baby_blues c13j_photo c13b_vera c13c_kostya_shift c13_friends c13_sleep c13j_letter c13b_dad c13g_lisa c13g_alena c14_sept1 c14_agu c14_sling c14a_boys c14a_loan c14j_letter c14j_call c14c_nightshift c14c_lisa c14g_alena c14g_post c14j_cliff c14b_cliff c14g_cliff c15c_open c15_snot c15_regress c15_lisa_bday c15_hands c15a_phone c15a_nika_story c15j_letter_jealous c15j_vera c15j_call_fight c15j_nika c15g_lisa c15a_cliff c15j_cliff c16j_open c16_half c16_lisa_exams c16_sleep_train c16j_galya c16j_letter c16j_cliff c16b_cliff c16c_ring c16g_den c16g_alena c16g_shram_mom c16g_cliff_jail c17g_open_jail c17_mama c17_lisa_prom c17a_vahta_call c17a_vahta_money c17a_legit_room c17a_boroda c17a_father c17j_letters c17j_cliff_udo c17c_promotion c17g_girls c17g_lisa c17g_cliff c18a_open =allowance wed_jealous =h_letter d_nails =party c18j_new_colony c18j_cliff_long c19_lisa_go c19a_envelope c19a_vahta_offer c19a_cliff_vahta c19j_word_phone c19j_cliff_out c19j_cliff_stay c19g_jail_den c19g_cliff c20a_open_vahta c20a_final c20j_final c20g_final",
    "school": "c17j_college c17g_school",
    "park": "c19g_den_out",
    "spb": "c20r_final"
  };
  for(const p in P) P[p].split(' ').forEach(id => { const k = id[0] === '=' ? id.slice(1) : 'nastya_' + id; if(!h.places[k]) h.places[k] = p; });
  Object.assign(h.places, {nastya_c3_lake_road:'car', nastya_c5g_cliff:'car', nastya_c2_den_phone:'denroom', nastya_c3_nika:'denroom', nastya_c4a_father_letter:'denroom', nastya_c5a_den_room:'denroom', ultimatum:'denroom', d_gaming:'denroom', ring:'mall', nastya_c6a_rings:'mall'});
  // в каких местах уместен фон, нарисованный на портрете: room — комната Насти, * — везде, «-» — нигде
  const B = {
    'room living crib den_asleep':'nastya/calm nastya/crying nastya/determined nastya/early nastya/happy nastya/lost nastya/relief nastya/shocked nastya/test nastya/thoughtful nastya/tired nastya/worried nastya/belly_booties nastya/belly_crying nastya/belly_rest nastya/belly_night nastya/belly_window nastya/belly_strong nastya/rug_baby nastya/newborn_shoulder nastya/phone_shock nastya/sling nastya/crib_night nastya/with_baby den/asleep_baby den/night_bottle den/crib_build igor/crib luba/night yulia/warm',
    'kitchen room living':'nastya/belly_love nastya/belly_heat nastya/belly_shock nastya/belly_kitchen nastya/kitchen_angry nastya/kitchen_night nastya/notebook_winter nastya/tangerines nastya/porridge den/jealous den/kitchen_tea',
    'room living kitchen stairs':'nastya/daisies nastya/hall_crying nastya/letter_shock nastya/belly_angry',
    'stairs':'nastya/angry nastya/belly_stairs den/stairs_sorry alena/scared alena/sorry gena/menacing igor/awkward igor/smirk inspector/stern kostya_mom/cold kostya_mom/festive luba/kind luba/scared neighbor/angry nika/hurt police/door',
    'balcony room':'nastya/balcony_autumn nastya/balcony_spring',
    'park':'nastya/belly_park nastya/first_steps den/toddler_park',
    'spb':'nastya/belly_spb nastya/spb_winter den/courier den/rain_flowers',
    'yard yard2':'nastya/belly_street nastya/den_jacket nastya/love den/autumn_yard den/chill den/cocky den/dad den/happy den/money den/scared den/serious den/shocked den/sorry den/stressed den/sullen den/tender babashura/gossip babashura/kind lisa/gossip lisa/laughing lisa/sly shram_mom/soft shram_mom/tired toha/laughing',
    'winter market':'nastya/winter_sad nastya/snow_baby',
    'ward maternity':'nastya/belly_ward',
    'bus minibus minibus2 train':'nastya/bus_rain',
    'clinic ward':'nastya/clinic_wait nastya/pregnant',
    'court office':'nastya/court_wait',
    'store':'nastya/labor clerk/kind clerk/panic dedmisha/kind',
    'salon':'nastya/makeup_work nika/smirk nika/story salon/kind',
    'river':'nastya/river_happy kostya/ring',
    'school':'nastya/school_sad katya/gossip katya/kind katya/mock lisa/hurt lisa/worried schoolteacher/kind teacher/stern',
    'spbroom':'nastya/shabby_room babanina/kind dilnoza/warm dilnoza/worried',
    'park river yard2':'nastya/stroller_autumn',
    'maternity delivery':'nastya/ward_bassinet nastya/ward_evening nastya/ward_newborn',
    'hall exit':'nastya/wedding',
    'lake':'den/angry shram/bloody shram/drunk',
    'winter':'den/snow_smile den/stroller_winter den/winter_yard',
    'bakery':'den/bakery marina/sly nurik/warm',
    'balcony':'den/balcony_night igor/grumpy lisa/pensive lisa/vape',
    'exit':'den/balloons toha/filming',
    'court':'den/court judge/stern lawyer/hostile lawyer/whisper shram_mom/firm',
    'garage tires':'den/horse_garage den/work',
    'ward clinic maternity delivery':'den/hospital_night',
    'prison visit':'den/prison',
    'river spb':'den/river_laugh',
    '-':'den/vahta collector/call gosha/angry kostya/heli lisa/excited nurik/shocked',
    'hall':'den/wedding igor/toast',
    'cafe':'alena/sly',
    'tires garage':'ashot/stern ashot/warm ashot/worried',
    '*':'alena/stories comments/phone note/letter',
    'clinic ward maternity':'doctor/er doctor/smile doctor/stern',
    'ambulance':'driver/smirk',
    'prison':'galya/tired',
    'cafe store':'gulya/kind',
    'kitchen':'igor/angry igor/soft kostya/baby kostya/bday kostya/caring kostya_mom/baking kostya_mom/soft luba/bossy luba/gift luba/sad luba/stern luba/tired luba/worried mom/angry mom/bday mom/crying mom/finds mom/happy mom/shocked mom/stern mom/test mom/tired mom/warm mom/worried',
    'park yard yard2':'igor/grandpa',
    'room living':'igor/leaving',
    'yard yard2 stairs':'kostya/happy kostya/hopeful kostya/sad kostya/shy olya/tired palych/kind',
    'room':'lisa/crying',
    'market':'luba/stroller',
    'office':'mfc/tired palych/office police/investigator police/officer psych/calm secretary/stern',
    'maternity delivery ward clinic':'midwife/smile midwife/teach',
    'clinic ward maternity delivery':'nurse/stern',
    'garage yard yard2':'palych/stern',
    'clinic maternity ward':'pediatrician/stern',
    'pharmacy':'pharmacist/kind',
    'living room':'producer/sly',
    'yard yard2 garage':'shram/menacing shram/smirk',
    'hall cafe':'shram/party',
    'visit prison':'shram/prison shram/prison2',
    'garage':'toha/worried',
    'maternity ward':'vera/kind vera/sad',
  };
  h.picBg = {}; for(const p in B) B[p].split(' ').forEach(x => { h.picBg[x] = p.split(' '); });
  // настроение портрета: pos — радость, neu — спокойно, neg — грусть и тревога, ang — злость и решимость, baby — с малышкой.
  // Если фон портрета не подходит к месту, игра ищет у того же героя картинку с нужным фоном и таким же настроением.
  const M = {
    pos:'nastya/happy nastya/love nastya/relief nastya/daisies nastya/tangerines nastya/river_happy nastya/balcony_spring nastya/belly_booties nastya/belly_heat_ nastya/belly_love nastya/belly_park nastya/belly_strong nastya/belly_window nastya/belly_spb nastya/makeup_work nastya/wedding den/happy den/tender den/chill den/cocky den/money den/river_laugh den/snow_smile den/balloons den/bakery den/crib_build den/wedding lisa/excited lisa/laughing lisa/sly lisa/gossip mom/happy mom/warm igor/toast igor/grandpa kostya/happy kostya/caring kostya/shy kostya/bday kostya/ring kostya/heli luba/kind luba/gift kostya_mom/soft kostya_mom/baking kostya_mom/festive shram/smirk shram/party alena/sly toha/laughing toha/filming palych/kind ashot/warm vera/kind babashura/kind babashura/gossip katya/kind dilnoza/warm nurik/warm shram_mom/soft midwife/smile doctor/smile dedmisha/kind driver/smirk nika/smirk nika/story babanina/kind gulya/kind clerk/kind marina/sly katya/mock',
    neu:'igor/soft nastya/calm nastya/thoughtful nastya/early nastya/kitchen_night nastya/notebook_winter nastya/den_jacket nastya/balcony_autumn nastya/clinic_wait nastya/court_wait nastya/shabby_room nastya/bus_rain nastya/spb_winter nastya/belly_kitchen nastya/belly_rest nastya/belly_street nastya/belly_ward nastya/belly_stairs den/serious den/autumn_yard den/kitchen_tea den/winter_yard den/courier den/court den/work den/horse_garage den/vahta igor/awkward igor/smirk igor/crib igor/grumpy lisa/pensive lisa/vape kostya/hopeful mom/tired luba/tired luba/stroller luba/bossy palych/office alena/sorry lawyer/whisper police/officer police/investigator',
    neg:'nastya/worried nastya/lost nastya/crying nastya/tired nastya/shocked nastya/test nastya/school_sad nastya/winter_sad nastya/hall_crying nastya/letter_shock nastya/phone_shock nastya/belly_crying nastya/belly_shock nastya/belly_night nastya/pregnant nastya/labor nastya/belly_heat den/sorry den/stairs_sorry den/stressed den/scared den/shocked den/sullen den/balcony_night den/rain_flowers den/hospital_night den/prison lisa/crying lisa/worried lisa/hurt mom/worried mom/crying mom/shocked mom/finds mom/test igor/leaving kostya/sad luba/sad luba/scared luba/worried alena/scared toha/worried ashot/worried dilnoza/worried vera/sad nurik/shocked shram_mom/tired nika/hurt galya/tired',
    ang:'nastya/angry nastya/determined nastya/kitchen_angry nastya/belly_angry den/angry den/jealous mom/angry mom/stern igor/angry luba/stern kostya_mom/cold shram/menacing palych/stern ashot/stern shram_mom/firm midwife/teach doctor/stern doctor/er teacher/stern neighbor/angry inspector/stern gosha/angry gena/menacing pediatrician/stern lawyer/hostile',
    baby:'nastya/with_baby nastya/newborn_shoulder nastya/crib_night nastya/sling nastya/ward_bassinet nastya/ward_evening nastya/ward_newborn den/dad den/night_bottle den/asleep_baby den/toddler_park kostya/baby luba/night mom/bday olya/tired',
  };
  h.picSoft = new Set('nastya/relief nastya/determined nastya/belly_booties nastya/belly_love nastya/belly_park nastya/belly_strong nastya/belly_window nastya/belly_spb den/tender den/crib_build mom/warm kostya/caring kostya/shy luba/kind luba/gift palych/kind babashura/kind alena/sly lisa/sly lisa/gossip den/money palych/stern midwife/teach kostya_mom/cold kostya_mom/soft'.split(' '));
  h.picMood = {}; for(const m in M) M[m].split(' ').forEach(x => { h.picMood[x] = m; });
  // картинки «к случаю»: сами на замену не ставятся
  h.picOnly = 'nastya/daisies nastya/tangerines nastya/test nastya/early nastya/letter_shock nastya/phone_shock nastya/wedding nastya/makeup_work nastya/notebook_winter nastya/labor nastya/belly_booties nastya/bus_rain nastya/spb_winter den/jealous den/balloons den/wedding den/vahta den/crib_build den/court den/prison den/courier mom/finds mom/test mom/bday mom/shocked igor/toast igor/grandpa igor/crib igor/leaving kostya/bday kostya/ring kostya/heli kostya/baby luba/gift luba/night luba/stroller kostya_mom/festive kostya_mom/baking shram/party shram/bloody shram/drunk alena/stories'.split(' ');
  // ВРЕМЯ ГОДА: g — лето и зелёный май, a — осень, w — зима со снегом, s — ранняя весна (голые ветки, лужи).
  // Какая пора в сцене — по неделе истории (дочка рождается в конце июля, это неделя 40); до теста — по порядку сцен.
  h.sea = {};
  { let cur = 'g';
    STORY.forEach(c => { if(c.hero && c.hero !== 'nastya') return;
      const id = c.id.replace('nastya_', '');
      if(id === 'c2_sept1') cur = 'a'; if(id === 'c3_first_snow') cur = 'w';
      if(!c.w) h.sea[c.id] = id === 'cold' ? 'a' : cur; }); }
  h.seaOfWeek = w => w < 6 ? 'a' : w < 25 ? 'w' : w < 29 ? 's' : w < 46 ? 'g' : w < 52 ? 'a' : w < 69 ? 'w' : w < 76 ? 's' : 'g';
  // какая пора нарисована; чего здесь нет — подходит к любой
  const Y = {
    g:'den/happy den/balloons den/river_laugh den/toddler_park nastya/belly_heat nastya/belly_park nastya/belly_spb nastya/den_jacket nastya/first_steps nastya/river_happy nastya/wedding olya/tired igor/grandpa toha/filming place/exit place/park place/minibus2_',
    a:'den/autumn_yard nastya/balcony_autumn nastya/bus_rain nastya/clinic_wait nastya/school_sad nastya/stroller_autumn nastya/sling shram_mom/soft shram_mom/tired alena/stories shram/bloody shram/drunk den/angry_ place/school place/lakeday',
    w:'den/snow_smile den/stroller_winter den/winter_yard den/vahta nastya/spb_winter nastya/notebook_winter nastya/tangerines nastya/winter_sad nastya/snow_baby galya/tired place/winter place/market place/minibus place/platform',
    s:'nastya/belly_street',
    ga:'den/chill den/cocky den/dad den/money den/scared den/serious den/shocked den/sorry den/stressed den/sullen den/tender den/balcony_night nastya/love babashura/gossip babashura/kind katya/mock kostya/happy kostya/hopeful kostya/shy lisa/gossip lisa/laughing lisa/sly lisa/pensive lisa/vape luba/kind palych/kind palych/stern toha/laughing toha/worried place/yard place/minibus2 place/platform2 place/river place/pharmacy',
    gs:'nastya/balcony_spring nastya/belly_strong nastya/belly_shock', sw:'nastya/belly_window place/prison', as:'shram/smirk place/yard2',
    gas:'den/courier den/rain_flowers nastya/belly_crying nastya/belly_rest nastya/phone_shock nastya/ward_evening ashot/worried driver/smirk gosha/angry igor/grumpy kostya/sad kostya/ring kostya/heli shram/menacing place/garage place/balcony place/roof place/spb place/ambulance place/bus',
    asw:'luba/stroller',
  };
  h.picSea = {}; for(const k in Y) Y[k].split(' ').forEach(x => { if(!x.endsWith('_')) h.picSea[x] = k; });
  // то же место в другую пору; новая картинка «место_пора» (например river_w) подставится сама, если внести её в placeVar
  h.placeVar = {yard_w:'winter', yard_s:'yard2', yard2_w:'winter', yard2_g:'yard', winter_g:'yard', winter_a:'yard', winter_s:'yard2', park_w:'winter', park_s:'yard2',
    minibus_g:'minibus2', minibus_a:'minibus2', minibus_s:'minibus2', minibus2_w:'minibus', platform_g:'platform2', platform_a:'platform2', platform_s:'platform2', platform2_w:'platform'};
  // места, нарисованные в другую пору
  'school_w garage_w spb_w river_w roof_w pharmacy_w balcony_w ambulance_w school_s school_g river_s prison_g platform2_s minibus2_s prison_a car_w'.split(' ').forEach(v => {
    const [b, k] = v.split('_'); h.placeVar[v] = v; h.picSea['place/' + v] = k;
    if(h.placeAmb[b]) h.placeAmb[v] = h.placeAmb[b];
    if(k === 'w' && !/school|pharmacy|car/.test(b)) h.placeWx[v] = 'snow';
  });
  h.placeVar.platform_s = 'platform2_s'; h.placeVar.minibus_s = 'minibus2_s'; h.picSea['place/car'] = 'a';
  // портреты, нарисованные листами: [кто, начало имени, места, пора ('' — любая), Настя: a — до живота, b — с животом, c — после родов, настроения]
  h.picStage = {}; h.sheet = new Set();   // sheet — грузятся только к своим сценам, не все сразу
  [
/*G*/
    ['nastya','lakeday','lakeday','a','a','pos neu neg ang'],
    ['nastya','lake','lake','a','a','pos neu neg ang'],
    ['den','lakeday','lakeday','a','','pos neu neg ang'],
    ['den','lake','lake','a','','pos neu neg ang'],
    ['nastya','b_spbroom','spbroom','','b','pos neu neg ang'],
    ['nastya','b_winter','winter','w','b','pos neu neg ang'],
    ['nastya','b_office','office','','b','pos neu neg ang'],
    ['nastya','b_clinic','clinic','','b','pos neu neg ang'],
    ['nastya','b_tires','tires','','b','pos neu neg ang'],
    ['nastya','b_bath','bath','','b','pos neu neg ang'],
    ['nastya','b_spbroom2','spbroom','','b','pos neu neg ang'],
    ['nastya','c_stairs','stairs','','c','pos neu neg baby'],
    ['nastya','c_stairs2','stairs','','c','pos neu neg ang'],
    ['nastya','c_maternity','maternity delivery','','c','pos neu neg ang'],
    ['nastya','c_bath','bath','','c','pos neu neg ang'],
    ['nastya','c_park','park','g','c','pos neu neg baby'],
    ['nastya','c_exit','exit','g','c','pos neu neg baby'],
    ['nastya','c_winter','winter','w','c','pos neu neg baby'],
    ['nastya','c_kitchen','kitchen','','c','pos neu neg baby'],
    ['nastya','c_salon','salon','','c','pos neu neg ang'],
    ['den','spbroom','spbroom','','','pos neu neg ang'],
    ['den','spbroom2','spbroom','','','pos neu neg ang'],
    ['den','crib','crib living room','','c','pos neu neg baby'],
    ['den','crib2','crib living room','','c','pos neu neg ang'],
    ['den','stairs','stairs','','','pos neu neg ang'],
    ['den','kitchen','kitchen','','','pos neu neg baby'],
    ['den','office','office','','','pos neu neg ang'],
    ['den','maternity','maternity delivery','','','pos neu neg baby'],
    ['den','denroom','denroom room','','','pos neu neg ang'],
    ['den','river_w','river','w','','pos neu neg ang'],
    ['nastya','a_school_w','school','w','a','pos neu neg ang'],
    ['nastya','a_winter','winter','w','a','pos neu neg ang'],
    ['nastya','a_clinic','clinic','','a','pos neu neg ang'],
    ['nastya','a_stairs','stairs','','a','pos neu neg ang'],
    ['nastya','a_cafe','cafe','','a','pos neu neg ang'],
    ['nastya','a_garage_w','garage','w','a','pos neu neg ang'],
    ['nastya','a_bath','bath','','a','pos neu neg ang'],
    ['nastya','a_denroom','denroom','','a','pos neu neg ang'],
    ['nastya','a_car','car','a','a','pos neu neg ang'],
    ['lisa','living','living room','','','pos neu neg ang'],
    ['lisa','living2','living room','','','pos neu neg ang'],
    ['lisa','crib','crib','','','pos neu neg ang'],
    ['kostya','living','living room','','','pos neu neg ang'],
    ['kostya','stairs','stairs','','','pos neu neg ang'],
    ['mom','living','living room','','','pos neu neg ang'],
    ['mom','maternity','maternity delivery','','','pos neu neg ang'],
    ['igor','living','living room','','','pos neu neg ang'],
    ['igor','ward','ward maternity','','','pos neu neg ang'],
    ['palych','stairs','stairs','','','pos neu neg ang'],
    ['nastya','c_spbroom','spbroom','','c','pos neu ang baby'],
    ['nastya','c_ward','ward','','c','pos neu neg baby'],
    ['nastya','c_office','office','','c','pos neu ang baby'],
    ['nastya','c_court','court','','c','pos neu neg ang'],
    ['nastya','c_yard2_s','yard2','s','c','pos neu neg baby'],
    ['nastya','c_platform2_g','platform2','g','c','pos neu neg baby'],
    ['nastya','c_clinic','clinic','','c','pos neu neg baby'],
    ['nastya','c_shop','shop','','c','pos neu neg baby'],
    ['nastya','c_store','store','','c','pos neu neg ang'],
    ['nastya','c_tires','tires','','c','pos neu neg baby'],
    ['nastya','c_spb_g','spb','g','c','pos neu neg baby'],
    ['nastya','c_yard_a','yard park','a','c','pos neu neg baby'],
    ['nastya','b_yard_g','yard park','g','b','pos neu neg ang'],
    ['nastya','b_metro','metro','','b','pos neu neg ang'],
    ['nastya','b_school_w','school','w','b','pos neu neg ang'],
    ['nastya','b_court','court','','b','pos neu neg ang'],
    ['nastya','b_store','store','','b','pos neu neg ang'],
    ['nastya','b_garage_g','garage','gs','b','pos neu neg ang'],
    ['nastya','b_shop','shop','','b','pos neu neg ang'],
    ['nastya','b_bakery','bakery','','b','pos neu neg ang'],
    ['nastya','b_spb_w','spb','w','b','pos neu neg ang'],
    ['nastya','a_spb_w','spb','w','a','pos neu neg ang'],
    ['nastya','a_tires','tires','','a','pos neu neg ang'],
    ['nastya','a_yard_a','yard yard2','a','a','pos neu neg ang'],
    ['nastya','a_pharmacy_w','pharmacy','w','a','pos neu neg ang'],
    ['nastya','a_balcony_w','balcony','w','a','pos neu neg ang'],
    ['nastya','a_minibus_w','minibus','w','a','pos neu neg ang'],
    ['den','spb_w','spb','w','','pos neu neg ang'],
    ['den','roof_w','roof','w','','pos neu neg ang'],
    ['den','bath','bath','','','pos neu neg baby'],
    ['den','court','court','','','pos neu neg ang'],
    ['den','yard2_s','yard2','s','','pos neu neg baby'],
    ['den','exit_g','exit','g','','pos neu neg baby'],
    ['toha','winter','winter','w','','pos neu neg ang'],
    ['lawyer','office','office','','','pos neu neg ang'],
    ['luba','living','living room','','','pos neu neg ang'],
    ['babashura','winter','winter','w','','pos neu neg ang'],
    ['nastya','a_car_w','car','w','a','pos neu neg ang'],
    ['nastya','a_school_a','school','a','a','pos neu neg ang'],
    ['nastya','a_river_w','river','w','a','pos neu neg ang'],
    ['nastya','a_ward','ward','','a','pos neu neg ang'],
    ['nastya','b_delivery','delivery ward','','b','pos neu neg ang'],
    ['nastya','b_minibus2_g','minibus2 minibus bus','g','b','pos neu neg ang'],
    ['nastya','b_balcony_g','balcony','g','b','pos neu neg ang'],
    ['nastya','b_cafe','cafe','','b','pos neu neg ang'],
    ['nastya','b_church','church','','b','pos neu neg ang'],
    ['kostya','crib','crib','','','pos neu neg baby'],
    ['mom','bath','bath','','','pos neu neg ang'],
    ['lisa','stairs','stairs','','','pos neu neg ang'],
    ['mom','office','office','','','pos neu neg ang'],
    ['igor','winter','winter','w','','pos neu neg ang'],
    ['mom','crib','crib','','','pos neu neg baby'],
    ['mom','ward','ward','','','pos neu neg ang'],
    ['mom','spbroom','spbroom','','','pos neu neg ang'],
    ['lisa','maternity','maternity delivery','','','pos neu - baby'],
    ['mom','winter','winter','w','','pos neu neg ang'],
    ['nastya','b_minibus_w','minibus','w','b','pos neu neg ang'],
    ['nastya','b_prison_g','prison','g','b','pos neu neg ang'],
    ['nastya','b_school_g','school','gs','b','pos neu neg ang'],
    ['nastya','b_yard2_s','yard2 yard','s','b','pos neu neg ang'],
    ['nastya','b_spb_g','spb','g','b','pos neu neg ang'],
    ['nastya','a_spbroom','spbroom','','a','pos neu neg ang'],
    ['nastya','a_roof_w','roof','w','a','pos neu neg ang'],
    ['nastya','a_office','office','','a','pos neu neg ang'],
    ['nastya','c_bath2','bath','','c','pos neu neg baby'],
    ['nastya','c_bakery','bakery','','c','pos neu neg baby'],
    ['nastya','c_train','train','','c','pos neu neg baby'],
    ['nastya','c_prison_a','prison','a','c','pos neu neg ang'],
    ['nastya','c_prison_g','prison','g','c','pos neu neg ang'],
    ['den','yard_g','yard park','g','','pos neu neg ang'],
    ['mom','stairs','stairs','','','pos neu neg ang'],
    ['igor','minibus2_g','minibus2','g','','pos neu neg ang'],
    ['den','kitchen2','kitchen','','','pos neu neg ang'],
    ['igor','garage_w','garage','w','','pos neu neg ang'],
    ['lisa','spbroom','spbroom','','','pos neu neg ang'],
    ['lisa','balcony_w','balcony','w','','pos neu neg ang'],
    ['mom','yard2_s','yard2','s','','pos neu neg ang'],
    ['midwife','spbroom','spbroom','','','pos neu neg ang'],
    ['gosha','spbroom','spbroom','','','pos neu neg ang'],
    ['police','spbroom','spbroom','','','pos neu neg ang'],
    ['nurik','spbroom','spbroom','','','pos neu neg ang'],
    ['kostya_mom','stairs','stairs','','','pos neu neg ang'],
    ['ashot','kitchen','kitchen','','','pos neu neg ang'],
    ['alena','crib','crib','','','pos neu neg ang'],
    ['kostya','clinic','clinic','','','pos neu neg ang'],
    ['kostya','kitchen','kitchen','','','pos neu neg ang'],
    ['palych','winter','winter','w','','pos neu neg ang'],
    ['kostya_mom','kitchen','kitchen','','','pos neu neg ang'],
/*/G*/
  ].forEach(([who, pre, places, sea, st, moods]) => moods.split(' ').forEach(m => {
    if(m === '-') return;
    const k = who + '/' + pre + '_' + m;
    h.picBg[k] = places.split(' '); h.picMood[k] = m; if(sea) h.picSea[k] = sea; if(st) h.picStage[k] = st; h.sheet.add(k);
  }));
  // сцена про звонок или письмо, но этот человек стоит рядом
  h.near = {nastya_c6b_cliff:'{P1}', nastya_c7b_cliff:'{P1}', nastya_c7r_luba_call:'{g}', nastya_c8b_tv:'{P2}', nastya_c8a_cliff_shram:'{g}', nastya_c8b_cliff_loan:'{P2}', nastya_c9a_shram_msg:'{g}', nastya_c9c_absences:'Костя', nastya_c10r_den_dad:'{g}', nastya_c10r_cliff:'{g}', nastya_c12g_cliff:'{P1}', nastya_c13b_dad:'{P1}', nastya_c14a_loan:'{g}', nastya_c19r_cliff:'{g}'};
})();
