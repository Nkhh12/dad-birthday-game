const startScreen = document.getElementById("startScreen");
const selectScreen = document.getElementById("selectScreen");
const battleScreen = document.getElementById("battleScreen");
const victoryScreen = document.getElementById("victoryScreen");
const endingScreen = document.getElementById("endingScreen");

const startButton = document.getElementById("startButton");
const selectButton = document.getElementById("selectButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");

const heroCards = document.querySelectorAll(".heroCard");
const skillButtons = document.querySelectorAll(".skillButton");

const playerMonster = document.getElementById("playerMonster");
const enemyMonster = document.getElementById("enemyMonster");

const playerHPBar = document.getElementById("playerHP");
const enemyHPBar = document.getElementById("enemyHP");

const playerHPText = document.getElementById("playerHPText");
const enemyHPText = document.getElementById("enemyHPText");

const playerMPBar = document.getElementById("playerMP");
const playerMPText = document.getElementById("playerMPText");

const battleMessage = document.getElementById("battleMessage");

const stageText = document.getElementById("stageText");
const battleTurn = document.getElementById("battleTurn");

const enemyName = document.getElementById("enemyName");
const enemyLevel = document.getElementById("enemyLevel");

const expBar = document.getElementById("expBar");

const glitchLayer = document.getElementById("glitchLayer");
const endingContent = document.getElementById("endingContent");
const fireworks = document.getElementById("fireworks");


/* ========================================
   GAME STATE
======================================== */

let selectedHero = null;

let playerHP = 100;
let playerMaxHP = 100;

let playerMP = 50;
let playerMaxMP = 50;

let enemyHP = 100;
let enemyMaxHP = 100;

let currentStage = 1;

let playerTurn = true;
let battleLocked = false;


/* ========================================
   HERO DATA
======================================== */

const heroes = {

    knight: {
        name: "IRON KNIGHT",
        icon: "⚔️",
        hp: 125,
        mp: 55
    },

    mage: {
        name: "ARCANE MAGE",
        icon: "🧙",
        hp: 95,
        mp: 80
    },

    rogue: {
        name: "SHADOW ROGUE",
        icon: "🥷",
        hp: 105,
        mp: 65
    }

};


/* ========================================
   BOSS DATA
======================================== */

const bosses = [

    {
        name: "THE WORK MONSTER",
        level: "Lv.01",
        icon: "👹",
        hp: 90,
        damage: 8
    },

    {
        name: "THE TRAFFIC DEMON",
        level: "Lv.02",
        icon: "👺",
        hp: 105,
        damage: 10
    },

    {
        name: "THE FINAL BOSS",
        level: "Lv.??",
        icon: "🐉",
        hp: 125,
        damage: 13
    }

];


/* ========================================
   SKILLS
======================================== */

const skills = [

    {
        name: "POWER SLASH",
        damage: 25,
        mp: 0,
        type: "attack",
        effect: "slash"
    },

    {
        name: "FIREBALL",
        damage: 34,
        mp: 8,
        type: "attack",
        effect: "fireball"
    },

    {
        name: "THUNDER",
        damage: 45,
        mp: 14,
        type: "attack",
        effect: "thunder"
    },

    {
        name: "ENERGY RECOVER",
        damage: 0,
        mp: 0,
        type: "recover",
        effect: "recover"
    }

];


/* ========================================
   SCREEN CHANGE
======================================== */

function showScreen(screen) {

    startScreen.classList.add("hidden");
    selectScreen.classList.add("hidden");
    battleScreen.classList.add("hidden");
    victoryScreen.classList.add("hidden");
    endingScreen.classList.add("hidden");

    screen.classList.remove("hidden");
}


/* ========================================
   START GAME
======================================== */

startButton.addEventListener("click", function () {

    currentStage = 1;

    showScreen(selectScreen);

});


/* ========================================
   HERO SELECT
======================================== */

