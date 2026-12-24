/* Keith Dinga · the OMNI-A scroll story: detecting social bots without labeled bot accounts, on Reddit and Twitter (X).
   One pinned graphic changes with the chapters on wide screens; narrow screens and print draw one graphic per chapter.
   Needs d3 (assets/d3.min.js). Every number is an aggregate result of the paper (December 2026) or of its package; no account-level row. */
(function () {
'use strict';
if (typeof d3 === 'undefined' || !document.getElementById('story')) return;
const DATA = {"attributes":[{"key":"statuses_per_day","rank":1,"attribute":"Statuses per day","set":"account","set_label":"Account attribute","importance":0.1831},{"key":"statuses_count","rank":2,"attribute":"Status count","set":"account","set_label":"Account attribute","importance":0.1325},{"key":"followers_count","rank":3,"attribute":"Followers","set":"account","set_label":"Account attribute","importance":0.1025},{"key":"top_hashtag_ratio","rank":4,"attribute":"Top hashtag ratio","set":"text","set_label":"Text attribute","importance":0.0717},{"key":"num_unique_hashtags","rank":5,"attribute":"Unique hashtags","set":"text","set_label":"Text attribute","importance":0.0668},{"key":"account_age_days","rank":6,"attribute":"Account age (days)","set":"account","set_label":"Account attribute","importance":0.0628},{"key":"friends_count","rank":7,"attribute":"Friends","set":"account","set_label":"Account attribute","importance":0.0603},{"key":"flesch_per_tweet_english","rank":8,"attribute":"Flesch Reading Ease","set":"text","set_label":"Text attribute","importance":0.053},{"key":"followers_friends_ratio","rank":9,"attribute":"Followers-to-friends ratio","set":"account","set_label":"Account attribute","importance":0.0487},{"key":"listed_count","rank":10,"attribute":"Listed count","set":"account","set_label":"Account attribute","importance":0.032},{"key":"english_tweet_share","rank":11,"attribute":"Share of English tweets","set":"text","set_label":"Text attribute","importance":0.021},{"key":"short_comment_rate","rank":12,"attribute":"Short tweet rate","set":"text","set_label":"Text attribute","importance":0.0202},{"key":"unique_words","rank":13,"attribute":"Unique words","set":"text","set_label":"Text attribute","importance":0.02},{"key":"total_words","rank":14,"attribute":"Total words","set":"text","set_label":"Text attribute","importance":0.0187},{"key":"vocab_diversity","rank":15,"attribute":"Vocabulary diversity","set":"text","set_label":"Text attribute","importance":0.0165},{"key":"name_len","rank":16,"attribute":"Name length","set":"account","set_label":"Account attribute","importance":0.0164},{"key":"short_comment_percentage","rank":17,"attribute":"Short tweet percentage","set":"text","set_label":"Text attribute","importance":0.0154},{"key":"description_len","rank":18,"attribute":"Description length","set":"account","set_label":"Account attribute","importance":0.015},{"key":"repetition_score","rank":19,"attribute":"Repetition score","set":"text","set_label":"Text attribute","importance":0.0114},{"key":"screen_name_len","rank":20,"attribute":"Screen-name length","set":"account","set_label":"Account attribute","importance":0.0084},{"key":"repost_percentage","rank":21,"attribute":"Repost percentage","set":"text","set_label":"Text attribute","importance":0.0077},{"key":"screen_name_digit_frac","rank":22,"attribute":"Share of digits in the screen name","set":"account","set_label":"Account attribute","importance":0.0067},{"key":"has_url","rank":23,"attribute":"Has URL","set":"account","set_label":"Account attribute","importance":0.0036},{"key":"default_profile_image","rank":24,"attribute":"Default profile image","set":"account","set_label":"Account attribute","importance":0.0023},{"key":"has_description","rank":25,"attribute":"Has description","set":"account","set_label":"Account attribute","importance":0.0019},{"key":"has_location","rank":26,"attribute":"Has location","set":"account","set_label":"Account attribute","importance":0.0012},{"key":"verified","rank":27,"attribute":"Verified","set":"account","set_label":"Account attribute","importance":0.0003},{"key":"protected","rank":28,"attribute":"Protected","set":"account","set_label":"Account attribute","importance":0.0}],"bands":[{"key":"b1","orbit":1,"band":"ρ ≥ 4.0%","rule_label":"Likely bot","accounts":205,"bots":195,"humans":10},{"key":"b2","orbit":2,"band":"2.5% ≤ ρ < 4.0%","rule_label":"No label","accounts":340,"bots":303,"humans":37},{"key":"b3","orbit":3,"band":"1.25% ≤ ρ < 2.5%","rule_label":"No label","accounts":474,"bots":325,"humans":149},{"key":"b4","orbit":4,"band":"0 < ρ < 1.25%","rule_label":"No label","accounts":374,"bots":94,"humans":280},{"key":"b5","orbit":5,"band":"ρ = 0","rule_label":"Likely human","accounts":545,"bots":97,"humans":448}],"calibration":[{"key":"stage1","stage":1,"pair":"ρ ≤ 1% and ρ ≥ 15%","bot_side_limit_pct":15.0,"bot_side_accounts":0,"bots_pct":null,"harvest_accuracy_pct":null,"harvest_auc":null,"random_median_accuracy_pct":null,"adopted":false},{"key":"limit_1.25","stage":2,"pair":"ρ ≤ 1% and ρ ≥ 1.25%","bot_side_limit_pct":1.25,"bot_side_accounts":1019,"bots_pct":80.8,"harvest_accuracy_pct":95.9,"harvest_auc":0.994,"random_median_accuracy_pct":95.3,"adopted":false},{"key":"limit_2.5","stage":3,"pair":"ρ = 0 and ρ ≥ 2.5%","bot_side_limit_pct":2.5,"bot_side_accounts":545,"bots_pct":91.4,"harvest_accuracy_pct":94.9,"harvest_auc":0.99,"random_median_accuracy_pct":96.6,"adopted":false},{"key":"limit_3.0","stage":3,"pair":"ρ = 0 and ρ ≥ 3.0%","bot_side_limit_pct":3.0,"bot_side_accounts":409,"bots_pct":92.9,"harvest_accuracy_pct":95.6,"harvest_auc":0.991,"random_median_accuracy_pct":97.0,"adopted":false},{"key":"limit_3.5","stage":3,"pair":"ρ = 0 and ρ ≥ 3.5%","bot_side_limit_pct":3.5,"bot_side_accounts":281,"bots_pct":94.0,"harvest_accuracy_pct":97.6,"harvest_auc":0.995,"random_median_accuracy_pct":97.1,"adopted":false},{"key":"limit_4.0","stage":3,"pair":"ρ = 0 and ρ ≥ 4.0%","bot_side_limit_pct":4.0,"bot_side_accounts":205,"bots_pct":95.1,"harvest_accuracy_pct":97.7,"harvest_auc":0.997,"random_median_accuracy_pct":96.7,"adopted":true},{"key":"limit_4.5","stage":3,"pair":"ρ = 0 and ρ ≥ 4.5%","bot_side_limit_pct":4.5,"bot_side_accounts":135,"bots_pct":94.8,"harvest_accuracy_pct":96.6,"harvest_auc":0.993,"random_median_accuracy_pct":96.0,"adopted":false}],"calls":[{"key":"bot","label":"Called bot","side":"right","accounts":934,"bots":917,"humans":17},{"key":"human","label":"Called human","side":"left","accounts":874,"bots":24,"humans":850}],"context":[{"key":"judges","value_pct":42,"statement":"Share of the time that participants identified the type of an account correctly, with bots built on three large language models among human participants","source":"Radivojevic, Clark and Brenner (2024), LLMs Among Us"},{"key":"traffic","value_pct":49.6,"statement":"Share of all internet traffic in 2023 that came from bots, by one industry measurement","source":"Imperva (2024), 2024 Bad Bot Report"}],"ensemble":[{"key":"hc3","label":"Held-out part of HC3","generator":"ChatGPT","human_texts":11707,"machine_texts":5376,"accuracy_pct":96.5,"accuracy":0.965,"precision":0.952,"recall":0.935,"f1":0.944,"auc":0.994},{"key":"daigt","label":"DAIGT V2, withheld from all training","generator":"eight further generators","human_texts":27371,"machine_texts":17497,"accuracy_pct":77.2,"accuracy":0.772,"precision":0.717,"recall":0.687,"f1":0.702,"auc":0.808}],"families":[{"key":"f1","family":"Lexical diversity","reddit":"vocabulary diversity; unique words","twitter":"vocabulary diversity; unique words"},{"key":"f2","family":"Readability","reddit":"Flesch Reading Ease; Gunning Fog Index","twitter":"Flesch Reading Ease of English tweets; share of English tweets"},{"key":"f3","family":"Repetition","reddit":"repost percentage; repetition score","twitter":"repost percentage; repetition score"},{"key":"f4","family":"Volume and length","reddit":"total words; short comment rate; short comment percentage; number of posts; total activities","twitter":"total words; short tweet rate; short tweet percentage; status count; statuses per day"},{"key":"f5","family":"Topical breadth","reddit":"unique subreddits; top subreddit ratio","twitter":"unique hashtags; top hashtag ratio"},{"key":"f6","family":"Posting cadence","reddit":"posts under 60 s interval; intervals under 60 s","twitter":"none"},{"key":"f7","family":"Profile and network","reddit":"none among the leading 15","twitter":"followers; friends; listed count; followers-to-friends ratio; account age; verified; protected; has description; description length; has URL; has location; screen-name length; name length; share of digits in the screen name; default profile image"}],"flagged_tweets":[{"key":"bots","label":"Bots","scored_accounts":1014,"window_tweets":90143,"flagged_tweets":2317,"flagged_pct":2.57,"median_rho_pct":2.44,"accounts_without_flag":97,"accounts_without_flag_pct":9.6,"median_window":84},{"key":"humans","label":"Humans","scored_accounts":924,"window_tweets":124810,"flagged_tweets":890,"flagged_pct":0.71,"median_rho_pct":0.51,"accounts_without_flag":448,"accounts_without_flag_pct":48.5,"median_window":139}],"harvest":[{"key":"likely_bot","label":"Likely bot","side":"right","accounts":65,"bots":63,"humans":2},{"key":"likely_human","label":"Likely human","side":"left","accounts":65,"bots":10,"humans":55}],"learners":[{"key":"l1","learner":"Logistic regression (TF-IDF)","accuracy":0.9315,"precision":0.9192,"recall":0.8612,"f1":0.889,"auc":0.9753},{"key":"l2","learner":"MLP (TF-IDF)","accuracy":0.9481,"precision":0.9146,"recall":0.9244,"f1":0.9192,"auc":0.9851},{"key":"l3","learner":"MLP (sentence embeddings)","accuracy":0.9391,"precision":0.9105,"recall":0.8985,"f1":0.9045,"auc":0.9805},{"key":"l4","learner":"Unweighted average","accuracy":0.9636,"precision":0.9514,"recall":0.9336,"f1":0.9424,"auc":0.9906}],"models":[{"key":"rho","label":"Flagged share alone, ρ ≥ 1.25%","accuracy_pct":79.3,"accuracy":0.793,"precision":0.797,"recall":0.808,"specificity":0.776,"f1":0.802,"mcc":0.584,"auc":0.844,"bots_called_bot":760,"humans_called_bot":194},{"key":"text11","label":"Forest, 11 text attributes","accuracy_pct":89.0,"accuracy":0.89,"precision":0.87,"recall":0.927,"specificity":0.85,"f1":0.898,"mcc":0.781,"auc":0.963,"bots_called_bot":872,"humans_called_bot":130},{"key":"account17","label":"Forest, 17 account attributes","accuracy_pct":96.9,"accuracy":0.969,"precision":0.976,"recall":0.964,"specificity":0.975,"f1":0.97,"mcc":0.938,"auc":0.994,"bots_called_bot":907,"humans_called_bot":22},{"key":"all28","label":"OMNI-A forest, 28 attributes","accuracy_pct":97.7,"accuracy":0.977,"precision":0.982,"recall":0.974,"specificity":0.98,"f1":0.978,"mcc":0.955,"auc":0.997,"bots_called_bot":917,"humans_called_bot":17}],"noise":[{"key":"w0","draw":"0+0","bots_flipped":0,"humans_flipped":0,"labels_wrong_pct":0.0,"accuracy_mean_pct":97.6,"accuracy_p05_pct":97.2,"accuracy_p95_pct":97.8},{"key":"w5","draw":"4+3","bots_flipped":4,"humans_flipped":3,"labels_wrong_pct":5.4,"accuracy_mean_pct":97.6,"accuracy_p05_pct":96.7,"accuracy_p95_pct":98.2},{"key":"w10","draw":"7+6","bots_flipped":7,"humans_flipped":6,"labels_wrong_pct":10.0,"accuracy_mean_pct":97.1,"accuracy_p05_pct":95.5,"accuracy_p95_pct":98.1},{"key":"w15","draw":"11+9","bots_flipped":11,"humans_flipped":9,"labels_wrong_pct":15.4,"accuracy_mean_pct":96.0,"accuracy_p05_pct":92.9,"accuracy_p95_pct":97.7},{"key":"w20","draw":"15+11","bots_flipped":15,"humans_flipped":11,"labels_wrong_pct":20.0,"accuracy_mean_pct":94.7,"accuracy_p05_pct":91.4,"accuracy_p95_pct":97.0},{"key":"w24","draw":"18+14","bots_flipped":18,"humans_flipped":14,"labels_wrong_pct":24.6,"accuracy_mean_pct":92.2,"accuracy_p05_pct":87.8,"accuracy_p95_pct":95.9},{"key":"w30","draw":"22+17","bots_flipped":22,"humans_flipped":17,"labels_wrong_pct":30.0,"accuracy_mean_pct":87.4,"accuracy_p05_pct":81.7,"accuracy_p95_pct":92.3},{"key":"w35","draw":"26+20","bots_flipped":26,"humans_flipped":20,"labels_wrong_pct":35.4,"accuracy_mean_pct":80.4,"accuracy_p05_pct":74.3,"accuracy_p95_pct":86.1},{"key":"w40","draw":"29+23","bots_flipped":29,"humans_flipped":23,"labels_wrong_pct":40.0,"accuracy_mean_pct":72.4,"accuracy_p05_pct":65.0,"accuracy_p95_pct":78.8},{"key":"w45","draw":"33+26","bots_flipped":33,"humans_flipped":26,"labels_wrong_pct":45.4,"accuracy_mean_pct":60.5,"accuracy_p05_pct":52.8,"accuracy_p95_pct":68.0},{"key":"w49","draw":"36+28","bots_flipped":36,"humans_flipped":28,"labels_wrong_pct":49.2,"accuracy_mean_pct":52.6,"accuracy_p05_pct":45.0,"accuracy_p95_pct":59.9}],"published_auc":[{"key":"p1","method":"OMNI-A (1,808 held-out accounts)","source":"This paper","training":"No fox8-23 label in training","auc":0.9967,"auc_as_printed":"0.9967 [0.9944, 0.9984]","this_paper":true},{"key":"p2","method":"TRACE-Bot, hyperparameter study","source":"Wang et al. (2026)","training":"fox8-23 labels in training","auc":0.9966,"auc_as_printed":"0.9966","this_paper":false},{"key":"p4","method":"OMNI-A, whole release (2,279 accounts)","source":"This paper","training":"No fox8-23 label in training","auc":0.9888,"auc_as_printed":"0.989","this_paper":true},{"key":"p3","method":"TC (mBERT)","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.989,"auc_as_printed":"0.989 ± 0.002","this_paper":false},{"key":"p5","method":"TC (RoBERTa)","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.972,"auc_as_printed":"0.972 ± 0.004","this_paper":false},{"key":"p6","method":"POLAR (k = 1), logistic regression","source":"Bento et al. (2026)","training":"fox8-23 labels in training","auc":0.961,"auc_as_printed":"0.961 [0.952, 0.970]","this_paper":false},{"key":"p7","method":"TC (Gemma3)","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.941,"auc_as_printed":"0.941 ± 0.006","this_paper":false},{"key":"p8","method":"LFC","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.907,"auc_as_printed":"0.907 ± 0.007","this_paper":false},{"key":"p9","method":"OSM-Det","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.861,"auc_as_printed":"0.861 ± 0.008","this_paper":false},{"key":"p10","method":"GECScore","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.811,"auc_as_printed":"0.811 ± 0.009","this_paper":false},{"key":"p11","method":"MS-based TC","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.744,"auc_as_printed":"0.744 ± 0.011","this_paper":false},{"key":"p12","method":"Binoculars","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.688,"auc_as_printed":"0.688 ± 0.011","this_paper":false},{"key":"p13","method":"FastDetect","source":"Trokhymovych et al. (2026)","training":"No fox8-23 label in training","auc":0.672,"auc_as_printed":"0.672 ± 0.012","this_paper":false}],"reddit_calls":[{"key":"bot","label":"Called bot","side":"right","accounts":710,"bots":670,"humans":40},{"key":"human","label":"Called human","side":"left","accounts":393,"bots":33,"humans":360}],"reddit_features":[{"key":"r1","rank":1,"feature":"Vocabulary diversity","family":"Lexical diversity","importance":0.1573},{"key":"r2","rank":2,"feature":"Flesch Reading Ease","family":"Readability","importance":0.1019},{"key":"r3","rank":3,"feature":"Unique words","family":"Lexical diversity","importance":0.0855},{"key":"r4","rank":4,"feature":"Short comment rate","family":"Volume and length","importance":0.0809},{"key":"r5","rank":5,"feature":"Unique subreddits","family":"Topical breadth","importance":0.0747},{"key":"r6","rank":6,"feature":"Short comment percentage","family":"Volume and length","importance":0.0605},{"key":"r7","rank":7,"feature":"Top subreddit ratio","family":"Topical breadth","importance":0.0507},{"key":"r8","rank":8,"feature":"Repost percentage","family":"Repetition","importance":0.0503},{"key":"r9","rank":9,"feature":"Repetition score","family":"Repetition","importance":0.0412},{"key":"r10","rank":10,"feature":"Total words","family":"Volume and length","importance":0.0361},{"key":"r11","rank":11,"feature":"Gunning Fog Index","family":"Readability","importance":0.0359},{"key":"r12","rank":12,"feature":"Number of posts","family":"Volume and length","importance":0.0319},{"key":"r13","rank":13,"feature":"Posts under 60 s interval","family":"Posting cadence","importance":0.0281},{"key":"r14","rank":14,"feature":"Intervals under 60 s (%)","family":"Posting cadence","importance":0.0213},{"key":"r15","rank":15,"feature":"Total activities","family":"Volume and length","importance":0.0208}],"reddit_harvest":[{"key":"bot","label":"Suspected bot","limit":"ρ ≥ 15%","side":"right","accounts":62},{"key":"human","label":"Control","limit":"ρ ≤ 1%","side":"left","accounts":57}],"reddit_measures":[{"key":"omni","label":"OMNI-A","test_set":"1,103 held-out accounts: 703 B0tRank bots and 400 control accounts","accuracy":0.934,"precision":0.944,"recall":0.953,"f1":0.948,"f1_kind":"F1","macro_f1":0.928,"auc":0.963}],"releases":[{"key":"fox8-23","release":"fox8-23, held out","attributes":"account, text","bots":941,"humans":867,"auc":0.997,"low":0.994,"high":0.998,"fitted_here":true},{"key":"cresci-2017","release":"cresci-2017","attributes":"account","bots":5912,"humans":1083,"auc":0.883,"low":0.87,"high":0.895,"fitted_here":false},{"key":"botwiki-2019","release":"botwiki-2019","attributes":"account","bots":698,"humans":1987,"auc":0.878,"low":0.862,"high":0.891,"fitted_here":false},{"key":"midterm-2018","release":"midterm-2018","attributes":"account","bots":42446,"humans":8070,"auc":0.856,"low":0.849,"high":0.862,"fitted_here":false},{"key":"political-bots-2019","release":"political-bots-2019","attributes":"account","bots":62,"humans":1987,"auc":0.714,"low":0.66,"high":0.766,"fitted_here":false},{"key":"TwiBot-22","release":"TwiBot-22","attributes":"account, text","bots":5522,"humans":75303,"auc":0.699,"low":0.692,"high":0.707,"fitted_here":false},{"key":"cresci-rtbust-2019","release":"cresci-rtbust-2019","attributes":"account","bots":353,"humans":340,"auc":0.675,"low":0.636,"high":0.715,"fitted_here":false},{"key":"cresci-stock-2018","release":"cresci-stock-2018","attributes":"account","bots":7102,"humans":6174,"auc":0.606,"low":0.596,"high":0.617,"fitted_here":false},{"key":"TwiBot-20","release":"TwiBot-20","attributes":"account, text","bots":4388,"humans":4428,"auc":0.561,"low":0.55,"high":0.573,"fitted_here":false},{"key":"cresci-2015","release":"cresci-2015","attributes":"account, text","bots":559,"humans":1731,"auc":0.527,"low":0.503,"high":0.551,"fitted_here":false},{"key":"caverlee-2011","release":"caverlee-2011","attributes":"account, text","bots":13279,"humans":17162,"auc":0.524,"low":0.518,"high":0.531,"fitted_here":false},{"key":"gilani-2017","release":"gilani-2017","attributes":"account","bots":1071,"humans":1363,"auc":0.468,"low":0.446,"high":0.489,"fitted_here":false}],"rule":[{"key":"likely_bot","label":"Likely bot","limit":"ρ ≥ 4.0%","accounts":205,"bots":195,"humans":10},{"key":"no_label","label":"No label","limit":"0 < ρ < 4.0%","accounts":1188,"bots":722,"humans":466},{"key":"likely_human","label":"Likely human","limit":"ρ = 0","accounts":545,"bots":97,"humans":448}],"rule_held_out":[{"key":"agrees","label":"Rule label agrees with the release","accounts":525,"correct":515,"correct_pct":98.1,"low_pct":96.5,"high_pct":99.0},{"key":"differs","label":"Rule label differs from the release","accounts":95,"correct":94,"correct_pct":98.9,"low_pct":94.3,"high_pct":99.8},{"key":"none","label":"No rule label","accounts":1188,"correct":1158,"correct_pct":97.5,"low_pct":96.4,"high_pct":98.2}],"sources":[{"key":"fox8","label":"fox8","release_label":"bot","accounts":941,"correct":917,"correct_pct":97.4,"low_pct":96.2,"high_pct":98.3},{"key":"botometer-feedback","label":"botometer-feedback","release_label":"human","accounts":193,"correct":188,"correct_pct":97.4,"low_pct":94.1,"high_pct":98.9},{"key":"gilani-17","label":"gilani-17","release_label":"human","accounts":231,"correct":231,"correct_pct":100.0,"low_pct":98.4,"high_pct":100.0},{"key":"midterm-2018","label":"midterm-2018","release_label":"human","accounts":234,"correct":225,"correct_pct":96.2,"low_pct":92.9,"high_pct":98.0},{"key":"varol-icwsm","label":"varol-icwsm","release_label":"human","accounts":209,"correct":206,"correct_pct":98.6,"low_pct":95.9,"high_pct":99.5}],"steps":[{"key":"s1","step":1,"name":"Text ensemble","acts_on":"texts","transfer":"identical on both platforms","reddit":"Trained once on HC3: 58,546 human and 26,903 ChatGPT answers","twitter":"The ensemble trained for Reddit, without retraining"},{"key":"s2","step":2,"name":"Flagged share ρ","acts_on":"texts","transfer":"identical on both platforms","reddit":"Every comment; accounts with at least 50 comments","twitter":"The newest 200 original tweets; at least 50 scorable tweets"},{"key":"s3","step":3,"name":"Derived labels","acts_on":"accounts","transfer":"limits calibrated on each platform","reddit":"ρ ≥ 15%: suspected bot · ρ ≤ 1%: control","twitter":"ρ ≥ 4.0%: likely bot · ρ = 0: likely human"},{"key":"s4","step":4,"name":"Behavioral attributes","acts_on":"accounts","transfer":"uses the fields of the platform","reddit":"26 behavioral features in six families","twitter":"11 text attributes and 17 account attributes"},{"key":"s5","step":5,"name":"Behavioral forest","acts_on":"accounts","transfer":"fitted to the population","reddit":"300 trees; 119 accounts with derived labels","twitter":"200 trees, balanced class weights; 130 accounts with derived labels"}],"study":[{"key":"all","release_accounts":2279,"release_bots":1140,"release_humans":1139,"release_tweets":368028,"scored_accounts":1938,"scored_bots":1014,"scored_humans":924,"unscored_accounts":341,"unscored_bots":126,"unscored_humans":215,"highest_flagged_share_pct":12.1,"rule_labeled":750,"rule_unlabeled":1188,"rule_labels_agree_pct":85.7,"harvest_accounts":130,"harvest_labels_agree":118,"harvest_labels_agree_pct":90.8,"harvest_labels_wrong_pct":9.2,"rule_error_bots_pct":13.7,"rule_error_humans_pct":3.5,"held_out_accounts":1808,"held_out_bots":941,"held_out_humans":867,"accuracy_pct":97.7,"accuracy_low_pct":96.9,"accuracy_high_pct":98.3,"auc":0.997,"auc_low":0.994,"auc_high":0.998,"bots_correct_pct":97.4,"cv_call_equals_derived_label":116,"cv_call_correct_against_release":128,"cv_correct_pct":98.5,"seeds_accuracy_min_pct":97.5,"seeds_accuracy_max_pct":98.0,"trees":200,"attributes":28,"account_attributes":17,"text_attributes":11,"account_importance_pct":67.8,"text_importance_pct":32.2,"median_flagged_tweets_of_a_bot":2,"median_window_of_a_bot":84,"forest_release_labels_accuracy_pct":97.57,"forest_rule_labels_accuracy_pct":97.73,"flips_mean_accuracy_pct":96.9,"flips_p05_pct":94.8,"flips_p95_pct":98.0,"random_harvests":200,"random_harvests_median_accuracy_pct":96.7,"random_harvests_at_90_or_more":197,"split_runs":20,"split_runs_choosing_4":13,"split_gain_points":0.9,"split_gain_low":0.5,"split_gain_high":1.4,"unscored_accuracy_pct":72.1,"whole_release_accuracy_pct":93.9,"whole_release_auc":0.989,"first_calibration_humans_called_bot":53,"first_calibration_humans":858,"other_releases_mean_auc":0.644,"other_releases_in_mean":9,"median_statuses_per_day_likely_bots":0.03,"median_statuses_per_day_likely_humans":3.5,"median_followers_likely_bots":61,"median_followers_likely_humans":873,"reddit_training_accounts":119,"reddit_trees":300,"reddit_features":26,"reddit_test_accounts":1103,"reddit_test_bots":703,"reddit_test_controls":400,"reddit_subreddits":76,"reddit_cv_recall":0.903,"reddit_cv_auc":0.957,"reddit_bots_correct_pct":95.3,"hc3_human_answers":58546,"hc3_chatgpt_answers":26903}],"aims":[{"key":"language","part":"Language","words":"transformer-based language modeling","purpose":"to detect AI-generated content","steps":"Steps 1 and 2: text ensemble and flagged share"},{"key":"labels","part":"Supervision","words":"without relying on externally labeled bot account datasets","purpose":"labels derived from the flagged share","steps":"Step 3: derived labels"},{"key":"behavior","part":"Behavior","words":"behavioral feature engineering","purpose":"to detect social bots","steps":"Steps 4 and 5: attributes and forest"},{"key":"platforms","part":"Platforms","words":"dynamic, platform neutral","purpose":"the same five steps on a second platform","steps":"Part 3: Reddit · Part 4: Twitter (X)"}]};
/* A stand-in for the runtime of the dashboard in which the story was first built: the tables are part of this file,
   and every drawing is registered by name and drawn again when the page changes width. */
const dash = (() => {
  const calcs = {}, draws = {}, onData = [], cache = {};
  const run = (name) => {
    const fn = draws[name]; if (!fn) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
      if (el.closest('[hidden]')) return;
      if (typeof fn === 'function') fn(el);
      else { if (!el.__made) { el.replaceChildren(); el.__made = fn.mount(el) || {}; } fn.update(el, el.__made); }
    });
  };
  const api = {
    data(id) {
      if (Object.prototype.hasOwnProperty.call(DATA, id)) return {status: 'ok', data: DATA[id]};
      if (id in calcs) {
        const ins = calcs[id].inputs.map((i) => api.data(i));
        if (!ins.every((x) => x.status === 'ok')) return {status: 'error', data: null};
        if (!(id in cache)) cache[id] = calcs[id].fn(...ins.map((x) => x.data));
        return {status: 'ok', data: cache[id]};
      }
      return {status: 'missing', data: []};
    },
    calc(id, def) { calcs[id] = def; },
    onData(fn) { onData.push(fn); },
    draw(name, fn) { if (fn === undefined) run(name); else draws[name] = fn; },
    setLink() {},
    start() {
      const all = () => { onData.forEach((f) => f()); Object.keys(draws).forEach(run); };
      all();
      let width = window.innerWidth, t = 0;
      window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (window.innerWidth !== width) { width = window.innerWidth; all(); } }, 160); });
    },
  };
  return api;
})();
/* OMNI-A scroll story: one pinned graphic that changes with the chapters, and one drawing per chapter for narrow pages and print. */
const fmtInt = d3.format(','), fx = (n) => d3.format('.' + n + 'f');
const F = {int: (v) => fmtInt(+v), pct0: (v) => fx(0)(+v) + '%', pct1: (v) => (+v === 100 ? '100%' : fx(1)(+v) + '%'), pct2: (v) => fx(2)(+v) + '%',
  f1: (v) => fx(1)(+v), f2: (v) => fx(2)(+v), f3: (v) => fx(3)(+v), f4: (v) => fx(4)(+v), text: (v) => String(v)};
