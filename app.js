// ========== 全局变量 ==========
const CORRECT_NAME = "LiHui";
const CORRECT_DATE = "2023.4.11";
const TOGETHER_START_DATE = new Date("2023-04-11");

// DOM 元素
const loginContainer = document.getElementById("loginContainer");
const loginForm = document.getElementById("loginForm");
const girlfriendNameInput = document.getElementById("girlfriendName");
const togetherDateInput = document.getElementById("togetherDate");
const errorMsg = document.getElementById("errorMsg");
const mainContent = document.getElementById("mainContent");

// 画布元素
const fireworksCanvas = document.getElementById("fireworksCanvas");
const particleCanvas = document.getElementById("particleCanvas");
const textParticleCanvas = document.getElementById("textParticleCanvas");
const timeChart = document.getElementById("timeChart");

// 功能元素
const daysCounter = document.getElementById("daysCounter");
const daysNumber = document.getElementById("daysNumber");
const blessings = document.getElementById("blessings");
const dataVisualization = document.getElementById("dataVisualization");
const giftBox = document.getElementById("giftBox");
const giftWrap = document.getElementById("giftWrap");
const giftCards = document.getElementById("giftCards");
const cakeSection = document.getElementById("cakeSection");
const wishWall = document.getElementById("wishWall");
const wishInput = document.getElementById("wishInput");
const addWishBtn = document.getElementById("addWish");
const wishList = document.getElementById("wishList");
const resetBtn = document.getElementById("resetBtn");

// 音乐播放器
const musicPlayer = document.getElementById("musicPlayer");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicControls = document.querySelector(".music-controls");
const volumeControl = document.getElementById("volumeControl");
const volumeValue = document.getElementById("volumeValue");

// 蛋糕相关
const candle = document.querySelector(".candle");
const enableMicBtn = document.getElementById("enableMic");

// ========== 登录验证逻辑 ==========
window.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
        startMainContent();
    }
    loadWishes(); // 加载保存的愿望
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputName = girlfriendNameInput.value.trim();
    const inputDate = togetherDateInput.value.trim();

    if (inputName === CORRECT_NAME && inputDate === CORRECT_DATE) {
        errorMsg.textContent = "";
        localStorage.setItem("isLoggedIn", "true");
        startMainContent();
    } else {
        errorMsg.textContent = "答案不正确，请再试一次 💔";
        girlfriendNameInput.value = "";
        togetherDateInput.value = "";
    }
});

// ========== 主内容显示流程 ==========
function startMainContent() {
    loginContainer.classList.add("hidden");
    mainContent.classList.remove("hidden");

    // 设置所有画布大小
    resizeCanvases();

    // 显示音乐播放器
    setTimeout(() => {
        musicPlayer.classList.remove("hidden");
    }, 500);

    // 启动烟花特效
    startFireworks();

    // 2秒后启动粒子文字特效
    setTimeout(() => {
        startTextParticles();
    }, 2000);

    // 4秒后启动樱花/流星雨特效
    setTimeout(() => {
        startFallingParticles();
    }, 4000);

    // 6秒后显示天数统计
    setTimeout(() => {
        showDaysCounter();
    }, 6000);

    // 8秒后显示祝福语
    setTimeout(() => {
        blessings.classList.remove("hidden");
    }, 8000);

    // 10秒后显示数据可视化
    setTimeout(() => {
        showDataVisualization();
    }, 10000);

    // 12秒后显示礼物盒
    setTimeout(() => {
        giftBox.classList.remove("hidden");
    }, 12000);

    // 14秒后显示蛋糕
    setTimeout(() => {
        cakeSection.classList.remove("hidden");
    }, 14000);

    // 16秒后显示许愿墙
    setTimeout(() => {
        wishWall.classList.remove("hidden");
    }, 16000);

    // 18秒后显示重置按钮
    setTimeout(() => {
        resetBtn.classList.remove("hidden");
    }, 18000);
}

// ========== 画布尺寸调整 ==========
function resizeCanvases() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    fireworksCanvas.width = width;
    fireworksCanvas.height = height;
    particleCanvas.width = width;
    particleCanvas.height = height;
    textParticleCanvas.width = width;
    textParticleCanvas.height = 300;
}

