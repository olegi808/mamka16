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
    "?kostya_wait:ward|":'c17c_again',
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