const status = (id) => dash.data(id).status, rows = (id) => dash.data(id).data, row = (id, key) => rows(id).find((r) => r.key === key);
const BAD = ['error', 'missing'], PI = Math.PI;
/* the colors of the graphic are the story's own night palette (index.html); bot and human keep one hue each */
const HUMAN = 'var(--sg-human)', BOT = 'var(--sg-bot)', NONE = 'var(--sg-none)', FOREST = 'var(--sg-forest)', AMID = 'var(--sg-am)', CORE = 'var(--sg-core)';
const INK = 'var(--color-fg)', MUTED = 'var(--color-fg-muted)', PANEL = 'var(--color-panel)';
const MOTION = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

/* ---- values worked out from the tables ---- */
dash.calc('band_shares', {
  inputs: ['bands'], title: 'Bots and humans by band of the flagged share',
  description: 'Bots and humans of each band as a percentage of the accounts of the band.',
  fn: (bands) => bands.map((band) => ({key: band.key, band: band.band, accounts: +band.accounts,
    bots_pct: Math.round(1000 * band.bots / band.accounts) / 10, humans_pct: Math.round(1000 * band.humans / band.accounts) / 10})),
});
dash.calc('calls_differ', {
  inputs: ['calls'], title: 'Calls that differ from the label of the release',
  description: 'Bots called human plus humans called bot, among the held-out Twitter accounts.',
  fn: (calls) => +calls.find((call) => call.key === 'human').bots + +calls.find((call) => call.key === 'bot').humans,
});
dash.calc('human_sources_range', {
  inputs: ['sources'], title: 'Lowest and highest share of correct calls among the human source collections',
  description: 'The human source collections with the lowest and the highest share of correct calls.',
  fn: (sources) => {
    const humans = sources.filter((source) => source.release_label === 'human').sort((a, b) => a.correct_pct - b.correct_pct);
    return humans.length ? [{key: 'lowest', label: humans[0].label, correct_pct: +humans[0].correct_pct},
      {key: 'highest', label: humans[humans.length - 1].label, correct_pct: +humans[humans.length - 1].correct_pct}] : [];
  },
});
dash.calc('other_releases_range', {
  inputs: ['releases'], title: 'Lowest and highest AUC-ROC of the fitted forest on the other releases',
  description: 'The releases, other than the release on which the forest was fitted, with the lowest and the highest AUC-ROC.',
  fn: (releases) => {
    const others = releases.filter((release) => !release.fitted_here).sort((a, b) => a.auc - b.auc);
    return others.length ? [{key: 'lowest', release: others[0].release, auc: +others[0].auc},
      {key: 'highest', release: others[others.length - 1].release, auc: +others[others.length - 1].auc}] : [];
  },
});

