// --- 測驗資料與結果資料 (集中整理區) ---

const quizData = [
    {
        question: "當你來到一個未知的星球，你第一件想做的事情是？",
        options: [
            { text: "尋找當地的原住民交流", scores: { "追光赤子": 2, "披星舞者": 2, "無束遊子": 1 } },
            { text: "探索星球的地理與未知遺跡", scores: { "長夜行人": 2, "群星的探險家": 2, "時光哨衛": 1 } },
            { text: "尋找能夠挑戰的強大敵或困難", scores: { "銀海先驅": 2, "四海信使": 2 } },
            { text: "隨心所欲，沒有什麼特定目標", scores: { "無束遊子": 2, "時光哨衛": 1, "四海信使": 1 } }
        ]
    },
    {
        question: "在旅途中，如果遇到阻礙你前進的路障，你會？",
        options: [
            { text: "找尋其他可以繞過的路徑", scores: { "長夜行人": 2, "時光哨衛": 2 } },
            { text: "憑藉力量或計畫強行突破", scores: { "銀海先驅": 2, "四海信使": 1 } },
            { text: "看看有沒有其他人也遇到困難，一起解決", scores: { "追光赤子": 2, "啟明信標": 2, "群星的探險家": 1 } },
            { text: "覺得這是個有趣的意外，順其自然", scores: { "披星舞者": 2, "無束遊子": 2 } }
        ]
    },
    {
        question: "你認為「開拓」的意義在於？",
        options: [
            { text: "征服星海，寫下不朽的紀錄", scores: { "銀海先驅": 2, "啟明信標": 1, "四海信使": 1 } },
            { text: "記錄知識，探索宇宙的真理", scores: { "長夜行人": 2, "時光哨衛": 2, "群星的探險家": 1 } },
            { text: "結識不同的靈魂，體驗豐富的情感", scores: { "披星舞者": 2, "追光赤子": 2 } },
            { text: "永遠在路上，享受自由與未知", scores: { "無束遊子": 2, "四海信使": 1, "群星的探險家": 1 } }
        ]
    },
    {
        question: "如果可以選擇一件隨身物品帶上列車，那會是？",
        options: [
            { text: "一把能夠應對所有危險的武器", scores: { "四海信使": 2, "銀海先驅": 1 } },
            { text: "一本記錄著無數星系座標的筆記本", scores: { "長夜行人": 2, "群星的探險家": 2, "啟明信標": 1 } },
            { text: "一件充滿回憶的紀念品或樂器", scores: { "披星舞者": 2, "無束遊子": 1 } },
            { text: "一個能隨時聯絡朋友的通訊裝置", scores: { "追光赤子": 2, "啟明信標": 2 } }
        ]
    },
    {
        question: "夜晚，看著窗外的星空，你心中最常浮現的想法是？",
        options: [
            { text: "「還有多少未知的挑戰在等著我呢？」", scores: { "銀海先驅": 2, "四海信使": 1 } },
            { text: "「宇宙如此浩瀚，我們需要找到前進的方向。」", scores: { "群星的探險家": 1, "啟明信標": 2, "長夜行人": 1 } },
            { text: "「這片星空下，正上演著多少動人的故事？」", scores: { "披星舞者": 2, "追光赤子": 1 } },
            { text: "「明天又會是嶄新且充滿驚喜的一天。」", scores: { "無束遊子": 2, "時光哨衛": 2, "群星的探險家": 1 } }
        ]
    }
];

