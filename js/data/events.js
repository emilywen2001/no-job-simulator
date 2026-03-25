/**
 * 家里蹲模拟器 - 预设事件数据
 * 包含所有预设的游戏事件
 */

const EVENTS_DATA = {
    // 初始事件
    initialEvent: {
        id: 'initial',
        title: '新的开始',
        description: '你刚刚失业，决定在家休整一段时间。这是你在家里的第一天，阳光透过窗帘洒进来，你打算怎么度过呢？',
        options: [
            {
                text: '早起运动，开始新生活',
                effects: { health: 5, discipline: 3 }
            },
            {
                text: '睡个懒觉，放松一下',
                effects: { mood: 3, discipline: -2 }
            },
            {
                text: '打开电脑，投递简历',
                effects: { skills: 2, stress: 3 }
            }
        ]
    },

    // 日常事件
    daily: [
        {
            id: 'morning_routine',
            title: '晨间例行',
            description: '新的一天开始了，你打算怎么度过早上？',
            options: [
                { text: '早起运动', effects: { health: 5, discipline: 3 } },
                { text: '睡懒觉', effects: { discipline: -2, mood: 3 } },
                { text: '立即工作', effects: { skills: 3, stress: 2 } }
            ]
        },
        {
            id: 'job_hunting',
            title: '找工作',
            description: '你在招聘网站上浏览职位，发现几个感兴趣的机会。',
            options: [
                { text: '投递简历', effects: { skills: 2, stress: 3 }, requirement: { skills: 30 } },
                { text: '学习新技能', effects: { skills: 5, money: -500 } },
                { text: '放弃今天', effects: { mood: -5, discipline: -3 } }
            ]
        },
        {
            id: 'online_course',
            title: '在线课程',
            description: '你看到一个免费的在线课程，似乎很有用。',
            options: [
                { text: '认真学习', effects: { skills: 8, discipline: 3, stress: 2 } },
                { text: '随便看看', effects: { skills: 3, mood: 2 } },
                { text: '太累了，不学', effects: { mood: -2, discipline: -2 } }
            ]
        },
        {
            id: 'exercise',
            title: '运动时间',
            description: '你已经很久没有运动了，身体有些僵硬。',
            options: [
                { text: '在家锻炼', effects: { health: 8, discipline: 3, mood: 2 } },
                { text: '出门跑步', effects: { health: 10, social: 2, stress: -2 } },
                { text: '算了，休息', effects: { discipline: -2, health: -2 } }
            ]
        },
        {
            id: 'social_media',
            title: '社交媒体',
            description: '你刷着社交媒体，看到朋友们都在晒生活。',
            options: [
                { text: '点赞互动', effects: { social: 3, mood: -2, stress: 2 } },
                { text: '关闭手机', effects: { mood: 3, discipline: 2 } },
                { text: '发条动态', effects: { reputation: 5, social: 2, stress: 3 } }
            ]
        },
        {
            id: 'cooking',
            title: '做饭时间',
            description: '肚子饿了，你打算怎么解决吃饭问题？',
            options: [
                { text: '自己做饭', effects: { health: 5, discipline: 3, money: -30 } },
                { text: '点外卖', effects: { health: -3, mood: 3, money: -50 } },
                { text: '泡面解决', effects: { health: -5, money: -10, discipline: -2 } }
          ]
        },
        {
            id: 'late_night',
            title: '深夜时光',
            description: '夜深了，你还不想睡觉。',
            options: [
                { text: '熬夜玩游戏', effects: { mood: 5, health: -5, discipline: -3 } },
                { text: '看部电影', effects: { mood: 3, stress: -2, discipline: -1 } },
                { text: '去睡觉', effects: { health: 3, discipline: 2 } }
            ]
        }
    ],

    // 随机事件
    random: [
        {
            id: 'parents_call',
            title: '父母来电',
            description: '妈妈打来电话询问你的近况，语气中带着担忧。',
            options: [
                { text: '诚实相告', effects: { family: 5, stress: 3, mood: -2 } },
                { text: '敷衍了事', effects: { family: -3, mood: -2, stress: -1 } },
                { text: '挂断电话', effects: { family: -10, mood: 2, stress: -3 } }
            ],
            condition: (state) => state.time.totalDays > 3
        },
        {
            id: 'friend_invitation',
            title: '朋友聚会',
            description: '老同学邀请你参加聚会，说大家都很想你。',
            options: [
                { text: '参加聚会', effects: { social: 10, money: -200, mood: 5, stress: -3 } },
                { text: '委婉拒绝', effects: { social: -3, discipline: 2 } },
                { text: '在线参与', effects: { social: 5, mood: -2, stress: 2 } }
            ],
            condition: (state) => state.stats.social > 30
        },
        {
            id: 'interview_invitation',
            title: '面试邀请',
            description: '你收到了一家公司的面试邀请！',
            options: [
                { text: '精心准备', effects: { skills: 5, stress: 5, money: -100 } },
                { text: '随意准备', effects: { skills: 2, stress: 2 } },
                { text: '拒绝面试', effects: { mood: 2, discipline: -2 } }
            ],
            condition: (state) => state.stats.skills >= 30 && state.time.totalDays > 14
        },
        {
            id: 'sick_day',
            title: '身体不适',
            description: '你感觉身体不太舒服，可能是最近太累了。',
            options: [
                { text: '去医院', effects: { health: 10, money: -500, stress: 3 } },
                { text: '在家休息', effects: { health: 5, discipline: -2 } },
                { text: '硬扛过去', effects: { health: -5, mood: -3, discipline: 2 } }
            ],
            condition: (state) => state.stats.health < 50
        },
        {
            id: 'online_community',
            title: '网络社群',
            description: '你发现了一个和你有相似兴趣的在线社群。',
            options: [
                { text: '积极参与', effects: { social: 5, reputation: 3, stress: 2 } },
                { text: '潜水观察', effects: { social: 2, mood: 2 } },
                { text: '不感兴趣', effects: { mood: -1 } }
            ],
            condition: (state) => state.time.totalDays > 7
        },
        {
            id: 'freelance_opportunity',
            title: '兼职机会',
            description: '有人在论坛上发帖招募远程兼职，似乎很适合你。',
            options: [
                { text: '接受兼职', effects: { money: 2000, skills: 5, stress: 5 } },
                { text: '询问详情', effects: { skills: 2, social: 3 } },
                { text: '没兴趣', effects: { discipline: -2 } }
            ],
            condition: (state) => state.stats.skills >= 40
        },
        {
            id: 'family_pressure',
            title: '家庭压力',
            description: '亲戚们在家庭聚会上议论你的现状，让你感到压力。',
            options: [
                { text: '据理力争', effects: { family: -5, mood: 3, discipline: 2 } },
                { text: '默默忍受', effects: { stress: 5, mood: -5, family: 2 } },
                { text: '提前离开', effects: { mood: 2, family: -3 } }
            ],
            condition: (state) => state.time.totalDays > 30 && state.time.month % 3 === 0
        },
        {
            id: 'creative_project',
            title: '创意项目',
            description: '你突然有了一个不错的创意想法！',
            options: [
                { text: '开始实施', effects: { skills: 8, discipline: 5, stress: 5 } },
                { text: '记录想法', effects: { skills: 3, mood: 2 } },
                { text: '放弃想法', effects: { mood: -2 } }
            ],
            condition: (state) => state.stats.discipline > 50
        },
        {
            id: 'burnout',
            title: '职业倦怠',
            description: '你感觉对未来失去了方向，什么都提不起兴趣。',
            options: [
                { text: '寻求帮助', effects: { mood: 5, social: 3, stress: -3 } },
                { text: '自我调节', effects: { discipline: 3, skills: 2 } },
                { text: '放弃抵抗', effects: { mood: -10, discipline: -5, health: -5 } }
            ],
            condition: (state) => state.stats.stress > 70 && state.stats.mood < 40
        },
        {
            id: 'small_success',
            title: '小成就',
            description: '你之前的一个小项目得到了认可！',
            options: [
                { text: '庆祝一下', effects: { mood: 8, money: -200, social: 3 } },
                { text: '继续努力', effects: { skills: 5, discipline: 3 } },
                { text: '保持谦逊', effects: { reputation: 5, discipline: 2 } }
            ],
            condition: (state) => state.stats.skills >= 50 && state.time.totalDays > 60
        },

        // ========== 新增情感共鸣事件 ==========

        // 正向事件
        {
            id: 'algorithm_video',
            title: '📱 算法推了个宝藏视频',
            description: '你漫无目的地刷着短视频，突然刷到一个讲「如何在家做副业」的视频，评论区全是真实案例，有人说三个月存了两万。',
            options: [
                { text: '📝 认真看完，手写了笔记', effects: { skills: 3, mood: 5, stress: 2 } },
                { text: '⭐ 收藏了，下次再看', effects: { mood: 2 } },
                { text: '🚫 关掉，感觉都是卖课的骗局', effects: { mood: -2, stress: -1 } }
            ],
            condition: (s) => s.time.totalDays <= 30
        },
        {
            id: 'cooking_success',
            title: '🍖 做饭意外成功了',
            description: '你照着视频教程做了一道红烧肉，居然真的挺好吃。你拍了照发朋友圈，收到了18个赞，其中有一个是你爸。',
            options: [
                { text: '🍳 继续探索下一道菜', effects: { health: 5, discipline: 3, mood: 5 } },
                { text: '📱 发了个做饭教程，被人催更', effects: { reputation: 5, mood: 8, social: 3 } },
                { text: '😊 心满意足，今天值了', effects: { mood: 8, stress: -3 } }
            ],
            condition: (s) => s.time.totalDays <= 30
        },
        {
            id: 'mom_visited_secretly',
            title: '🏠 妈妈悄悄来过了',
            description: '你没听到敲门声，打开门发现门口放着一袋水果和一盒你最爱吃的饼干，没有留字条。你知道是她来过了。',
            options: [
                { text: '💬 立刻给她发消息道谢', effects: { family: 8, mood: 6 }, special: 'mom_visited' },
                { text: '🍪 吃了饼干，没有联系她', effects: { family: 2, mood: 4, health: 2 }, special: 'mom_visited' },
                { text: '😢 心里有点酸，还是没联系', effects: { mood: -2, stress: 3, family: -1 }, special: 'mom_visited' }
            ],
            condition: (s) => s.time.totalDays <= 30 && !s.flags.momVisited
        },
        {
            id: 'colleague_referral',
            title: '💼 前同事偷偷帮你内推了',
            description: '你收到一封陌生HR的邮件，说是「XXX」推荐的，邀请你参加下周的面试。那个同事你们平时也没特别熟。',
            options: [
                { text: '🙏 感谢他，认真备考', effects: { skills: 5, stress: 5, social: 5 }, special: 'accept_interview' },
                { text: '😔 婉拒了，感觉自己还没准备好', effects: { mood: -3, discipline: -2, stress: -2 } },
                { text: '😅 答应了，但不知道能不能行', effects: { stress: 8, mood: 3 }, special: 'accept_interview' }
            ],
            condition: (s) => s.time.totalDays > 14 && s.time.totalDays <= 90 && s.stats.social > 20
        },
        {
            id: 'new_hobby_discovered',
            title: '☕ 发现了宝藏冷门爱好',
            description: '你无聊翻到一个关于「手冲咖啡」的视频，越看越入迷，花了两个小时研究，还下单了一套器具。',
            options: [
                { text: '🎯 认真学，把它做成副业方向', effects: { skills: 5, discipline: 3, mood: 5, money: -300 } },
                { text: '🎨 就当陶冶情操，买了器具', effects: { mood: 8, money: -500 } },
                { text: '😴 看完就忘了，器具没买', effects: { mood: 3 } }
            ]
        },
        {
            id: 'old_diary_found',
            title: '📔 翻出了多年前的日记',
            description: '整理房间时翻到了高中日记，里面的自己充满雄心壮志，还写着「三十岁前要创业」。你盯着那行字看了很久。',
            options: [
                { text: '😢 看完哭了，但感觉被激励了', effects: { mood: 5, discipline: 5, stress: -2 } },
                { text: '😊 翻了几页，笑了笑放回去', effects: { mood: 4 } },
                { text: '😞 感觉和当年的自己差太远', effects: { mood: -6, stress: 5 } }
            ]
        },
        {
            id: 'old_friend_call',
            title: '📞 接到了老朋友的电话',
            description: '手机突然响起来，是几年没联系的老朋友，说「最近怎么样，约出来吃个饭？」你愣了一下，不确定要不要说实话。',
            options: [
                { text: '💬 如实说了，他没有评判你', effects: { social: 8, mood: 6, stress: -3 } },
                { text: '🍜 说「还行，最近在调整」约了饭', effects: { social: 5, mood: 4, money: -150 } },
                { text: '🚫 撒了个谎说很忙，没约', effects: { social: -3, mood: -4, stress: 3 } }
            ],
            condition: (s) => s.time.totalDays > 90
        },
        {
            id: 'freelance_gig',
            title: '💰 意外接到一个兼职',
            description: '在闲鱼上挂的一个技能帖，有人私信说有个小项目要做，问你有没有时间。报酬比你想象的高。',
            options: [
                { text: '✔️ 接了，认真做完', effects: { money: 3000, skills: 5, stress: 5 } },
                { text: '🤝 砍价成功，接了一半', effects: { money: 1500, skills: 3, stress: 3 } },
                { text: '😑 觉得麻烦，拒绝了', effects: { mood: -3, discipline: -2 } }
            ],
            condition: (s) => s.time.totalDays > 30 && s.time.totalDays <= 90
        },

        // 负向事件
        {
            id: 'classmate_success',
            title: '🚗 刷到大学同学的朋友圈',
            description: '他/她又晒新车了，配文是「努力就有回报」。你点了个赞，然后关掉手机，盯着天花板发了一会儿呆。',
            options: [
                { text: '👍 点个赞，真心祝他好', effects: { social: 2, mood: -5, stress: 3 } },
                { text: '🚫 屏蔽了他的朋友圈', effects: { mood: 3, social: -3 } },
                { text: '😤 陷进比较里，越想越烦', effects: { mood: -8, stress: 6, discipline: -2 } }
            ]
        },
        {
            id: 'resume_ghosted',
            title: '👻 简历被已读不回',
            description: '那个岗位你觉得挺符合的，认真改了简历，昨天投出去的。今天打开APP，显示「已查看」，没有任何后续。你关掉APP，重新打开，又关掉。',
            options: [
                { text: '💪 继续投，不在乎这一家', effects: { skills: 2, stress: 3, discipline: 2 } },
                { text: '📧 发邮件跟进了一下', effects: { skills: 3, stress: 4 } },
                { text: '😔 今天不想看这个了', effects: { mood: -5, discipline: -3 } }
            ],
            condition: (s) => s.time.totalDays > 30 && s.time.totalDays <= 90
        },
        {
            id: 'sleep_until_afternoon',
            title: '😴 睡到下午两点',
            description: '不是因为昨天很累，是因为不想起来面对这一天。拉开窗帘，阳光是下午的颜色，有点刺眼。',
            options: [
                { text: '🚶 强迫自己换衣服出门走走', effects: { health: 3, mood: 4, discipline: 3, stress: -2 } },
                { text: '📱 洗了把脸，刷手机到傍晚', effects: { discipline: -3, mood: -3 } },
                { text: '😔 告诉自己明天一定早起', effects: { discipline: -1, stress: 2 } }
            ]
        },
        {
            id: 'insomnia_3am',
            title: '🌙 凌晨三点睡不着',
            description: '脑子里开始放电影：上一份工作的结局、那个没说清楚的误会、不知道哪里开始走偏的。你刷了一小时手机，试图把那些念头赶走。',
            options: [
                { text: '📝 把焦虑的事情写下来', effects: { mood: 4, stress: -4, discipline: 2 } },
                { text: '📱 刷手机刷到自然睡着', effects: { health: -3, mood: -2, discipline: -2 } },
                { text: '💧 起来喝了杯水，在黑暗里坐着', effects: { stress: -2, health: -1 } }
            ]
        },
        {
            id: 'mom_ask_about_job',
            title: '📞 妈妈问你有没有在找工作',
            description: '你说「在找」，她说「哦」，然后沉默了几秒，换了个话题聊起了天气。那个「哦」比任何指责都难受。',
            options: [
                { text: '💬 跟她说了真实的压力和难处', effects: { family: 6, mood: -2, stress: -3 } },
                { text: '😔 说「快了快了」，挂了电话', effects: { family: -3, stress: 4, mood: -4 } },
                { text: '😶 沉默了一下，说「嗯」', effects: { family: -2, mood: -6, stress: 4 } }
            ],
            condition: (s) => s.time.totalDays > 30 && s.time.totalDays <= 90
        },
        {
            id: 'wedding_invitation',
            title: '💌 收到了婚礼请柬',
            description: '大学同学结婚了，是那种你们关系不远不近的，现在在一线城市买了房。红包还是要发的。',
            options: [
                { text: '🧧 发了个大红包，真心祝福他', effects: { social: 5, money: -500, mood: -3 } },
                { text: '🎁 发了个普通红包，完成任务', effects: { social: 2, money: -200, mood: -2 } },
                { text: '😑 没有回复，装没看到', effects: { social: -5, mood: -4, stress: 3 } }
            ],
            condition: (s) => s.time.totalDays > 60
        },
        {
            id: 'room_smells',
            title: '👃 房间开始有味道了',
            description: '你不确定是垃圾桶还是没洗的衣服，或者两者都有。你在气味里生活了三天才意识到这件事。',
            options: [
                { text: '🧹 痛下决心彻底打扫了一遍', effects: { health: 5, discipline: 6, mood: 6, stress: -3 } },
                { text: '🗑️ 扔了垃圾，衣服先堆着', effects: { health: 2, discipline: -1 } },
                { text: '🪟 开了个窗，过两天再说', effects: { health: -2, discipline: -3 } }
            ]
        },
        {
            id: 'delivery_late',
            title: '🍜 点的外卖超时了一小时',
            description: '你饿着肚子等了又等，打过去催，骑手说「快了快了」，又等了二十分钟。饭到的时候已经凉了一半，你将就着吃完了。',
            options: [
                { text: '⭐ 给了好评，理解骑手', effects: { mood: -2, social: 2 } },
                { text: '⚠️ 给了差评，不是针对骑手', effects: { mood: 2, stress: -1 } },
                { text: '😤 边吃边刷手机，点了下一单', effects: { mood: -3, money: -50, discipline: -2 } }
            ]
        },
        {
            id: 'slow_internet',
            title: '📶 网速突然变慢了',
            description: '你正在追的剧开始转圈圈。重启路由器没用，换手机热点还是卡。那二十分钟你坐在那里，什么都不想做，什么都做不了。',
            options: [
                { text: '🧋 趁机出门买了杯奶茶', effects: { mood: 5, money: -30, health: 2 } },
                { text: '🔄 重启了三次，熬过去了', effects: { stress: 3, mood: -3 } },
                { text: '😴 干脆躺下来盯天花板', effects: { stress: -1, discipline: -2 } }
            ]
        },
        {
            id: 'coupon_expired',
            title: '💸 外卖平台满减活动到期了',
            description: '你上个月一直在用的那张满30减15的券今天过期了。你打开APP发现新券要满50减8，感觉被平台背刺了。',
            options: [
                { text: '🍳 算了，自己做饭吧', effects: { health: 3, money: -20, discipline: 2 } },
                { text: '📱 还是点了，损失一点是一点', effects: { money: -50, mood: -3 } },
                { text: '📞 找客服投诉，获得补偿', effects: { stress: 2, money: 5, mood: 2 } }
            ]
        },
        {
            id: 'telemarketing_call',
            title: '📞 被推销电话打扰了',
            description: '你正准备认真学点东西，手机响了，是个陌生号码。接起来是卖保险的。你挂掉之后那股学习的劲儿就散了。',
            options: [
                { text: '🚫 加了黑名单，继续学习', effects: { skills: 2, stress: -1 } },
                { text: '📱 没找回状态，划了一小时手机', effects: { discipline: -3, mood: -2 } },
                { text: '🛡️ 下单了一个防骚扰APP', effects: { money: -30, skills: 1 } }
            ],
            condition: (s) => s.time.totalDays <= 30
        },
        {
            id: 'ex_partner_post',
            title: '💔 看到前任更新了朋友圈',
            description: '你不知道为什么还没删他/她。照片里他/她看起来状态很好，笑得很自然。你盯着那张图看了十几秒，然后关掉手机。',
            options: [
                { text: '🗑️ 终于下定决心删除好友', effects: { mood: 3, stress: -2, discipline: 2 } },
                { text: '👍 点了个赞，假装洒脱', effects: { mood: -5, social: 1, stress: 3 } },
                { text: '📱 翻了翻他/她的历史朋友圈', effects: { mood: -8, stress: 5, discipline: -3 } }
            ],
            condition: (s) => s.time.totalDays > 90 && s.flags.hasExPartner
        },
        {
            id: 'phone_out_of_credit',
            title: '📱 充话费发现欠费了',
            description: '你发现手机已经欠费停机，回看记录发现上个月忘充了。刚才打给妈妈的电话没有接通，原因是这个。',
            options: [
                { text: '💬 立刻充值，第一时间联系妈妈', effects: { family: 3, mood: 2, money: -100 } },
                { text: '💵 充了话费，没有主动解释', effects: { money: -100, mood: -2 } },
                { text: '😓 借室友手机充，感觉有点丢脸', effects: { social: -2, mood: -4, money: -100 } }
            ]
        },

        // 搞笑事件
        {
            id: 'upi_hikikomori',
            title: '📺 发现自己关注的UP主也在家里蹲',
            description: '你最爱的UP主发了条动态：「最近状态不好，在家休整，大家保重。」评论区全是「我也是」。你突然感觉没那么孤独了。',
            options: [
                { text: '💬 在评论区发了「我也是」', effects: { social: 5, mood: 6 } },
                { text: '👍 默默点了个赞', effects: { mood: 4 } },
                { text: '😟 开始担心他的更新频率', effects: { mood: 2, stress: 1 } }
            ]
        },
        {
            id: 'delivery_wrong_door',
            title: '🚪 外卖骑手敲错了门',
            description: '你的外卖送到了，但骑手敲的是隔壁。你听到动静开门，看到骑手和邻居都很尴尬。你们三个人对视了一秒。',
            options: [
                { text: '😊 帮骑手解围，和邻居打招呼', effects: { social: 5, mood: 4 } },
                { text: '😐 默默拿了自己的外卖', effects: { mood: 2 } },
                { text: '📱 拍了下来，发小红书', effects: { reputation: 4, mood: 5 } }
            ]
        },
        {
            id: 'pet_staring',
            title: '🐱 你的猫/狗盯着你看了五分钟',
            description: '你发现你的宠物一直盯着你，不吃不喝，眼神里有某种你说不清楚的东西。你们对视了很久，它先移开了视线。',
            options: [
                { text: '💬 跟它说了最近的压力', effects: { mood: 8, stress: -4 } },
                { text: '📱 给它拍了一组照片发朋友圈', effects: { mood: 5, reputation: 3 } },
                { text: '😰 感觉它也在评判你', effects: { mood: -2, stress: 2 } }
            ],
            condition: (s) => s.flags.hasPet
        },
        {
            id: 'upstairs_noise',
            title: '🔨 被楼上的装修吵了整整一天',
            description: '从上午九点开始，电钻声、锤子声交替响起。你戴上耳机，外卖到了都没听见门铃。下午五点装修停了，你发现自己什么都没做。',
            options: [
                { text: '📞 去物业投诉，成功缩短时间', effects: { stress: -2, social: 3, mood: 3 } },
                { text: '📚 去图书馆呆了一天', effects: { skills: 3, mood: 4, stress: -3 } },
                { text: '😔 戴着耳机躺了一天', effects: { health: -2, discipline: -4, stress: 3 } }
            ]
        },
        {
            id: 'lottery_win_50',
            title: '🎟️ 你买彩票中了50块',
            description: '你每周买两注彩票，这周中了五十块。你算了算买彩票的总花费，净亏了680块。但今天那50块让你开心了一整天。',
            options: [
                { text: '🎰 立刻再投入买下周的', effects: { mood: 5, money: -30 } },
                { text: '💰 把50块转进存款，戒彩票', effects: { money: 50, discipline: 3, mood: 3 } },
                { text: '🧋 请自己喝了杯奶茶庆祝', effects: { mood: 8, money: -20, health: -1 } }
            ]
        },

        // 收养宠物事件
        {
            id: 'stray_pet_encounter',
            title: '🐾 遇到一只流浪猫/狗',
            description: '下楼买东西的时候，你遇到一只流浪猫/狗，它在你脚边蹭了蹭，眼神楚楚可怜。',
            options: [
                { text: '❤️ 收养它！带它回家', effects: { money: -200, mood: 10 }, special: 'adopt_pet' },
                { text: '😔 不能养，转身离开', effects: { mood: -2 } },
                { text: '🍖 喂了点食物，然后离开', effects: { mood: 3, money: -20 } }
            ],
            condition: (s) => s.time.totalDays > 7 && !s.flags.hasPet
        },

        // 事件链 - 面试通知
        {
            id: 'interview_notification',
            title: '📧 面试通知来了',
            description: '内推的公司发来面试通知，时间定在下周一。你需要好好准备。',
            options: [
                { text: '💪 认真准备面试', effects: { skills: 8, stress: 8, discipline: 5 } },
                { text: '😓 随便准备一下', effects: { skills: 3, stress: 3 } },
                { text: '😰 放弃这次机会', effects: { mood: -5, discipline: -3 } }
            ],
            condition: (s) => s.flags.pendingInterview
        },

        // 事件链 - 面试结果
        {
            id: 'interview_result',
            title: '🎯 面试结果',
            description: '面试结束了，HR说会在一周内通知结果。你感觉发挥得还不错，但也不敢太乐观。',
            options: [
                { text: '🎉 通过了！入职准备', effects: { money: 5000, mood: 10, family: 5 }, special: 'job_offer' },
                { text: '😞 没通过，继续找', effects: { mood: -5, stress: 5 }, special: 'job_rejected' },
                { text: '⏳ 等待通知中', effects: { stress: 8, mood: -2 } }
            ],
            condition: (s) => s.flags.pendingInterview
        }
    ],

    // 获取随机日常事件
    getRandomDailyEvent() {
        const events = this.daily.filter(event => {
            if (event.condition) {
                return event.condition(STATE);
            }
            return true;
        });
        return events[Math.floor(Math.random() * events.length)];
    },

    // 获取随机事件
    getRandomEvent() {
        const events = this.random.filter(event => {
            if (event.condition) {
                return event.condition(STATE);
            }
            return true;
        });
        return events[Math.floor(Math.random() * events.length)];
    }
};