/* ---- helpers ---- */
const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
function tooltip(box) {
  const tip = make('div', 'st-tip'); tip.hidden = true; box.appendChild(tip);
  return {
    show(event, lines) {
      tip.replaceChildren(...lines.map((line) => make('div', '', line))); tip.hidden = false;
      const b = box.getBoundingClientRect(), x = event.clientX - b.left, y = event.clientY - b.top, w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(2, Math.min(b.width - w - 2, x + 14)) + 'px';
      tip.style.top = Math.max(2, Math.min(b.height - h - 2, y - h - 12 < 2 ? y + 18 : y - h - 12)) + 'px';
    },
    hide() { tip.hidden = true; },
  };
}
const hover = (node, tip, lines) => { node.addEventListener('pointermove', (e) => tip.show(e, lines)); node.addEventListener('pointerleave', () => tip.hide()); };
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(list, random) { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; }
function ringPlaces(n, radii, a0, a1) {                 // n places on rings, in proportion to the radius of each ring
  const total = d3.sum(radii), raw = radii.map((r) => n * r / total), count = raw.map(Math.floor);
  d3.range(radii.length).sort((i, j) => (raw[j] - count[j]) - (raw[i] - count[i])).slice(0, n - d3.sum(count)).forEach((i) => { count[i] += 1; });
  const places = [];
  radii.forEach((r, k) => { for (let j = 0; j < count[k]; j++) places.push([r, a0 + (a1 - a0) * (j + 0.5) / count[k]]); });
  return places;
}
const STEPS = d3.range(0, 1.0001, 1 / 12);
const sample = (list, n) => list.filter((x, j) => j % Math.max(1, Math.ceil(list.length / n)) === 0);

/* a panel of the graphic for a chart that is not made of dots */
function panel(el, state) { el.replaceChildren(); const p = make('div', 'st-panel' + (state.fresh && MOTION ? ' is-fresh' : '')); el.appendChild(p); state.kind = 'panel'; return p; }

/* rows of one bar, or of one dot with its interval, on a shared scale */
function barRows(parent, items, o) {
  const min = o.min || 0, max = o.max == null ? 1 : o.max, cols = o.cols || 'minmax(92px, 36%) minmax(40px, 1fr) minmax(42px, auto)';
  const pos = (v) => Math.max(0, Math.min(100, 100 * (v - min) / (max - min)));
  const grid = make('div', 'st-rows' + (o.tight ? ' st-tight' : '')); grid.style.gridTemplateColumns = cols;
  (o.head || []).forEach((h, i) => grid.appendChild(make('span', 'st-head' + (i > 1 ? ' st-val' : ''), h)));
  items.forEach((it, i) => {
    const label = make('span', '', it.label); if (it.sub) label.appendChild(make('span', 'st-sub', it.sub));
    const track = make('span', 'st-track' + (o.dots ? '' : ' st-rail'));
    if (o.ref != null) { const ref = make('span', 'st-ref'); ref.style.left = pos(o.ref) + '%'; track.appendChild(ref); }
    if (o.dots) {
      if (it.lo != null) { const iv = make('span', 'st-iv'); iv.style.left = pos(it.lo) + '%'; iv.style.width = Math.max(0.6, pos(it.hi) - pos(it.lo)) + '%'; iv.style.setProperty('--i', i); track.appendChild(iv); }
      const pt = make('span', 'st-pt' + (it.open ? ' st-open' : '') + (it.soft ? ' st-soft' : '')); pt.style.left = pos(it.value) + '%'; pt.style.setProperty('--i', i); track.appendChild(pt);
    } else {
      const bar = make('span', 'st-bar ' + (it.open ? 'st-open' : it.color === MUTED ? 'st-soft' : 'st-focal')); bar.style.width = pos(it.value) + '%'; bar.style.setProperty('--i', i);
      track.appendChild(bar);
    }
    if (o.tip && it.tip) hover(track, o.tip, it.tip);
    grid.append(label, track, make('span', 'st-val', it.text));
    (it.extra || []).forEach((x) => grid.appendChild(make('span', 'st-val', x)));
  });
  parent.appendChild(grid);
  if (o.ticks) {
    const t = make('div', 'st-rows'); t.style.gridTemplateColumns = cols; const tk = make('div', 'st-ticks');
    o.ticks.forEach((s) => tk.appendChild(make('span', '', s))); t.append(make('span'), tk, make('span')); (o.head || []).slice(3).forEach(() => t.appendChild(make('span'))); parent.appendChild(t);
  }
}

