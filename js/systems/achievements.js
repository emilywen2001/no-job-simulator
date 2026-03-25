/**
 * 家里蹲模拟器 - 成就系统
 * 追踪玩家行为和成就解锁
 */

class AchievementSystem {
    constructor() {
        this.behaviors = {
            earlyWakeStreak: 0,      // 连续早起天数
            totalExercise: 0,         // 累计运动次数
            skillBaseline: 20,        // 技能初始值
            moneyBaseline: 10000,     // 存款初始值
            socialLowest: 40,         // 社交最低值
            familyHighDays: 0,        // 家庭保持70+的天数
            lazyDays: 0,              // 睡懒觉天数
            lazyStreak: 0             // 连续睡懒觉天数
        };
        this.unlocked = [];
    }

    /**
     * 追踪玩家选择
     */
    trackBehavior(option) {
        // 检测早起行为
        if (option.text.includes('早起') || option.text.includes('晨练') || option.text.includes('晨间')) {
            this.behaviors.earlyWakeStreak++;
            this.check('early_bird');
        } else if (option.text.includes('睡') || option.text.includes('懒')) {
            this.behaviors.earlyWakeStreak = 0;
            this.behaviors.lazyDays++;
            this.behaviors.lazyStreak++;
            if (this.behaviors.lazyStreak >= 14) {
                this.unlock('slacker_legend');
            }
        } else {
            this.behaviors.lazyStreak = 0;
        }

        // 检测运动行为
        if (option.text.includes('运动') || option.text.includes('健身') || option.text.includes('跑步') || option.text.includes('瑜伽')) {
            this.behaviors.totalExercise++;
            this.check('exercise_master');
        }

        // 记录最低社交值
        if (STATE.stats.social < this.behaviors.socialLowest) {
            this.behaviors.socialLowest = STATE.stats.social;
        }

        // 检查家庭和睦天数
        if (STATE.stats.family >= 70) {
            this.behaviors.familyHighDays++;
            this.check('family_harmony');
        }

        // 检查进度型成就
        this.check('self_learner');
        this.check('money_doubler');
        this.check('social_recovery');
    }

    /**
     * 检查成就是否达成
     */
    check(achievementId) {
        if (this.unlocked.includes(achievementId)) return;

        const achievement = ACHIEVEMENTS[achievementId];
        if (achievement && achievement.condition) {
            let unlocked = false;

            // 支持两种条件签名
            if (achievement.condition.length === 1) {
                // function(s) - 只看状态
                unlocked = achievement.condition(STATE);
            } else {
                // function(s, b) - 看状态和行为
                unlocked = achievement.condition(STATE, this.behaviors);
            }

            if (unlocked) {
                this.unlock(achievementId);
            }
        }
    }

    /**
     * 解锁成就
     */
    unlock(achievementId) {
        if (this.unlocked.includes(achievementId)) return;

        this.unlocked.push(achievementId);
        const achievement = ACHIEVEMENTS[achievementId];

        // 显示成就解锁提示
        this.showPopup(achievement);

        // 记录日志
        if (typeof addLog === 'function') {
            addLog(`🏆 解锁成就：${achievement.icon} ${achievement.name}`);
        }

        // 更新成就列表显示
        if (typeof updateAchievementList === 'function') {
            updateAchievementList();
        }
    }

    /**
     * 显示成就弹窗
     */
    showPopup(achievement) {
        const popup = document.getElementById('achievement-popup');
        if (!popup) return;

        popup.innerHTML = `
            <div style="font-size: 2rem;">${achievement.icon}</div>
            <div style="font-size: 0.9rem; margin: 10px 0;">成就解锁！</div>
            <div style="font-size: 0.7rem; color: #e94560;">${achievement.name}</div>
            <div style="font-size: 0.6rem; margin-top: 5px;">${achievement.desc}</div>
        `;

        popup.style.display = 'block';

        setTimeout(() => {
            popup.style.display = 'none';
        }, 3000);
    }

    /**
     * 检查所有成就
     */
    checkAll() {
        for (const [key, achievement] of Object.entries(ACHIEVEMENTS)) {
            if (!this.unlocked.includes(key)) {
                this.check(key);
            }
        }
    }

    /**
     * 重置（用于新游戏）
     */
    reset() {
        this.behaviors = {
            earlyWakeStreak: 0,
            totalExercise: 0,
            skillBaseline: 20,
            moneyBaseline: 10000,
            socialLowest: 40,
            familyHighDays: 0,
            lazyDays: 0,
            lazyStreak: 0
        };
        this.unlocked = [];
    }

    /**
     * 获取成就解锁状态
     */
    getUnlockedCount() {
        return this.unlocked.length;
    }

    /**
     * 获取总成就数
     */
    getTotalCount() {
        return Object.keys(ACHIEVEMENTS).length;
    }

    /**
     * 是否已解锁
     */
    isUnlocked(achievementId) {
        return this.unlocked.includes(achievementId);
    }
}

// 创建全局成就系统实例
if (typeof window !== 'undefined') {
    window.ACHIEVEMENT_SYSTEM = new AchievementSystem();
}
