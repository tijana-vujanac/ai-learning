// Module content for Paradaya PM Academy.
// IDs (m01, m02…) and step order are keys for saved answers (m01_s1 = module 1, step 1).
// Never rename an id or insert/reorder steps in a module with saved work: add new steps at the end.
// To unlock a module: remove locked:true and add why, terms, steps, done, quiz (see m01).
window.PPA_MODULES=[
{id:"m01",n:1,group:"Core PM",title:"Discovery",artifact:"One-pager: top 3 problems of diaspora buyers, with real quotes",
why:["Discovery means finding out what problems users really have, before you build anything.","Most products fail because they solve a problem nobody has. In interviews, PMs are always asked: \"How did you know users needed this?\" After this module you'll have a real answer for Paradaya."],
terms:[["Assumption","something you believe but haven't proven"],["Synthesis","turning many notes into a few clear themes"],["Opportunity","a user problem worth solving"]],
steps:[
{t:"Write your assumptions",min:10,how:"Write 5 things you believe about diaspora buyers and local agents. Example: \"Diaspora buyers don't trust photos alone.\"",ph:"1. \n2. \n3. \n4. \n5. "},
{t:"Make an interview guide",min:15,how:"Ask Claude for a guide, then paste the final version here.",prompt:"Write a 30-min interview guide for Serbian diaspora people who might buy rural property in Serbia. Test these assumptions: [paste]. Ask about past behaviour, not opinions. No leading questions. Max 10 questions.",ph:"Paste your final interview guide"},
{t:"Interview 3 people",min:90,how:"2 diaspora people and 1 local agent, 30 min each. Ask permission to record. Get transcripts (Zoom, Meet or Granola).",ph:"Who you talked to, date, and your top 3 notes per person"},
{t:"Synthesise with AI",min:30,how:"Paste the transcripts into Claude with this prompt. Then check every quote against the transcript, because AI can make up quotes.",prompt:"Here are 3 interview transcripts. List the main problems people described. For each one give: how many people mentioned it, 1–2 exact quotes, and what they do today instead. Mark which of my assumptions were confirmed, rejected or unclear.",ph:"Paste the themes you checked"},
{t:"Write the one-pager",min:30,how:"Top 3 problems, the evidence for each, what surprised you, what you'll change in Paradaya.",ph:"Problem 1: …\nEvidence: …\n\nProblem 2: …"},
{t:"Bonus: Claude Code tagging",min:45,how:"Collect 30+ posts from diaspora Facebook groups or forums about buying property back home into a CSV. Ask Claude Code to tag each post by problem and count them.",prompt:"Read posts.csv. Tag each post with the main problem it describes (max 8 tags). Output a table: tag, count, 2 example posts. Save as themes.md.",ph:"Paste the summary table"}],
done:"You have a one-page \"Top 3 problems of diaspora buyers\" with real quotes.",
quiz:[
{q:"Which interview question gives you the most reliable answer?",o:["Would you use an app to buy rural property?","Tell me about the last time you looked at property in Serbia. What did you do?","How much would you pay for this app?","Do you like our idea?"],a:1,e:"Past behaviour is real. Opinions about the future are guesses, and people are polite about your idea."},
{q:"What is an assumption?",o:["A proven fact about users","Something you believe but haven't proven yet","A feature request","A metric"],a:1,e:"Discovery turns assumptions into evidence, or kills them."},
{q:"AI summarised your interviews with quotes. What must you do next?",o:["Paste them straight into the deck","Check each quote against the transcript","Ask the AI if it's sure","Nothing, AI doesn't make mistakes with quotes"],a:1,e:"Models can invent plausible quotes. Always verify against the source."},
{q:"Only 1 of 3 people mentioned a problem, but very strongly. What do you do?",o:["Build a solution right away","Ignore it","Note it as a signal and test it in more interviews","Remove it from your notes"],a:2,e:"One strong signal is worth testing, not building on yet."},
{q:"What is the main output of discovery?",o:["A list of features","Clear user problems worth solving, with evidence","A finished design","A roadmap with dates"],a:1,e:"Problems first. Features come later."}]},
{id:"m02",n:2,group:"Core PM",title:"Users & jobs-to-be-done",artifact:"2 personas (buyer, local agent) built from interviews",
why:["You can't build well for \"everyone\". A persona is a short, evidence-based picture of one type of user.","A job-to-be-done (JTBD) is the progress a person wants to make: \"When [situation], I want to [motivation], so I can [outcome].\" It keeps you focused on the need, not the feature."],
terms:[["Persona","a type of user, based on real data"],["JTBD","the progress a user wants to make"],["Journey map","the steps a user goes through, with pain points"]],
steps:[
{t:"List your user types",min:10,how:"Write every type of person who touches Paradaya. Example: diaspora buyer, local agent, seller, city family looking for a weekend house.",ph:"User type – what they want in one line"},
{t:"Write 2 JTBD statements",min:20,how:"One for the diaspora buyer, one for the local agent. Use your Module 1 interviews.",prompt:"Using these interview notes, write 3 JTBD statements for [user type] in the format \"When…, I want to…, so I can…\". Use only what people actually said, and show the quote behind each.",ph:"When …, I want to …, so I can …"},
{t:"Build 2 one-page personas",min:30,how:"Ask Claude to draft them, then delete anything you can't back up with evidence.",prompt:"Create a one-page persona for [user type] from these notes: goals, frustrations, current tools, quote, what would make them trust Paradaya. Mark anything you guessed with (guess).",ph:"Persona 1: …\n\nPersona 2: …"},
{t:"Map the buyer journey",min:30,how:"From \"first idea of moving\" to \"keys in hand\". For each step: what they do, what they feel, where it hurts.",ph:"1. Idea → feels … → pain: …\n2. Search → …"},
{t:"Pick your primary user",min:10,how:"Which ONE user does the MVP serve first, and why? Two sentences.",ph:"Primary user: … because …"}],
done:"You have 2 personas, 2 JTBD statements and a buyer journey map.",
quiz:[
{q:"Which is the JTBD format?",o:["As a user I want a button","When …, I want to …, so I can …","Given … when … then …","Persona name, age, job"],a:1,e:"Situation, motivation, outcome."},
{q:"A good persona is built from…",o:["Your imagination","Demographics only","Real interview and usage data","The CEO's opinion"],a:2,e:"Without evidence a persona is just a story."},
{q:"Why pick one primary user for the MVP?",o:["It's a rule of Scrum","To focus: you can't serve everyone well at the start","Investors require it","It's not important"],a:1,e:"Focus makes the first version good for someone."},
{q:"What does a customer journey map show?",o:["The database schema","The steps a user goes through, with feelings and pain points","The marketing budget","The sprint plan"],a:1,e:"It shows where to help most."},
{q:"Which one is a job, not a feature?",o:["Auction button","Map layer toggle","Feel sure the land is legally clean before I send money","Push notifications"],a:2,e:"Jobs describe the need. Features are one way to meet it."}]},
{id:"m03",n:3,group:"Core PM",title:"Strategy & positioning",artifact:"1-page Paradaya strategy + pre-mortem",
why:["Strategy means choosing where to play and how to win, and what you will NOT do.","Positioning says in one sentence why someone should pick Paradaya over the alternatives, including \"doing nothing\" or a Facebook group."],
terms:[["Positioning","why you, versus the alternatives"],["Bet","a choice you make without full certainty"],["Pre-mortem","imagine it failed, then list why"]],
steps:[
{t:"Scan the alternatives",min:30,how:"List 5 things buyers use today instead of Paradaya: property portals, local agents, Facebook groups, family and friends, doing nothing. Open the sources Claude cites.",prompt:"List the main ways Serbian diaspora people find and buy rural property in Serbia today. For each: who uses it, strengths, weaknesses, and a source link.",ph:"Alternative – strength – weakness"},
{t:"Write your positioning statement",min:15,how:"For [user] who [need], Paradaya is a [category] that [key benefit]. Unlike [alternative], we [difference].",ph:"For … who …, Paradaya is …"},
{t:"Choose 3 bets and 3 no's",min:20,how:"3 things you'll focus on in the next 6 months, and 3 things you will deliberately NOT do.",ph:"Bets:\n1.\n2.\n3.\nNot doing:\n1.\n2.\n3."},
{t:"Run a pre-mortem",min:20,how:"Ask Claude to attack your plan. Keep the top 5 risks and a fix for each.",prompt:"It's December 2027 and Paradaya failed. Here's our strategy: [paste]. Give the 5 most likely reasons it failed, ranked, and an early warning sign for each.",ph:"Risk – warning sign – what we'll do"},
{t:"Write the 1-page strategy",min:30,how:"Combine: target user, problem, positioning, 3 bets, 3 no's, top risks.",ph:"Paste your 1-page strategy"}],
done:"You have a 1-page strategy with a pre-mortem.",
quiz:[
{q:"Strategy is mostly about…",o:["Doing as many features as possible","Making choices, including what not to do","Writing a long document","Copying the biggest competitor"],a:1,e:"Saying no is part of strategy."},
{q:"What is a pre-mortem?",o:["A review after launch","Imagining the project failed and listing why, before you start","A legal check","A design review"],a:1,e:"It finds risks while they're still cheap to fix."},
{q:"Do Facebook groups count as a competitor?",o:["No, only apps count","Yes, anything users use today to solve the problem counts","Only if they charge money","Only in the US"],a:1,e:"Your real competition is what people do today."},
{q:"A good positioning statement names…",o:["Your tech stack","The target user, their need, and how you're different","Your team members","Your prices only"],a:1,e:"User, need, difference."},
{q:"When you use AI for competitor research, you should…",o:["Trust it completely","Open and check the sources, since facts and prices change","Avoid sources","Use only the first answer"],a:1,e:"Verify before you rely on it."}]},
{id:"m04",n:4,group:"Core PM",title:"Prioritisation & roadmap",artifact:"Scored backlog + Now / Next / Later roadmap for the MVP",locked:true},
{id:"m05",n:5,group:"Core PM",title:"PRDs & user stories",artifact:"PRD for auction + escrow, stories with acceptance criteria",locked:true},
{id:"m06",n:6,group:"Core PM",title:"Metrics & analytics",artifact:"North Star metric, tracking plan, first PostHog dashboard",locked:true},
{id:"m07",n:7,group:"Core PM",title:"Experiments",artifact:"A/B test plan for onboarding",locked:true},
{id:"m08",n:8,group:"Core PM",title:"Delivery & stakeholders",artifact:"Sprint plan, release notes, update to agents and investors",locked:true},
{id:"m09",n:9,group:"AI PM",title:"Prototyping with AI",artifact:"Clickable Lovable prototype tested with 3 users",locked:true},
{id:"m10",n:10,group:"AI PM",title:"AI basics & prompting",artifact:"Paradaya prompt library (10 tested prompts)",locked:true},
{id:"m11",n:11,group:"AI PM",title:"Building an AI feature",artifact:"AI listing-description generator + eval set + cost per use",locked:true},
{id:"m12",n:12,group:"AI PM",title:"Automation & agents",artifact:"n8n workflow: new listing → AI check → notify agent",locked:true},
{id:"m13",n:13,group:"Get hired",title:"Portfolio & interviews",artifact:"3 case studies + 2 mock interviews",locked:true}];
