// Original guided practice. Full-length tasks belong in the timed writing section.
// Exam format and criteria checked against IELTS
// https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing
// https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing
// https://cdn.ielts.org/Guides/ielts-writing-band-descriptors.pdf
// Local study references in IELTS Writing/
// Barron's Writing for the IELTS (Lougheed), chapters 1–4, planning, revision and language control.
// Collins Writing for IELTS, 2nd edition, pp. 4 and 73, scaffolded practice and cohesive devices.
// IELTS Writing Task 1 + 2 (Mitchell), trends, estimation, maps and process diagrams.
// IELTSforFREE, The IELTS Writing Test, chapters 2–9 and 20, prompt analysis, support and prepositions.
window.IELTS_LESSONS = [
  {
    id: "test-plan", track: "core", title: "Plan the hour",
    goal: "Choose the right kind of response and reserve time to check both tasks.",
    steps: [
      ["Know the two jobs","Academic Task 1 asks you to summarise a visual. General Training Task 1 asks you to write a letter to a specific reader. Both routes include a Task 2 essay. Write at least 150 words for Task 1 and 250 for Task 2, using connected sentences and paragraphs."],
      ["Spend the hour deliberately","Task 2 counts twice as much as Task 1. Try 3 minutes to plan, 14 to write and 3 to check the shorter task. Give the essay 5, 30 and 5 minutes. These splits are practice suggestions. Adjust them after timing yourself."],
      ["Check four qualities","First, check task achievement or response. Did you do everything asked? For coherence and cohesion, follow the order and links between ideas. For lexical resource, check precise word choice and spelling. For grammatical range and accuracy, check sentence variety, structure and punctuation. Band 9 calls for sustained control across all four."]
    ],
    before: "I will write about buses.",
    after: "I favour later buses because many evening shifts end after the last service.",
    why: "The second sentence answers a policy question and gives a reason. A fluent announcement alone leaves the reader waiting for an answer.",
    drills: [
      { question: "Which task asks you to select the main features of a diagram?", options: ["General Training Task 1","Academic Task 2","Academic Task 1"], answer: 2, why: "An Academic report summarises the visual information supplied." },
      { question: "You have spent 20 minutes on a complete 167-word letter. What is the best use of the remaining time?", options: ["Extend it to 250 words","Copy its main points as a list","Start planning the essay"], answer: 2, why: "The letter exceeds the minimum. The essay carries twice its weight and needs at least 250 words." },
      { question: "You answered only one of two essay questions. Which criterion is most directly affected?", options: ["Task Response","Lexical Resource","Grammatical Range and Accuracy"], answer: 0, why: "Coverage of the question is a matter of Task Response, even if the sentences are accurate." }
    ],
    practice: "Should libraries open on Sundays? Write one sentence stating your view and one giving a reason. This and the other short exercises practise parts of answers.",
    sample: "Public libraries should open on Sundays, even if only for a few hours. For people who work six days a week, Sunday may be the only chance to borrow books in person."
  },
  {
    id: "exact-words", track: "core", title: "Choose precise words",
    goal: "Replace vague or grand language with words that fit the situation.",
    steps: [
      ["Name the action","Ask what actually changes. If a repair shop makes a phone usable again, it repairs the phone. If it replaces the battery, say so. A precise verb can do more work than a phrase like “undertake an improvement”."],
      ["Learn words with their partners","A collocation is a familiar combination of words. We raise a concern, address a problem and meet a deadline. Record each new word with a partner and a sentence. Include the small words too, as in “access to housing” and “invest in training”."],
      ["Test the strength","If a discount covers part of a fare, it reduces the cost. “Eliminates” implies that the cost disappears. Read the sentence back in simple words to see whether a rare choice has quietly changed the claim."]
    ],
    before: "The administration facilitated the amelioration of transport affordability.",
    after: "The council cut bus fares for apprentices.",
    why: "The revision identifies the decision maker, the action and the people affected. Each word adds information.",
    drills: [
      { question: "A grant pays half the fee. It ___ the cost to students.", options: ["eliminates","reduces","doubles"], answer: 1, why: "Students still pay half. A reduction can be partial." },
      { question: "Which word fits both “___ demand” and “___ a deadline”?", options: ["do","meet","reach"], answer: 1, why: "A supplier can meet demand and a team can meet a deadline." },
      { question: "Which sentence clearly says who pays for new tools?", options: ["The college pays for new tools.","Tool funding is of considerable significance.","New tools are available at the college."], answer: 0, why: "Availability tells us where the tools are. Only the sentence with “pays for” names the payer." }
    ],
    practice: "Rewrite “The company did good things for staff” using both facts. It paid for evening classes and allowed staff to leave an hour early on class days.",
    sample: "The company paid for evening classes and let employees leave an hour early on days when they attended."
  },
  {
    id: "paraphrase", track: "core", title: "Keep the original meaning",
    goal: "Change sentence structure while preserving scope, time and certainty.",
    steps: [
      ["Protect the facts","Circle limits such as “some”, “local”, “by 2030” and “could”. In “some towns could close their pools”, the closures are possible and affect only part of the group. A rewrite about all pools closing loses two facts."],
      ["Change the grammar","Try giving the action a new subject. “The city plans to widen two paths” can become “Two paths are due to be widened under the city’s plan.” Keep exact technical labels when a substitute would introduce doubt."],
      ["Check in both directions","Ask whether the original supports the rewrite and whether the rewrite preserves what matters. “Younger renters” need not be students. “Families with a car” can include families with several. Repeating a key noun can preserve a distinction."]
    ],
    before: "All offices are ending remote work.",
    after: "Some firms are considering a return to full-time office work.",
    why: "The revision restores both the limited group and the fact that the change is under discussion.",
    drills: [
      { question: "“Attendance may fall.” Which rewrite preserves certainty?", options: ["Attendance has fallen.","Attendance will decline.","Attendance could decline."], answer: 2, why: "May and could both express possibility. The other versions report a fact or make a firm prediction." },
      { question: "Which word can replace “annual” in “annual spending”?", options: ["Yearly","Average","Total"], answer: 0, why: "Annual specifies a period of one year. Neither average nor total gives a time unit." },
      { question: "“Most residents rent their homes.” Which is equivalent?", options: ["Almost all homes are rented.","A majority of residents are tenants.","Most tenants live nearby."], answer: 1, why: "The majority refers to people living there. Counting homes changes the group being measured." }
    ],
    practice: "Restate “The council may offer free swimming lessons to children under twelve next summer.” Start with the children.",
    sample: "Children under twelve may be offered free swimming lessons by the council next summer."
  },
  {
    id: "flow", track: "core", title: "Connect sentences naturally",
    goal: "Guide a reader from one idea to the next without overusing linkers.",
    steps: [
      ["Begin with familiar information","Try ending one sentence with the idea that begins the next. “The village lost its evening bus. Without that service, trainees cannot get home after class.” The repeated idea makes the connection easy to follow."],
      ["Give pronouns a clear target","In “The tenants spoke to the owners because they were worried”, either group could be worried. Name the people once more. A phrase like “this delay” can also identify which part of the last sentence matters."],
      ["Choose the relationship","Use “however” for a turn against an expectation, “as a result” for a consequence and “for instance” for an example. If the sequence already makes sense, try reading it without a linking phrase. Add one only where it helps the reader."]
    ],
    before: "Fares rose. Moreover, fewer people could afford a ticket. Furthermore, this was a problem.",
    after: "Fares rose. As a result, fewer apprentices could afford the daily journey to college.",
    why: "The link signals a consequence. A named group and journey give the consequence a clear meaning.",
    drills: [
      { question: "“The hall is small. ___, it can seat the entire class.” Which signals surprise?", options: ["For example","However","Therefore"], answer: 1, why: "A small hall might be expected to hold too few people. However introduces the unexpected fact." },
      { question: "“Tutors met students after they complained.” The students complained. Which repair is clearest?", options: ["After the students complained, their tutors met them.","They complained before they met.","The tutors complained and met their students."], answer: 0, why: "The opening clause names the people who raised the complaint." },
      { question: "“The rent rose twice in June.” Which next phrase points to both changes?", options: ["The second increase","This rental agreement","These two increases"], answer: 2, why: "The plural phrase gathers the two events into a single subject." }
    ],
    practice: "Connect these facts in two sentences. A theatre moved rehearsals to noon. Evening workers can now attend. Use a noun after “this”.",
    sample: "The theatre moved rehearsals to noon. This change allows people who work in the evening to attend."
  },
  {
    id: "clause-control", track: "core", title: "Build accurate sentences",
    goal: "Use clauses to express contrast, conditions and distinctions clearly.",
    steps: [
      ["Find a complete thought","A clause normally has a subject and a verb. “Although the rent fell” leaves a reader waiting. Complete it with a main clause such as “few shops reopened”. A full stop can separate two independent thoughts where a comma alone would run them together."],
      ["Choose what to emphasise","In “Although the rent fell, few shops reopened”, the surprise is in the main clause. For a condition, try “If rents fall, more shops may reopen.” The change from “although” to “if” also changes a fact into a possibility."],
      ["Identify a subgroup","“Shops that sell fresh food open early” refers to a particular group. In “Our only bakery, which opened in May, closes at noon”, the date is extra information. Use paired commas for that interruption and check that the main sentence still works without it."]
    ],
    before: "Although the course is free, but travel is expensive, many students stay home.",
    after: "Although the course is free, travel is expensive. Many students therefore stay at home.",
    why: "One contrast word is enough. A sentence break separates the cost from its consequence.",
    drills: [
      { question: "Which is a complete sentence?", options: ["Because the road closed.","The road closed, buses stopped.","When the road closed, buses stopped."], answer: 2, why: "The time clause leads into a main clause. Because on its own leaves a fragment, and a comma alone cannot join two independent statements here." },
      { question: "Which describes only the applicants with a licence?", options: ["The applicants, who all hold licences, may drive.","Applicants who hold a licence may drive.","Every applicant may drive."], answer: 1, why: "The clause without commas defines the eligible group." },
      { question: "The change is possible next year. Choose the correct condition.", options: ["If prices will fall, sales rose.","If prices fall, sales may rise.","Although prices fall, sales rose yesterday."], answer: 1, why: "The present form after if can describe a future condition. May keeps the result uncertain." }
    ],
    practice: "Combine these facts in one sentence using “although” and “who”. The park is open every day. Visitors arriving after six cannot hire bicycles.",
    sample: "Although the park is open every day, visitors who arrive after six cannot hire bicycles."
  },
  {
    id: "editing", track: "core", title: "Proofread under pressure",
    goal: "Find recurring errors in agreement, articles, word forms and punctuation.",
    steps: [
      ["Read for meaning first","Check the question beside your draft. Find the sentence that answers each demand, then check whether the final paragraph still agrees with your position. A missing reason or a reversed figure deserves attention before a small spelling change."],
      ["Match subjects and verbs","Find the main noun before the verb. In “The cost of materials has risen”, the subject is “cost”. Cover “of materials” to hear the match. Compare “The materials have arrived”. Check the tense against the date at the same time."],
      ["Make a personal checklist","If you often miss articles, inspect singular countable nouns. Introduce “a workshop”, then refer to “the workshop”. For uncountable nouns, try “some advice” or “a piece of equipment”. After practice, record one repeated error and a corrected sentence to revisit."]
    ],
    before: "The price of tickets have increased and visitor need an information.",
    after: "The price of tickets has increased, and visitors need information about the new fares.",
    why: "The singular noun “price” takes “has”. The general plural “visitors” works without an article, and “information” is uncountable.",
    drills: [
      { question: "“The number of workshops ___ doubled.”", options: ["has","have","are"], answer: 0, why: "The head noun is the singular “number”." },
      { question: "Which phrase is standard English?", options: ["an advice","several advices","a piece of advice"], answer: 2, why: "Advice is uncountable. Piece allows you to count a single suggestion." },
      { question: "“The new system works ___.”", options: ["efficiently","efficient","efficiency"], answer: 0, why: "An adverb describes how the system works. Efficient is an adjective and efficiency a noun." }
    ],
    practice: "Correct both sentences. “Last year a college open a studio. Studio now offers equipments to student.” Keep the dates clear.",
    sample: "Last year a college opened a studio. The studio now offers equipment to students."
  },
  {
    id: "read-the-question", track: "essay", title: "Turn the prompt into a plan",
    goal: "Identify the exact issue, the people involved and every question to answer.",
    steps: [
      ["Separate background from the task","Read the instruction at the end first. In “More offices are closing on Fridays. Why is this happening? What effects does it have on clients?”, the first sentence supplies a trend. The next two ask for causes and consequences."],
      ["Put limits on your notes","Underline the affected group. A shorter commute for employees is outside a question about clients unless you show the connection. A client who has to wait until Monday for a quote fits the question immediately."],
      ["Give each part space","Draft a brief answer to each instruction. For example, firms save on building costs, while clients lose a day of telephone support. Decide how to explain each point. Use these notes privately and turn them into connected paragraphs in your essay."]
    ],
    before: "A four-day week has many advantages and disadvantages.",
    after: "Some firms shut their offices on Fridays to reduce running costs, but clients may then face longer waits for help.",
    why: "Each half answers one question and keeps the focus on the right group.",
    drills: [
      { question: "“Why are local shops closing, and what can councils do?” What must you cover?", options: ["Reasons and effects on staff","Causes and council action","The benefits of online shopping"], answer: 1, why: "The second question specifies both a solution and who should provide it." },
      { question: "Which idea directly addresses how shorter school days affect working parents?", options: ["Teachers can plan lessons.","Pupils can play outside.","Parents may need extra childcare."], answer: 2, why: "The cost or availability of childcare directly concerns parents who are still at work." },
      { question: "“Should every town fund a theatre?” Which word requires a test of exceptions?", options: ["theatre","every","fund"], answer: 1, why: "Every includes the smallest towns. A convincing response should consider whether the policy fits them too." }
    ],
    practice: "Write a two-sentence opening. Why are some families growing vegetables at home? How does this affect their weekly shopping?",
    sample: "Some families grow vegetables to avoid paying high prices for fresh produce. In summer, a productive garden can remove several items from their weekly shopping list."
  },
  {
    id: "develop-an-idea", track: "essay", title: "Develop one strong paragraph",
    goal: "Show how a claim leads to a result and use a specific example to test it.",
    steps: [
      ["Start with a claim you can explain","“Evening courses help workers” is a start. Narrow it by asking which workers and how. “Evening courses let full-time employees retrain without taking unpaid leave” gives the paragraph a clear direction."],
      ["Fill in the missing step","Imagine a reader asking “Why would that happen?” A course at noon conflicts with paid work. A course after six removes that conflict for people who finish at five. Explain the link before moving to another advantage."],
      ["Use the example to prove a point","Describe a plausible case or a relevant experience. A receptionist learning bookkeeping after work can keep earning while she qualifies for a new job. Explain what this case shows. An invented survey would add false authority to a point you can demonstrate directly."]
    ],
    before: "Evening classes are beneficial because they have many benefits.",
    after: "Evening classes let daytime workers retrain without giving up the wages they need to pay their rent.",
    why: "The reason adds a real constraint. It explains who gains and what would otherwise prevent them from attending.",
    drills: [
      { question: "Which sentence explains why a tool library saves money?", options: ["Members borrow a drill for one job instead of buying one.","It is economically advantageous.","Tool libraries are becoming popular."], answer: 0, why: "Borrowing avoids a specific expense. The other options restate the idea or change the subject." },
      { question: "Which example supports the claim that bus frequency affects punctuality?", options: ["A new bus has wider doors.","A monthly pass costs less.","Missing a half-hourly bus can make a worker late for a shift."], answer: 2, why: "The interval between buses explains the risk of arriving late." },
      { question: "A paragraph argues that subtitles help language learners recognise words. Which sentence belongs elsewhere?", options: ["The film won a prize for its soundtrack.","A viewer can match each sound to its spelling.","Repeated phrases become easier to recognise."], answer: 0, why: "An award tells us little about the learning process." }
    ],
    practice: "Write three sentences explaining how a school breakfast club can help parents keep an early shift. Give one realistic example and its consequence.",
    sample: "A breakfast club can bridge the gap between the start of a shift and the first lesson. A shop assistant who starts at eight could leave her son with school staff at half past seven. She could then keep her usual hours without paying for a separate morning carer."
  },
  {
    id: "opinion", track: "essay", title: "State the extent of agreement",
    goal: "Give a clear position on a proposal and explain any limits to it.",
    steps: [
      ["Find the strength of the claim","“All museum visits should be free” goes further than “Museums should offer some free visits”. Test the stronger claim against one ordinary case and one exception, such as a costly visiting exhibition."],
      ["Decide where you stand","A full or partial agreement can work. For a qualified answer, name the boundary. You might support free access to permanent collections while accepting fees for exhibitions that incur substantial transport costs. A reader can now predict how you will decide each case."],
      ["Keep the reasoning consistent","Develop the value of public access, then explain why the extra cost of a temporary exhibition changes the calculation. Check that the conclusion preserves that distinction. If you endorse fees for every visit at the end, the original position needs revision."]
    ],
    before: "I agree and disagree to some extent with this idea.",
    after: "I support free entry to permanent collections, although museums should be able to charge for costly visiting exhibitions.",
    why: "The reader knows which part of the proposal the writer accepts and where the exception begins.",
    drills: [
      { question: "Which sentence states full agreement with free school meals for all pupils?", options: ["Schools should feed pupils from poorer homes.","Every pupil should receive lunch at no charge.","Free meals deserve further debate."], answer: 1, why: "Every pupil and at no charge preserve the whole proposal." },
      { question: "You support homework only for older pupils. Which reason explains the limit?", options: ["All schools need books.","Homework has a long history.","Younger children still need close adult help to work independently at home."], answer: 2, why: "A difference between age groups explains the proposed boundary." },
      { question: "You favour optional uniforms. Which ending is consistent?", options: ["Families should be free to choose whether to buy the uniform.","Schools should prohibit all uniforms.","Uniforms should be compulsory."], answer: 0, why: "Optional means permitted and left to choice." }
    ],
    practice: "To what extent should every student complete a work placement before graduation? Write a qualified position and explain one exception.",
    sample: "I would require a placement for students with no workplace experience. Those already employed in their field should be able to submit a supervisor’s assessment, since a second placement may teach them little."
  },
  {
    id: "discussion", track: "essay", title: "Discuss competing views fairly",
    goal: "Explain why each side is attractive and give your own reasoned verdict.",
    steps: [
      ["Find a value behind each view","If a town can fund either a sports centre or local playing fields, one group may value reliable indoor facilities. The other may care about walking distance. Give each side a reason its supporters would recognise."],
      ["Test both views in context","Ask who would use each facility. An indoor court allows practice through a wet winter. Small pitches close to home let children play after school without a lift. A fair discussion can acknowledge a strong point even on the side you reject."],
      ["Make your judgement visible","If the task asks for your opinion, state it and show how you chose. In a town with limited public transport, distance may matter more than shelter because it affects attendance throughout the year. Equal paragraph lengths are less important than fully explaining both views."]
    ],
    before: "Some support fields, but the other side is wrong.",
    after: "An indoor court would protect winter fixtures, yet I favour local pitches because children can reach them without a car.",
    why: "This gives the alternative a real benefit and identifies the reason for the writer’s choice.",
    drills: [
      { question: "A task asks for both views and your opinion. Which plan covers all three?", options: ["Explain both views and justify a preference","Describe the preferred plan in detail","List two views and avoid a judgement"], answer: 0, why: "The instruction asks for your assessment as well as an account of both sides." },
      { question: "Which fairly represents a case for online classes?", options: ["Supporters dislike real teaching.","People in remote areas can join without travelling.","Everyone learns faster online."], answer: 1, why: "The access argument is credible without assuming motives or claiming universal success." },
      { question: "Which idea directly compares a new central library with several branches?", options: ["The town has a history of reading.","The central library would have a café.","Branches would shorten journeys, while one site could house a larger collection."], answer: 2, why: "Both options are evaluated through a concrete advantage." }
    ],
    practice: "Some favour individual projects at school and others prefer group projects. In three sentences, give one reason for each view and judge which is better for assessing individual progress.",
    sample: "Group projects reveal how pupils divide work and resolve disagreements. An individual project makes it easier to see which skills each pupil has mastered. For measuring personal progress, I favour individual work because classmates cannot quietly fill gaps in a pupil’s understanding."
  },
  {
    id: "weigh-effects", track: "essay", title: "Weigh benefits and drawbacks",
    goal: "Judge whether one side outweighs the other using a reason the reader can test.",
    steps: [
      ["Read the final verb","A question about advantages and disadvantages calls for an account of both. If it asks whether the advantages outweigh the disadvantages, also decide which matters more. A positive or negative development question similarly calls for an overall assessment."],
      ["Choose a basis for comparison","Consider the number of people affected, the size of the effect, its duration or how easily it can be reversed. One lasting harm can outweigh several minor conveniences. Pick a basis that fits the prompt and explain the choice."],
      ["Compare the effects directly","A pedestrian street may require shops to reschedule deliveries, while visitors get more space to walk every day. If early delivery slots are available, the inconvenience may be limited. Explain how your verdict would change if that condition disappeared."]
    ],
    before: "There are three advantages and only two disadvantages, so it is good.",
    after: "The extra walking space benefits visitors throughout the day, whereas the delivery restriction affects shops for only a few hours.",
    why: "The comparison turns on how long the effects last. Counting points alone says little about their importance.",
    drills: [
      { question: "Which question explicitly requires you to rank the two sides?", options: ["What are the disadvantages?","What are the reasons for this change?","Do the benefits outweigh the costs?"], answer: 2, why: "Outweigh asks which side has greater importance." },
      { question: "A one-off fee buys years of cheaper travel. Which comparison matters most financially?", options: ["The number of offices that issue passes","The cost of a new ticket machine","The fee against total savings over those years"], answer: 2, why: "A financial verdict depends on whether accumulated savings exceed the initial charge." },
      { question: "Which conclusion actually weighs effects?", options: ["Both sides can be discussed.","Daily savings justify the initial fee for regular users.","The pass costs money and saves money."], answer: 1, why: "The writer gives a verdict and specifies who gains enough to justify the cost." }
    ],
    practice: "Does moving school notices online have more advantages than disadvantages? Compare speed with the risk of excluding families without internet access.",
    sample: "Digital notices reach most parents quickly, but an online-only system can leave some families unaware of school closures. In my view, the risk of a child arriving at an empty school outweighs the convenience of instant delivery unless a telephone alternative is available."
  },
  {
    id: "causes-remedies", track: "essay", title: "Pair causes with workable solutions",
    goal: "Distinguish a cause from an effect and explain how a proposed action would help.",
    steps: [
      ["Trace the sequence","Take an issue such as food waste in school canteens. Fixed portions can leave younger children with more than they can eat. The discarded food then increases disposal costs. Portion size is a possible cause. Higher costs are a consequence."],
      ["Name someone who can act","“Steps should be taken” leaves the key decision open. A canteen manager could offer two portion sizes and allow second helpings. Explain why smaller initial servings reduce leftovers while still allowing hungry children to eat enough."],
      ["Check the fit","Read each recommendation beside its cause. Recycling bins may change where leftovers go, but they do little to prevent oversized meals. Mention a practical limit, such as a longer queue, and show how the school could handle it."]
    ],
    before: "People should be educated to solve food waste.",
    after: "Canteen staff could offer smaller first servings so that pupils take only as much as they expect to eat.",
    why: "The proposal identifies an actor, an action and the point where it interrupts the problem.",
    drills: [
      { question: "What is a possible cause of crowded peak-hour trains?", options: ["Passengers have to stand.","Many offices start work at the same time.","Some commuters feel uncomfortable."], answer: 1, why: "A shared start time concentrates demand. Standing and discomfort follow crowding." },
      { question: "Which action tackles that shared start time directly?", options: ["Employers stagger starting hours.","Passengers buy monthly passes.","Rail operators repaint stations."], answer: 0, why: "Different starting times spread commuting across a longer period." },
      { question: "Which sentence tests whether the proposal is practical?", options: ["Staff who serve customers may still need fixed hours.","The issue is important to society.","Trains have many uses."], answer: 0, why: "An exception identifies where the remedy may need adapting." }
    ],
    practice: "Write a short paragraph on why usable furniture is thrown away during house moves and what a council could do about it. Include a practical constraint.",
    sample: "People moving house may discard sound furniture because they have no vehicle large enough to deliver it to a charity. The council could arrange collections for local reuse centres. Since a van can make only a limited number of stops, residents could book a slot when they give notice on their tenancy."
  },
  {
    id: "two-part", track: "essay", title: "Handle mixed questions",
    goal: "Answer a factual question and a judgement question in the same essay.",
    steps: [
      ["Turn each question into a sentence","Consider “Why are more adults learning online? Is this a positive development?” Draft “Adults need flexible hours” and “The trend is broadly positive because it widens access.” These are separate claims, even though the same situation connects them."],
      ["Give each paragraph its own work","For the first part, explain what drives enrolment. Recorded lessons suit changing work shifts. For the second, establish the value of the result. A worker can now finish a qualification once available only to people free every Tuesday. Avoid simply repeating “flexible”."],
      ["Read the answer as a pair","Check that both questions receive support and that your judgement is visible. A limitation can sharpen the second answer. Online access may widen participation in theory courses while offering limited opportunities for supervised practical work."]
    ],
    before: "Online learning is popular because people like it, and it is popular worldwide.",
    after: "Changing shifts make fixed class times difficult for many adults. I welcome the growth of recorded courses because they give these workers a route back into education.",
    why: "The first sentence identifies a cause. The second evaluates the consequence for a defined group.",
    drills: [
      { question: "“Why do graduates move abroad? Should employers try to retain them?” Which point answers the second part?", options: ["Salaries abroad can be higher.","Jobs overseas offer language practice.","Employers should offer promotion routes to retain trained staff."], answer: 2, why: "The second question asks for a decision about employer action." },
      { question: "Which pair answers “What causes the trend, and who benefits?”", options: ["Lower prices and first-time buyers","Two solutions and their costs","An opinion and a conclusion"], answer: 0, why: "The first item is a driver and the second identifies a group that gains." },
      { question: "A draft explains why tourists visit small towns but omits the requested effect on residents. What should you add?", options: ["A second tourist attraction","How visitor demand affects local rents","The history of international travel"], answer: 1, why: "Rents show a consequence for the residents named in the question." }
    ],
    practice: "Why do some companies recruit from abroad? Is this beneficial for existing staff? Answer in three sentences, including a condition.",
    sample: "Companies may recruit abroad when few local applicants have experience with a particular technology. Existing staff can gain new skills by working alongside the recruits. This benefit depends on managers allowing time for colleagues to teach one another."
  },
  {
    id: "challenge-claims", track: "essay", title: "Test a claim and close the essay",
    goal: "Handle objections, avoid unsupported certainty and finish with a reasoned judgement.",
    steps: [
      ["Look for a rival explanation","If students who join a reading club earn higher marks, they may already enjoy reading. The association alone cannot prove the club caused the improvement. Explain a plausible link, such as regular feedback, and match your certainty to the support you have."],
      ["Give an objection a fair hearing","A concession accepts a real limit. “A club may attract confident readers first” raises a concern about access. Respond by explaining what would make a difference, such as inviting beginners to a separate group. Keep the answer relevant to the proposal."],
      ["Resolve the question","Read your introduction and the main point of each paragraph. Use the conclusion to bring the reasons together in one judgement. If you have argued for wider access and discussed staff time, explain why a small weekly club is justified. Save any new argument for a body paragraph."]
    ],
    before: "The club clearly guarantees good marks, so everyone must attend.",
    after: "I support a weekly reading club because guided practice can help beginners, provided the school sets aside staff time for them.",
    why: "The conclusion matches the strength of the evidence and shows the condition on which the recommendation depends.",
    drills: [
      { question: "Students who cycle earn higher marks. What can this fact alone establish?", options: ["Cycling improves every student’s marks.","The two features occur together in the group observed.","Cyclists study less."], answer: 1, why: "The observation establishes an association. Other differences between the groups could explain it." },
      { question: "Which sentence concedes a real drawback of free entry?", options: ["Free entry can increase attendance.","Free entry is clearly ideal.","The museum would lose ticket income."], answer: 2, why: "Loss of income is a cost a supporter of free entry needs to address." },
      { question: "An essay discusses access and cost. Which ending uses only those points?", options: ["A weekly free day would widen access while preserving most ticket income.","The museum should also open a restaurant.","Tourism has a fascinating history."], answer: 0, why: "The proposal for a free day combines the two arguments already developed." }
    ],
    practice: "Conclude an essay supporting recorded lectures. You have argued that students can replay difficult sections but that live discussion remains valuable. Keep both ideas in your verdict.",
    sample: "Universities should offer recordings alongside live lectures. Students could then revisit difficult explanations while keeping the chance to question the lecturer and hear other interpretations."
  },
  {
    id: "read-visuals", track: "report", title: "Read the labels first",
    goal: "Write an accurate introduction using the subject, unit, place and time.",
    steps: [
      ["Identify the measure","Read the title, axes, key and footnotes before looking for a dramatic pattern. A graph of visits can count the same person many times. A graph of visitors may count each person once. Preserve that distinction in the opening sentence."],
      ["Check scale and dates","A value of 4.5 on an axis labelled “thousands of visits” means 4,500 visits. For a completed year, use the past tense when reporting observations. The visual itself can “show” these figures in the present. Mark projections with “is forecast to” or similar wording."],
      ["Orient the reader","Introduce the subject and coverage in your own words. “The table compares annual visits to three island museums between 2000 and 2010” gives enough context for the overview. Save detailed comparisons for the body and leave out personal opinions."]
    ],
    before: "The chart shows lots of people enjoying museums.",
    after: "The chart compares the number of visits to three island museums in 2010 and 2020.",
    why: "The chart counts visits, supplies two dates and gives no evidence about enjoyment.",
    drills: [
      { question: "A column headed “Revenue (£ millions)” contains 0.8. What does it represent?", options: ["£80,000","£800,000","£8 million"], answer: 1, why: "Multiply 0.8 by one million to get 800,000." },
      { question: "The only dates shown are 2005 and 2015. Which claim is justified by values of 18 and 30?", options: ["The figure was higher in 2015.","The figure rose every year.","The figure first reached 30 in 2015."], answer: 0, why: "Two observations show the endpoints. They leave the intervening years unknown." },
      { question: "A dashed line shows projections for 2040. Which wording fits?", options: ["Sales reached 80 units in 2040.","Sales have reached 80 units.","Sales are projected to reach 80 units in 2040."], answer: 2, why: "The forecast wording separates a prediction from an observed result." }
    ],
    practice: "Write one introductory sentence for a table of average monthly electricity use, measured in kilowatt-hours per household, in four towns in 2012 and 2022.",
    sample: "The table compares average monthly electricity consumption per household in four towns in 2012 and 2022, measured in kilowatt-hours."
  },
  {
    id: "overview", track: "report", title: "Write the overview",
    goal: "Select the patterns that explain the visual as a whole.",
    steps: [
      ["Step back from the numbers","Imagine covering the labels on a line chart. Which series rises overall? Which one changes direction or ends in front? For a single-year chart, look for dominant groups, large gaps and similarities. These are candidates for the overview."],
      ["Select a meaningful contrast","If cycling rises from 12 to 38 trips per day while driving falls from 42 to 30, the important result is a reversal in their ranking. Mention both the direction and the new leader. Use the actual counts later to show the size of the change."],
      ["Separate observation from explanation","An overview can follow the introduction or appear later if it is easy to find. Give a clear overall picture. A claim that new cycle lanes caused the change requires evidence in the visual. Keep unsupported explanations and recommendations out of the report."]
    ],
    before: "Overall, there were several interesting changes in the chart.",
    after: "Overall, cycling overtook driving as the more common way to travel, as bicycle trips increased and car journeys declined.",
    why: "The reader learns what changed and which mode ended ahead. The explanation stays within the figures.",
    drills: [
      { question: "North grew from 40 to 65, South from 20 to 30. Which overview captures both direction and rank?", options: ["Both grew, with North ahead at both dates.","North had 40 at the start.","South grew because of new jobs."], answer: 0, why: "The answer identifies the shared trend and relative positions without adding an external cause." },
      { question: "Market shares are 46%, 45% and 9%. Which feature deserves emphasis?", options: ["The smallest category nearly matched the largest.","One category had a majority.","The two leading categories were almost equal."], answer: 2, why: "A single point separates the leaders, and neither exceeds half." },
      { question: "Which statement goes beyond a chart of attendance alone?", options: ["Saturday had the highest attendance.","Families came because tickets were cheaper.","Visits fell between May and June."], answer: 1, why: "Attendance figures alone cannot establish motives or prices." }
    ],
    practice: "A ferry carried 70,000 passengers in 2010 and 40,000 in 2020. A rail line carried 30,000 and 90,000 respectively. Write an overview without exact figures.",
    sample: "Overall, rail overtook the ferry as the busier service. Rail passenger numbers tripled over the period, while ferry use declined substantially."
  },
  {
    id: "trend-language", track: "report", title: "Describe change accurately",
    goal: "Control starting points, destinations, differences and changes of direction.",
    steps: [
      ["Use from, to and by","If sales move from 80 units to 100, they rise by 20 units. The ending value follows “to”. The amount of change follows “by”. For a relative percentage increase, divide the gain by the starting value. Here, 20 divided by 80 gives 25%."],
      ["Match the word to the shape","A steady rise needs evidence of a fairly even path. A fluctuation involves changes of direction. A peak is the highest point within the period described. If a line falls after a peak and rises again, say how far it recovers."],
      ["Vary grammar without changing facts","Try “Sales rose sharply” and “There was a sharp rise in sales”. Use an adverb with the verb and an adjective with the noun. A second movement can follow “before”, as in “Output peaked at 60 before falling to 45”."]
    ],
    before: "Output rose by 90 after starting at 60.",
    after: "Output rose by 30 units, from 60 to 90.",
    why: "The revised sentence separates the gain from the final total. A rise of 90 would give a final value of 150.",
    drills: [
      { question: "A count falls from 80 to 60. What is the relative decline?", options: ["20%","33.3%","25%"], answer: 2, why: "The decrease is 20. Divide by the initial 80 to get one quarter." },
      { question: "Annual values are 25, 45, 37 and 41. Which description is accurate?", options: ["A peak at 45 followed by a fall and partial recovery","A steady rise to 41","A fall throughout the period"], answer: 0, why: "The final figure is above 37 but remains below the peak." },
      { question: "Which phrase is grammatically correct?", options: ["a gradual decline in sales","sales declined gradual","a gradually decline in sales"], answer: 0, why: "Gradual describes the noun decline. With the verb declined, use gradually." }
    ],
    practice: "Monthly orders from April to July were 120, 180, 90 and 110. Write two sentences identifying the peak and the size of the final recovery.",
    sample: "Orders climbed from 120 in April to a peak of 180 in May. They then halved in June before recovering by 20 to reach 110 in July."
  },
  {
    id: "static-data", track: "report", title: "Compare groups and shares",
    goal: "Group static figures and distinguish percentages from percentage points.",
    steps: [
      ["Find the whole","Check what each percentage is a share of. If 60% of one class and 40% of another cycle to school, the first has a higher proportion of cyclists. It could still have fewer cyclists if it is a much smaller class."],
      ["Choose a useful comparison","If one region has 60 shops and another 30, use “twice as many shops”. For quantities such as water, use “twice as much”. If two values are close, try “just above” or “roughly equal”. Compare like units and keep the labels attached."],
      ["Measure the gap correctly","A share of 45% is 15 percentage points above 30%. Relative to 30%, the larger share is 50% higher. To avoid ambiguity, use percentage points for direct subtraction. A single-year chart supports comparisons between groups, without showing change over time."]
    ],
    before: "In 2022, the figure increased from 30% in East to 45% in West.",
    after: "In 2022, the proportion was 15 percentage points higher in West than in East, at 45% and 30% respectively.",
    why: "The two areas were measured at the same time. “Respectively” pairs the places with the values in the same order.",
    drills: [
      { question: "What is the gap between 66% and 54%?", options: ["12% of the smaller share","12 percentage points","22 percentage points"], answer: 1, why: "Subtract the two percentages to obtain a 12-point gap." },
      { question: "A has 20% of 500 members and B has 40% of 200 members. Which count is larger?", options: ["B, with 200","Both have 100","A, with 100"], answer: 2, why: "A has 100 members in the subgroup, compared with 80 for B." },
      { question: "In one year, X used 90 litres and Y used 30. Which comparison fits?", options: ["X used three times as many water as Y.","X used three times as much water as Y.","Water use tripled over time."], answer: 1, why: "Water is uncountable. The data compare users in one year." }
    ],
    practice: "In a survey, 48% preferred fiction, 46% preferred history and 6% chose poetry. Compare the leading categories, then place poetry in context.",
    sample: "Fiction ranked first at 48%, just two percentage points ahead of history. Together these two genres accounted for 94% of preferences, leaving only 6% for poetry."
  },
  {
    id: "mixed-visuals", track: "report", title: "Link two visuals",
    goal: "Cover both charts, connect comparable evidence and keep different units separate.",
    steps: [
      ["Read each title independently","Suppose a line chart tracks annual cinema admissions from 2010 to 2020 and a pie chart divides 2020 admissions by age. One shows a trend. The other shows a breakdown at a single date. Label that shared date in your plan."],
      ["Plan an overview for both","If total admissions doubled and people under 25 accounted for just over half in 2020, include both findings. You can group details by visual when the measures differ. Where two charts share categories and dates, grouping by category may make comparisons easier."],
      ["Check any calculation against the labels","If 60% of 10,000 admissions were for under-25s, that means 6,000 admissions for this group. If 60% instead describes the town’s population, the same calculation is invalid. Look for an identical year, place and population before combining figures."]
    ],
    before: "Young people caused ticket sales to double over the decade.",
    after: "Admissions doubled over the decade. In the final year, visitors under 25 accounted for 60% of admissions.",
    why: "A breakdown for one year cannot establish which age group drove a decade of growth.",
    drills: [
      { question: "One visual shows annual visitors and another shows income in euros. Which direct calculation is invalid?", options: ["Adding visitors to euros for a total","Comparing revenue in two years","Comparing visitor counts in two years"], answer: 0, why: "The two measures have different units, so their sum has no clear meaning." },
      { question: "A 2020 chart divides 40,000 trips by purpose. Work accounts for 35%. How many work trips were there?", options: ["1,400","26,000","14,000"], answer: 2, why: "Multiply 40,000 by 0.35. The remaining 26,000 had other purposes." },
      { question: "A line shows rising enrolment from 2010 to 2020. A table shows 2020 subjects only. What can you report?", options: ["Every subject grew.","Science caused the increase.","Total enrolment rose and the final subject mix is known."], answer: 2, why: "One subject breakdown cannot show how each subject changed." }
    ],
    practice: "A chart gives library loans of 20,000 in 2015 and 30,000 in 2020. A second chart divides 2020 loans into print (70%) and digital (30%). Give an overview and one linked detail.",
    sample: "Overall, lending grew by half between 2015 and 2020, and print was the more common format in the final year. Of the 30,000 loans in 2020, 21,000 were for printed material."
  },
  {
    id: "process", track: "report", title: "Follow a process diagram",
    goal: "Explain the main phases, sequence, branches and return paths.",
    steps: [
      ["Trace every arrow","Find the input and final output, or the point where a cycle repeats. Follow each branch until it rejoins another stage or ends separately. For a returnable bottle system, damaged bottles may leave the line while intact ones move on to washing."],
      ["Summarise the structure","Describe the transformation and the broad phases. For example, “Bottles pass through inspection and cleaning before being refilled and returned to shops.” A cycle can start at any clearly labelled stage if you show how the final stage leads back to it."],
      ["Choose the voice by meaning","Use a passive form when the material matters and the worker is unnamed, as in “The beans are dried.” Use an active verb for a natural change, as in “The seeds germinate.” Include temperatures, times or equipment only where the diagram supplies them."]
    ],
    before: "Then they do something to the bottles and then it finishes.",
    after: "After inspection, damaged bottles are removed and the remaining bottles are washed before refilling.",
    why: "The revision makes the two paths clear and preserves the order of the stages.",
    drills: [
      { question: "The arrows show collection, sorting, then washing. Which sentence follows the arrows?", options: ["Bottles are sorted after washing.","Collected bottles are sorted before washing.","Washing takes place before collection."], answer: 1, why: "Sorting sits between collection and washing." },
      { question: "Which sentence expresses a natural change in the active voice?", options: ["The seeds germinate.","The seeds are collected.","The seeds are packed."], answer: 0, why: "Germinate describes what the seeds themselves do." },
      { question: "An arrow runs from shops back to the collection point. What should the overview indicate?", options: ["All items are discarded after sale.","Items return for another cycle.","The shops manufacture the goods."], answer: 1, why: "The return arrow connects the end of one round to the start of another." }
    ],
    practice: "Describe this paper-making sequence in three sentences. Waste paper is sorted. Staples are removed. Paper is mixed with water. The pulp is pressed and dried into sheets. Include a short overview.",
    sample: "Overall, waste paper is cleaned and turned into pulp before being formed into sheets. First, the paper is sorted and any staples are removed. The paper is then mixed with water to produce pulp, which is pressed and dried to make new sheets."
  },
  {
    id: "maps", track: "report", title: "Describe maps and plans",
    goal: "Locate changes relative to stable features and distinguish proposals from completed work.",
    steps: [
      ["Orient the reader","Check the dates, compass, labels and boundary of the site. Choose one landmark present on both plans, such as a river or the main entrance. If no compass is shown, use the left of the plan or a named feature as a reference."],
      ["Group the changes","Find the major shift in use, such as farmland becoming housing. Then organise details by area or purpose. “A footpath now links the station to the square” tells the reader how the site connects. Mention a prominent unchanged feature to anchor the comparison."],
      ["Distinguish movement from replacement","If the post office appears in a different location, it has moved. If flats now occupy its old site, the building there has been replaced or converted, depending on the labels. For a proposed layout use “is planned” or “would replace”. Avoid guessing why the change was made."]
    ],
    before: "They built a nice shop somewhere near the park.",
    after: "Under the proposed plan, a shop would replace the car park immediately west of the main gate.",
    why: "The location and previous use are explicit. The conditional form marks a proposed change, and the personal judgement is gone.",
    drills: [
      { question: "A proposed plan adds a footbridge. Which phrase respects its status?", options: ["A bridge had already opened.","A footbridge is planned.","A bridge has replaced the ferry."], answer: 1, why: "The plan shows an intention. It does not confirm that construction is complete." },
      { question: "The hall is north of the pond. Where is the pond in relation to the hall?", options: ["North of the hall","South of the hall","East of the hall"], answer: 1, why: "Reverse the direction when you reverse the reference point." },
      { question: "Two maps show a farm replaced by streets and houses, with a canal unchanged. Which overview fits?", options: ["The canal was widened for new housing.","The farm expanded across the canal.","The site became residential while the canal remained in place."], answer: 2, why: "The overview includes both the main change and a stable landmark." }
    ],
    practice: "In 2000, a mill stood west of a river and fields lay east of it. By 2020, the mill had become a gallery and houses occupied the fields. The bridge stayed in place. Summarise the changes in two sentences.",
    sample: "Between 2000 and 2020, the mill west of the river was converted into a gallery, while the fields on the eastern side gave way to housing. The bridge remained in its original position."
  },
  {
    id: "letter-plan", track: "letter", title: "Cover the whole letter task",
    goal: "Turn three bullet points into a purposeful letter for one reader.",
    steps: [
      ["Picture the reader","A friend, your regular tutor and an unknown hotel manager need different levels of background. Ask what the reader already knows and what you want them to do. Follow any opening supplied in the task. Postal addresses are unnecessary."],
      ["Check for hidden pairs","A bullet asking “where and when you lost the bag” contains two requests. Give both the location and time. Then add a useful detail, such as a seat number, that helps the reader act. Repeat this check for all three bullets."],
      ["Write connected paragraphs","Open with your purpose, group related information and close with the result you hope for. You can use one paragraph per point if that fits. Expand each point enough to be useful and make sure the complete letter reaches at least 150 words."]
    ],
    before: "I am writing about a bag. Please help me.",
    after: "I am writing to ask whether a brown canvas bag was found under seat 14 on yesterday’s evening coach from Leeds.",
    why: "The reader learns what to look for, where to check and why the writer has contacted the company.",
    drills: [
      { question: "A bullet says “Explain what went wrong and how this affected you.” Which covers both parts?", options: ["The lift broke, so I had to carry my luggage up five floors.","The lift stopped working.","My stay was inconvenient."], answer: 0, why: "The broken lift is the fault. Carrying luggage upstairs explains the personal consequence." },
      { question: "Which opening makes the purpose clear to a course organiser?", options: ["I am writing to request a transfer to the evening class.","There are many courses in my area.","Education is important to me."], answer: 0, why: "A transfer request tells the organiser what decision is needed." },
      { question: "How should the three prompt bullets appear in your answer?", options: ["As copied headings with notes underneath","As a checklist after the signature","As developed points in the body of the letter"], answer: 2, why: "Use the bullets to plan a connected letter and check that every instruction is covered." }
    ],
    practice: "Write the opening and first detail of a letter to a train company. Ask about a lost blue jacket, giving the journey, date and where you left it. Supply plausible details.",
    sample: "I am writing to ask whether anyone has handed in a blue jacket that I left on the train from York to Leeds on 6 May. I was sitting in coach B and left the jacket on the rack above seat 19."
  },
  {
    id: "register", track: "letter", title: "Match tone to the reader",
    goal: "Choose an appropriate greeting, level of politeness and sign-off.",
    steps: [
      ["Choose the relationship","Register means the style you use with a particular reader. An unknown official usually calls for a formal letter. A supervisor you know may suit a polite, semi-formal tone. With a close friend, use a first name, contractions and shared details where natural."],
      ["Adjust the request","Compare “Could you confirm whether the room is available?” with “Can you let me know if the room’s free?” Both ask for the same information. The first fits a business enquiry. The second sounds natural between friends. Keep the chosen tone through the final line."],
      ["Match the close","In a common British convention, pair “Dear Sir or Madam” with “Yours faithfully” and a named formal greeting such as “Dear Ms Khan” with “Yours sincerely”. “Best wishes” or “See you soon” may fit a friend. Respect any greeting the prompt supplies."]
    ],
    before: "Dear Mr Reed, can you sort this out for me, mate?",
    after: "Dear Mr Reed, could you please confirm whether the revised timetable has been approved?",
    why: "The title suggests a professional relationship. A specific, polite request carries that tone into the body.",
    drills: [
      { question: "Which line best suits a close friend who offered a spare room?", options: ["Your offer of accommodation is hereby acknowledged.","Thanks for letting me stay with you next week!","I request formal confirmation of your offer."], answer: 1, why: "The thanks and conversational wording suit a personal favour." },
      { question: "Using the British convention taught here, which close matches “Dear Sir or Madam”?", options: ["Yours faithfully","Lots of love","See you soon"], answer: 0, why: "This convention pairs the unnamed formal greeting with Yours faithfully." },
      { question: "Which sentence suits a polite request to a supervisor you know?", options: ["Change my shift immediately.","I demand an alteration to my employment arrangements.","Could we discuss swapping my Friday shift?"], answer: 2, why: "A direct question leaves room for discussion and names the exact request." }
    ],
    practice: "Ask about the start time of a Saturday workshop twice. First write to an unfamiliar organiser, then to a close friend who is also attending.",
    sample: "Could you please confirm what time Saturday’s workshop begins?\n\nDo you know when we’re supposed to be there on Saturday?"
  },
  {
    id: "formal-request", track: "letter", title: "Make a complaint or request",
    goal: "Give verifiable details, explain the impact and ask for a realistic remedy.",
    steps: [
      ["Make the problem traceable","Identify the transaction or service near the start. Give a date, booking number or item description if useful. Realistic details can fill gaps in a letter scenario. Keep any facts supplied by the task unchanged."],
      ["Separate facts from blame","“The desk arrived without the screws listed in the instructions” gives a fact the supplier can check. Follow it with the effect, such as having no desk for a home office. Guessing that a worker was careless adds little to the request."],
      ["Give the reader a next step","Ask for the specific remedy that would solve the problem, such as delivery of the missing parts. If time matters, explain the deadline. In an indirect question, keep statement word order, as in “Could you tell me when the parts will arrive?”"]
    ],
    before: "Your service is awful and I demand you do something.",
    after: "Could you send the missing screws by Friday so that I can assemble the desk before I start work on Monday?",
    why: "The reader has a clear action, a deadline and a reason to prioritise the request.",
    drills: [
      { question: "Which fact best helps a hotel trace a disputed charge?", options: ["I travel frequently.","My friends recommended the hotel.","The £45 charge appears on invoice 713."], answer: 2, why: "The amount and reference number point to a particular record." },
      { question: "Which indirect question uses standard word order?", options: ["Could you tell me when it will arrive?","Could you tell me when will it arrive?","Could you tell me when it arrive?"], answer: 0, why: "After the question opening, the embedded clause uses subject before auxiliary, “it will”." },
      { question: "A coat arrived in the wrong size. Which request is most actionable?", options: ["Could you exchange the size 10 coat for the size 12 I ordered?","Can you explain why nothing works?","Please improve the quality of your service."], answer: 0, why: "The supplier can identify the mistake and the exact replacement needed." }
    ],
    practice: "Write a short complaint paragraph to a printer. You received 40 event programmes after paying for 60. Explain the consequence and ask for a remedy before Thursday’s performance.",
    sample: "Only 40 of the 60 programmes I paid for arrived this morning. As all the seats for Thursday’s performance have been sold, twenty guests will be without a copy. Could you please deliver the remaining twenty programmes by Wednesday afternoon at no extra charge?"
  },
  {
    id: "personal-letter", track: "letter", title: "Apologise and make arrangements",
    goal: "Write a personal letter that acknowledges inconvenience and offers a practical alternative.",
    steps: [
      ["Lead with the news","If you need to cancel a visit, tell your friend early and sound like someone who knows them. “I’m really sorry I can’t help you move on Saturday” makes the broken commitment clear. Give a brief reason without letting it take over the letter."],
      ["Acknowledge the effect","Imagine what changes for the reader. A friend moving house may now have to carry boxes alone or pay for help. Refer to a specific inconvenience. This shows why the apology matters and gives you a natural way to offer help."],
      ["Offer a workable alternative","Suggest a time and task, then invite a reply. “I could pack the kitchen on Friday evening. Would six suit you?” If the task also asks for an invitation or directions, give those details before signing off in the same friendly tone."]
    ],
    before: "Sorry for the inconvenience. We can do something later.",
    after: "I’m sorry I can’t help on Saturday. Could I come round on Friday evening to pack the kitchen with you?",
    why: "The apology names the missed commitment and the new plan gives the friend something concrete to accept.",
    drills: [
      { question: "You missed a friend’s concert. Which line recognises what mattered to them?", options: ["There are many concerts in town.","I know how much work you put into your first solo.","Tickets can be expensive."], answer: 1, why: "Mentioning the solo shows awareness of how much the occasion meant to the friend." },
      { question: "Which offer could a friend act on immediately?", options: ["We should arrange something sometime.","I might be around one day.","I can pick you up at the station at seven on Friday."], answer: 2, why: "The action, place and time are all clear." },
      { question: "Which close keeps a warm, informal tone?", options: ["I await your formal response.","Let me know if Sunday works for you. Love, Jo","I trust that you will process this request."], answer: 1, why: "The friendly invitation to reply and personal sign-off match a close relationship." }
    ],
    practice: "Write a short note to a friend. You promised to cook together on Friday, but your shift has changed. Apologise, acknowledge the preparations and propose a new plan.",
    sample: "Hi Lea,\n\nI’m really sorry, but I’ve been put on the late shift this Friday and won’t be back in time to cook with you. I know you’ve already bought the ingredients. Could I come over on Thursday instead? I’ll bring dessert and take care of the washing-up.\n\nLove,\nSam"
  }
];
