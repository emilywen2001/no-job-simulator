/**
 * 家里蹲模拟器 - 成就数据
 * 定义所有成就及其解锁条件
 */

const ACHIEVEMENTS = {
    // ========== 基础成就 ==========

    first_week: {
        id: 'first_week',
        name: '第一周',
        icon: '🗓️',
        desc: '存活7天',
        condition: (s) => s.time.totalDays >= 7
    },

    first_month: {
        id: 'first_month',
        name: '满月',
        icon: '🌙',
        desc: '存活30天',
        condition: (s) => s.time.totalDays >= 30
    },

    skill_learner: {
        id: 'skill_learner',
        name: '学习者',
        icon: '📖',
        desc: '技能达到40',
        condition: (s) => s.stats.skills >= 40
    },

    social_butterfly: {
        id: 'social_butterfly',
        name: '社交达人',
        icon: '🦋',
        desc: '社交达到60',
        condition: (s) => s.stats.social >= 60
    },

    rich: {
        id: 'rich',
        name: '小富翁',
        icon: '💎',
        desc: '存款达到10万',
        condition: (s) => s.stats.money >= 100000
    },

    disciplined: {
        id: 'disciplined',
        name: '自律者',
        icon: '⏰',
        desc: '自律达到60',
        condition: (s) => s.stats.discipline >= 60
    },

    low_stress: {
        id: 'low_stress',
        name: '佛系',
        icon: '🧘',
        desc: '压力低于20',
        condition: (s) => s.stats.stress <= 20
    },

    balanced: {
        id: 'balanced',
        name: '平衡大师',
        icon: '⚖️',
        desc: '所有数值都在40-80之间',
        condition: (s) => {
            const vals = Object.values(s.stats);
            return vals.every(v => v >= 40 && v <= 80);
        }
    },

    survivor: {
        id: 'survivor',
        name: '生存者',
        icon: '💪',
        desc: '存活90天',
        condition: (s) => s.time.totalDays >= 90
    },

    half_year: {
        id: 'half_year',
        name: '半年纪念',
        icon: '🎂',
        desc: '存活180天',
        condition: (s) => s.time.totalDays >= 180
    },

    year_master: {
        id: 'year_master',
        name: '年度达人',
        icon: '🏆',
        desc: '存活365天',
        condition: (s) => s.time.totalDays >= 365
    },

    // ========== 行为追踪成就 ==========

    early_bird: {
        id: 'early_bird',
        name: '早起一周',
        icon: '🌅',
        desc: '连续7天选择早起',
        condition: (s, b) => b.earlyWakeStreak >= 7
    },

    exercise_master: {
        id: 'exercise_master',
        name: '运动达人',
        icon: '🏃',
        desc: '累计运动30次',
        condition: (s, b) => b.totalExercise >= 30
    },

    self_learner: {
        id: 'self_learner',
        name: '自学成才',
        icon: '📚',
        desc: '技能从20涨到60',
        condition: (s, b) => s.stats.skills >= 60 && b.skillBaseline <= 20
    },

    money_doubler: {
        id: 'money_doubler',
        name: '存款翻倍',
        icon: '💰',
        desc: '存款从初始值翻倍',
        condition: (s, b) => s.stats.money >= b.moneyBaseline * 2
    },

    social_recovery: {
        id: 'social_recovery',
        name: '社恐治愈',
        icon: '🗣️',
        desc: '社交从20以下涨到50以上',
        condition: (s, b) => b.socialLowest < 20 && s.stats.social >= 50
    },

    family_harmony: {
        id: 'family_harmony',
        name: '家和万事兴',
        icon: '🏠',
        desc: '家庭保持70+超过30天',
        condition: (s, b) => b.familyHighDays >= 30
    },

    // ========== 隐藏成就 ==========

    slacker_legend: {
        id: 'slacker_legend',
        name: '摆烂大师',
        icon: '🛌️',
        desc: '连续14天都选了睡懒觉...你真是摆烂的艺术家',
        hidden: true,
        condition: (s, b) => b.lazyStreak >= 14
    }
};
