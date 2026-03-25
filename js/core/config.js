/**
 * 家里蹲模拟器 - 配置文件
 * 定义游戏常量和配置
 */

const CONFIG = {
    // 游戏版本
    version: '1.0.0',

    // API配置 - 已禁用AI功能
    // 游戏完全离线运行，无需任何API密钥

    // 数值配置
    stats: {
        health: {
            name: '健康',
            min: 0,
            max: 100,
            initial: 80,
            color: '#ef4444',
            icon: '❤️'
        },
        mood: {
            name: '心情',
            min: 0,
            max: 100,
            initial: 60,
            color: '#06b6d4',
            icon: '😊'
        },
        money: {
            name: '存款',
            min: -50000,
            max: 1000000,
            initial: 10000,
            color: '#fbbf24',
            icon: '💰'
        },
        social: {
            name: '社交',
            min: 0,
            max: 100,
            initial: 40,
            color: '#10b981',
            icon: '👥'
        },
        skills: {
            name: '技能',
            min: 0,
            max: 100,
            initial: 20,
            color: '#a855f7',
            icon: '📚'
        },
        family: {
            name: '家庭',
            min: 0,
            max: 100,
            initial: 50,
            color: '#f97316',
            icon: '🏠'
        },
        reputation: {
            name: '声誉',
            min: 0,
            max: 100,
            initial: 30,
            color: '#6366f1',
            icon: '🌐'
        },
        discipline: {
            name: '自律',
            min: 0,
            max: 100,
            initial: 30,
            color: '#ec4899',
            icon: '⏰'
        },
        stress: {
            name: '压力',
            min: 0,
            max: 100,
            initial: 40,
            color: '#fcd34d',
            icon: '😰'
        }
    },

    // 时间配置
    time: {
        actionsPerDay: 2,
        daysPerWeek: 7,
        weeksPerMonth: 4,
        monthsPerYear: 12
    },

    // 失败条件
    failConditions: {
        health: 0,
        mood: 0,
        money: -50000,
        family: 0
    },

    // 结局条件
    endings: {
        economicIndependence: {
            name: '经济独立',
            type: 'positive',
            condition: (state) => {
                return state.stats.money >= 500000 &&
                       state.stats.skills >= 70 &&
                       state.stats.discipline >= 60;
            }
        },
        findDirection: {
            name: '找到人生方向',
            type: 'positive',
            condition: (state) => {
                return state.stats.skills >= 80 &&
                       state.stats.mood >= 70 &&
                       state.time.totalDays >= 365;
            }
        },
        acceptBalance: {
            name: '接受平衡',
            type: 'neutral',
            condition: (state) => {
                return state.stats.mood >= 60 &&
                       state.stats.family >= 60 &&
                       state.time.totalDays >= 180;
            }
        }
    },

    // 存储配置
    storage: {
        saveKey: 'hikikomori_simulator_save',
        autoSaveInterval: 60000 // 1分钟自动保存
    },

    // UI配置
    ui: {
        animationDuration: 300,
        messageLogMaxEntries: 50
    }
};
