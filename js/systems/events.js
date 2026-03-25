/**
 * 家里蹲模拟器 - 事件系统
 * 处理游戏事件的触发和管理
 */

class EventSystem {
    constructor() {
        this.eventQueue = [];
        this.currentEvent = null;
        this.aiEventChance = 0.2; // 20%概率触发AI事件
    }

    /**
     * 显示事件
     */
    showEvent(event) {
        if (!event) return;

        this.currentEvent = event;
        STATE.currentEvent = event;

        UI.showEvent(event);

        // 记录触发的事件
        STATE.progress.eventsTriggered.push({
            id: event.id,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * 下一个事件
     */
    nextEvent() {
        // 首先检查队列中是否有事件
        if (this.eventQueue.length > 0) {
            const event = this.eventQueue.shift();
            this.showEvent(event);
            return;
        }

        // 决定触发什么类型的事件
        let event;

        // 20%概率尝试AI生成事件
        if (Math.random() < this.aiEventChance && STATE.settings.aiEnabled) {
            this.generateAIEvent();
        } else {
            // 触发随机事件
            event = EVENTS_DATA.getRandomEvent();
            if (!event) {
                event = EVENTS_DATA.getRandomDailyEvent();
            }
            this.showEvent(event);
        }
    }

    /**
     * 生成AI事件
     */
    async generateAIEvent() {
        UI.showLoading(true);

        try {
            const context = {
                stats: { ...STATE.stats },
                time: { ...STATE.time }
            };

            const event = await GLM_CLIENT.generateRandomEvent(context);
            UI.showLoading(false);
            this.showEvent(event);
        } catch (error) {
            UI.showLoading(false);
            console.error('AI事件生成失败:', error);

            // 降级到预设事件
            const event = EVENTS_DATA.getRandomEvent();
            this.showEvent(event);
        }
    }

    /**
     * 队列事件
     */
    queueEvent(event) {
        this.eventQueue.push(event);
    }

    /**
     * 触发特定事件
     */
    triggerEvent(eventId) {
        // 在预设事件中查找
        const allEvents = [
            ...EVENTS_DATA.daily,
            ...EVENTS_DATA.random
        ];

        const event = allEvents.find(e => e.id === eventId);
        if (event) {
            this.queueEvent(event);
        }
    }

    /**
     * 触发条件事件
     */
    triggerConditionalEvents() {
        // 检查各种条件并触发相应事件

        // 健康警告事件
        if (STATE.stats.health < 30 && STATE.stats.health > 0) {
            const healthWarning = {
                id: 'health_warning',
                title: '健康警告',
                description: '你感觉身体越来越差了，可能需要调整生活方式。',
                options: [
                    { text: '开始锻炼', effects: { health: 10, discipline: 3 } },
                    { text: '注意饮食', effects: { health: 5, money: -100 } },
                    { text: '继续现状', effects: { health: -5, discipline: -2 } }
                ]
            };
            this.queueEvent(healthWarning);
        }

        // 心理危机事件
        if (STATE.stats.mood < 30 && STATE.stats.mood > 0) {
            const moodWarning = {
                id: 'mood_warning',
                title: '情绪低落',
                description: '你感觉情绪持续低落，可能需要做些改变。',
                options: [
                    { text: '寻求帮助', effects: { mood: 10, social: 5, stress: -3 } },
                    { text: '自我调节', effects: { mood: 5, discipline: 3 } },
                    { text: '独自承受', effects: { mood: -5, stress: 5 } }
                ]
            };
            this.queueEvent(moodWarning);
        }

        // 经济危机事件
        if (STATE.stats.money < 5000 && STATE.stats.money > 0) {
            const moneyWarning = {
                id: 'money_warning',
                title: '财务紧张',
                description: '存款快用完了，你需要想办法增加收入。',
                options: [
                    { text: '找工作', effects: { skills: 5, stress: 5 } },
                    { text: '做兼职', effects: { money: 1000, stress: 3 } },
                    { text: '向家人借', effects: { money: 5000, family: -10 } }
                ]
            };
            this.queueEvent(moneyWarning);
        }

        // 技能提升事件
        if (STATE.stats.skills >= 50 && !STATE.progress.achievementsUnlocked.includes('skills_50')) {
            STATE.progress.achievementsUnlocked.push('skills_50');
            UI.addLog('🏆 解锁成就: 技能达人！');
        }

        // 社交提升事件
        if (STATE.stats.social >= 70 && !STATE.progress.achievementsUnlocked.includes('social_70')) {
            STATE.progress.achievementsUnlocked.push('social_70');
            UI.addLog('🏆 解锁成就: 社交达人！');
        }
    }

    /**
     * 获取当前事件
     */
    getCurrentEvent() {
        return this.currentEvent;
    }

    /**
     * 重置事件系统
     */
    reset() {
        this.eventQueue = [];
        this.currentEvent = null;
    }
}

// 创建全局事件系统实例
window.EVENT_SYSTEM = new EventSystem();