heroCards.forEach(function (card) {

    card.addEventListener("click", function () {

        heroCards.forEach(function (otherCard) {

            otherCard.classList.remove("selected");

        });

        card.classList.add("selected");

        selectedHero = card.dataset.hero;

        selectButton.disabled = false;

    });

});


/* ========================================
   SELECT HERO
======================================== */

selectButton.addEventListener("click", function () {

    if (!selectedHero) {
        return;
    }

    setupPlayer();

    currentStage = 1;

    showScreen(battleScreen);

    startBattle();

});


/* ========================================
   PLAYER SETUP
======================================== */

function setupPlayer() {

    const hero = heroes[selectedHero];

    playerHP = hero.hp;
    playerMaxHP = hero.hp;

    playerMP = hero.mp;
    playerMaxMP = hero.mp;

    playerMonster.textContent = hero.icon;

    document.getElementById("playerName").textContent =
        hero.name;

    updatePlayerUI();

}


/* ========================================
   START BATTLE
======================================== */

function startBattle() {

    const boss = bosses[currentStage - 1];

    if (!boss) {
        return;
    }

    enemyHP = boss.hp;
    enemyMaxHP = boss.hp;

    enemyName.textContent = boss.name;
    enemyLevel.textContent = boss.level;

    enemyMonster.textContent = boss.icon;

    playerTurn = true;
    battleLocked = false;

    stageText.textContent =
        "STAGE " + currentStage + " / 3";

    battleTurn.textContent =
        "PLAYER TURN";

    battleMessage.textContent =
        boss.name + "이(가) 나타났다!";

    updateEnemyUI();

    enableSkills();

}


/* ========================================
   SKILL BUTTONS
======================================== */

skillButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (battleLocked) {
            return;
        }

        if (!playerTurn) {
            return;
        }

        const index =
            Number(button.dataset.skill);

        useSkill(index);

    });

});


/* ========================================
   USE SKILL
======================================== */

function useSkill(index) {

    const skill = skills[index];

    if (!skill) {
        return;
    }

    if (playerMP < skill.mp) {

        battleMessage.textContent =
            "MP가 부족합니다!";

        return;
    }

    battleLocked = true;

    disableSkills();


    /* MP RECOVER */

    if (skill.type === "recover") {

        const recovery = 25;

        playerMP += recovery;

        if (playerMP > playerMaxMP) {
            playerMP = playerMaxMP;
        }

        battleTurn.textContent =
            "PLAYER ACTION";

        battleMessage.textContent =
            "ENERGY RECOVER! +" +
            recovery +
            " MP";

        updatePlayerUI();

        playEffect("recover");

        setTimeout(function () {

            enemyTurn();

        }, 900);

        return;
    }


    /* ATTACK */

    playerMP -= skill.mp;

    updatePlayerUI();

    battleTurn.textContent =
        "PLAYER ACTION";

    battleMessage.textContent =
        skill.name + "!";

    playEffect(skill.effect);

    setTimeout(function () {

        attackEnemy(skill.damage);

    }, 500);

}


/* ========================================
   ATTACK ENEMY
======================================== */

function attackEnemy(damage) {

    enemyHP -= damage;

    if (enemyHP < 0) {
        enemyHP = 0;
    }

    updateEnemyUI();

    showDamage(damage, false);

    enemyMonster.classList.add("hit");

    setTimeout(function () {

        enemyMonster.classList.remove("hit");

    }, 350);


    if (enemyHP <= 0) {

        battleMessage.textContent =
            "ENEMY DEFEATED!";

        setTimeout(function () {

            winBattle();

        }, 800);

        return;
    }


    setTimeout(function () {

        enemyTurn();

    }, 700);

}


/* ========================================
   ENEMY TURN
======================================== */