/* axes of a line chart, drawn in pixels of the panel */
function frame(parent, o) {
  const w = Math.max(240, parent.clientWidth), h = o.h || Math.round(Math.min(460, Math.max(220, w * 0.66))), m = {l: 44, r: 18, t: 16, b: 44};
  const svg = d3.select(parent).append('svg').attr('class', 'st-svg').attr('viewBox', `0 0 ${w} ${h}`).attr('role', 'img').attr('aria-label', o.label).style('height', 'auto');
  const x = d3.scaleLinear(o.x, [m.l, w - m.r]), y = d3.scaleLinear(o.y, [h - m.b, m.t]);
  const g = svg.append('g');
  o.yt.forEach((t) => {
    g.append('line').attr('x1', m.l).attr('x2', w - m.r).attr('y1', y(t)).attr('y2', y(t)).style('stroke', 'var(--cds-chart-grid, var(--color-border-line))');
    g.append('text').attr('class', 'st-t-muted').attr('x', m.l - 6).attr('y', y(t)).attr('text-anchor', 'end').attr('dominant-baseline', 'central').style('font-size', '12px').text(o.yf(t));
  });
  o.xt.forEach((t) => g.append('text').attr('class', 'st-t-muted').attr('x', x(t)).attr('y', h - m.b + 22).attr('text-anchor', 'middle').style('font-size', '12px').text(o.xf(t)));
  g.append('text').attr('class', 'st-t-muted').attr('x', (m.l + w - m.r) / 2).attr('y', h - 4).attr('text-anchor', 'middle').style('font-size', '12px').text(o.xl);
  return {svg, x, y, w, h, m};
}

