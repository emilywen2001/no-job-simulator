/**
 * 家里蹲模拟器 - 结局系统
 * 处理游戏结局判定和显示
 */

class EndingsSystem {
    constructor() {
        this.endingData = {
            // 正面结局
            economic_independence: {
                id: 'economic_independence',
                name: '经济独立',
                type: 'positive',
                title: '🎉 经济独立！',
                description: '通过不懈努力，你终于实现了经济独立！现在的你有了足够的存款和技能，可以自由选择自己想要的生活方式。',
                details: '你成功摆脱了对父母的经济依赖，找到了自己的价值和方向。这不是终点，而是新生活的起点！'
            },
            find_direction: {
                id: 'find_direction',
                name: '找到人生方向',
                type: 'positive',
                title: '🎯 找到方向！',
                description: '在长期的探索和尝试后，你终于找到了自己真正热爱的事业方向。',
                details: '虽然过程漫长，但每一次尝试都让你更了解自己。现在你有信心继续走下去。'
            },

            // 中性结局
            accept_balance: {
                id: 'accept_balance',
                name: '接受平衡',
                type: 'neutral',
                title: '⚖️ 接受平衡',
                description: '你学会了与现实和解，找到了内心的平衡点。',
                details: '生活不完美，但你已经找到了与之相处的方式。这或许也是一种智慧。'
            },

            // 负面结局
            health_collapse: {
                id: 'health_collapse',
                name: '健康崩溃',
                type: 'negative',
                title: '💔 健康崩溃',
                description: '长期不规律的生活方式让你的健康彻底崩溃...',
                details: '如果可以重来，也许你会更照顾自己的身体。健康永远是第一位的。'
            },
            mood_collapse: {
                id: 'mood_collapse',
                name: '抑郁崩溃',
                type: 'negative',
                title: '💔 心理危机',
                description: '长期的压力和孤独让你的心理防线彻底崩溃...',
                details: '心理健康同样重要。请记得寻求帮助，你并不孤单。'
            },
            economic_crisis: {
                id: 'economic_crisis',
                name: '经济危机',
                type: 'negative',
                title: '💸 经济危机',
                description: '债务缠身，你陷入了严重的经济危机...',
                details: '财务规划很重要。希望你能从这次教训中学到东西。'
            },
            family_break: {
                id: 'family_break',
                name: '家庭决裂',
                type: 'negative',
                title: '💔 家庭决裂',
                description: '与家人的关系彻底破裂，你孤身一人...',
                details: '家人的支持是无价的。沟通和理解很重要。'
            }
        };
    }

    /**
     * 检查是否触发结局
     */
    checkEnding() {
        // 首先检查失败条件
        const failResult = STATE.checkFailConditions();
        if (failResult.failed) {
            return this.getFailEnding(failResult.reason);
        }

        // 检查正面/中性结局
        const endingResult = STATE.checkEndingConditions();
        if (endingResult.triggered) {
            return this.endingData[endingResult.ending];
        }

        return null;
    }

    /**
     * 获取失败结局
     */
    getFailEnding(reason) {
        const failEndings = {
            health: 'health_collapse',
            mood: 'mood_collapse',
            money: 'economic_crisis',
            family: 'family_break'
        };
        return this.endingData[failEndings[reason]] || this.endingData.health_collapse;
    }

    /**
     * 显示结局
     */
    showEnding(ending) {
        if (!ending) return;

        STATE.game.isOver = true;
        STATE.game.currentEnding = ending.id;

        // 更新模态框内容
        document.getElementById('ending-title').textContent = ending.title;
        document.getElementById('ending-description').textContent = ending.description;

        // 生成统计信息
        const statsHtml = this.generateEndingStats();
        document.getElementById('ending-stats').innerHTML = statsHtml;

        // 显示模态框
        document.getElementById('game-over-modal').classList.remove('hidden');

        // 记录结局
        STATE.progress.endingsSeen.push(ending.id);
    }

    /**
     * 生成结局统计信息
     */
    generateEndingStats() {
        const stats = STATE.stats;
        const time = STATE.time;

        let html = '<h3>最终统计</h3>';
        html += '<p>存活天数: ' + time.totalDays + ' 天</p>';
        html += '<p>最终阶段: ' + TIME_SYSTEM.getCurrentStage() + '</p>';
        html += '<hr>';
        html += '<p>健康: ' + stats.health + '/100</p>';
        html += '<p>心情: ' + stats.mood + '/100</p>';
        html += '<p>存款: ¥' + stats.money.toLocaleString() + '</p>';
        html += '<p>技能: ' + stats.skills + '/100</p>';
        html += '<p>社交: ' + stats.social + '/100</p>';
        html += '<hr>';
        html += '<p>总选择数: ' + STATE.progress.choicesMade.length + '</p>';
        html += '<p>AI调用: ' + STATE.ai.totalCalls + ' 次</p>';

        return html;
    }

    /**
     * 重置游戏
     */
    resetGame() {
        STATE.reset();
        STATS_SYSTEM.updateAll();
        TIME_SYSTEM.updateDisplay();

        // 隐藏模态框
        document.getElementById('game-over-modal').classList.add('hidden');

        // 显示初始事件
        EVENT_SYSTEM.showEvent(EVENTS_DATA.initialEvent);

        UI.addLog('游戏重新开始！');
    }
}

// 创建全局结局系统实例
window.ENDING_SYSTEM = new EndingsSystem();