const resultData = {
    "銀海先驅": {
        title: "【銀海先驅】",
        desc: "你是個渴望事業有成的人，相信天下沒有不可能的事。\n你喜歡挑戰，那些經過困難驗證的事更能彰顯價值的存在。\n你專注於追求更高的目標，從不止步。",
        lore: "星穹列車的歷代領航員中，「航標」桑-3000與你是同一類人。\n\n被稱為「航標」的桑-3000，是眾多領航員的領航員。\n在她活躍的時代，「星穹列車」並非是特定的某輛列車，而是在銀軌上齊頭並進的車隊。\n身為智械的她率性活潑、喜歡爭強好勝，她豪邁的機械笑聲總是迴盪在車廂間。列車記下了她和所有乘客比腕力的勝負結果，即便是沒有手的那些。\n她活在一個進取的時代，列車駛入了許許多多前人從未去過的世界。浮黎的「善見天」便是一處，並有無名客宣稱在其倒影中看到了「神秘」的示現。\n到了全身的機械徹底損壞，無法更換之後，桑-3000便帶著對「大開拓時代」的期望，卸任了領航員。",
        conclusion: "「哈哈！無論前方有什麼，開拓的信念都會帶我們衝破所有阻礙！一起比腕力嗎？」"
    },
    "長夜行人": {
        title: "【長夜行人】",
        desc: "你是個理性主義者，喜歡思考也擅長思考。\n你擅長觀察也想要瞭解更多，對於理解事物的本質興趣濃厚。\n你尊重知識、追求獨立，擅長探索未知領域。",
        lore: "星穹列車的歷代領航員中，「三眼」卡皮．巴巴與你是同一類人。\n\n卡皮．巴巴是智力極高的齧齒目水豚科生物，常有乘客對牠的樣貌感到新奇。\n在蟲潮末期，卡皮．巴巴因其精準的「預測能力」成為列車領航員。牠喜歡坐在列車駕駛室裡翻看列車日誌、繪製星軌航途，很少與乘客見面，平時大小事務都交由人類管家打理。\n牠選擇航線的才能有如天眼，曾多次成功避開蟲潮的迫近，成功守護星穹列車的安全。\n在聯覺信標普及前，很少有人知道卡皮．巴巴還是一名星空地理學學者。牠的人類管家能夠翻譯大部分水豚科生物的語言，並提到卡皮．巴巴說話直接，缺少修飾。\n在卡皮．巴巴的幫助下，星穹列車修訂了星軌航線圖，並不斷維護、沿用至今。\n在完成了使命之後，卡皮．巴巴卸任領航員的工作並榮歸故里。",
        conclusion: "「冷靜與理智是丈量宇宙的最佳標尺。知識與真理，永遠不會辜負你。」"
    },
    "披星舞者": {
        title: "【披星舞者】",
        desc: "你是個與眾不同的人，擁有豐富的情感世界和卓越的想像力。\n你擅長理解並同理他人的感受，對新事物感興趣，也同樣懷舊。\n你重視個性、崇尚自由、追求浪漫，這便是你強烈的藝術之源。",
        lore: "星穹列車的歷代領航員中，「晶石」朵莉可與你是同一類人。\n\n根據列車紀錄，朵莉可是來自提亞英的音樂家。\n她聽聞阿基維利的事蹟，欣然登上列車，希望穿越星海為「開拓」譜寫新的詩篇。\n人們喜歡朵莉可有如晶石般清澈高雅的嗓音，不少乘客都是為了傾聽她的詩歌而登上列車。\n據說，阿基維利也曾回到列車駐足聆聽，並與朵莉可促膝長談。\n某日，於列車行駛途中，無名客們不言自明地感知到了「開拓」的殞落。也在那一刻，朵莉可出現了不可逆的結晶化異象。\n在三日不絕的歌聲後，她將領航員的身分交予他人，自己永遠留在星空下。",
        conclusion: "「世界就是一座等待你揮灑靈感的巨大舞台。讓我們來唱首歌吧，朋友！」"
    },
    "追光赤子": {
        title: "【追光赤子】",
        desc: "你是個樂於付出的人，善解人意、容易與人相處。\n你總是飽含熱情地滿足他人的需要，別人容易向你傾述心事。\n無私是職責、陪伴是理想，給予他人幫助便是踏上旅途的理由。",
        lore: "星穹列車的歷代領航員中，「年輕人」格蘭霍姆與你是同一類人。\n\n格蘭霍姆成為領航員時年僅十七歲，卻用自己的一生引領星穹列車前行。\n車輪駛過一個又一個世界，有新人到來、有舊人離去……無論是誰，格蘭霍姆總會欣然接納。\n他親力親為，主動向陌生的世界伸出援手。在那個寰宇皆災、諸界隔斷的時代，是格蘭霍姆將無名客變成了天外英雄的代名詞。\n在獲得格蘭霍姆救助的世界中，許多人受到他的感召，成為了新的無名客。也有很多故人留下，為了帶給這些世界更好的明天。\n格蘭霍姆將一生都奉獻給了星穹列車。旅程的最後，他在自己的安樂椅上永遠睡去。\n在那之後不久，星穹列車的故事便悄然隱匿，消失在銀海間。",
        conclusion: "「不論世界多麼冷酷，真誠與善良永遠是照亮黑暗的溫暖星光！」"
    },
    "群星的探險家": {
        title: "【群星的探險家】",
        desc: "你是個理想主義者，有責任感、專注於提升自我。\n你認為凡事都應有所規矩，並恪守自己的標準。\n世界上沒有什麼是夠好的，因此，人們才會想要追求變得更好。",
        lore: "星穹列車的歷代領航員中，「群星的探險家」姬子與你是同一類人。\n\n在少女時代，姬子便與擱淺的列車相遇了。\n那時，行駛於銀河中的星穹列車已然銷聲匿跡了很久很久。\n列車向少女展示了壯闊瑰麗的宇宙圖景——明滅無定的星辰，數不勝數的世界……\n經過多年努力，姬子終於成功修復列車，踏上了旅途。\n這一路她目睹了無數奇觀，也與許多意外相逢的旅人結伴同行，建立了如今的列車組。\n銀河或許不夠完美，但她願意幫助每一個志同道合的人踏上通往理想的道路……",
        conclusion: "「準備好品嚐一杯手沖咖啡了嗎？開拓之旅才正要啟程。」"
    },
    "四海信使": {
        title: "【四海信使】",
        desc: "你是團隊中值得信任的可靠夥伴。\n你責任感強烈、關心他人，擅長為共同的目標團隊合作。\n你擅長規劃與準備，能在不確定中建立安全感。",
        lore: "星穹列車的歷代領航員中，「快槍手」奧克萊與你是同一類人。\n\n根據列車紀錄來看，奧克萊是擔任領航員時間最短的無名客，約六個月又兩天。\n起初奧克萊只是一名星際和平公司的賞金客，有著自己旅程的目的地，在無意間成為列車成員。\n搭乘星穹列車途經邊陲世界•弗拉提（後考證得知）的旅途中，前任領航員與乘車客皆因異常現象消失。經列車長所託，奧克萊臨時肩負起領航員一職。\n她以一己之力多次消解了蠻荒星獸的追逐進攻，並成功將列車帶回邊星貿易區的安全地帶。\n列車脫險後，她並未立刻卸下職務，而是幫助列車重新召集成員，尋找失蹤的人們。\n奧克萊並不健談，只有少數乘車客表示曾見到她一人坐在車頭上吹奏口琴。而在召集到足夠數量的新乘客後，奧克萊悄然下車。",
        conclusion: "「別猶豫了，朋友。路就在腳下，跑起來就對了！」"
    },
    "無束遊子": {
        title: "【無束遊子】",
        desc: "你是個自由自在的人，注重生活中的美好和機會。\n你思維敏捷、精力充沛，相信更加美好的事物即將到來。\n生活本質上是令人躍躍欲試的冒險，而你總是能適應並享受其中。",
        lore: "星穹列車的歷代領航員中，「雞窩頭」鮑勃與你是同一類人。\n\n鮑柏曾經參與過受公司通緝的犯罪集團「塔蘭圖拉」，並在脫離組織後對外宣稱自己已經死亡。\n最初他以虛假的身分成為列車護衛，後來被識破身分，再後來被指派為下一任領航員。\n鮑柏身材高大，有異性緣，總是一副懶散的樣子。他平時喜愛睡覺、看公司的娛樂節目，還有前往未知世界展開探險開拓之旅。他自稱討厭矽基生物，卻在戰亂時期邀請和平的機械生命登上列車。\n在鮑柏擔任領航員期間，許多人帶著懸而未決的疑問登上列車，卻都在下車前得到了準確的解答——據說他成了後來《雞窩頭偵探》的角色原型。\n鮑柏總是與列車組的朋友們暢談自己的退休時光，卻在一次保衛戰中英勇犧牲。",
        conclusion: "「計畫趕不上變化嘛，不如我們現在就出發去那個發光的地方看看？」"
    },
    "時光哨衛": {
        title: "【時光哨衛】",
        desc: "你喜歡維護穩定，對人不苛求，希望凡事隨遇而安。\n你能夠保持包容的心態，理解他人的觀點和感受。\n你信任並看好他人最好的一面，是和諧氛圍的主心骨。",
        lore: "星穹列車的歷代領航員中，「觀星者」我見與你是同一類人。\n\n神秘的領航員，有關他的智庫記載曾多次被虛構史學家篡改。\n現在普遍認為，我見在第二次繁榮的尾聲登上星穹列車。他的旅途先後歷經阿基維利的殞落和納努克的誕生——幾乎是最艱辛的時代——然而我見仍然沒有放下職責。\n在此時期，不少無名客離開了列車，也有「開拓」的團體同室操戈……我見勉強地維持著世界與世界的聯絡。據說在這段漫長的孤航中，星穹列車的乘員一度只剩下兩人。但緊隨其後的，便是法爾肯•阿蒙森的英雄年代。\n我見在卸任後離開了星穹列車。同一時期，宇宙中開始出現「厄兆先鋒」的身影。",
        conclusion: "「不著急，讓時間稍微走一會兒，答案自會浮現。」"
    },
    "啟明信標": {
        title: "【啟明信標】",
        desc: "你是個意志堅定的人，直截了當、富有正義感。\n你果斷務實並且精力充沛，總是快速有力地採取行動。\n你擅長激勵並保護身邊的人，如同燈塔一般發揮引領作用。",
        lore: "星穹列車的歷代領航員中，「啟明」法爾肯．阿蒙森與你是同一類人。\n\n法爾肯•阿蒙森是萬界之癌初期的領航員，如同黑夜之中的啟明星。\n在他的帶領下，星穹列車重拾往日榮光，乘員一度達到數百人。\n他不斷找尋在「開拓」殞落後離去的其他無名客，與眾多英雄人物一同開墾被阻斷的銀軌。許多途經世界的人受到法爾肯的感召，自願加入「開拓」的事業中，成為新生代的無名客。\n但令人遺憾的是，法爾肯•阿蒙森自己卻在旅途伊始早早犧牲。",
        conclusion: "「不要害怕前方的黑暗，因為我們自己就是光！」"
    }
};

