/**
 * 家里蹲模拟器 - 状态管理
 * 管理游戏状态
 */

class GameState {
    constructor() {
        this.reset();
    }

    /**
     * 重置游戏状态到初始值
     */
    reset() {
        this.stats = {
            health: CONFIG.stats.health.initial,
            mood: CONFIG.stats.mood.initial,
            money: CONFIG.stats.money.initial,
            social: CONFIG.stats.social.initial,
            skills: CONFIG.stats.skills.initial,
            family: CONFIG.stats.family.initial,
            reputation: CONFIG.stats.reputation.initial,
            discipline: CONFIG.stats.discipline.initial,
            stress: CONFIG.stats.stress.initial
        };

        this.time = {
            year: 1,
            month: 1,
            day: 1,
            week: 1,
            actionsRemaining: CONFIG.time.actionsPerDay,
            totalDays: 0
        };

        this.progress = {
            eventsTriggered: [],
            choicesMade: [],
            achievementsUnlocked: [],
            endingsSeen: []
        };

        this.settings = {
            soundEnabled: true,
            aiEnabled: true,
            language: 'zh-CN'
        };

        this.ai = {
            totalCalls: 0,
            totalTokens: 0,
            lastCallDate: null
        };

        this.game = {
            isOver: false,
            currentEnding: null,
            isPaused: false
        };

        this.currentEvent = null;
    }

    /**
     * 获取指定数值的当前值
     */
    getStat(statName) {
        return this.stats[statName] || 0;
    }

    /**
     * 设置指定数值的值
     */
    setStat(statName, value) {
        const config = CONFIG.stats[statName];
        if (config) {
            this.stats[statName] = Math.max(config.min, Math.min(config.max, value));
            return this.stats[statName];
        }
        return value;
    }

    /**
     * 修改指定数值的值
     */
    modifyStat(statName, delta) {
        const currentValue = this.getStat(statName);
        return this.setStat(statName, currentValue + delta);
    }

    /**
     * 批量修改数值
     */
    modifyStats(effects) {
        const changes = [];
        for (const [statName, delta] of Object.entries(effects)) {
            const oldValue = this.getStat(statName);
            const newValue = this.modifyStat(statName, delta);
            if (oldValue !== newValue) {
                changes.push({
                    stat: statName,
                    old: oldValue,
                    new: newValue,
                    delta: delta
                });
            }
        }
        return changes;
    }

    /**
     * 检查是否满足失败条件
     */
    checkFailConditions() {
        if (this.stats.health <= CONFIG.failConditions.health) {
            return { failed: true, reason: 'health' };
        }
        if (this.stats.mood <= CONFIG.failConditions.mood) {
            return { failed: true, reason: 'mood' };
        }
        if (this.stats.money <= CONFIG.failConditions.money) {
            return { failed: true, reason: 'money' };
        }
        if (this.stats.family <= CONFIG.failConditions.family) {
            return { failed: true, reason: 'family' };
        }
        return { failed: false };
    }

    /**
     * 检查是否满足结局条件
     */
    checkEndingConditions() {
        for (const [key, ending] of Object.entries(CONFIG.endings)) {
            if (ending.condition(this)) {
                return { triggered: true, ending: key, data: ending };
            }
        }
        return { triggered: false };
    }

    /**
     * 消耗一个行动点
     */
    consumeAction() {
        if (this.time.actionsRemaining > 0) {
            this.time.actionsRemaining--;
            return true;
        }
        return false;
    }

    /**
     * 推进到下一天
     */
    advanceDay() {
        this.time.day++;
        this.time.totalDays++;
        this.time.actionsRemaining = CONFIG.time.actionsPerDay;

        // 更新周/月/年
        if (this.time.day > CONFIG.time.daysPerWeek) {
            this.time.day = 1;
            this.time.week++;
        }

        if (this.time.week > CONFIG.time.weeksPerMonth) {
            this.time.week = 1;
            this.time.month++;
        }

        if (this.time.month > CONFIG.time.monthsPerYear) {
            this.time.month = 1;
            this.time.year++;
        }

        // 每日自然恢复/衰减
        this.applyDailyEffects();
    }

    /**
     * 应用每日自然效果
     */
    applyDailyEffects() {
        // 压力影响健康和心情
        const stressEffect = Math.floor(this.stats.stress * 0.02);
        if (stressEffect > 0) {
            this.modifyStat('health', -stressEffect);
            this.modifyStat('mood', -stressEffect);
        }

        // 自律影响技能和健康
        if (this.stats.discipline >= 50) {
            this.modifyStat('skills', 1);
            this.modifyStat('health', 1);
        }

        // 低家庭关系影响心情
        if (this.stats.family < 30) {
            this.modifyStat('mood', -2);
        }
    }

    /**
     * 序列化状态用于保存
     */
    serialize() {
        return {
            stats: { ...this.stats },
            time: { ...this.time },
            progress: { ...this.progress },
            settings: { ...this.settings },
            ai: { ...this.ai },
            game: { ...this.game },
            version: CONFIG.version
        };
    }

    /**
     * 从保存的数据反序列化
     */
    deserialize(data) {
        if (!data) return false;

        this.stats = { ...this.stats, ...data.stats };
        this.time = { ...this.time, ...data.time };
        this.progress = { ...this.progress, ...data.progress };
        this.settings = { ...this.settings, ...data.settings };
        this.ai = { ...this.ai, ...data.ai };
        this.game = { ...this.game, ...data.game };

        return true;
    }
}

// 创建全局状态实例
window.STATE = new GameState();
