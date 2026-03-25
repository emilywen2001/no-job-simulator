/**
 * 家里蹲模拟器 - 时间系统
 * 处理游戏时间推进和周期事件
 */

class TimeSystem {
    constructor() {
        this.elements = {};
        // 不在构造函数中调用init()
    }

    /**
     * 初始化时间系统
     */
    init() {
        // 缓存DOM元素
        this.elements = {
            year: document.getElementById('year'),
            month: document.getElementById('month'),
            day: document.getElementById('day'),
            week: document.getElementById('week'),
            actions: document.getElementById('actions'),
            totalDays: document.getElementById('total-days')
        };

        this.updateDisplay();
    }

    /**
     * 更新时间显示
     */
    updateDisplay() {
        const time = STATE.time;

        if (this.elements.year) this.elements.year.textContent = `第${time.year}年`;
        if (this.elements.month) this.elements.month.textContent = `第${time.month}月`;
        if (this.elements.day) this.elements.day.textContent = `第${time.day}天`;
        if (this.elements.week) this.elements.week.textContent = `第${time.week}周`;
        if (this.elements.actions) this.elements.actions.textContent = time.actionsRemaining;
        if (this.elements.totalDays) this.elements.totalDays.textContent = time.totalDays;
    }

    /**
     * 消耗一个行动点
     */
    consumeAction() {
        if (!STATE.consumeAction()) {
            return false;
        }

        this.updateDisplay();

        // 检查是否需要推进到下一天
        if (STATE.time.actionsRemaining === 0) {
            this.advanceDay();
        }

        return true;
    }

    /**
     * 推进到下一天
     */
    advanceDay() {
        const oldDay = STATE.time.day;
        const oldWeek = STATE.time.week;
        const oldMonth = STATE.time.month;

        STATE.advanceDay();

        // 触发周期事件
        this.triggerPeriodicEvents(oldDay, oldWeek, oldMonth);

        this.updateDisplay();
        UI.addLog(`--- 第 ${STATE.time.totalDays} 天 ---`);
    }

    /**
     * 触发周期事件
     */
    triggerPeriodicEvents(oldDay, oldWeek, oldMonth) {
        const newDay = STATE.time.day;
        const newWeek = STATE.time.week;
        const newMonth = STATE.time.month;

        // 每周事件
        if (newWeek !== oldWeek || (newWeek === 1 && newDay === 1)) {
            this.triggerWeeklyEvent();
        }

        // 每月事件
        if (newMonth !== oldMonth || (newMonth === 1 && newWeek === 1)) {
            this.triggerMonthlyEvent();
        }
    }

    /**
     * 触发每周事件
     */
    triggerWeeklyEvent() {
        const weekEvents = [
            {
                id: 'weekly_summary',
                title: '一周总结',
                description: '又过了一周，你感觉怎么样？',
                options: [
                    {
                        text: '总结经验',
                        effects: { discipline: 3, skills: 2 }
                    },
                    {
                        text: '放松休息',
                        effects: { mood: 5, stress: -3 }
                    },
                    {
                        text: '继续努力',
                        effects: { skills: 3, stress: 2 }
                    }
                ]
            }
        ];

        // 随机选择一个每周事件
        const event = weekEvents[Math.floor(Math.random() * weekEvents.length)];
        EVENT_SYSTEM.queueEvent(event);
    }

    /**
     * 触发每月事件
     */
    triggerMonthlyEvent() {
        // 月度账单
        if (STATE.time.totalDays > 30) {
            STATE.modifyStat('money', -2000);
            UI.addLog('每月账单: -¥2000');
            STATS_SYSTEM.update('money');
        }

        // 家庭每月关心
        const familyEvents = [
            {
                id: 'monthly_family',
                title: '家人的关心',
                description: '妈妈打电话来询问你这个月的情况。',
                options: [
                    {
                        text: '如实相告',
                        effects: { family: 5, stress: 2 }
                    },
                    {
                        text: '报喜不报忧',
                        effects: { family: 2, mood: -2 }
                    },
                    {
                        text: '敷衍过去',
                        effects: { family: -3, stress: -2 }
                    }
                ]
            }
        ];

        const event = familyEvents[Math.floor(Math.random() * familyEvents.length)];
        EVENT_SYSTEM.queueEvent(event);
    }

    /**
     * 获取当前阶段描述
     */
    getCurrentStage() {
        const days = STATE.time.totalDays;

        if (days < 7) {
            return '开始阶段';
        } else if (days < 30) {
            return '适应阶段';
        } else if (days < 90) {
            return '稳定阶段';
        } else if (days < 180) {
            return '发展阶段';
        } else if (days < 365) {
            return '蜕变阶段';
        } else {
            return '长期阶段';
        }
    }

    /**
     * 获取时间格式化字符串
     */
    getFormattedTime() {
        const { year, month, day, week } = STATE.time;
        return `第${year}年 ${month}月 ${day}日 (第${week}周)`;
    }
}

// 创建全局时间系统实例
window.TIME_SYSTEM = new TimeSystem();