// --- DOM 元素與全域變數 ---

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');

let currentQuestionIndex = 0;
let userScores = {
    "銀海先驅": 0, "長夜行人": 0, "披星舞者": 0, "追光赤子": 0,
    "群星的探險家": 0, "四海信使": 0, "無束遊子": 0, "時光哨衛": 0, "啟明信標": 0
};

// --- 測驗邏輯 ---

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', () => {
    // 重置分數與狀態
    currentQuestionIndex = 0;
    for (let key in userScores) userScores[key] = 0;
    showScreen(homeScreen);
});

function startQuiz() {
    // 隱藏所有介面，開始躍遷
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    
    isWarping = true;
    warpSpeed = 0;
    
    // 逐漸加速
    let accelerate = setInterval(() => {
        warpSpeed += 2;
        if (warpSpeed > 40) clearInterval(accelerate);
    }, 20);

    // 延遲後切換畫面並減速
    setTimeout(() => {
        showScreen(quizScreen);
        loadQuestion();
        
        let decelerate = setInterval(() => {
            warpSpeed -= 2;
            if (warpSpeed <= 0) {
                clearInterval(decelerate);
                isWarping = false;
            }
        }, 20);
    }, 1200);
}

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';

    // 更新進度條
    const progress = (currentQuestionIndex / quizData.length) * 100;
    progressBar.style.width = `${progress}%`;

    currentQuestion.options.forEach(option => {
        const btn = document.createElement('button');
        btn.textContent = option.text;
        btn.classList.add('option-btn');
        btn.addEventListener('click', () => selectOption(option.scores));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(scores) {
    // 累加分數
    for (let type in scores) {
        if (userScores[type] !== undefined) {
            userScores[type] += scores[type];
        }
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    // 計算最高分的開拓傾向
    let highestScore = -1;
    let finalResult = "群星的探險家"; // 預設

    for (let type in userScores) {
        if (userScores[type] > highestScore) {
            highestScore = userScores[type];
            finalResult = type;
        }
    }

    // 填入結果內容
    const result = resultData[finalResult];
    document.getElementById('result-title').textContent = result.title;
    document.getElementById('result-desc').textContent = result.desc;
    document.getElementById('result-lore').textContent = result.lore;
    document.getElementById('result-conclusion').textContent = result.conclusion;

    showScreen(resultScreen);
    // 充滿進度條
    progressBar.style.width = `100%`;
}

function showScreen(screenElement) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenElement.classList.add('active');
}

// --- 背景 Canvas 星空特效 ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = [];
const numStars = 200;

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        vx: Math.floor(Math.random() * 50) - 25,
        vy: Math.floor(Math.random() * 50) - 25
    });
}