window.addEventListener("resize", resizeCanvases);

// ========== 烟花特效 ==========
const fireworksCtx = fireworksCanvas.getContext("2d");
let fireworks = [];
let fireworkParticles = [];
let animationId;
let fireworkInterval;

class Firework {
    constructor() {
        this.x = Math.random() * fireworksCanvas.width;
        this.y = fireworksCanvas.height;
        this.targetY = Math.random() * fireworksCanvas.height * 0.4 + 100;
        this.speed = 3 + Math.random() * 2;
        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        this.exploded = false;
    }

    update() {
        if (!this.exploded) {
            this.y -= this.speed;
            if (this.y <= this.targetY) {
                this.explode();
                this.exploded = true;
            }
        }
    }

    draw() {
        if (!this.exploded) {
            fireworksCtx.beginPath();
            fireworksCtx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            fireworksCtx.fillStyle = this.color;
            fireworksCtx.fill();
        }
    }

    explode() {
        const particleCount = 50 + Math.random() * 50;
        for (let i = 0; i < particleCount; i++) {
            fireworkParticles.push(new FireworkParticle(this.x, this.y, this.color));
        }
    }
}

class FireworkParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.gravity = 0.1;
        this.friction = 0.98;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
    }

    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }

    draw() {
        fireworksCtx.save();
        fireworksCtx.globalAlpha = this.alpha;
        fireworksCtx.beginPath();
        fireworksCtx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        fireworksCtx.fillStyle = this.color;
        fireworksCtx.fill();
        fireworksCtx.restore();
    }
}

function animateFireworks() {
    fireworksCtx.fillStyle = "rgba(26, 26, 46, 0.1)";
    fireworksCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    fireworks.forEach((firework, index) => {
        firework.update();
        firework.draw();
        if (firework.exploded) {
            fireworks.splice(index, 1);
        }
    });

    fireworkParticles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) {
            fireworkParticles.splice(index, 1);
        }
    });

    animationId = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    fireworksCtx.fillStyle = "rgba(26, 26, 46, 1)";
    fireworksCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    fireworkInterval = setInterval(() => {
        fireworks.push(new Firework());
    }, 500);

    animateFireworks();

    setTimeout(() => {
        clearInterval(fireworkInterval);
        fireworkInterval = setInterval(() => {
            fireworks.push(new Firework());
        }, 1500);
    }, 5000);
}

// ========== 粒子文字特效 ==========
const textParticleCtx = textParticleCanvas.getContext("2d");
let textParticles = [];

class TextParticle {
    constructor(x, y, color) {
        this.targetX = x;
        this.targetY = y;
        this.x = Math.random() * textParticleCanvas.width;
        this.y = Math.random() * textParticleCanvas.height;
        this.color = color;
        this.size = 2;
        this.speedX = (this.targetX - this.x) * 0.02;
        this.speedY = (this.targetY - this.y) * 0.02;
    }

    update() {
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        this.x += dx * 0.05;
        this.y += dy * 0.05;
    }

    draw() {
        textParticleCtx.fillStyle = this.color;
        textParticleCtx.beginPath();
        textParticleCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        textParticleCtx.fill();
    }
}

function startTextParticles() {
    textParticleCanvas.classList.remove("hidden");

    // 创建临时画布来获取文字像素
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = textParticleCanvas.width;
    tempCanvas.height = textParticleCanvas.height;
    const tempCtx = tempCanvas.getContext("2d");

    // 绘制文字
    tempCtx.fillStyle = "white";
    tempCtx.font = "bold 60px Arial";
    tempCtx.textAlign = "center";
    tempCtx.textBaseline = "middle";
    tempCtx.fillText("生日快乐 WenZelin 🎂", tempCanvas.width / 2, tempCanvas.height / 2);

    // 获取像素数据
    const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
    const pixels = imageData.data;

    // 创建粒子
    for (let y = 0; y < tempCanvas.height; y += 4) {
        for (let x = 0; x < tempCanvas.width; x += 4) {
            const index = (y * tempCanvas.width + x) * 4;
            const alpha = pixels[index + 3];
            if (alpha > 128) {
                const color = `hsl(${Math.random() * 60 + 180}, 100%, 70%)`;
                textParticles.push(new TextParticle(x, y, color));
            }
        }
    }

    animateTextParticles();
}

