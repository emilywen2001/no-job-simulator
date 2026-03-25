/**
 * 家里蹲模拟器 - 数值系统
 * 处理游戏数值显示和更新
 */

class StatsSystem {
    constructor() {
        this.elements = {};
        // 不在构造函数中调用init()
    }

    /**
     * 初始化数值系统
     */
    init() {
        // 缓存DOM元素
        const statNames = ['health', 'mood', 'money', 'social', 'skills', 'family', 'reputation', 'discipline', 'stress'];
        statNames.forEach(name => {
            this.elements[name] = {
                bar: document.getElementById(`${name}-bar`),
                value: document.getElementById(`${name}-value`),
                container: document.querySelector(`[data-stat="${name}"]`)
            };
        });
    }

    /**
     * 更新所有数值显示
     */
    updateAll() {
        for (const [name, config] of Object.entries(CONFIG.stats)) {
            if (this.elements[name]) {
                this.update(name);
            }
        }
    }

    /**
     * 更新单个数值显示
     */
    update(statName) {
        const value = STATE.getStat(statName);
        const config = CONFIG.stats[statName];
        const elements = this.elements[statName];

        if (!elements) return;

        // 更新数值文本
        if (elements.value) {
            if (statName === 'money') {
                elements.value.textContent = `¥${value.toLocaleString()}`;
            } else {
                elements.value.textContent = value;
            }
        }

        // 更新进度条
        if (elements.bar && config.max > 0) {
            const percentage = Math.max(0, Math.min(100, (value / config.max) * 100));
            elements.bar.style.width = `${percentage}%`;
        }

        // 更新警告状态
        this.updateWarningState(statName, value, config);
    }

    /**
     * 更新警告状态
     */
    updateWarningState(statName, value, config) {
        const container = this.elements[statName]?.container;
        if (!container) return;

        // 移除所有状态类
        container.classList.remove('warning', 'critical');

        // 检查临界值
        const criticalThreshold = config.min + (config.max - config.min) * 0.15;
        const warningThreshold = config.min + (config.max - config.min) * 0.3;

        if (value <= criticalThreshold) {
            container.classList.add('critical');
        } else if (value <= warningThreshold) {
            container.classList.add('warning');
        }
    }

    /**
     * 显示数值变化动画
     */
    showChange(statName, delta) {
        const elements = this.elements[statName];
        if (!elements || !elements.value) return;

        elements.value.classList.remove('value-up', 'value-down');

        // 强制重绘
        void elements.value.offsetWidth;

        if (delta > 0) {
            elements.value.classList.add('value-up');
        } else if (delta < 0) {
            elements.value.classList.add('value-down');
        }

        // 移除动画类
        setTimeout(() => {
            elements.value.classList.remove('value-up', 'value-down');
        }, 500);
    }

    /**
     * 批量应用效果并显示动画
     */
    applyEffects(effects) {
        const changes = STATE.modifyStats(effects);

        changes.forEach(change => {
            this.update(change.stat);
            this.showChange(change.stat, change.delta);
        });

        return changes;
    }

    /**
     * 获取数值状态描述
     */
    getStatDescription(statName) {
        const value = STATE.getStat(statName);
        const config = CONFIG.stats[statName];

        if (value <= config.min + (config.max - config.min) * 0.2) {
            return '危险';
        } else if (value <= config.min + (config.max - config.min) * 0.4) {
            return '较低';
        } else if (value <= config.min + (config.max - config.min) * 0.6) {
            return '一般';
        } else if (value <= config.min + (config.max - config.min) * 0.8) {
            return '良好';
        } else {
            return '优秀';
        }
    }
}

// 创建全局数值系统实例
window.STATS_SYSTEM = new StatsSystem();