function enemyTurn() {

    playerTurn = false;

    battleLocked = true;

    disableSkills();

    battleTurn.textContent =
        "ENEMY TURN";

    battleMessage.textContent =
        "적이 공격합니다!";

    enemyMonster.classList.add(
        "enemyAttack"
    );


    setTimeout(function () {

        enemyMonster.classList.remove(
            "enemyAttack"
        );

        const boss =
            bosses[currentStage - 1];

        const damage =
            boss.damage;

        playerHP -= damage;

        if (playerHP < 0) {
            playerHP = 0;
        }

        updatePlayerUI();

        showDamage(damage, true);

        playerMonster.classList.add("hit");

        setTimeout(function () {

            playerMonster.classList.remove("hit");

        }, 350);


        if (playerHP <= 0) {

            gameOver();

            return;
        }


        setTimeout(function () {

            playerTurn = true;

            battleLocked = false;

            battleTurn.textContent =
                "PLAYER TURN";

            battleMessage.textContent =
                "당신의 턴입니다!";

            enableSkills();

        }, 500);

    }, 600);

}


/* ========================================
   SKILL EFFECT
======================================== */

function playEffect(type) {


    /* FIREBALL */

    if (type === "fireball") {

        const fire =
            document.createElement("div");

        fire.className =
            "projectile fireball";

        fire.textContent = "🔥";

        document.body.appendChild(fire);

        setTimeout(function () {

            fire.remove();

        }, 900);

    }


    /* THUNDER */

    if (type === "thunder") {

        const thunder =
            document.createElement("div");

        thunder.className =
            "lightning";

        thunder.textContent = "⚡";

        document.body.appendChild(thunder);

        setTimeout(function () {

            thunder.remove();

        }, 800);

    }


    /* SLASH */

    if (type === "slash") {

        const slash =
            document.createElement("div");

        slash.style.position = "fixed";
        slash.style.left = "55%";
        slash.style.top = "42%";
        slash.style.width = "240px";
        slash.style.height = "10px";
        slash.style.background = "#ffffff";

        slash.style.boxShadow =
            "0 0 10px #00eaff, 0 0 30px #00eaff";

        slash.style.transform =
            "rotate(-35deg)";

        slash.style.zIndex = "500";

        slash.style.pointerEvents =
            "none";

        document.body.appendChild(slash);

        slash.animate(

            [
                {
                    opacity: 0,
                    transform:
                        "rotate(-35deg) scaleX(0.1)"
                },

                {
                    opacity: 1,
                    transform:
                        "rotate(-35deg) scaleX(1)"
                },

                {
                    opacity: 0,
                    transform:
                        "rotate(-35deg) scaleX(1.4)"
                }
            ],

            {
                duration: 450
            }

        );

        setTimeout(function () {

            slash.remove();

        }, 500);

    }


    /* RECOVER */

    if (type === "recover") {

        const energy =
            document.createElement("div");

        energy.style.position =
            "fixed";

        energy.style.left =
            "20%";

        energy.style.top =
            "50%";

        energy.style.fontSize =
            "55px";

        energy.style.zIndex =
            "500";

        energy.style.pointerEvents =
            "none";

        energy.textContent =
            "✨";

        document.body.appendChild(energy);

        energy.animate(

            [
                {
                    opacity: 0,
                    transform:
                        "translateY(30px) scale(0.5)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(-20px) scale(1.2)"
                },

                {
                    opacity: 0,
                    transform:
                        "translateY(-80px) scale(1)"
                }
            ],

            {
                duration: 900
            }

        );

        setTimeout(function () {

            energy.remove();

        }, 950);

    }

}


/* ========================================
   DAMAGE
======================================== */

function showDamage(damage, player) {

    const number =
        document.createElement("div");

    number.className =
        "damage";

    number.textContent =
        "-" + damage;


    if (player) {

        number.style.left =
            "20%";

        number.style.top =
            "55%";

    } else {

        number.style.left =
            "75%";

        number.style.top =
            "30%";

    }


    document.body.appendChild(number);

    setTimeout(function () {

        number.remove();

    }, 900);

}


/* ========================================
   PLAYER UI
======================================== */

