export const card="rounded-2xl border border-white/10 bg-gradient-to-br from-[#101a3d] to-[#0b1330] p-4";
export const btn="rounded-xl bg-blue-500 hover:bg-blue-400 active:scale-95 transition px-4 py-2 font-semibold";
export const field="w-full rounded-xl bg-black/40 border border-white/15 p-3";

// [English, Somali]
export const L={
py1:{t:["Basic: make the robot talk","Bilow: robot-ka hadalsii"],d:["Use robot.say() to greet.","Isticmaal robot.say() si aad u salaanto."],code:'robot.say("Salaam!")'},
py2:{t:["Intermediate: avoid the rock","Dhexdhexaad: dhagaxa ka bood"],d:["Reach square 5 without landing on square 3. Use for, if, robot.rock_ahead() and robot.jump().","Gaar god 5 adigoon ku degin god 3. Isticmaal for, if, robot.rock_ahead() iyo robot.jump()."],code:"for i in range(5):\n    robot.move()"},
py3:{t:["Advanced: functions and lists","Sare: functions iyo lists"],d:["Write a function that adds [1,2,3], then make the robot say the result.","Qor function isku dara [1,2,3], robot-kana ha sheego natiijada."],code:"numbers = [1, 2, 3]\n"},
fx1:{t:["Basic: read a candle","Bilow: akhri shumac"],d:["Open 10, close 15. Is the candle bullish or bearish?","Open 10, close 15. Ma bullish baa mise bearish?"],opts:["bullish","bearish"]},
fx2:{t:["Intermediate: name the pattern","Dhexdhexaad: magacow qaabka"],d:["Small body at the top, long lower wick, after a fall. Which candle is it?","Jir yar oo sare, dabo dheer oo hoose, hoos u dhac kadib. Waa shumacee?"],opts:["doji","hammer","engulfing"]},
fx3:{t:["Advanced: manage risk","Sare: maaree khatarta"],d:["Balance $1000, risk 1%, stop loss $5 per unit. How many units?","Haraaga $1000, khatar 1%, stop loss $5 halkii unug. Immisa unug?"]},
cy1:{t:["Basic: Linux terminal","Bilow: Linux terminal"],d:["Find the hidden flag with ls, cd and cat.","Calanka qarsoon ku raadi ls, cd iyo cat."]},
cy2:{t:["Intermediate: encryption","Dhexdhexaad: sir-gelinta"],d:["Each letter was shifted 3 forward. Decrypt: VDODDP","Xaraf kasta 3 ayaa hore loo riixay. Fur: VDODDP"]},
cy3:{t:["Advanced: defend the website","Sare: difaac website-ka"],d:["A login form is open to SQL injection. What is the right fix?","Foom login ah waxaa ku furan SQL injection. Waa maxay xalka saxda ah?"],opts:["hide the error message","parameterized","block the quote character"]}
};
export const W={py:["Python World","Dunida Python","#3b82f6"],fx:["Forex World","Dunida Forex","#22c55e"],cy:["Cyber Security World","Dunida Amniga","#a855f7"]};