/* ---- scenes that are not made of dots ---- */
function drawContext(el, arg, state) {
  const r = row('context', arg), p = panel(el, state), split = make('div', 'st-split'), waffle = make('div', 'st-waffle'), n = Math.round(+r.value_pct);
  for (let i = 0; i < 100; i++) { const s = make('span', i < n ? (arg === 'traffic' ? 'is-bot' : 'is-lit') : ''); s.style.setProperty('--i', i); waffle.appendChild(s); }
  const side = make('div'); side.style.flex = '1 1 180px';
  side.append(make('div', 'st-big st-reveal', +r.value_pct % 1 ? F.pct1(r.value_pct) : F.pct0(r.value_pct)), make('div', '', r.statement), make('div', 'st-cap', r.source));
  split.append(waffle, side); p.appendChild(split);
  waffle.setAttribute('role', 'img'); waffle.setAttribute('aria-label', n + ' of 100 dots are filled');
}
function drawAim(el, arg, state) {                  // the aim of the praxis, part by part, with the steps that carry each part
  const p = panel(el, state), grid = make('div', 'st-aims');
  const icon = (key) => {
    const svg = d3.create('svg').attr('class', 'st-aim-ic').attr('viewBox', '0 0 32 32').attr('aria-hidden', 'true');
    const line = (x1, y1, x2, y2, c, w) => svg.append('line').attr('x1', x1).attr('y1', y1).attr('x2', x2).attr('y2', y2).style('stroke', c).style('stroke-width', w || 2.4).style('stroke-linecap', 'round');
    if (key === 'language') { line(4, 8, 28, 8, MUTED); line(4, 16, 17, 16, MUTED); line(19, 16, 28, 16, BOT, 3); line(4, 24, 22, 24, MUTED); }
    else if (key === 'labels') {
      svg.append('path').attr('d', 'M5 7h13l9 9-9 9H5z').style('fill', 'none').style('stroke', AMID).style('stroke-width', 2.2).style('stroke-linejoin', 'round');
      svg.append('circle').attr('cx', 10).attr('cy', 16).attr('r', 2).style('fill', AMID); line(4, 28, 28, 4, INK, 2.2);
    } else if (key === 'behavior') { [[5, 20], [11, 13], [17, 17], [23, 7]].forEach(([x, y], i) => svg.append('rect').attr('x', x).attr('y', y).attr('width', 4.5).attr('height', 27 - y).attr('rx', 1.5).style('fill', i === 3 ? FOREST : MUTED)); }
    else { svg.append('circle').attr('cx', 12).attr('cy', 16).attr('r', 8).style('fill', 'none').style('stroke', HUMAN).style('stroke-width', 2.4); svg.append('circle').attr('cx', 20).attr('cy', 16).attr('r', 8).style('fill', 'none').style('stroke', BOT).style('stroke-width', 2.4); }
    return svg.node();
  };
  rows('aims').forEach((x, i) => {
    const card = make('div', 'st-aim'), head = make('div', 'st-aim-h'); card.style.setProperty('--i', i);
    head.append(icon(x.key), make('span', 'st-card-h', x.part));
    card.append(head, make('div', 'st-aim-words', '“' + x.words + '”'), make('div', 'st-cap', x.purpose), make('div', 'st-aim-steps', x.steps));
    grid.appendChild(card);
  });
  p.append(make('div', 'st-cap st-aim-top', 'The aim of the praxis, in the words of its thesis statement'), grid);
}
function drawPipeline(el, arg, state) {
  const k = +arg || 0, steps = rows('steps').slice().sort((a, b) => a.step - b.step), p = panel(el, state), pipe = make('div', 'st-pipe');
  steps.forEach((s) => {
    const box = make('div', 'st-step' + (k ? (+s.step === k ? ' is-on' : ' is-off') : ''));
    box.append(make('span', 'st-step-n', String(s.step)), make('span', 'st-step-name', s.name), make('span', 'st-cap', k ? 'acts on ' + s.acts_on : s.transfer));
    box.style.setProperty('--i', +s.step - 1); pipe.appendChild(box);
  });
  p.appendChild(pipe);
  if (!k && steps.length && pipe.firstElementChild.offsetTop === pipe.lastElementChild.offsetTop) {      // the steps stand in one row: say what each run of steps acts on
    const runs = []; steps.forEach((x) => { const last = runs[runs.length - 1]; if (last && last.on === x.acts_on) last.n += 1; else runs.push({on: x.acts_on, n: 1}); });
    const braces = make('div', 'st-braces'); braces.style.gridTemplateColumns = 'repeat(' + steps.length + ', minmax(0, 1fr))';
    runs.forEach((run, i) => { const b = make('span', 'st-brace', 'acts on ' + run.on); b.style.gridColumn = 'span ' + run.n; b.style.setProperty('--i', 5 + i); braces.appendChild(b); });
    p.appendChild(braces);
  }
  const s = steps.find((x) => +x.step === k);
  if (!s) return;
  const cards = make('div', 'st-cards');
  [['Reddit', s.reddit], ['Twitter', s.twitter]].forEach(([name, text], i) => { const c = make('div', 'st-card'); c.style.setProperty('--i', 3 + i); c.append(make('div', 'st-card-h', name), make('div', '', text)); cards.appendChild(c); });
  const chips = make('div', 'st-chips'), keyChip = make('span', 'st-chip is-key', 'Between the platforms: ' + s.transfer); keyChip.style.setProperty('--i', 5); chips.appendChild(keyChip);
  p.append(cards, chips);
  const study = rows('study')[0] || {};
  if (k === 1) {
    const c = make('div', 'st-chips'); rows('learners').forEach((l, i, all) => c.appendChild(make('span', 'st-chip' + (i === all.length - 1 ? ' is-key' : ''), l.learner))); p.appendChild(c);
  } else if (k === 2) {
    const win = make('div', 'st-win'), n = +study.median_window_of_a_bot, f = +study.median_flagged_tweets_of_a_bot, lit = d3.range(f).map((i) => Math.floor((i + 0.37) * n / f + 3 * i) % n);
    for (let i = 0; i < n; i++) { const d = make('span', lit.includes(i) ? 'is-bot' : ''); d.style.setProperty('--i', i); win.appendChild(d); }
    win.setAttribute('role', 'img'); win.setAttribute('aria-label', f + ' of ' + n + ' tweets are flagged');
    p.append(win, make('div', 'st-cap', F.int(f) + ' flagged tweets in a window of ' + F.int(n) + ' tweets (medians of the bots)'));
  } else if (k === 3) {
    const zone = make('div', 'st-zone'), order = {likely_human: 0, no_label: 1, likely_bot: 2};
    rows('rule').slice().sort((a, b) => order[a.key] - order[b.key]).forEach((r) => {
      const z = make('span', '', r.label); z.appendChild(make('span', 'st-sub', 'Twitter: ' + r.limit));
      z.style.borderTop = '4px solid ' + (r.key === 'likely_bot' ? BOT : r.key === 'likely_human' ? HUMAN : NONE); zone.appendChild(z);
    });
    p.appendChild(zone);
  } else if (k === 4) {
    const c = make('div', 'st-chips'); rows('families').forEach((f) => c.appendChild(make('span', 'st-chip', f.family))); p.appendChild(c);
  } else if (k === 5) {                                  // the schematic of a random forest: three trees, the probability they give, the call of the forest
    const leafSets = [[1, 1, 0, 1, 0, 0, 1, 0], [1, 0, 1, 1, 0, 1, 0, 0], [0, 1, 1, 1, 1, 0, 0, 0]], hot = [1, 3, 6], live = MOTION && !state.still, trees = make('div', 'st-rf-trees');
    const at = (level, i) => [(i + 0.5) * 124 / 2 ** level, 10 + level * 31];
    leafSets.forEach((leaves, t) => {
      const svg = d3.select(trees).append('svg').attr('class', 'st-svg st-tree').attr('viewBox', '0 0 124 114').attr('aria-hidden', 'true'), path = d3.range(4).map((level) => hot[t] >> (3 - level));
      d3.range(3).forEach((level) => d3.range(2 ** level).forEach((i) => [0, 1].forEach((side) => {
        const a = at(level, i), b = at(level + 1, 2 * i + side);
        svg.append('line').attr('class', 'st-fade').style('--i', 2 * level + t).attr('x1', a[0]).attr('y1', a[1]).attr('x2', b[0]).attr('y2', b[1]).style('stroke', FOREST).style('stroke-width', 1.5).style('stroke-opacity', 0.8);
      })));
      const d = 'M' + path.map((i, level) => at(level, i).join(',')).join('L');
      svg.append('path').attr('d', d).attr('pathLength', 1).attr('class', 'st-draw st-glowline').style('fill', 'none').style('stroke', INK).style('stroke-width', 2.3).style('stroke-linecap', 'round').style('stroke-linejoin', 'round');
      if (live) svg.append('path').attr('d', d).attr('pathLength', 1).attr('class', 'st-fx st-run').style('animation-delay', 1.6 + 0.7 * t + 's');
      d3.range(3).forEach((level) => d3.range(2 ** level).forEach((i) => {
        const c = at(level, i), on = path[level] === i;
        svg.append('circle').attr('class', 'st-fade').style('--i', 2 * level + t).attr('cx', c[0]).attr('cy', c[1]).attr('r', 3.9).style('fill', on ? INK : CORE).style('stroke', on ? INK : FOREST).style('stroke-width', 1.4);
      }));
      leaves.forEach((bot, i) => {
        const c = at(3, i), on = i === hot[t], color = bot ? BOT : HUMAN;
        if (on) svg.append('rect').attr('class', 'st-leaf-halo').attr('x', c[0] - 7.5).attr('y', c[1] - 7.5).attr('width', 15).attr('height', 15).attr('rx', 4).style('fill', color).style('animation-delay', 1.6 + 0.7 * t + 's');
        svg.append('rect').attr('class', 'st-fade').style('--i', 6 + t).attr('x', c[0] - 4.5).attr('y', c[1] - 4.5).attr('width', 9).attr('height', 9).attr('rx', 2.2).style('fill', color).style('stroke', on ? INK : 'none').style('stroke-width', 1.3);
      });
    });
    const share = hot.filter((leaf, t) => leafSets[t][leaf]).length / hot.length, n = +study.trees;            // the drawn trees whose highlighted leaf is a bot leaf
    const left = make('div', 'st-rf-left'), flow = make('div', 'st-rf-flow'), track = make('span', 'st-track st-rail'), bar = make('span', 'st-bar st-rf-prob'), call = make('div', 'st-rf-call'), rf = make('div', 'st-rf');
    bar.style.width = (100 * share).toFixed(1) + '%'; bar.style.setProperty('--i', 14); track.appendChild(bar);
    [['st-c-bot', 'bot'], ['st-c-human', 'human']].forEach(([cls, name], i) => { if (i) call.appendChild(make('span', 'st-cap', 'or')); call.append(make('span', 'st-dot ' + cls), make('b', '', name)); });
    left.append(trees, make('div', 'st-cap', 'Each tree splits on attributes'));
    flow.append(make('div', 'st-cap', 'Probability of the class bot'), track, make('div', 'st-rf-down'), make('div', 'st-cap', 'Call of the forest'), call);
    rf.append(left, make('div', 'st-rf-link'), flow); rf.setAttribute('role', 'img');
    rf.setAttribute('aria-label', 'Schematic of a random forest: three decision trees that split on attributes, each with a highlighted path to a leaf of the class bot or human; the trees give the probability of the class bot, and the forest calls bot or human');
    p.appendChild(rf); rf.classList.toggle('is-stacked', flow.offsetTop > left.offsetTop + 4);          // on a narrow figure the flow stands below the trees, and the arrow points down
    p.appendChild(make('div', 'st-cap', 'Schematic with three trees. The forests have ' + F.int(n) + ' trees on Twitter and ' + F.int(study.reddit_trees) + ' on Reddit.'));
  }
}
function drawEnsemble(el, arg, state) {
  const p = panel(el, state), tip = tooltip(el), items = [];
  rows('ensemble').forEach((r) => {
    items.push({label: r.label, sub: 'accuracy', value: +r.accuracy, text: F.f3(r.accuracy), color: INK, tip: [r.label, 'Accuracy ' + F.f3(r.accuracy), F.int(r.human_texts) + ' human and ' + F.int(r.machine_texts) + ' machine-generated texts']});
    items.push({label: '', sub: 'AUC-ROC', value: +r.auc, text: F.f3(r.auc), color: MUTED, tip: [r.label, 'AUC-ROC ' + F.f3(r.auc), 'Recall of the machine class ' + F.f3(r.recall)]});
  });
  barRows(p, items, {max: 1, ticks: ['0', '0.5', '1'], tip});
  const ls = rows('learners');
  barRows(p, ls.map((l, i) => ({label: l.learner, value: +l.accuracy, text: F.f4(l.accuracy), soft: i < ls.length - 1, tip: [l.learner, 'Accuracy ' + F.f4(l.accuracy) + ' · AUC-ROC ' + F.f4(l.auc), 'Precision ' + F.f4(l.precision) + ' · recall ' + F.f4(l.recall) + ' · F1 ' + F.f4(l.f1)]})),
    {dots: true, min: 0.9, max: 1, ticks: ['0.90', 'accuracy at the selection stage', '1.00'], tight: true, tip});
}
function drawCalibration(el, arg, state) {
  const p = panel(el, state), all = rows('calibration'), pts = all.filter((r) => r.harvest_accuracy_pct != null), s3 = pts.filter((r) => +r.stage === 3), s1 = all.find((r) => +r.stage === 1), ad = pts.find((r) => r.adopted);
  if (s1) p.appendChild(make('div', 'st-cap', 'Stage 1, the limits of the Reddit study (' + s1.pair + '): ' + F.int(s1.bot_side_accounts) + ' accounts on the bot side'));
  const c = frame(p, {x: [1, 4.75], y: [78, 100], xt: pts.map((r) => +r.bot_side_limit_pct), yt: [80, 85, 90, 95, 100], xf: (t) => (t * 100 % 50 ? t : t.toFixed(1)) + '%', yf: (t) => t + '%', xl: 'bot-side limit on the flagged share', label: 'Calibration of the bot-side limit: ' + pts.map((r) => r.pair + ', ' + F.pct1(r.bots_pct) + ' bots on the bot side, accuracy ' + F.pct1(r.harvest_accuracy_pct)).join('; ')});
  if (ad) c.svg.insert('rect', ':first-child').attr('x', c.x(+ad.bot_side_limit_pct) - 16).attr('width', 32).attr('y', c.m.t).attr('height', c.h - c.m.t - c.m.b).attr('rx', 8).style('fill', AMID).style('opacity', 0.16);
  const line = (f) => d3.line().x((r) => c.x(+r.bot_side_limit_pct)).y((r) => c.y(+r[f]))(s3);
  [['bots_pct', MUTED, true, 'bots among the accounts on the bot side'], ['harvest_accuracy_pct', AMID, false, 'accuracy of the OMNI-A harvest on unseen accounts']].forEach(([f, color, open, name], i) => {
    c.svg.append('path').attr('d', line(f)).attr('pathLength', 1).attr('class', open ? 'st-draw' : 'st-draw st-glowline').style('fill', 'none').style('stroke', color).style('stroke-width', open ? 2 : 2.6).style('stroke-linecap', 'round').style('stroke-linejoin', 'round');
    c.svg.append('g').selectAll('circle').data(pts).join('circle').attr('class', 'st-fade').style('--i', (r, j) => j).attr('cx', (r) => c.x(+r.bot_side_limit_pct)).attr('cy', (r) => c.y(+r[f])).attr('r', 5).style('fill', open ? PANEL : INK).style('stroke', color).style('stroke-width', 2);
    c.svg.append('g').selectAll('text').data(pts).join('text').attr('class', 'st-fade').style('--i', (r, j) => j).attr('x', (r) => c.x(+r.bot_side_limit_pct)).attr('y', (r) => c.y(+r[f]) + (open ? 20 : -11)).attr('text-anchor', 'middle').classed('st-t-muted', open).style('font-size', '11px').text((r) => F.f1(r[f]));
    const key = make('div', 'st-cap'); const dot = make('span', 'st-dot'); dot.style.display = 'inline-block'; dot.style.marginRight = '6px'; dot.style.border = '2px solid ' + color; dot.style.background = open ? PANEL : INK; dot.style.boxSizing = 'border-box';
    key.append(dot, name + (i === 1 && ad ? '; shaded: the adopted pair, ' + ad.pair : '')); p.appendChild(key);
  });
}
function drawLadder(el, arg, state) {
  const p = panel(el, state), tip = tooltip(el);
  barRows(p, rows('models').map((r) => ({label: r.label, value: +r.accuracy_pct, text: F.pct1(r.accuracy_pct), extra: [F.f3(r.auc)], color: r.key === 'all28' ? INK : MUTED,
    tip: [r.label, 'Accuracy ' + F.pct1(r.accuracy_pct) + ' · AUC-ROC ' + F.f3(r.auc), 'Precision ' + F.f3(r.precision) + ' · recall ' + F.f3(r.recall), F.int(r.bots_called_bot) + ' bots and ' + F.int(r.humans_called_bot) + ' humans called bot']})),
    {max: 100, head: ['Call “bot” made by', 'Accuracy, 0 to 100%', 'Accuracy', 'AUC-ROC'], cols: 'minmax(96px, 36%) minmax(40px, 1fr) 54px 60px', tip});
}
function drawAttributes(el, arg, state) {
  const p = panel(el, state), tip = tooltip(el);
  barRows(p, rows('attributes').slice().sort((a, b) => a.rank - b.rank).map((r) => ({label: r.rank + '  ' + r.attribute, value: +r.importance, text: F.f3(r.importance), open: r.set !== 'account', color: INK, tip: [r.attribute, r.set_label + ', rank ' + r.rank, 'Gini importance ' + F.f4(r.importance)]})),
    {max: 0.2, tight: true, cols: 'minmax(120px, 44%) minmax(40px, 1fr) 40px', tip});
}
function drawNoise(el, arg, state) {
  const p = panel(el, state), ns = rows('noise').slice().sort((a, b) => a.labels_wrong_pct - b.labels_wrong_pct), study = rows('study')[0] || {};
  const c = frame(p, {x: [0, 50], y: [40, 100], xt: [0, 10, 20, 30, 40, 50], yt: [40, 50, 60, 70, 80, 90, 100], xf: (t) => t + '%', yf: (t) => t + '%', xl: 'share of wrong labels among the training labels', label: 'Accuracy on unseen accounts by the share of wrong training labels: ' + ns.map((r) => F.pct1(r.labels_wrong_pct) + ' wrong, mean accuracy ' + F.pct1(r.accuracy_mean_pct)).join('; ')});
  c.svg.append('path').attr('d', d3.area().x((r) => c.x(+r.labels_wrong_pct)).y0((r) => c.y(+r.accuracy_p05_pct)).y1((r) => c.y(+r.accuracy_p95_pct))(ns)).attr('class', 'st-fade').style('--i', 6).style('fill', AMID).style('fill-opacity', 0.2);
  c.svg.append('path').attr('d', d3.line().x((r) => c.x(+r.labels_wrong_pct)).y((r) => c.y(+r.accuracy_mean_pct))(ns)).attr('pathLength', 1).attr('class', 'st-draw st-glowline').style('fill', 'none').style('stroke', AMID).style('stroke-width', 2.6).style('stroke-linecap', 'round').style('stroke-linejoin', 'round');
  c.svg.append('g').selectAll('circle').data(ns).join('circle').attr('cx', (r) => c.x(+r.labels_wrong_pct)).attr('cy', (r) => c.y(+r.accuracy_mean_pct)).attr('r', 3.5).attr('class', 'st-fade').style('--i', (r, j) => j).style('fill', INK);
  const hx = c.x(+study.harvest_labels_wrong_pct), hy = c.y(+study.accuracy_pct);
  c.svg.append('line').attr('x1', hx).attr('x2', hx).attr('y1', c.y(40)).attr('y2', hy).style('stroke', MUTED).style('stroke-dasharray', '4 4');
  if (state.fresh && MOTION && !state.still) c.svg.append('circle').attr('class', 'st-fx st-pulse').attr('cx', hx).attr('cy', hy).attr('r', 9).style('fill', 'none').style('stroke', AMID).style('stroke-width', 2);
  c.svg.append('circle').attr('class', 'st-glowline').attr('cx', hx).attr('cy', hy).attr('r', 7.5).style('fill', INK).style('stroke', AMID).style('stroke-width', 3);
  p.appendChild(make('div', 'st-cap', 'Line: mean accuracy on the held-out accounts over the draws of a level. Band: 5th to 95th percentile. Large dot: the OMNI-A harvest, ' + F.pct1(study.harvest_labels_wrong_pct) + ' wrong labels and ' + F.pct1(study.accuracy_pct) + ' accuracy.'));
}
function drawPublished(el, arg, state) {
  const p = panel(el, state), tip = tooltip(el);
  barRows(p, rows('published_auc').slice().sort((a, b) => Math.round(b.auc * 1000) - Math.round(a.auc * 1000)).map((r) => ({label: r.method, sub: r.source, value: +r.auc, text: String(r.auc_as_printed).split(' ')[0], soft: !r.this_paper, open: r.training !== 'No fox8-23 label in training', tip: [r.method, r.source + ': ' + r.auc_as_printed, r.training]})),
    {dots: true, min: 0.6, max: 1, ticks: ['0.6', '0.8', '1.0'], tight: true, cols: 'minmax(120px, 46%) minmax(40px, 1fr) 46px', tip});
}
function drawReleases(el, arg, state) {
  const p = panel(el, state), tip = tooltip(el);
  barRows(p, rows('releases').slice().sort((a, b) => b.auc - a.auc).map((r) => ({label: r.release, sub: F.int(r.bots) + ' bots · ' + F.int(r.humans) + ' humans', value: +r.auc, lo: +r.low, hi: +r.high, text: F.f3(r.auc), soft: !r.fitted_here,
    tip: [r.release, 'AUC-ROC ' + F.f3(r.auc) + ' (95% interval ' + F.f3(r.low) + ' to ' + F.f3(r.high) + ')', 'Attributes: ' + r.attributes]})),
    {dots: true, min: 0.4, max: 1, ref: 0.5, ticks: ['0.4', '0.7', '1.0'], tight: true, cols: 'minmax(120px, 44%) minmax(40px, 1fr) 44px', tip});
  p.appendChild(make('div', 'st-cap', 'AUC-ROC with 95% intervals. Dashed line: 0.5, the value of a ranking at chance.'));
}
function drawSummary(el, arg, state) {
  const p = panel(el, state), s = rows('study')[0] || {}, om = row('reddit_measures', 'omni') || {}, tiles = make('div', 'st-tiles');
  [[F.f3(om.auc), 'AUC-ROC on Reddit', F.int(s.reddit_training_accounts) + ' training accounts with derived labels, ' + F.int(s.reddit_test_accounts) + ' held-out accounts'],
    [F.f3(s.auc), 'AUC-ROC on Twitter', F.int(s.harvest_accounts) + ' training accounts with derived labels, ' + F.int(s.held_out_accounts) + ' held-out accounts'],
    [F.pct1(s.accuracy_pct), 'accuracy on Twitter', F.pct1(s.harvest_labels_agree_pct) + ' of the training labels agree with the release']].forEach(([big, name, sub]) => {
    const t = make('div', 'st-tile'); t.style.setProperty('--i', tiles.childElementCount);
    t.append(make('b', '', big), make('div', '', name), make('div', 'st-cap', sub)); tiles.appendChild(t);
  });
  p.appendChild(tiles);
  const pipe = make('div', 'st-pipe');
  rows('steps').slice().sort((a, b) => a.step - b.step).forEach((x) => { const box = make('div', 'st-step'); box.style.setProperty('--i', 2 + +x.step); box.append(make('span', 'st-step-n', String(x.step)), make('span', 'st-step-name', x.name), make('span', 'st-cap', x.transfer)); pipe.appendChild(box); });
  p.appendChild(pipe);
}

