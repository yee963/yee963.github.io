/**
 * 占卜結果資料庫
 * 所有的占卜結果都集中在這裡，方便後續修改或替換主題
 */
const fortuneData = [
    {
        name: "大吉 ✨",
        description: "星辰為你閃耀，今天是充滿奇蹟的一天！",
        work: "進展神速，表現亮眼",
        study: "思緒清晰，過目不忘",
        love: "魅力四射，關係昇華",
        money: "財運亨通，意外之喜",
        conclusion: "勇敢去做你想做的事吧，整個宇宙都在幫你！"
    },
    {
        name: "中吉 🌟",
        description: "平穩向上，踏實前進將有不錯的收穫。",
        work: "穩紮穩打，獲得長官賞識",
        study: "理解力佳，學習效率高",
        love: "感情升溫，溫馨平實",
        money: "穩定進帳，適合小額投資",
        conclusion: "保持現在的步調，美好的事物正在發酵。"
    },
    {
        name: "小吉 ⭐",
        description: "微小的幸運藏在生活細節中。",
        work: "適合整理思緒，解決小問題",
        study: "點滴累積，終能成塔",
        love: "留意身邊的溫柔問候",
        money: "收支平衡，可能有小確幸",
        conclusion: "別忽略了平凡中的小小閃光點。"
    },
    {
        name: "末吉 🌙",
        description: "先苦後甘，需要一點耐心的日子。",
        work: "初期受阻，午後漸漸明朗",
        study: "遇到瓶頸，需換個角度思考",
        love: "多點包容，避免言語誤會",
        money: "守成為上，避免衝動消費",
        conclusion: "黑夜再長，也總會迎來黎明。"
    },
    {
        name: "吉凶未卜 🔮",
        description: "充滿變數的一天，命運掌握在你手中。",
        work: "機遇與挑戰並存",
        study: "探索未知領域的好時機",
        love: "可能會出現意想不到的發展",
        money: "起伏不定，需謹慎評估",
        conclusion: "未知不代表壞事，它為你保留了無限的可能。"
    },
    {
        name: "逆星 ☄️",
        description: "遇到些許阻礙，正是考驗智慧的時候。",
        work: "計劃可能有變，需彈性應對",
        study: "容易分心，建議分段學習",
        love: "需要給彼此一點個人空間",
        money: "小破財，當作花錢消災",
        conclusion: "風箏逆風才能飛得更高，別輕易放棄。"
    },
    {
        name: "隱光 🌌",
        description: "適合低調蟄伏，不宜強出頭的一天。",
        work: "默默耕耘，做好份內事",
        study: "適合獨自鑽研艱深課題",
        love: "暗戀或默默付出為主",
        money: "適合規劃存錢與理財的目標",
        conclusion: "休養生息，是為了走更長遠的路。"
    },
    {
        name: "閃耀 💫",
        description: "靈感爆發，創造力達到顛峰！",
        work: "提出新點子的大好機會",
        study: "藝術及創作類表現優異",
        love: "適合安排一場浪漫驚喜",
        money: "直覺敏銳，有利掌握商機",
        conclusion: "不要隱藏你的光芒，盡情展現自己的才華吧！"
    },
    {
        name: "平穩 ☁️",
        description: "微風和煦，無風無浪的平靜日常。",
        work: "按部就班，順利完成",
        study: "複習舊進度比學新東西好",
        love: "平淡是福，享受日常的陪伴",
        money: "維持現狀，沒有特別起伏",
        conclusion: "沒有壞消息就是好消息，享受這份寧靜吧。"
    },
    {
        name: "豐收 🌾",
        description: "過去的努力終於結出了甜美的果實。",
        work: "專案圓滿落幕，獲得讚賞",
        study: "考運佳，表現超乎預期",
        love: "關係確定，感情更進一步",
        money: "獎金入帳或是投資獲得回報",
        conclusion: "這是你應得的，好好犒賞一下認真的自己！"
    }
];

// 取得 DOM 元素
const screens = {
    welcome: document.getElementById('welcome-screen'),
    loading: document.getElementById('loading-screen'),
    result: document.getElementById('result-screen')
};

const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

const elements = {
    title: document.getElementById('result-title'),
    desc: document.getElementById('result-desc'),
    work: document.getElementById('aspect-work'),
    study: document.getElementById('aspect-study'),
    love: document.getElementById('aspect-love'),
    money: document.getElementById('aspect-money'),
    conclusion: document.getElementById('result-conclusion')
};

// 切換畫面的輔助函數
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// 執行占卜的函數
function drawFortune() {
    // 1. 切換到讀取畫面
    showScreen('loading');
    
    // 2. 隨機抽取結果
    const randomIndex = Math.floor(Math.random() * fortuneData.length);
    const result = fortuneData[randomIndex];
    
    // 3. 模擬抽籤過程的延遲時間 (1.8秒)
    setTimeout(() => {
        // 更新結果畫面的內容
        elements.title.textContent = result.name;
        elements.desc.textContent = result.description;
        elements.work.textContent = result.work;
        elements.study.textContent = result.study;
        elements.love.textContent = result.love;
        elements.money.textContent = result.money;
        elements.conclusion.textContent = result.conclusion;
        
        // 切換到結果畫面
        showScreen('result');
    }, 1800);
}

// 綁定按鈕點擊事件
drawBtn.addEventListener('click', drawFortune);

retryBtn.addEventListener('click', () => {
    // 點擊再占卜一次，回到歡迎畫面
    showScreen('welcome');
});
