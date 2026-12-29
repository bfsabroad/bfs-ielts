/* ৬০ দিনের রোডম্যাপ। প্রতি লাইনে একটা দিন:
   শিরোনাম | স্কিল:মিনিট:কাজ | …      স্কিল: L Listening, R Reading, W Writing, S Speaking, G Grammar, M Mock
   শেষে @reading-1 লিখলে practice.html-এর ওই অংশের লিংক বসে। শব্দের কাজটা প্রতিদিন নিজে থেকেই যোগ হয়। */
const PHASES = [
  { from: 1, to: 14, name: "ভিত্তি", note: "পরীক্ষাটা চেনা, গ্রামার ঝালাই, প্রতিদিন ইংরেজি শোনা আর বলা" },
  { from: 15, to: 35, name: "প্রশ্নের ধরন", note: "একেক দিন একেক ধরনের প্রশ্ন, আগে নিয়ম তারপর অনুশীলন" },
  { from: 36, to: 50, name: "সময় ধরে", note: "আসল পরীক্ষার সময় মেনে পুরো সেকশন" },
  { from: 51, to: 60, name: "মক টেস্ট", note: "পুরো পরীক্ষা, ভুলের খাতা, তারপর বিশ্রাম" },
];
const PLAN = `
পরীক্ষাটা চিনে নিন|M:20:IELTS-এর চার অংশের সময় আর প্রশ্নসংখ্যা নিজের খাতায় লিখুন। Academic না General Training, কোনটা আপনার লাগবে ঠিক করুন।|R:25:প্রথম passage-টা সময় না দেখে পড়ুন, তারপর উত্তর দিন। আজকের স্কোরটা লিখে রাখুন, Day 50-এ মেলাবেন।@reading-1|S:10:নিজের নাম, বাসা আর পড়াশোনা নিয়ে ১ মিনিট কথা বলে রেকর্ড করুন। রেকর্ডিংটা মুছবেন না।@speaking
Present tense ঠিক করা|G:30:Present simple আর present continuous-এর পার্থক্য পড়ুন। নিজের দৈনন্দিন রুটিন নিয়ে ১০টা বাক্য লিখুন।|L:20:প্রথম listening-টা দুবার শুনুন: প্রথমবার শুধু মূল কথা, দ্বিতীয়বার উত্তর।@listening-1|S:10:আপনার একটা সাধারণ দিন কেমন কাটে, ২ মিনিট বলুন।@speaking
Past tense আর গল্প বলা|G:30:Past simple আর past continuous পড়ুন। গতকাল কী কী করেছেন ৮টা বাক্যে লিখুন।|R:20:ইংরেজি পত্রিকার একটা ছোট খবর পড়ুন। প্রতিটা অনুচ্ছেদের মূল কথা এক লাইনে লিখুন।|S:10:ছোটবেলার একটা মজার ঘটনা ২ মিনিটে বলুন, সব verb past-এ রাখুন।@speaking
Present perfect|G:30:Present perfect আর past simple কখন কোনটা বসে পড়ুন। for, since, already, yet দিয়ে ১০টা বাক্য লিখুন।|L:25:BBC Learning English-এর যেকোনো ৬ মিনিটের পর্ব শুনুন। ৫টা নতুন শব্দ লিখুন।|W:15:"My home town has changed" নিয়ে ৮০ শব্দ লিখুন।@writing
বাক্য জোড়া লাগানো|G:30:although, because, while, so that, unless দিয়ে ১০টা জটিল বাক্য লিখুন।|R:20:Passage 2 পড়ে প্রতিটা অনুচ্ছেদের জন্য নিজে একটা heading দিন, এখনই প্রশ্ন করবেন না।@reading-2|S:10:আপনার পছন্দের কাজ আর কেন পছন্দ, because আর although দিয়ে বলুন।@speaking
Article আর preposition|G:35:a, an, the আর in, on, at পড়ুন। নিজের আগের লেখাগুলো খুলে ভুল article দাগ দিন।|L:20:দ্বিতীয় listening। বানান আর s বাদ পড়ছে কি না খেয়াল করুন।@listening-2|W:15:আপনার ঘরের বর্ণনা ১০০ শব্দে, অন্তত ৮টা preposition দিয়ে।@writing
প্রথম সপ্তাহের যাচাই|R:20:Passage 2-এর প্রশ্নগুলো ২০ মিনিট ঘড়ি ধরে করুন।@reading-2|G:25:এই সপ্তাহে যত ভুল হয়েছে সব এক পাতায় লিখুন। এটাই আপনার ভুলের খাতা, শেষ দিন পর্যন্ত চলবে।|S:15:Day 1-এর রেকর্ডিং শুনুন, একই বিষয়ে আবার রেকর্ড করে মিলিয়ে দেখুন।@speaking
Subject-verb agreement|G:30:everyone, the number of, each-এর পর verb কেমন হয় পড়ুন। ১২টা বাক্য লিখুন।|L:20:সংখ্যা, তারিখ আর ফোন নাম্বার শোনার অনুশীলন: কাউকে বলতে বলুন, আপনি লিখুন।|R:20:একটা article পড়ে কে, কী, কোথায়, কখন, কেন খুঁজে বের করুন।
Passive voice|G:30:Passive কীভাবে হয় পড়ুন। চা কীভাবে তৈরি হয়, ৮টা passive বাক্যে লিখুন।|S:15:একটা রান্নার পদ্ধতি ধাপে ধাপে ইংরেজিতে বলুন: first, after that, finally।@speaking|L:20:তৃতীয় listening, একবারই শুনে উত্তর দিন।@listening-3
Paraphrase করা|W:35:৫টা Task 2 প্রশ্ন নিয়ে প্রতিটা নিজের ভাষায় আবার লিখুন। শব্দ আর গঠন দুটোই বদলান।@writing|R:20:একটা অনুচ্ছেদ পড়ে বই বন্ধ করে নিজের ভাষায় ৩ বাক্যে লিখুন।|S:10:এক কথা তিনভাবে বলুন: "I like reading" দিয়ে শুরু করুন।
Skimming|R:35:Skimming শিখুন: শুধু প্রথম আর শেষ বাক্য পড়ে ২ মিনিটে একটা article-এর মূল কথা বলুন। ৩টা article-এ করুন।|L:20:ইংরেজি খবর ৫ মিনিট শুনে মূল ৩টা খবর লিখুন।|G:15:Comparative আর superlative দিয়ে ১০টা বাক্য।
Scanning|R:35:Scanning শিখুন: নাম, সাল আর সংখ্যা খুঁজুন, প্রতিটা ২০ সেকেন্ডে। Passage 3 দিয়ে শুরু করুন।@reading-3|W:20:"Mobile phones do more good than harm" নিয়ে শুধু পক্ষে-বিপক্ষে পয়েন্টের তালিকা করুন।|S:10:ওই পয়েন্টগুলো দেখেই ২ মিনিট বলুন।
Paragraph লেখা|W:40:একটা ভালো paragraph-এর গঠন: মূল কথা, ব্যাখ্যা, উদাহরণ। কালকের তালিকা থেকে ২টা paragraph লিখুন।@writing|L:20:চতুর্থ listening, উত্তর মিলিয়ে script-ও পড়ুন।@listening-4|S:10:নিজের লেখা paragraph জোরে পড়ুন, তারপর না দেখে বলুন।
প্রথম ধাপের পরীক্ষা|M:60:ielts.org-এর free sample থেকে একটা পুরো Reading করুন, ৬০ মিনিট। সঠিক উত্তরের সংখ্যা লিখে রাখুন।|G:20:ভুলের খাতা খুলে সবচেয়ে বেশি হওয়া ৩ ধরনের ভুল বাছুন।|S:10:Day 7-এর বিষয়ে আবার বলে রেকর্ড করুন।@speaking
Listening: form completion|L:35:Form completion-এ আগে ফাঁকা জায়গা দেখে আন্দাজ করুন: নাম, সংখ্যা না তারিখ? তারপর listening 1 আবার।@listening-1|R:20:একটা নোটিশ বা বিজ্ঞাপন পড়ে ৫টা তথ্য বের করুন।|S:10:Part 1: বাসা আর এলাকা নিয়ে ৪টা প্রশ্নের উত্তর দিন, প্রতিটা ২-৩ বাক্যে।@speaking
Reading: True, False, Not Given|R:40:False মানে passage উল্টো কথা বলছে, Not Given মানে কিছুই বলছে না। এই পার্থক্য ধরে passage 1-এর T/F/NG আবার করুন।@reading-1|W:20:Task 2-এর introduction: প্রশ্নটা ঘুরিয়ে লেখা আর নিজের মত, ২ বাক্য। ৩টা প্রশ্নে লিখুন।@writing|L:15:একটা পডকাস্ট ৫ মিনিট, সাথে সাথে মুখে বলুন (shadowing)।
Writing: Task 1 চেনা|W:45:Academic: সারণি বা graph-এর overview লিখুন, সবচেয়ে বড় ২টা পরিবর্তন। General: একটা চিঠির শুরু আর শেষ।@writing|R:20:Graph আছে এমন একটা খবর পড়ে বর্ণনার শব্দগুলো টুকে নিন।|S:10:কোনো একটা graph দেখে মুখে বর্ণনা দিন।
Speaking: Part 1|S:30:কাজ, পড়াশোনা, খাবার, আবহাওয়া: ১২টা Part 1 প্রশ্নের উত্তর রেকর্ড করুন।@speaking|L:20:Listening 2 আবার, এবার শুধু যে শব্দে ভুল হয়েছিল সেগুলোতে মন দিন।@listening-2|G:15:উত্তরগুলো শুনে tense-এর ভুল লিখুন।
Listening: multiple choice|L:35:MCQ-তে তিনটা অপশনই শোনা যায়, সঠিক একটাই। শোনার আগে অপশনের মূল শব্দ দাগ দিন।|R:20:Reading MCQ: passage 2-এর প্রশ্নগুলোয় ভুল অপশন কেন ভুল, লিখুন।@reading-2|W:15:৩টা topic sentence লিখুন "education" নিয়ে।
Reading: matching headings|R:40:আগে heading-গুলো পড়ুন, তারপর অনুচ্ছেদের মূল কথা মেলান, একটা শব্দ মিললেই বাছবেন না। ২টা passage।|S:15:Part 2: প্রথম cue card, ১ মিনিট ভেবে ২ মিনিট বলুন।@speaking|L:15:ইংরেজি খবর ৫ মিনিট।
তৃতীয় সপ্তাহের যাচাই|L:35:ielts.org-এর free sample থেকে একটা পুরো Listening, থামানো যাবে না।|W:40:একটা পুরো Task 2, ৪০ মিনিট, ২৫০ শব্দ। কাউকে দেখান।@writing|S:10:Cue card ২, রেকর্ড করুন।@speaking
Writing: opinion essay|W:45:"To what extent do you agree?" প্রশ্নে মতটা শুরুতেই স্পষ্ট করুন। ছক করে পুরো essay।@writing|R:20:একটা মতামত-কলাম পড়ে লেখকের যুক্তিগুলো তালিকা করুন।|G:10:essay-তে একই শব্দ ৩ বারের বেশি এলে বদলান।
Listening: map আর diagram|L:35:north, opposite, next to, at the end of: দিকের শব্দ শিখে একটা map প্রশ্ন করুন।|S:15:বাসা থেকে বাজারে যাওয়ার পথ ইংরেজিতে বলুন।|R:20:Summary completion: ফাঁকা জায়গায় কোন ধরনের শব্দ বসবে আগে ঠিক করুন।@reading-3
Speaking: Part 2|S:35:৩টা cue card, প্রতিটায় ১ মিনিটে ৪টা পয়েন্ট লিখে ২ মিনিট বলুন।@speaking|L:20:একটা পডকাস্ট শুনে ৫টা linking expression লিখুন।|G:15:used to আর would দিয়ে পুরোনো অভ্যাস বলা।
Reading: matching information|R:40:কোন তথ্য কোন অনুচ্ছেদে: উত্তর ক্রম মেনে আসে না। ২টা passage।|W:25:Task 1: তুলনার ৮টা বাক্য, whereas, compared with, twice as many।@writing|S:10:Part 1, নতুন ৪টা প্রশ্ন।@speaking
Writing: discussion essay|W:45:"Discuss both views": দুই মতের জন্য দুই paragraph, তারপর নিজের মত।@writing|L:20:Listening 3 আবার, accent-এর দিকে মন দিন।@listening-3|G:10:However, therefore, in contrast-এর পর comma।
Speaking: Part 3|S:35:Part 3-এ মত, কারণ, উদাহরণ: ৬টা প্রশ্নের উত্তর, প্রতিটা ৪০ সেকেন্ড।@speaking|R:25:একটা কঠিন article, শুধু অজানা শব্দের মানে আন্দাজ করুন, পরে মেলান।|G:15:Conditional ২ আর ৩।
চতুর্থ সপ্তাহের যাচাই|M:60:আরেকটা পুরো Reading, ৬০ মিনিট। Day 14-এর স্কোরের সাথে মেলান।|W:20:একটা Task 1, ২০ মিনিট, ১৫০ শব্দ।@writing|S:10:Cue card, রেকর্ড করুন।@speaking
Listening: sentence completion|L:35:"NO MORE THAN TWO WORDS" মানে তিন শব্দ লিখলে শূন্য। ২টা সেট।@listening-4|R:20:Short answer প্রশ্নে শব্দসীমা মেনে উত্তর।|S:10:Part 3 থেকে ৩টা প্রশ্ন।@speaking
Writing: problem and solution|W:45:ঢাকার যানজট নিয়ে সমস্যা ২টা, সমাধান ২টা, পুরো essay।@writing|L:20:শহর নিয়ে একটা খবর বা পডকাস্ট।|S:10:একই বিষয়ে ২ মিনিট বলুন।
Reading: Yes, No, Not Given|R:40:এগুলো লেখকের মত নিয়ে, তথ্য নিয়ে নয়। মতামতের শব্দ দাগ দিন। ২টা passage।|G:20:Relative clause: who, which, whose।|S:10:Part 2, একজন মানুষের বর্ণনা।@speaking
উচ্চারণ আর stress|S:35:১০টা লম্বা শব্দের stress অভিধানে শুনে বলুন। তারপর একটা অনুচ্ছেদ থেমে থেমে পড়ুন।@speaking|L:25:একটা ছোট অংশ শুনে হুবহু লিখুন (dictation)।@listening-1|W:15:আগের essay-র একটা paragraph নতুন করে লিখুন।
Writing: advantages, disadvantages|W:45:প্রশ্নে "outweigh" থাকলে কোন দিক ভারী বলতেই হবে। পুরো essay।@writing|R:20:Passage 3 আবার, এবার ১৫ মিনিটে।@reading-3|G:10:Countable, uncountable: information, advice, research।
Listening: lecture|L:40:Section 4-এ বিরতি নেই। ১০ মিনিটের একটা lecture শুনে নোট নিন।|S:15:ওই নোট দেখে ১ মিনিটে সারাংশ বলুন।|R:20:Academic article-এর একটা পাতা।
দ্বিতীয় ধাপের পরীক্ষা|M:60:Listening আর Writing পরপর, একদিনে একটানা বসার অভ্যাস করুন।|S:15:Part 1, 2, 3 একসাথে, ১৪ মিনিট।@speaking|G:20:ভুলের খাতা দেখে পরের দুই সপ্তাহের ৩টা লক্ষ্য লিখুন।
Reading: ২০ মিনিটে এক passage|R:40:২টা passage, প্রতিটা ঠিক ২০ মিনিট। সময় শেষ হলে থামুন।|W:20:Task 1, ২০ মিনিট।@writing|S:10:Cue card।@speaking
Writing: ৫ মিনিটের ছক|W:50:৪টা প্রশ্নে শুধু ছক, প্রতিটা ৫ মিনিট। তারপর একটা পুরো essay ৩৫ মিনিটে।@writing|L:20:ইংরেজি খবর।
Listening: এক বসায়|L:40:একটা পুরো Listening, তারপর script দেখে প্রতিটা ভুলের কারণ লিখুন: বানান, গতি না মনোযোগ?|R:20:১টা passage, ২০ মিনিট।|S:10:Part 1।@speaking
Speaking: থামা কমানো|S:35:৩টা cue card। "umm"-এর বদলে "Let me think", "That is a good question"।@speaking|W:25:একটা introduction আর conclusion, ১৫ মিনিটে।@writing|G:10:Phrasal verb ৮টা।
Reading: পুরো সেকশন|R:60:৩ passage, ৪০ প্রশ্ন, ৬০ মিনিট।|L:15:যেকোনো পডকাস্ট, হাঁটতে হাঁটতে।|G:15:ভুল উত্তরগুলো কোন ধরনের প্রশ্নে, গুনে দেখুন।
Writing: পুরো সেকশন|W:60:Task 1 আর Task 2 একসাথে, ৬০ মিনিট। Task 2-তে ৪০ মিনিট রাখুন।@writing|S:15:Part 3।@speaking
ষষ্ঠ সপ্তাহের যাচাই|M:70:Listening আর Reading পরপর। দুটোর স্কোর band calculator-এ দিয়ে দেখুন।@band|G:20:ভুলের খাতা।|S:10:Cue card।@speaking
দুর্বল অংশের দিন ১|M:60:যে অংশে স্কোর সবচেয়ে কম, আজ শুধু সেটা: ২টা সেট আর ভুলের কারণ।@band|S:15:Part 1 আর 2।@speaking
Task 1 দ্রুত করা|W:45:২টা Task 1, প্রতিটা ২০ মিনিট। overview আগে লিখুন।@writing|R:20:১টা passage।|L:15:খবর।
Listening-এর ফাঁদ|L:40:বক্তা আগে একটা বলে পরে বদলায়, এমন জায়গা খুঁজুন। Listening 2 আর 3।@listening-2|S:15:Part 3।@speaking|G:10:বানান: accommodation, environment, government, necessary।
দুর্বল অংশের দিন ২|M:60:Day 43-এর একই ধরনের প্রশ্ন আবার। উন্নতি না হলে শিক্ষককে দেখান।|W:20:একটা conclusion আর একটা body paragraph।@writing
Speaking: পুরো interview|S:40:বন্ধু বা শিক্ষকের সাথে ১৪ মিনিটের পুরো interview। একা হলে রেকর্ড করুন।@speaking|R:25:১টা passage, ২০ মিনিট।
Essay ঝালাই|W:50:আগের ২টা essay খুলে নতুন করে লিখুন: ভুল গ্রামার, একঘেয়ে শব্দ, দুর্বল উদাহরণ বদলান।@writing|L:20:একটা Listening section।
গতি বাড়ানো|R:45:২টা passage, প্রতিটা ১৮ মিনিট।|S:15:Cue card ২টা।@speaking|G:10:ভুলের খাতার ১০টা লাইন মুখস্থ বলুন।
তৃতীয় ধাপের পরীক্ষা|M:90:Passage 1 আর Day 1-এর স্কোর মেলান, তারপর পুরো Writing ৬০ মিনিট।@reading-1|S:15:Day 1-এর বিষয়ে আবার রেকর্ড করুন, দুটো পরপর শুনুন।@speaking
মকের প্রস্তুতি|M:30:কাল পুরো মক। সময়সূচি, ঘড়ি, পানি আর চুপচাপ একটা জায়গা ঠিক করুন।|W:20:Task 2-এর ৪ ধরনের ছক একবার দেখে নিন।@writing|S:10:Part 1।@speaking
মক টেস্ট ১|M:165:Listening, Reading, Writing পরপর, মাঝে বিরতি নেই। বিকেলে Speaking।|G:10:চার অংশের স্কোর লিখে overall বের করুন।@band
মক ১-এর ভুল|M:60:প্রতিটা ভুলের পাশে কারণ লিখুন: জানতাম না, সময় পাইনি, না অসাবধান?|S:15:যে প্রশ্নে আটকেছেন সেটা আবার বলুন।@speaking
সবচেয়ে দুর্বল ২ ধরন|R:35:যে ধরনের প্রশ্নে বেশি ভুল, শুধু সেটার ২টা সেট।|L:30:Listening-এও একই।@listening-3|W:15:মকের Task 2-এর introduction আবার।@writing
মক টেস্ট ২|M:165:আবার পুরো পরীক্ষা, সকালে, আসল পরীক্ষার সময়ে।|G:10:মক ১-এর সাথে মেলান।@band
মক ২-এর ভুল|M:50:একই ভুল দুবার হলে সেটাই আজকের কাজ।|W:30:Task 2 আবার লিখুন, শিক্ষককে দেখান।@writing|S:10:Cue card।@speaking
Speaking আর Writing|S:30:পুরো interview।@speaking|W:40:একটা Task 2, ৩৮ মিনিট। শেষ ২ মিনিট শুধু ভুল খোঁজা।@writing
মক টেস্ট ৩|M:165:শেষ মক। এই স্কোরের কাছাকাছিই সাধারণত আসল ফল হয়।|G:10:Overall বের করুন। লক্ষ্যের অনেক নিচে হলে পরীক্ষার তারিখ নিয়ে শিক্ষকের সাথে কথা বলুন।@band
হালকা ঝালাই|G:30:ভুলের খাতাটা শুরু থেকে একবার পড়ুন।|L:15:চেনা একটা listening, শুধু কান তৈরি রাখতে।@listening-4|S:10:Part 1।@speaking
পরীক্ষার আগের দিন|M:20:পাসপোর্ট, কেন্দ্রের ঠিকানা আর সময় মিলিয়ে রাখুন। কেন্দ্রে যাওয়ার পথ ঠিক করুন।|S:10:ইংরেজিতে ৫ মিনিট হালকা গল্প।|G:10:নতুন কিছু পড়বেন না। আজ তাড়াতাড়ি ঘুমান।
`.trim().split("\n").map((l, i) => {
  const [title, ...ts] = l.split("|"), d = i + 1;
  const tasks = ts.map((t) => { const m = t.match(/^(\w):(\d+):(.*?)(?:@([\w-]+))?$/); return { k: m[1], min: +m[2], text: m[3], link: m[4] }; });
  if (d < 60) { const set = (i % 20) + 1; const sn = String(set).replace(/\d/g, (c) => "০১২৩৪৫৬৭৮৯"[c]); tasks.push({ k: "V", min: d <= 20 ? 15 : 10, text: d <= 20 ? `নতুন ৮টা শব্দ, সেট ${sn}: কার্ড দেখুন, তারপর নিজে একটা করে বাক্য লিখুন।` : `সেট ${sn}-এর কুইজ আবার দিন, ভুল শব্দগুলো খাতায় তুলুন।`, link: "vocab-" + set }); }
  return { d, title, tasks, min: tasks.reduce((a, t) => a + t.min, 0) };
});
const SKILL = { L: "Listening", R: "Reading", W: "Writing", S: "Speaking", G: "Grammar", M: "পরীক্ষা", V: "Vocabulary" };
/* শিক্ষক CRM-এ যে দিন বদলেছেন, সেটা উপরের তালিকার জায়গায় বসে। না বদলানো দিন যেমন আছে তেমনই থাকে। */
const BASE = [...PLAN];
function useDays(rows) {
  BASE.forEach((b, i) => (PLAN[i] = b));
  (Array.isArray(rows) ? rows : []).forEach((r) => {
    const d = +r.day, tasks = (Array.isArray(r.tasks) ? r.tasks : []).filter((t) => t && SKILL[t.k] && t.text).map((t) => ({ k: t.k, min: Math.max(0, +t.min || 0), text: String(t.text), link: /^[a-z]+(-\d+)?$/.test(t.link || "") ? t.link : "", url: /^https?:\/\//i.test(t.url || "") ? t.url : "" }));
    if (d >= 1 && d <= 60 && r.title && tasks.length) PLAN[d - 1] = { d, title: String(r.title), note: String(r.note || ""), tasks, min: tasks.reduce((a, t) => a + t.min, 0) };
  });
}
