module.exports.config = {
  name: "joinNoti",
  eventType: ["log:subscribe"],
  version: "1.0.4",
  credits: "𝙋𝙧𝙞𝙮𝙖𝙣𝙨𝙝 𝙍𝙖𝙟𝙥𝙪𝙩",
  description: "Notification of bots or people entering groups with random gif/photo/video",
  dependencies: {
    "fs-extra": "",
    "path": "",
    "pidusage": ""
  }
};

module.exports.onLoad = function () {
  const { existsSync, mkdirSync } = global.nodemodule["fs-extra"];
  const { join } = global.nodemodule["path"];

  const path = join(__dirname, "cache", "joinvideo");
  if (!existsSync(path)) mkdirSync(path, { recursive: true });

  const path2 = join(__dirname, "cache", "joinvideo", "randomgif");
  if (!existsSync(path2)) mkdirSync(path2, { recursive: true });

  return;
}

module.exports.run = async function ({ api, event }) {
  const { join } = global.nodemodule["path"];
  const { threadID } = event;

  // ===== BOT JOIN =====
  if (event.logMessageData.addedParticipants.some(i => i.userFbId == api.getCurrentUserID())) {
    api.changeNickname(
      `[ ${global.config.PREFIX} ] • ${(!global.config.BOTNAME) ? " " : global.config.BOTNAME}`,
      threadID,
      api.getCurrentUserID()
    );
    const fs = require("fs");
    return api.sendMessage("", event.threadID, () =>
      api.sendMessage({
        body:
`लो में आ गया आपका ✦ऋषिकेश✦ बॉट, जल्दी से स्वागत करो हमारा 😀👈
●============================================●
और मेरे प्यारे दोस्तों, जल्दी से मेरे बॉस "ऋषिकेश" को रिक्वेस्ट भेज दो 😌👈
●============================================●
https://www.facebook.com/julmijaat1008?mibextid=ZbWKwL
●============================================●
प्रीफिक्स ➤ 👉 ${global.config.PREFIX} 👈
●============================================●
बॉट अप्रूवल के लिए ${global.config.PREFIX}request लिख कर भेज दो 🙂🖐️`,
        attachment: fs.createReadStream(__dirname + "/cache/botjoin.mp4")
      }, threadID)
    );
  }

  // ===== MEMBER JOIN =====
  else {
    try {
      const { createReadStream, existsSync, mkdirSync, readdirSync } = global.nodemodule["fs-extra"];
      let { threadName, participantIDs } = await api.getThreadInfo(threadID);

      const threadData = global.data.threadData.get(parseInt(threadID)) || {};
      const path = join(__dirname, "cache", "joinvideo");
      const pathGif = join(path, `${threadID}.video`);

      var mentions = [], nameArray = [], memLength = [], i = 0;

      for (id in event.logMessageData.addedParticipants) {
        const userName = event.logMessageData.addedParticipants[id].fullName;
        nameArray.push(userName);
        mentions.push({ tag: userName, id });
        memLength.push(participantIDs.length - i++);
      }
      memLength.sort((a, b) => a - b);

      (typeof threadData.customJoin == "undefined")
        ? msg =
`─━━◉❖✦ऋषिकेश✦≛✦बॉट✦❖◉━━─━━━━━━━━━━✤━━━━━━━━
राम राम जी ❘✤ {name} ✤❘
हमारे परिवार ग्रुप में आपका बहुत-बहुत स्वागत है 😘🎉
━━━━━━━━━✤━━━━━━━━
आप हमारे ग्रुप 〈✶ {threadName} ✶〉 के 『 {soThanhVien} 』 नंबर के सदस्य हैं 😇
━━━━━━━━━━✤━━━━━━━━
🌸 बॉट ओनर 🥵〖─━━◉❖ऋषिकेश❖◉━━─〗😎
━━━━━━━━━━✤━━━━━━━
कृपया ग्रुप में गाली-गलौज या स्पैम न करें 🐼
वरना एडमिनिस्ट्रेटर आपको रिमूव कर देंगे 😈
━━━━━━━━━━✤━━━━━━━━
ग्रुप के नियमों का पालन करें और अपने भाई-बहनों का सम्मान करें 🤗
━━━━━━━━━━✤━━━━━━━━
🫡 अगर आप मेसेंजर चैटबॉट इस्तेमाल करते हैं 😜
« बॉट प्रीफिक्स [#] टाइप करके हेल्प/मेनू देखें »
━━━━━━━━━━✤━━━━━━━━
🐸🍧 मज़े करें और ग्रुप में एक्टिव रहें ☜🐚
━━━━━━━━━━✤━━━━━━━━
─━━◉❖ऋषिकेश❖◉━━─`
        : msg = threadData.customJoin;

      msg = msg
        .replace(/\{name}/g, nameArray.join(', '))
        .replace(/\{type}/g, (memLength.length > 1) ? 'Friends' : 'Friend')
        .replace(/\{soThanhVien}/g, memLength.join(', '))
        .replace(/\{threadName}/g, threadName);

      if (!existsSync(path)) mkdirSync(path, { recursive: true });

      const randomPath = readdirSync(join(__dirname, "cache", "joinvideo", "randomgif"));

      if (existsSync(pathGif))
        formPush = { body: msg, attachment: createReadStream(pathGif), mentions };
      else if (randomPath.length != 0) {
        const pathRandom = join(__dirname, "cache", "joinvideo", "randomgif",
          `${randomPath[Math.floor(Math.random() * randomPath.length)]}`);
        formPush = { body: msg, attachment: createReadStream(pathRandom), mentions };
      }
      else
        formPush = { body: msg, mentions };

      return api.sendMessage(formPush, threadID);

    } catch (e) { return console.log(e) };
  }
}