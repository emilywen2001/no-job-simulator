/**
 * 家里蹲模拟器 - UI组件
 * 处理UI交互和显示
 */

class UI {
    constructor() {
        this.elements = {};
        this.messageLogEntries = [];
        // 不在构造函数中调用init()
    }

    /**
     * 初始化UI
     */
    init() {
        console.log('UI初始化开始...');

        // 缓存DOM元素
        this.elements = {
            eventTitle: document.getElementById('event-title'),
            eventDescription: document.getElementById('event-description'),
            eventOptions: document.getElementById('event-options'),
            messageLog: document.getElementById('message-log'),
            currentStage: document.getElementById('current-stage'),
            btnAiToggle: document.getElementById('btn-ai-toggle')
        };

        console.log('UI元素:', this.elements);

        // 绑定按钮事件
        this.bindEvents();
        console.log('UI初始化完成');
    }

    /**
     * 绑定UI事件
     */
    bindEvents() {
        // 保存按钮
        const btnSave = document.getElementById('btn-save');
        if (btnSave) {
            btnSave.addEventListener('click', () => {
                SAVE_SYSTEM.save();
            });
        }

        // 读取按钮
        const btnLoad = document.getElementById('btn-load');
        if (btnLoad) {
            btnLoad.addEventListener('click', () => {
                SAVE_SYSTEM.load();
            });
        }

        // 重新开始按钮
        const btnRestart = document.getElementById('btn-restart');
        if (btnRestart) {
            btnRestart.addEventListener('click', () => {
                if (confirm('确定要重新开始吗？当前进度将丢失。')) {
                    this.restartGame();
                }
            });
        }

        // AI开关按钮
        if (this.elements.btnAiToggle) {
            this.elements.btnAiToggle.addEventListener('click', () => {
                GLM_CLIENT.toggleAI();
            });
        }

        // 模态框重新开始按钮
        const btnRestartModal = document.getElementById('btn-restart-modal');
        if (btnRestartModal) {
            btnRestartModal.addEventListener('click', () => {
                ENDING_SYSTEM.resetGame();
            });
        }
    }

    /**
     * 显示事件
     */
    showEvent(event) {
        console.log('显示事件:', event);

        if (!event) {
            console.error('事件为空！');
            return;
        }

        // 更新事件标题和描述
        if (this.elements.eventTitle) {
            this.elements.eventTitle.textContent = event.title;
        } else {
            console.error('eventTitle元素不存在');
        }

        if (this.elements.eventDescription) {
            this.elements.eventDescription.textContent = event.description;
        } else {
            console.error('eventDescription元素不存在');
        }

        // 生成选项按钮
        this.generateOptions(event.options);

        // 更新阶段显示
        this.updateStageDisplay();
    }

    /**
     * 生成选项按钮
     */
    generateOptions(options) {
        console.log('生成选项按钮:', options);

        if (!this.elements.eventOptions) {
            console.error('eventOptions元素不存在！');
            return;
        }

        this.elements.eventOptions.innerHTML = '';

        options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.dataset.option = index;

            // 检查是否有条件限制
            if (option.requirement) {
                const meetsRequirement = this.checkRequirement(option.requirement);
                if (!meetsRequirement) {
                    button.disabled = true;
                    button.title = '不满足条件';
                }
            }

            // 生成选项文本
            const textSpan = document.createElement('span');
            textSpan.className = 'option-text';
            textSpan.textContent = option.text;

            // 生成效果预览
            const effectsSpan = document.createElement('span');
            effectsSpan.className = 'option-effects';
            effectsSpan.textContent = this.formatEffects(option.effects);

            button.appendChild(textSpan);
            button.appendChild(effectsSpan);

            // 绑定点击事件
            button.addEventListener('click', () => {
                this.handleOptionClick(index, option);
            });

            this.elements.eventOptions.appendChild(button);
        });

        console.log('按钮生成完成，共', options.length, '个选项');
    }

    /**
     * 检查选项要求
     */
    checkRequirement(requirement) {
        for (const [stat, value] of Object.entries(requirement)) {
            if (STATE.getStat(stat) < value) {
                return false;
            }
        }
        return true;
    }

    /**
     * 格式化效果显示
     */
    formatEffects(effects) {
        const effectStrings = [];
        for (const [stat, delta] of Object.entries(effects)) {
            const config = CONFIG.stats[stat];
            const sign = delta >= 0 ? '+' : '';
            const name = config ? config.name : stat;
            effectStrings.push(`${name}${sign}${delta}`);
        }
        return effectStrings.join(' ');
    }

    /**
     * 处理选项点击
     */
    handleOptionClick(index, option) {
        // 记录选择
        STATE.progress.choicesMade.push({
            eventId: STATE.currentEvent?.id,
            optionIndex: index,
            timestamp: new Date().toISOString()
        });

        // 应用效果
        const changes = STATS_SYSTEM.applyEffects(option.effects);

        // 记录日志
        const effectText = changes.map(c => {
            const config = CONFIG.stats[c.stat];
            const name = config ? config.name : c.stat;
            return `${name} ${c.delta >= 0 ? '+' : ''}${c.delta}`;
        }).join(', ');
        this.addLog(`选择: ${option.text} (${effectText})`);

        // 消耗行动点
        const actionConsumed = TIME_SYSTEM.consumeAction();

        // 检查结局
        const ending = ENDING_SYSTEM.checkEnding();
        if (ending) {
            ENDING_SYSTEM.showEnding(ending);
            return;
        }

        // 如果没有行动点了，显示下一天事件
        if (!actionConsumed) {
            this.addLog('行动点已用完，进入新的一天');
        }

        // 触发下一个事件
        setTimeout(() => {
            EVENT_SYSTEM.nextEvent();
        }, 500);
    }

    /**
     * 添加日志
     */
    addLog(message) {
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.textContent = `[${TIME_SYSTEM.getFormattedTime()}] ${message}`;

        this.elements.messageLog.insertBefore(
            entry,
            this.elements.messageLog.firstChild
        );

        // 限制日志条目数量
        this.messageLogEntries.push(entry);
        if (this.messageLogEntries.length > CONFIG.ui.messageLogMaxEntries) {
            const oldEntry = this.messageLogEntries.shift();
            oldEntry.remove();
        }
    }

    /**
     * 更新阶段显示
     */
    updateStageDisplay() {
        this.elements.currentStage.textContent = TIME_SYSTEM.getCurrentStage();
    }

    /**
     * 重新开始游戏
     */
    restartGame() {
        STATE.reset();
        STATS_SYSTEM.updateAll();
        TIME_SYSTEM.updateDisplay();
        EVENT_SYSTEM.showEvent(EVENTS_DATA.initialEvent);
        this.addLog('游戏重新开始！');
    }

    /**
     * 显示加载动画
     */
    showLoading(show = true) {
        const eventPanel = document.getElementById('event-panel');
        if (show) {
            eventPanel.classList.add('loading');
        } else {
            eventPanel.classList.remove('loading');
        }
    }

    /**
     * 显示通知
     */
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// 创建全局UI实例
window.UI = new UI();