function updatePlayerUI() {

    const hpPercent =
        (playerHP / playerMaxHP) * 100;

    const mpPercent =
        (playerMP / playerMaxMP) * 100;

    playerHPBar.style.width =
        hpPercent + "%";

    playerMPBar.style.width =
        mpPercent + "%";

    playerHPText.textContent =
        playerHP +
        " / " +
        playerMaxHP;

    playerMPText.textContent =
        "MP " +
        playerMP +
        " / " +
        playerMaxMP;

}


/* ========================================
   ENEMY UI
======================================== */

function updateEnemyUI() {

    const hpPercent =
        (enemyHP / enemyMaxHP) * 100;

    enemyHPBar.style.width =
        hpPercent + "%";

    enemyHPText.textContent =
        enemyHP +
        " / " +
        enemyMaxHP;

}


/* ========================================
   ENABLE SKILLS
======================================== */

function enableSkills() {

    skillButtons.forEach(function (button, index) {

        const skill =
            skills[index];

        if (!skill) {
            return;
        }

        button.disabled =
            playerMP < skill.mp;

    });

}


/* ========================================
   DISABLE SKILLS
======================================== */

function disableSkills() {

    skillButtons.forEach(function (button) {

        button.disabled = true;

    });

}


/* ========================================
   WIN
======================================== */

function winBattle() {

    battleLocked = true;

    playerTurn = false;

    disableSkills();

    battleTurn.textContent =
        "VICTORY";

    battleMessage.textContent =
        "STAGE CLEAR!";


    if (currentStage < 3) {

        setTimeout(function () {

            currentStage++;

            startBattle();

        }, 1200);

        return;
    }


    setTimeout(function () {

        showVictory();

    }, 1000);

}


/* ========================================
   VICTORY SCREEN
======================================== */

function showVictory() {

    showScreen(victoryScreen);

    expBar.style.width = "0%";

    setTimeout(function () {

        expBar.style.width = "100%";

    }, 300);

}


/* ========================================
   NEXT
======================================== */

nextButton.addEventListener("click", function () {

    showScreen(endingScreen);


    if (glitchLayer) {

        glitchLayer.style.display =
            "flex";

        glitchLayer.style.opacity =
            "1";

        glitchLayer.style.visibility =
            "visible";

    }


    if (endingContent) {

        endingContent.style.opacity =
            "0";

        endingContent.style.transform =
            "scale(0.92)";

    }


    setTimeout(function () {

        if (glitchLayer) {

            glitchLayer.style.opacity =
                "0";

        }

        if (endingContent) {

            endingContent.style.opacity =
                "1";

            endingContent.style.transform =
                "scale(1)";

        }

    }, 1800);


    setTimeout(function () {

        if (glitchLayer) {

            glitchLayer.style.display =
                "none";

        }

        createFireworks();

    }, 2600);

});


/* ========================================
   FIREWORK
======================================== */

function createFireworks() {

    if (!fireworks) {
        return;
    }

    fireworks.innerHTML = "";

    const colors = [
        "#00eaff",
        "#ff00cc",
        "#ffd83d",
        "#ffffff",
        "#8c5cff"
    ];


    for (let i = 0; i < 60; i++) {

        const particle =
            document.createElement("div");

        particle.className =
            "firework";

        particle.style.left =
            Math.random() * 100 +
            "%";

        particle.style.top =
            Math.random() * 80 +
            "%";

        particle.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        particle.style.color =
            particle.style.background;

        particle.style.animationDelay =
            Math.random() * 1.5 +
            "s";

        fireworks.appendChild(
            particle
        );

    }

}


/* ========================================
   GAME OVER
======================================== */

function gameOver() {

    battleLocked = true;

    playerTurn = false;

    disableSkills();

    battleTurn.textContent =
        "DEFEAT";

    battleMessage.textContent =
        "패배했습니다...";


    setTimeout(function () {

        currentStage = 1;

        showScreen(selectScreen);

    }, 1500);

}


/* ========================================
   RESTART
======================================== */

restartButton.addEventListener(
    "click",
    function () {

        location.reload();

    }
);


/* ========================================
   INITIAL
======================================== */

selectButton.disabled = true;

showScreen(startScreen);