function animateTextParticles() {
    textParticleCtx.clearRect(0, 0, textParticleCanvas.width, textParticleCanvas.height);

    textParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateTextParticles);
}

// ========== 樱花/流星雨特效 ==========
const particleCtx = particleCanvas.getContext("2d");
let fallingParticles = [];

class FallingParticle {
    constructor() {
        this.x = Math.random() * particleCanvas.width;
        this.y = -10;
        this.size = Math.random() * 5 + 2;
        this.speedY = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.color = `hsl(${Math.random() * 60 + 300}, 100%, 80%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > particleCanvas.height) {
            this.y = -10;
            this.x = Math.random() * particleCanvas.width;
        }
    }

    draw() {
        particleCtx.save();
        particleCtx.translate(this.x, this.y);
        particleCtx.rotate(this.rotation * Math.PI / 180);
        particleCtx.fillStyle = this.color;
        particleCtx.beginPath();
        particleCtx.arc(0, 0, this.size, 0, Math.PI * 2);
        particleCtx.fill();
        particleCtx.restore();
    }
}

function startFallingParticles() {
    for (let i = 0; i < 50; i++) {
        fallingParticles.push(new FallingParticle());
    }
    animateFallingParticles();
}

function animateFallingParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    fallingParticles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateFallingParticles);
}

// ========== 天数计数器 ==========
function showDaysCounter() {
    const today = new Date();
    const diffTime = Math.abs(today - TOGETHER_START_DATE);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let currentNumber = 0;
    const increment = Math.ceil(diffDays / 50);
    const counter = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= diffDays) {
            currentNumber = diffDays;
            clearInterval(counter);
        }
        daysNumber.textContent = currentNumber;
    }, 30);

    daysCounter.classList.remove("hidden");
}

// ========== 数据可视化 ==========
function showDataVisualization() {
    dataVisualization.classList.remove("hidden");

    const ctx = timeChart.getContext("2d");
    const totalDays = Math.ceil((new Date() - TOGETHER_START_DATE) / (1000 * 60 * 60 * 24));

    // 简单的柱状图数据（模拟）
    const months = ['4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    const data = [30, 31, 30, 31, 31, 30, 31, 30, 31];

    // 设置画布大小
    timeChart.width = 500;
    timeChart.height = 300;

    // 绘制柱状图
    const barWidth = timeChart.width / data.length - 10;
    const maxValue = Math.max(...data);

    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * (timeChart.height - 50);
        const x = index * (barWidth + 10) + 20;
        const y = timeChart.height - barHeight - 30;

        // 绘制柱子
        const gradient = ctx.createLinearGradient(0, y, 0, timeChart.height);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // 绘制月份标签
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(months[index], x + barWidth / 2, timeChart.height - 10);

        // 绘制数值
        ctx.fillText(value, x + barWidth / 2, y - 5);
    });

    // 标题
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`在一起的每一个月都很珍贵 💕`, timeChart.width / 2, 20);
}

// ========== 背景音乐播放器 ==========
musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.classList.add("playing");
        musicToggle.textContent = "🎵";
    } else {
        bgMusic.pause();
        musicToggle.classList.remove("playing");
        musicToggle.textContent = "🔇";
    }
    musicControls.classList.toggle("hidden");
});

volumeControl.addEventListener("input", (e) => {
    const volume = e.target.value / 100;
    bgMusic.volume = volume;
    volumeValue.textContent = e.target.value + "%";
});

// 设置初始音量
bgMusic.volume = 0.5;

// ========== 虚拟礼物盒 ==========
let giftOpened = false;
const gifts = [
    { title: "免做家务券", desc: "可免做一次家务，随时使用！" },
    { title: "一次浪漫晚餐", desc: "由我亲自准备的烛光晚餐" },
    { title: "按摩服务券", desc: "30分钟专业按摩服务" },
    { title: "电影约会券", desc: "一起看你想看的任何电影" },
    { title: "购物基金", desc: "500元购物额度，随便买！" }
];

giftWrap.addEventListener("click", () => {
    if (!giftOpened) {
        giftWrap.classList.add("opened");
        giftOpened = true;

        setTimeout(() => {
            giftBox.classList.add("hidden");
            showGiftCards();
        }, 1000);
    }
});

function showGiftCards() {
    giftCards.classList.remove("hidden");

    gifts.forEach((gift, index) => {
        setTimeout(() => {
            const card = document.createElement("div");
            card.className = "gift-card";
            card.innerHTML = `
                <h4>${gift.title}</h4>
                <p>${gift.desc}</p>
            `;
            giftCards.appendChild(card);
        }, index * 300);
    });
}

// ========== 虚拟蛋糕和吹蜡烛 ==========
let micEnabled = false;
let audioContext;
let analyser;
let microphone;

enableMicBtn.addEventListener("click", async () => {
    if (!micEnabled) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            microphone = audioContext.createMediaStreamSource(stream);
            microphone.connect(analyser);
            analyser.fftSize = 256;

            micEnabled = true;
            enableMicBtn.textContent = "正在监听...";
            enableMicBtn.style.background = "rgba(76, 175, 80, 0.5)";

            detectBlow();
        } catch (err) {
            alert("无法访问麦克风，请允许麦克风权限");
        }
    }
});

function detectBlow() {
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    function check() {
        if (!micEnabled) return;

        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / bufferLength;

        // 如果检测到吹气（音量超过阈值）
        if (average > 30) {
            candle.setAttribute("data-lit", "false");
            enableMicBtn.textContent = "蜡烛熄灭了！许愿成功 ✨";
            enableMicBtn.style.background = "rgba(255, 215, 0, 0.5)";
            micEnabled = false;

            // 创建庆祝特效
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    fireworks.push(new Firework());
                }, i * 100);
            }
        } else {
            requestAnimationFrame(check);
        }
    }

    check();
}

// ========== 许愿墙/留言板 ==========
function loadWishes() {
    const savedWishes = JSON.parse(localStorage.getItem("wishes") || "[]");
    savedWishes.forEach(wish => addWishToWall(wish, false));
}

function saveWishes() {
    const wishes = [];
    document.querySelectorAll(".wish-item p").forEach(p => {
        wishes.push(p.textContent);
    });
    localStorage.setItem("wishes", JSON.stringify(wishes));
}

addWishBtn.addEventListener("click", () => {
    const wishText = wishInput.value.trim();
    if (wishText) {
        addWishToWall(wishText, true);
        wishInput.value = "";
        saveWishes();
    }
});

function addWishToWall(wishText, animate) {
    const wishItem = document.createElement("div");
    wishItem.className = "wish-item";
    if (!animate) wishItem.style.animation = "none";

    wishItem.innerHTML = `
        <p>${wishText}</p>
        <button class="wish-delete">×</button>
    `;

    wishList.appendChild(wishItem);

    // 删除按钮事件
    wishItem.querySelector(".wish-delete").addEventListener("click", () => {
        wishItem.remove();
        saveWishes();
    });
}

// ========== 重置功能 ==========
resetBtn.addEventListener("click", () => {
    if (confirm("确定要重新开始吗？这将清除所有进度。")) {
        localStorage.removeItem("isLoggedIn");

        clearInterval(fireworkInterval);
        cancelAnimationFrame(animationId);

        mainContent.classList.add("hidden");
        daysCounter.classList.add("hidden");
        blessings.classList.add("hidden");
        dataVisualization.classList.add("hidden");
        giftBox.classList.add("hidden");
        giftCards.classList.add("hidden");
        cakeSection.classList.add("hidden");
        wishWall.classList.add("hidden");
        resetBtn.classList.add("hidden");
        musicPlayer.classList.add("hidden");
        textParticleCanvas.classList.add("hidden");

        girlfriendNameInput.value = "";
        togetherDateInput.value = "";
        errorMsg.textContent = "";

        loginContainer.classList.remove("hidden");

        fireworks = [];
        fireworkParticles = [];
        textParticles = [];
        fallingParticles = [];
        giftOpened = false;

        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0;
        }
    }
});