let isWarping = false;
let warpSpeed = 0;

function drawStars() {
    // 模擬躍遷時的殘影效果
    if (isWarping) {
        ctx.fillStyle = "rgba(11, 14, 20, 0.4)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    ctx.beginPath();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    for (let i = 0; i < numStars; i++) {
        let star = stars[i];

        if (isWarping) {
            // 放射狀加速
            const dx = star.x - cx;
            const dy = star.y - cy;
            const distance = Math.sqrt(dx * dx + dy * dy) || 1;
            const dirX = dx / distance;
            const dirY = dy / distance;

            ctx.moveTo(star.x, star.y);
            star.x += dirX * warpSpeed * star.radius;
            star.y += dirY * warpSpeed * star.radius;
            ctx.lineTo(star.x, star.y);

            // 若飛出邊界，重置回中心附近
            if (star.x < 0 || star.x > canvas.width || star.y < 0 || star.y > canvas.height) {
                star.x = cx + (Math.random() - 0.5) * 20;
                star.y = cy + (Math.random() - 0.5) * 20;
            }
        } else {
            ctx.moveTo(star.x, star.y);
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2, true);
            // 移動星星營造前進感 (簡單粒子運動)
            star.y += star.radius * 0.5;

            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        }
    }

    if (isWarping) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
    } else {
        ctx.fillStyle = "#ffffff";
        ctx.fill();
    }

    requestAnimationFrame(drawStars);
}

drawStars();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