/* ---- scenes made of dots: one dot is one account ---- */
const VB = '-520 -489 1040 978', RC = 100, ORB = [[150, 163, 176], [212, 225, 238, 251], [287, 300, 313, 326], [362, 375, 388], [424, 437, 450]], T_R = [150, 169], W_R = d3.range(13).map((j) => 282.5 + 12.5 * j), SPAN = 150 * PI / 180;
function twitterPop() {                                  // dots that match the counts of every table of the Twitter study
  const s = rows('study')[0], bands = rows('bands').slice().sort((a, b) => a.orbit - b.orbit), random = seeded(7), pop = [], last = bands.length - 1;
  bands.forEach((b, k) => { for (let i = 0; i < +b.bots; i++) pop.push({bot: 1, scored: 1, band: k}); for (let i = 0; i < +b.humans; i++) pop.push({bot: 0, scored: 1, band: k}); });
  for (let i = 0; i < +s.unscored_bots; i++) pop.push({bot: 1, scored: 0, band: -1});
  for (let i = 0; i < +s.unscored_humans; i++) pop.push({bot: 0, scored: 0, band: -1});
  const take = (list, n, tag) => shuffle(list, random).slice(0, n).forEach((d) => { d.harvest = tag; });
  const hb = row('harvest', 'likely_bot'), hh = row('harvest', 'likely_human'), cb = row('calls', 'bot'), ch = row('calls', 'human'), src = rows('sources');
  take(pop.filter((d) => d.band === 0 && d.bot), +hb.bots, 'bot'); take(pop.filter((d) => d.band === 0 && !d.bot), +hb.humans, 'bot');
  take(pop.filter((d) => d.band === last && d.bot), +hh.bots, 'human'); take(pop.filter((d) => d.band === last && !d.bot), +hh.humans, 'human');
  const held = pop.filter((d) => d.scored && !d.harvest), bots = shuffle(held.filter((d) => d.bot), random), hums = shuffle(held.filter((d) => !d.bot), random);
  bots.forEach((d, i) => { d.call = i < +ch.bots ? 'human' : 'bot'; d.src = (src.find((x) => x.release_label === 'bot') || {}).key; });
  hums.forEach((d, i) => { d.call = i < +cb.humans ? 'bot' : 'human'; });
  const wrong = hums.filter((d) => d.call === 'bot'), right = hums.filter((d) => d.call === 'human'); let iw = 0, ir = 0;
  src.filter((x) => x.release_label === 'human').forEach((x) => {
    for (let i = 0; i < +x.accounts - +x.correct && iw < wrong.length; i++) wrong[iw++].src = x.key;
    for (let i = 0; i < +x.correct && ir < right.length; i++) right[ir++].src = x.key;
  });
  return pop;
}
function redditPop() {
  const pop = [];
  rows('reddit_harvest').forEach((h) => { for (let i = 0; i < +h.accounts; i++) pop.push({bot: null, scored: 1, harvest: h.key}); });
  rows('reddit_calls').forEach((c) => { for (let i = 0; i < +c.bots; i++) pop.push({bot: 1, scored: 1, call: c.key}); for (let i = 0; i < +c.humans; i++) pop.push({bot: 0, scored: 1, call: c.key}); });
  return pop;
}
const fillOf = (d, grey) => (grey ? 'none' : d.bot === 1 ? 'bot' : d.bot === 0 ? 'human' : 'none');   // the name of a color of the canvas
function crowd(pop, mode) {
  const n = pop.length, perm = shuffle(d3.range(n), seeded(11));
  return pop.map((d, i) => { const q = perm[i], rad = 452 * Math.sqrt((q + 0.5) / n), a = q * 2.39996;
    return {x: rad * Math.cos(a), y: rad * Math.sin(a), r: 4.1, fill: fillOf(d, mode === 'crowd-grey'), o: mode === 'scored' && !d.scored ? 0.3 : mode === 'gone' ? 0 : 1}; });
}
function coreGlyph(g, trees, live) {
  if (live) g.append('circle').attr('class', 'st-fx st-pulse').attr('r', RC).style('fill', 'none').style('stroke', AMID).style('stroke-width', 2);
  g.append('circle').attr('class', 'st-glowline').attr('r', RC).style('fill', CORE).style('stroke', AMID).style('stroke-width', 2.4);
  if (trees) g.append('g').selectAll('circle').data(d3.range(trees)).join('circle').attr('cx', (i) => 74 * Math.sqrt((i + 0.5) / trees) * Math.cos(i * 2.39996)).attr('cy', (i) => 74 * Math.sqrt((i + 0.5) / trees) * Math.sin(i * 2.39996)).attr('r', trees > 250 ? 2.6 : 3.1).style('fill', FOREST);
  else {
    [-34, 0, 34].forEach((dy) => { g.append('line').attr('x1', -52).attr('y1', dy).attr('x2', 6).attr('y2', 0).style('stroke', MUTED).style('stroke-width', 1.6); g.append('circle').attr('cx', -52).attr('cy', dy).attr('r', 8).style('fill', CORE).style('stroke', MUTED).style('stroke-width', 1.6); });
    g.append('circle').attr('cx', 18).attr('r', 20).style('fill', CORE).style('stroke', INK).style('stroke-width', 1.8);
    g.append('line').attr('x1', 38).attr('x2', 56).style('stroke', MUTED).style('stroke-width', 1.6); g.append('circle').attr('cx', 66).attr('r', 8).style('fill', BOT);
  }
}
function orbits(pop, ctx, mode) {
  const bands = rows('bands').slice().sort((a, b) => a.orbit - b.orbit), nodes = crowd(pop, 'gone'), endBand = ORB.length - 1;
  ORB.forEach((radii, k) => {
    const idx = shuffle(d3.range(pop.length).filter((i) => pop[i].band === k), seeded(31 + k)), mid = (radii[0] + radii[radii.length - 1]) / 2;
    const gap = ctx.named && bands[k] ? (String(bands[k].band).length * ctx.fs * 0.3 + ctx.fs * 1.1) / mid : 0;
    ringPlaces(idx.length, radii, -PI / 2 + gap, 1.5 * PI - gap).forEach(([r, a], j) => {
      const d = pop[idx[j]], on = mode === 'rule' ? k === 0 || k === endBand : mode === 'harvest' ? !!d.harvest : true;
      nodes[idx[j]] = {x: r * Math.cos(a), y: r * Math.sin(a), r: mode === 'harvest' && d.harvest ? 5 : 4.1, fill: fillOf(d), o: on ? 1 : mode === 'rule' ? 0.2 : 0.12, ra: [r, a], band: k, bot: d.bot,
        ring: mode === 'harvest' && !!d.harvest && (d.harvest === 'bot') !== (d.bot === 1)};
    });
  });
  const spiral = (n) => STEPS.map((t) => { const rr = n.ra[0] + (RC + 2 - n.ra[0]) * t, aa = n.ra[1] + 0.8 * Math.pow(t, 1.4); return [rr * Math.cos(aa), rr * Math.sin(aa)]; });
  const decor = (over, extra) => {
    if (mode !== 'harvest') [[0, 'human'], [1, 'bot']].forEach(([cls, color]) => ORB.slice(0, endBand).forEach((radii, k) => {
      const mine = nodes.filter((n) => n.band === k && n.bot === cls);
      if (!mine.length) return;
      extra.links.push({lines: mine.map(spiral), color, width: [1.1, 0.9, 0.75, 0.65][k], alpha: mode === 'rule' && k ? 0.05 : [0.42, 0.28, 0.19, 0.15][k]});
      if (k < (mode === 'rule' ? 1 : 2)) sample(mine, cls ? 14 : 5).forEach((n) => extra.sparks.push({pts: spiral(n), color: color + 'Hi', dur: 3.4 + k}));
    }));
    if (ctx.named) bands.slice(0, ORB.length).forEach((b, k) => {
      const mid = (ORB[k][0] + ORB[k][ORB[k].length - 1]) / 2, text = mode === 'orbits' ? b.band : b.band + (k === 0 || k === endBand ? ' · ' + String(b.rule_label).toLowerCase() : ''), w = text.length * ctx.fs * 0.56 + ctx.fs * 1.3;
      if (mode !== 'orbits' && k && k !== endBand) return;
      over.append('rect').attr('x', -w / 2).attr('y', -mid - ctx.fs * 0.85).attr('width', w).attr('height', ctx.fs * 1.7).attr('rx', ctx.fs * 0.85).style('fill', 'var(--sg-pill)').style('stroke', 'var(--color-border-line)').style('stroke-width', 1 / ctx.scale);
      over.append('text').attr('y', -mid).attr('text-anchor', 'middle').attr('dominant-baseline', 'central').style('font-size', ctx.fs + 'px').text(text);
    });
    coreGlyph(over.append('g'), 0, ctx.live);
  };
  return {nodes, decor, label: 'Scored accounts on the orbits of the flagged share: ' + bands.map((b) => b.band + ', ' + F.int(b.accounts) + ' accounts with ' + F.int(b.bots) + ' bots').join('; ')};
}
function wings(pop, ctx) {
  const reddit = ctx.key === 'reddit', nodes = reddit ? pop.map(() => null) : crowd(pop, 'gone'), random = seeded(23), links = [], spokes = [];
  const group = (pick, radii, inner) => {
    const sides = ['human', 'bot'].map((tag) => d3.range(pop.length).filter((i) => pick(pop[i]) === tag)), most = Math.max(1, d3.max(sides, (s) => s.length));
    sides.forEach((idx, si) => {
      const axis = si ? 0 : PI, span = SPAN * Math.max(0.45, idx.length / most), places = ringPlaces(idx.length, radii, axis - span / 2, axis + span / 2), odd = (d) => d.bot !== null && (si === 1) !== (d.bot === 1);
      let best = null, bestGap = -1; const far = 1.9 * (radii[1] - radii[0]);
      for (let tries = 0; tries < 400 && bestGap <= far; tries++) {            // ringed dots keep apart
        shuffle(idx, random); let gap = Infinity; const q = [];
        idx.forEach((i, j) => { if (odd(pop[i])) q.push(places[j]); });
        q.forEach((p, a) => q.forEach((o, b) => { if (b > a) gap = Math.min(gap, Math.hypot(p[0] * Math.cos(p[1]) - o[0] * Math.cos(o[1]), p[0] * Math.sin(p[1]) - o[0] * Math.sin(o[1]))); }));
        if (gap > bestGap) { bestGap = gap; best = idx.slice(); }
      }
      (best || idx).forEach((i, j) => {
        const [r, a] = places[j], d = pop[i];
        nodes[i] = {x: r * Math.cos(a), y: r * Math.sin(a), r: inner ? 4.5 : 3.9, fill: fillOf(d), o: 1, ring: odd(d)};
        (inner ? spokes : links).push({r, a, axis, side: si});
      });
    });
  };
  group((d) => d.harvest, T_R, true); group((d) => (d.harvest ? null : d.call), W_R, false);
  const calls = rows(reddit ? 'reddit_calls' : 'calls'), study = rows('study')[0] || {};
  const fan = (l) => STEPS.map((t) => { const rr = RC + 2 + (l.r - RC - 2) * t, aa = l.axis + (l.a - l.axis) * (0.24 + 0.76 * Math.pow(t, 1.5)); return [rr * Math.cos(aa), rr * Math.sin(aa)]; });
  const decor = (over, extra) => {
    [[0, 'human'], [1, 'bot']].forEach(([si, color]) => {
      const mine = links.filter((l) => l.side === si);
      extra.links.push({lines: mine.map(fan), color, width: 0.7, alpha: 0.22});
      sample(mine, 22).forEach((l) => extra.sparks.push({pts: fan(l), color: color + 'Hi', dur: 2.8}));
    });
    extra.links.push({lines: spokes.map((l) => [[(RC + 2) * Math.cos(l.a), (RC + 2) * Math.sin(l.a)], [l.r * Math.cos(l.a), l.r * Math.sin(l.a)]]), color: 'muted', width: 1, alpha: 0.6});
    const core = over.append('g'); coreGlyph(core, +(reddit ? study.reddit_trees : study.trees) || 200, ctx.live);
    core.append('circle').attr('cx', -RC).attr('r', 9).style('fill', HUMAN).style('stroke', PANEL).style('stroke-width', 2); core.append('circle').attr('cx', RC).attr('r', 9).style('fill', BOT).style('stroke', PANEL).style('stroke-width', 2);
    if (ctx.named) calls.forEach((c) => {
      const left = c.side === 'left', x = left ? -500 : 500;
      over.append('text').attr('x', x).attr('y', -462 + ctx.fs).attr('text-anchor', left ? 'start' : 'end').style('font-size', ctx.fs * 1.15 + 'px').style('font-weight', 500).text(c.label);
      over.append('text').attr('class', 'st-t-muted').attr('x', x).attr('y', -462 + ctx.fs * 2.5).attr('text-anchor', left ? 'start' : 'end').style('font-size', ctx.fs + 'px').text(F.int(c.accounts) + ' accounts');
    });
  };
  return {nodes: nodes.map((n) => n || {x: 0, y: 0, r: 0, fill: 'none', o: 0}), decor, label: 'Accounts around the forest: ' + calls.map((c) => c.label + ', ' + F.int(c.accounts) + ' accounts with ' + F.int(c.bots) + ' bots and ' + F.int(c.humans) + ' humans or controls').join('; ')};
}
function clusters(pop, ctx) {
  const src = rows('sources'), nodes = crowd(pop, 'gone'), c = 7.5, humans = src.filter((s) => s.release_label === 'human'), spots = [[-378, -125], [-142, -125], [-378, 125], [-142, 125]], labels = [];
  const put = (s, cx, cy) => {
    const idx = shuffle(d3.range(pop.length).filter((i) => pop[i].src === s.key && !pop[i].harvest), seeded(47)), rad = c * Math.sqrt(idx.length || 1);
    idx.forEach((i, j) => { const r = c * Math.sqrt(j + 0.5), a = j * 2.39996, d = pop[i]; nodes[i] = {x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), r: 3.6, fill: fillOf(d), o: 1, ring: (d.call === 'bot') !== (d.bot === 1)}; });
    labels.push({s, cx, y: cy < 0 || s.release_label === 'bot' ? cy - rad - ctx.fs * 1.9 : cy + rad + ctx.fs * 1.3});
  };
  src.filter((s) => s.release_label === 'bot').forEach((s) => put(s, 250, 0)); humans.slice(0, 4).forEach((s, i) => put(s, spots[i][0], spots[i][1]));
  const decor = (over) => labels.forEach(({s, cx, y}) => {
    over.append('text').attr('x', cx).attr('y', y).attr('text-anchor', 'middle').style('font-size', ctx.fs * 1.1 + 'px').style('font-weight', 500).text(ctx.named ? s.label + ' · ' + F.pct1(s.correct_pct) : F.pct1(s.correct_pct));
    if (ctx.named) over.append('text').attr('class', 'st-t-muted').attr('x', cx).attr('y', y + ctx.fs * 1.25).attr('text-anchor', 'middle').style('font-size', ctx.fs * 0.92 + 'px').text(F.int(s.correct) + ' of ' + F.int(s.accounts) + ' correct');
  });
  return {nodes, decor, label: 'Held-out accounts by source collection: ' + src.map((s) => s.label + ', ' + F.pct1(s.correct_pct) + ' correct').join('; ')};
}
const LAYOUT = {
  'crowd-grey': (pop) => ({nodes: crowd(pop, 'crowd-grey'), decor: () => {}, label: F.int(pop.length) + ' accounts, one dot each'}),
  crowd: (pop) => ({nodes: crowd(pop, 'crowd'), decor: () => {}, label: F.int(pop.length) + ' accounts by the label of the release'}),
  scored: (pop) => ({nodes: crowd(pop, 'scored'), decor: () => {}, label: F.int(pop.filter((d) => d.scored).length) + ' scored accounts among ' + F.int(pop.length)}),
  orbits: (pop, ctx) => orbits(pop, ctx, 'orbits'), rule: (pop, ctx) => orbits(pop, ctx, 'rule'), harvest: (pop, ctx) => orbits(pop, ctx, 'harvest'),
  wings: wings, reddit: wings, sources: clusters,
};
/* The dots are drawn on a canvas, so that 2,279 dots, their glow and their links move at the pace of the screen: one soft sprite per color, added up for the glow.
   The colors repeat the --sg-* values of index.html, because a canvas cannot read a style sheet; the print palette is used while the page prints. */
