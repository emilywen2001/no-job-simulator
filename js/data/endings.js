/**
 * 家里蹲模拟器 - 结局数据
 * 包含所有结局的详细信息
 */

const ENDINGS_DATA = {
    // 正面结局
    positive: [
        {
            id: 'economic_independence',
            name: '经济独立',
            title: '🎉 经济独立！',
            description: '通过不懈努力，你终于实现了经济独立！现在的你有了足够的存款和技能，可以自由选择自己想要的生活方式。',
            details: '你成功摆脱了对父母的经济依赖，找到了自己的价值和方向。这不是终点，而是新生活的起点！',
            stats: {
                money: 500000,
                skills: 70,
                discipline: 60
            }
        },
        {
            id: 'find_direction',
            name: '找到人生方向',
            title: '🎯 找到方向！',
            description: '在长期的探索和尝试后，你终于找到了自己真正热爱的事业方向。',
            details: '虽然过程漫长，但每一次尝试都让你更了解自己。现在你有信心继续走下去。',
            stats: {
                skills: 80,
                mood: 70,
                totalDays: 365
            }
        },
        {
            id: 'social_butterfly',
            name: '社交达人',
            title: '👥 社交达人！',
            description: '通过不断的社交和努力，你建立起了广泛的人际网络。',
            details: '朋友们都愿意帮助你，机会也接踵而至。你发现，人脉真的很重要。',
            stats: {
                social: 90,
                reputation: 80,
                mood: 70
            }
        }
    ],

    // 中性结局
    neutral: [
        {
            id: 'accept_balance',
            name: '接受平衡',
            title: '⚖️ 接受平衡',
            description: '你学会了与现实和解，找到了内心的平衡点。',
            details: '生活不完美，但你已经找到了与之相处的方式。这或许也是一种智慧。',
            stats: {
                mood: 60,
                family: 60,
                totalDays: 180
            }
        },
        {
            id: 'still_searching',
            name: '仍在寻找',
            title: '🔍 仍在寻找',
            description: '时间过去了很久，你还没有找到明确的方向，但你不打算放弃。',
            details: '也许答案就在下一个转角。继续保持希望吧。',
            stats: {
                totalDays: 500,
                discipline: 50
            }
        },
        {
            id: 'family_support',
            name: '家庭支持',
            title: '🏠 家庭支持',
            description: '虽然还没有完全独立，但家人的支持让你感到温暖。',
            details: '你决定好好利用这份支持，同时不辜负他们的期望。',
            stats: {
                family: 80,
                mood: 50,
                discipline: 40
            }
        }
    ],

    // 负面结局
    negative: [
        {
            id: 'health_collapse',
            name: '健康崩溃',
            title: '💔 健康崩溃',
            description: '长期不规律的生活方式让你的健康彻底崩溃...',
            details: '如果可以重来，也许你会更照顾自己的身体。健康永远是第一位的。',
            cause: 'health'
        },
        {
            id: 'mood_collapse',
            name: '抑郁崩溃',
            title: '💔 心理危机',
            description: '长期的压力和孤独让你的心理防线彻底崩溃...',
            details: '心理健康同样重要。请记得寻求帮助，你并不孤单。',
            cause: 'mood'
        },
        {
            id: 'economic_crisis',
            name: '经济危机',
            title: '💸 经济危机',
            description: '债务缠身，你陷入了严重的经济危机...',
            details: '财务规划很重要。希望你能从这次教训中学到东西。',
            cause: 'money'
        },
        {
            id: 'family_break',
            name: '家庭决裂',
            title: '💔 家庭决裂',
            description: '与家人的关系彻底破裂，你孤身一人...',
            details: '家人的支持是无价的。沟通和理解很重要。',
            cause: 'family'
        }
    ]
};
