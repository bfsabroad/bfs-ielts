/* প্র্যাকটিসের প্রশ্ন আর শব্দ। সব লেখা এই সাইটের জন্য নতুন করে লেখা, কোনো বই বা আসল পরীক্ষা থেকে নয়।
   এই ফাইল নিজে থেকে তৈরি (paid/build.mjs)। প্রতিটার ১ম সেট এখানে, বাকিগুলোর শুধু নাম; প্রশ্ন database থেকে আসে। */
const shut = (x) => Object.assign(x, { locked: true });
const WORDS = [
  {"name":"Education","words":[["curriculum","পাঠ্যক্রম","The new curriculum includes basic coding."],["compulsory","বাধ্যতামূলক","English is a compulsory subject in most schools."],["literacy","সাক্ষরতা","Adult literacy has improved over the last decade."],["tuition","শিক্ষাদান বা তার বেতন","Many students take private tuition in the evening."],["discipline","শৃঙ্খলা, পড়ার বিষয়","Learning a language takes discipline."],["assess","মূল্যায়ন করা","Teachers assess students through short tests."],["graduate","স্নাতক হওয়া","She will graduate next summer."],["acquire","অর্জন করা","Children acquire new words very quickly."]]},
  shut({"name":"Environment"}),
  shut({"name":"Health"}),
  shut({"name":"Work"}),
  shut({"name":"Cities"}),
  shut({"name":"Technology"}),
  shut({"name":"Society"}),
  shut({"name":"Travel"}),
  shut({"name":"Trends (Task 1)"}),
  shut({"name":"Opinion (Task 2)"}),
  shut({"name":"Crime and law"}),
  shut({"name":"Media"}),
  shut({"name":"Food"}),
  shut({"name":"Science"}),
  shut({"name":"Family and childhood"}),
  shut({"name":"Money"}),
  shut({"name":"Character"}),
  shut({"name":"Government"}),
  shut({"name":"Linking ideas"}),
  shut({"name":"Exam words"}),
];
const LISTENING = [
  {"title":"Joining a library","script":"Good morning, Central Library. How can I help you? | Hello. I would like to join the library, please. | Of course. Can I take your surname? | Yes, it's Karim. That's K, A, R, I, M. | Thank you. And your phone number? | It's oh one seven, double four, six two nine. | Lovely. Membership costs five pounds a year for students. | Great, I am a student. | You can borrow up to eight books at a time, for three weeks. | And when are you open? | Every day except Sunday. On Friday we close early, at four thirty.","q":[["Surname","karim"],["Yearly cost for students: £","5|five|£5"],["Number of books at a time","8|eight"],["Borrowing period: ... weeks","3|three"],["Closed on","sunday|sundays"]]},
  shut({"title":"Booking a bus tour"}),
  shut({"title":"Welcome to the campus"}),
  shut({"title":"A talk about tea"}),
];
const READING = [
  {"title":"Honey from the mangroves","minutes":20,"text":"Every spring, small groups of men leave their villages on the edge of the Sundarbans, the vast mangrove forest shared by Bangladesh and India, and travel by boat in search of wild honey. They are known locally as mawalis, and the skill is usually passed from father to son.\nThe work begins when the mangrove flowers open. Giant honeybees build large, open combs that hang from branches, sometimes only a few metres above the mud. The collectors watch the direction in which the bees fly and follow them through the trees on foot. When a comb is found, one man holds a bundle of smouldering leaves beneath it. The smoke drives most of the bees away and gives a second man a short time to cut part of the comb with a blade while a third catches it in a basket.\nExperienced collectors do not take everything. They leave the section that contains young bees, because a colony that survives may produce more honey later in the season. This custom protects the collectors' own income as much as it protects the insects.\nThe dangers are real. Tigers live in the same forest, tides rise quickly, and the nearest clinic may be many hours away by boat. Collectors must also buy a permit from the forest department before they enter. Many families borrow money at the start of the season to pay for boats, food and permits, and repay it only after the honey is sold. In a poor year, the debt can be larger than the earnings.\nSome organisations now help the collectors to sell directly to city shops rather than through traders. The honey is filtered, labelled and sold at a higher price. Supporters believe that better pay would allow collectors to take fewer risks.","q":[["t","The skill of collecting honey is normally learned within the family.","True","“passed from father to son” লেখা আছে।"],["t","The bees build their combs inside hollow trees.","False","Comb গাছের ডাল থেকে খোলা ঝুলে থাকে।"],["t","Women are not allowed to join the groups.","Not Given","Passage-এ মেয়েদের অনুমতি নিয়ে কিছু বলা হয়নি।"],["g","Collectors use ______ to drive the bees away. (ONE WORD)","smoke","“The smoke drives most of the bees away”।"],["g","Before entering the forest, collectors must buy a ______. (ONE WORD)","permit","তৃতীয় বিপদের অনুচ্ছেদে forest department-এর permit।"],["m","Why do experienced collectors leave part of the comb?","So that the colony can go on producing","Colony বেঁচে থাকলে পরে আরও মধু হয়।",["Because it is too heavy to carry","So that the colony can go on producing","Because the law requires it"]]]},
  shut({"title":"Why we forget"}),
  shut({"title":"Gardens on the roof"}),
];
const WRITING = [
  {"k":"Task 1 Academic","min":20,"words":150,"p":"The table shows how students at one college travelled to class in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.","table":[["","2015","2025"],["Bus","46%","31%"],["Bicycle","9%","12%"],["Walking","28%","17%"],["Metro","0%","27%"],["Car","17%","13%"]]},
  shut({"k":"Task 1 General"}),
  shut({"k":"Task 2"}),
  shut({"k":"Task 2"}),
  shut({"k":"Task 2"}),
  shut({"k":"Task 2"}),
  shut({"k":"Task 2"}),
  shut({"k":"Task 2"}),
];
const CUES = [
  ["Describe a teacher who helped you",["who the teacher was","what they taught you","how they helped"],"and explain why you still remember this person.",["What makes a good teacher?","Will technology replace teachers one day?"]],
  shut(["Describe a journey you enjoyed"]),
  shut(["Describe something you bought recently"]),
  shut(["Describe a skill you would like to learn"]),
  shut(["Describe a quiet place you like"]),
  shut(["Describe a time you helped someone"]),
  shut(["Describe a book or film you liked"]),
  shut(["Describe an important festival in your country"]),
];
const CHECK = ["প্রশ্নের সব অংশের উত্তর দিয়েছি","প্রতি paragraph-এ একটাই মূল কথা","অন্তত একটা উদাহরণ আছে","একই শব্দ বারবার আসেনি","Article, tense আর বানান দেখেছি"];
const PART1 = ["Do you live in a house or a flat?","What do you like about your area?","Do you work or are you a student?","Why did you choose that subject?","What do you usually eat for breakfast?","Do you prefer mornings or evenings?","How often do you use public transport?","What kind of weather do you like?","Did you enjoy sport as a child?","What do you do to relax?"];
