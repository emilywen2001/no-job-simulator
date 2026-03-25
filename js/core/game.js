/**
 * 家里蹲模拟器 - 游戏主控制器
 * 协调各个系统，控制游戏流程
 */

class Game {
    constructor() {
        this.initialized = false;
    }

    /**
     * 初始化游戏
     */
    init() {
        if (this.initialized) return;

        console.log('初始化家里蹲模拟器...');

        try {
            // 初始化各个系统
            this.initSystems();
            console.log('系统初始化完成');

            // 绑定事件
            this.bindEvents();
            console.log('事件绑定完成');

            // 启动自动保存
            SAVE_SYSTEM.startAutoSave();
            console.log('自动保存已启动');

            // 显示初始事件
            this.startGame();
            console.log('游戏开始');

            this.initialized = true;
            console.log('游戏初始化完成！');
        } catch (error) {
            console.error('初始化错误:', error);
            console.error(error.stack);
        }
    }

    /**
     * 初始化各个系统
     */
    initSystems() {
        // 初始化UI系统
        if (typeof UI !== 'undefined' && UI.init) {
            UI.init();
        }

        // 初始化数值系统
        if (typeof STATS_SYSTEM !== 'undefined' && STATS_SYSTEM.init) {
            STATS_SYSTEM.init();
        }
        STATS_SYSTEM.updateAll();

        // 初始化时间系统
        if (typeof TIME_SYSTEM !== 'undefined' && TIME_SYSTEM.init) {
            TIME_SYSTEM.init();
        }
        TIME_SYSTEM.updateDisplay();

        // 初始化渲染器
        if (typeof RENDERER !== 'undefined' && RENDERER.init) {
            RENDERER.init();
        }

        console.log('系统初始化完成');
    }

    /**
     * 绑定游戏事件
     */
    bindEvents() {
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 's':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        SAVE_SYSTEM.save();
                    }
                    break;
                case '1':
                case '2':
                case '3':
                    this.selectOption(parseInt(e.key) - 1);
                    break;
            }
        });

        // 页面关闭前保存
        window.addEventListener('beforeunload', () => {
            if (!STATE.game.isOver) {
                SAVE_SYSTEM.save();
            }
        });

        console.log('事件绑定完成');
    }

    /**
     * 开始游戏
     */
    startGame() {
        // 检查是否有存档
        if (SAVE_SYSTEM.hasSave()) {
            const saveInfo = SAVE_SYSTEM.getSaveInfo();
            UI.addLog(`发现存档: 第${saveInfo.totalDays}天`);

            // 可以选择是否加载存档
            // 这里直接开始新游戏
            this.newGame();
        } else {
            this.newGame();
        }
    }

    /**
     * 新游戏
     */
    newGame() {
        console.log('开始新游戏');

        // 重置状态
        STATE.reset();

        // 更新UI
        STATS_SYSTEM.updateAll();
        TIME_SYSTEM.updateDisplay();

        // 显示初始事件
        EVENT_SYSTEM.showEvent(EVENTS_DATA.initialEvent);

        UI.addLog('欢迎来到家里蹲模拟器！');
        UI.addLog('目标：在失业生活中找到自己的方向');
    }

    /**
     * 选择选项
     */
    selectOption(index) {
        if (STATE.game.isOver) return;

        const currentEvent = EVENT_SYSTEM.getCurrentEvent();
        if (!currentEvent || !currentEvent.options) return;

        if (index < 0 || index >= currentEvent.options.length) return;

        const option = currentEvent.options[index];

        // 检查是否满足条件
        if (option.requirement) {
            for (const [stat, value] of Object.entries(option.requirement)) {
                if (STATE.getStat(stat) < value) {
                    UI.showNotification('不满足条件', 'warning');
                    return;
                }
            }
        }

        // 处理选项
        UI.handleOptionClick(index, option);
    }

    /**
     * 暂停游戏
     */
    pause() {
        STATE.game.isPaused = true;
        UI.addLog('游戏已暂停');
    }

    /**
     * 继续游戏
     */
    resume() {
        STATE.game.isPaused = false;
        UI.addLog('游戏继续');
    }

    /**
     * 游戏结束
     */
    gameOver(ending) {
        STATE.game.isOver = true;
        STATE.game.currentEnding = ending.id;

        // 停止自动保存
        SAVE_SYSTEM.stopAutoSave();

        // 显示结局
        ENDING_SYSTEM.showEnding(ending);

        UI.addLog('游戏结束');
    }

    /**
     * 重新开始
     */
    restart() {
        STATE.game.isOver = false;
        STATE.game.currentEnding = null;

        // 重启自动保存
        SAVE_SYSTEM.startAutoSave();

        // 重置事件系统
        EVENT_SYSTEM.reset();

        // 开始新游戏
        this.newGame();
    }

    /**
     * 获取游戏统计
     */
    getStats() {
        return {
            totalDays: STATE.time.totalDays,
            totalChoices: STATE.progress.choicesMade.length,
            eventsTriggered: STATE.progress.eventsTriggered.length,
            achievements: STATE.progress.achievementsUnlocked.length,
            aiCalls: STATE.ai.totalCalls,
            currentStage: TIME_SYSTEM.getCurrentStage()
        };
    }

    /**
     * 导出游戏数据
     */
    exportData() {
        const data = {
            state: STATE.serialize(),
            stats: this.getStats(),
            version: CONFIG.version,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: 'application/json'
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `hikikomori_data_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);

        UI.addLog('游戏数据已导出');
    }
}

// 创建全局游戏实例
window.GAME = new Game();