const PAL = {
  night: {bot: '#f55a36', human: '#2a8ff0', none: '#8e8e98', muted: '#aab3d8', ink: '#f3f5ff', botHi: '#ffb38a', humanHi: '#8fd8ff', glow: 0.34},
  print: {bot: '#d94a1c', human: '#1f6fd1', none: '#8a8a8a', muted: '#5c5c5c', ink: '#1a1a1a', botHi: '#d94a1c', humanHi: '#1f6fd1', glow: 0},
};
const SPRITES = {};
function sprite(kind, hex) {                              // a disc, or a soft halo, of one color
  const id = kind + hex; if (SPRITES[id]) return SPRITES[id];
  const n = kind === 'halo' ? 64 : 40, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d'), rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(','), mid = n / 2;
  if (kind === 'halo') {
    const grad = g.createRadialGradient(mid, mid, 0, mid, mid, mid); grad.addColorStop(0, 'rgba(' + rgb + ',1)'); grad.addColorStop(0.32, 'rgba(' + rgb + ',0.42)'); grad.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = grad; g.fillRect(0, 0, n, n);
  } else { g.fillStyle = hex; g.beginPath(); g.arc(mid, mid, mid - 1, 0, 2 * PI); g.fill(); }
  return (SPRITES[id] = c);
}
const layerOf = (D) => { const c = document.createElement('canvas'); c.width = D.W; c.height = D.H; return c; };
const view = (g, D) => g.setTransform(D.k, 0, 0, D.k, D.W / 2, D.H / 2);       // the units of the labels above: their center is the center of the canvas
function drawLinks(g, links, pal) {
  links.forEach((link) => {
    g.beginPath();
    link.lines.forEach((pts) => { g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); });
    g.globalAlpha = link.alpha; g.strokeStyle = pal[link.color]; g.lineWidth = link.width; g.stroke();
  });
  g.globalAlpha = 1;
}
function drawNodes(g, nodes, pal, ringAlpha) {
  const shown = nodes.filter((n) => n.o > 0.02 && n.r > 0.2);
  if (pal.glow) {
    g.globalCompositeOperation = 'lighter';
    shown.forEach((n) => { const h = n.r * 3.3; g.globalAlpha = n.o * pal.glow; g.drawImage(sprite('halo', pal[n.c]), n.x - h, n.y - h, 2 * h, 2 * h); });
    g.globalCompositeOperation = 'source-over';
  }
  shown.forEach((n) => { g.globalAlpha = n.o; g.drawImage(sprite('disc', pal[n.c]), n.x - n.r, n.y - n.r, 2 * n.r, 2 * n.r); });
  if (ringAlpha > 0) {
    g.globalAlpha = ringAlpha; g.strokeStyle = pal.ink; g.lineWidth = 1.3;
    shown.forEach((n) => { if (n.ring) { g.beginPath(); g.arc(n.x, n.y, n.r + 2.7, 0, 2 * PI); g.stroke(); } });
  }
  g.globalAlpha = 1;
}
const copyNode = (n) => ({x: n.x, y: n.y, r: n.r, o: n.o, c: n.c, ring: n.ring});
function tick(D, now) {                                   // one picture of the canvas; it asks for the next one only while something moves
  D.raf = 0; if (!D.cv.isConnected || D.cv.offsetParent === null) return;      // a canvas that left the page, or is not shown, stops; the next drawing starts it again
  const moving = now < D.t0 + D.T + D.wave, fade = Math.max(0, Math.min(1, (now - D.fade0) / 600)), g = D.g, again = () => { D.raf = requestAnimationFrame((t) => tick(D, t)); };
  if (!moving && fade >= 1 && D.rest && now - D.last < 30) { again(); return; }          // at rest, 30 pictures a second are enough
  const dt = D.last ? Math.min(100, now - D.last) : 0; D.last = now;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, D.W, D.H);
  if (moving || fade < 1) {
    D.to.forEach((to, i) => {
      const a = D.from[i], c = D.cur[i], k = moving ? D.ease(Math.max(0, Math.min(1, (now - D.t0 - D.wave * D.far[i]) / D.T))) : 1;
      c.x = a.x + (to.x - a.x) * k; c.y = a.y + (to.y - a.y) * k; c.r = a.r + (to.r - a.r) * k; c.o = a.o + (to.o - a.o) * k; c.c = k > 0.5 ? to.c : a.c; c.ring = to.ring;
    });
    if (D.links.length && fade > 0) {
      if (!D.linkLayer) { D.linkLayer = layerOf(D); const lg = D.linkLayer.getContext('2d'); view(lg, D); drawLinks(lg, D.links, D.pal); }
      g.globalAlpha = fade; g.drawImage(D.linkLayer, 0, 0); g.globalAlpha = 1;
    }
    view(g, D); drawNodes(g, D.cur, D.pal, fade);
  } else {
    if (!D.rest) {                                         // the resting picture is drawn once and then only copied
      D.cur = D.to.map(copyNode); D.rest = layerOf(D); const rg = D.rest.getContext('2d');
      if (D.linkLayer) rg.drawImage(D.linkLayer, 0, 0); else if (D.links.length) { view(rg, D); drawLinks(rg, D.links, D.pal); }
      view(rg, D); drawNodes(rg, D.cur, D.pal, 1); D.linkLayer = null; D.rest0 = now;
    }
    if (D.spin) D.theta += dt * 2 * PI / 320000;           // a crowd turns once in 320 seconds
    if (D.theta) { g.translate(D.W / 2, D.H / 2); g.rotate(D.theta); g.drawImage(D.rest, -D.W / 2, -D.H / 2); } else g.drawImage(D.rest, 0, 0);
    if (D.sparks.length) {                                 // points of light that travel along some of the links
      view(g, D); g.globalCompositeOperation = 'lighter'; const up = Math.min(1, (now - D.rest0) / 800);
      D.sparks.forEach((s) => {
        const u = (now / 1000 / s.dur + s.phase) % 1, f = u * (s.pts.length - 1), i = Math.min(s.pts.length - 2, Math.floor(f)), q = f - i;
        const x = s.pts[i][0] + (s.pts[i + 1][0] - s.pts[i][0]) * q, y = s.pts[i][1] + (s.pts[i + 1][1] - s.pts[i][1]) * q;
        g.globalAlpha = (u < 0.12 ? u / 0.12 : u > 0.8 ? (1 - u) / 0.2 : 1) * up; g.drawImage(sprite('halo', D.pal[s.color]), x - 8, y - 8, 16, 16);
      });
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    }
  }
  if (moving || fade < 1 || (D.live && (D.sparks.length || D.spin))) again();
}
function drawDots(el, arg, state) {
  const key = arg === 'reddit' ? 'reddit' : 'twitter', pop = key === 'reddit' ? redditPop() : twitterPop();
  const scale = Math.max(0.2, el.clientWidth / 1000), ctx = {scale, fs: 12 / scale, named: el.clientWidth >= 540, key, live: MOTION && !state.still && !printing}, lay = LAYOUT[arg](pop, ctx);
  let box = !state.still && state.kind === 'dots:' + key ? el.querySelector(':scope > .st-dotbox') : null; const keep = !!box;
  if (!box) {                                              // a canvas for dots, links and sparks, and above it the labels and the glyph of the center
    el.replaceChildren(); box = make('div', 'st-dotbox'); box.setAttribute('role', 'img'); box.appendChild(make('canvas', 'st-cv'));
    d3.select(box).append('svg').attr('class', 'st-svg st-over').attr('viewBox', VB).attr('aria-hidden', 'true'); el.appendChild(box); state.dots = null;
  }
  box.setAttribute('aria-label', lay.label); state.kind = 'dots:' + key;
  const cv = box.querySelector('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.max(2, Math.round(box.clientWidth * dpr)), H = Math.max(2, Math.round(box.clientHeight * dpr));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const D = state.dots || (state.dots = {cur: null, theta: 0, raf: 0}), extra = {links: [], sparks: []}, over = d3.select(box).select('svg');
  over.selectAll('*').interrupt().remove(); const labels = over.append('g'); lay.decor(labels, extra);
  const target = lay.nodes.map((n) => ({x: n.x, y: n.y, r: n.r, o: n.o, c: n.fill, ring: !!n.ring}));
  const move = keep && ctx.live && state.fresh && !!D.cur && D.cur.length === target.length, intro = !keep && ctx.live && state.fresh;
  const T = move ? 1150 : intro ? 950 : 0, wave = move ? 380 : intro ? 480 : 0, now = performance.now();
  if (move) { const cs = Math.cos(D.theta), sn = Math.sin(D.theta); D.from = D.cur.map((n) => Object.assign(copyNode(n), {x: n.x * cs - n.y * sn, y: n.x * sn + n.y * cs})); }      // the turn of a crowd is kept in the places the dots leave
  else if (intro) D.from = target.map((n) => Object.assign(copyNode(n), {x: n.x * 0.3, y: n.y * 0.3, r: 0, o: 0}));
  else D.from = target;
  if (D.raf) cancelAnimationFrame(D.raf);
  Object.assign(D, {cv, g: cv.getContext('2d'), W, H, k: Math.min(W / 1040, H / 978), pal: printing ? PAL.print : PAL.night, live: ctx.live, theta: keep && !move ? D.theta : 0, to: target, cur: D.from.map(copyNode), t0: now, T, wave,
    ease: move ? d3.easeCubicInOut : d3.easeCubicOut, far: target.map((n) => Math.min(1, Math.hypot(n.x, n.y) / 470)), links: extra.links, sparks: ctx.live ? extra.sparks.map((s, j) => Object.assign({phase: (j * 0.618) % 1}, s)) : [],
    spin: ctx.live && (arg === 'crowd-grey' || arg === 'crowd' || arg === 'scored'), fade0: T ? now + T * 0.8 + wave * 0.5 : now - 1e6, rest: null, linkLayer: null, last: 0, raf: 0});
  if (T) labels.style('opacity', 0).transition().delay(T * 0.8 + wave * 0.5).duration(600).style('opacity', 1);
  tick(D, now);
}

/* ---- the scenes, by the name that a chapter gives ---- */
const TW = ['study', 'bands', 'harvest', 'calls', 'sources'];
const SCENES = {
  dots: {src: (arg) => (arg === 'reddit' ? ['reddit_harvest', 'reddit_calls', 'study'] : TW), draw: drawDots},
  context: {src: () => ['context'], draw: drawContext}, aim: {src: () => ['aims'], draw: drawAim},
  pipeline: {src: () => ['steps', 'study', 'rule', 'families', 'learners'], draw: drawPipeline}, ensemble: {src: () => ['ensemble', 'learners'], draw: drawEnsemble},
  calibration: {src: () => ['calibration'], draw: drawCalibration}, ladder: {src: () => ['models'], draw: drawLadder}, attributes: {src: () => ['attributes'], draw: drawAttributes},
  noise: {src: () => ['noise', 'study'], draw: drawNoise}, published: {src: () => ['published_auc'], draw: drawPublished}, releases: {src: () => ['releases'], draw: drawReleases},
  summary: {src: () => ['study', 'reddit_measures', 'steps'], draw: drawSummary},
};
function render(el, scene, arg, state) {
  const def = SCENES[scene]; if (!def) return;
  const ids = def.src(arg);
  if (ids.some((id) => status(id) === 'loading')) return;
  el.classList.remove('dash-skeleton');
  if (!ids.every((id) => status(id) === 'ok')) { el.replaceChildren('—'); state.kind = null; state.shown = null; return; }
  const key = scene + ':' + arg; state.fresh = state.still ? !!state.first : state.shown !== key;
  def.draw(el, arg, state); state.shown = key; return true;
}

/* ---- the chapters and the pinned graphic ---- */
function fitPanel(el) {                                   // a chart taller than the pinned graphic is drawn smaller until it fits
  const p = el.querySelector(':scope > .st-panel'); if (!p) return;
  const kids = Array.from(p.children); kids.forEach((k) => { k.style.zoom = ''; });
  let z = 1;
  for (let k = 0; k < 5 && p.scrollHeight - p.clientHeight > 1 && z > 0.55; k++) {
    z = Math.max(0.55, z * (p.clientHeight - 6) / p.scrollHeight);
    kids.forEach((c) => { c.style.zoom = z.toFixed(3); });
  }
}
const chapters = Array.from(document.querySelectorAll('.st-ch'));
let active = 0, printing = false;
function arrange() {                                      // a wide page pins one graphic; a narrow page and print draw one per chapter
  document.querySelectorAll('#scrolly').forEach((scrolly) => {
    const narrow = printing || scrolly.clientWidth < 880;
    scrolly.classList.toggle('is-narrow', narrow);
    scrolly.querySelectorAll('#stage-col').forEach((n) => { n.hidden = narrow; });
    scrolly.querySelectorAll('.st-fig').forEach((n) => { n.hidden = !narrow; });
  });
}
function notes() {
  const ch = chapters[active], def = ch && SCENES[ch.dataset.scene], ids = def ? def.src(ch.dataset.arg || '') : [];
  document.querySelectorAll('#stage-fail').forEach((n) => { n.hidden = !ids.some((id) => BAD.includes(status(id))); });
  document.querySelectorAll('.st-fail[data-fail]').forEach((n) => { n.hidden = !n.dataset.fail.split(' ').some((id) => id && BAD.includes(status(id))); });
}
dash.onData(() => { arrange(); notes(); });
function activate(i) {
  if (i < 0 || i === active) return;
  active = i; chapters.forEach((c, k) => c.classList.toggle('is-active', k === i));
  notes(); progress(); seenAt(i); dash.draw('stage');
  if (chapters[i].id) dash.setLink(chapters[i].id);
}
function seenAt(i) { [chapters[i], chapters[i + 1]].forEach((c) => { if (c) c.querySelectorAll('.st-fig').forEach((f) => f.classList.add('is-seen')); }); }      // the figure of the chapter being read is never left unseen
function progress() { document.querySelectorAll('.st-progress').forEach((n) => n.style.setProperty('--p', chapters.length > 1 ? active / (chapters.length - 1) : 1)); }
chapters.forEach((c, k) => c.classList.toggle('is-active', k === 0));
progress(); seenAt(0);
const figs = Array.from(document.querySelectorAll('.st-fig'));           // a figure of a narrow page comes in when it is first seen
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-seen'); seen.unobserve(e.target); } }); }, {root: document, rootMargin: '0px 0px -8% 0px', threshold: 0.05});
  figs.forEach((f) => seen.observe(f));
} else figs.forEach((f) => f.classList.add('is-seen'));
if ('IntersectionObserver' in window) {
  const watch = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) activate(chapters.indexOf(e.target)); }); }, {root: document, rootMargin: '-46% 0px -46% 0px', threshold: 0});
  chapters.forEach((c) => watch.observe(c));
}
window.addEventListener('beforeprint', () => { printing = true; arrange(); figs.forEach((f) => f.classList.add('is-seen')); document.querySelectorAll('#story details:not([open])').forEach((d) => { d.open = true; d.classList.add('st-opened'); }); dash.draw('fig'); });
window.addEventListener('afterprint', () => { printing = false; document.querySelectorAll('#story details.st-opened').forEach((d) => { d.open = false; d.classList.remove('st-opened'); }); arrange(); dash.draw('stage'); dash.draw('fig'); });
if (location.hash.length > 1) { const target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target && target.classList.contains('st-ch')) target.scrollIntoView(); }

dash.draw('stage', {
  mount: () => ({kind: null, shown: null}),
  update: (el, state) => { const ch = chapters[active]; if (ch) { render(el, ch.dataset.scene, ch.dataset.arg || '', state); fitPanel(el); } },
});
const drawnOnce = new WeakSet();
dash.draw('fig', (el) => { if (render(el, el.dataset.scene, el.dataset.arg || '', {kind: null, still: true, first: !drawnOnce.has(el)})) drawnOnce.add(el); });

/* ---- numbers inside the sentences: the table, the row and the column stand on the element ---- */
dash.draw('v', (el) => {
  const d = dash.data(el.dataset.source);
  if (d.status !== 'loading') el.classList.remove('dash-skeleton');
  let value = null;
  if (d.status === 'ok') {
    if (!el.dataset.field) value = d.data;
    else if (Array.isArray(d.data)) {
      const where = el.dataset.where ? el.dataset.where.split('=') : null;
      const r = where ? d.data.find((x) => String(x[where[0]]) === where[1]) : d.data[+el.dataset.row || 0];
      value = r ? r[el.dataset.field] : null;
    }
  }
  el.textContent = value == null ? '—' : (F[el.dataset.fmt] || F.text)(value);
});

/* ---- the feature families on the two platforms ---- */
dash.draw('families-rows', (body) => {
  const d = dash.data('families');
  body.replaceChildren(...(d.status === 'ok' ? d.data : []).map((r) => { const tr = make('tr'); tr.append(make('td', '', r.family), make('td', '', r.reddit), make('td', '', r.twitter)); return tr; }));
});

dash.start();
})();
