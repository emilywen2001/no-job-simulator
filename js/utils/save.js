/**
 * 家里蹲模拟器 - 存档系统
 * 处理游戏保存和加载
 */

class SaveSystem {
    constructor() {
        this.saveKey = CONFIG.storage.saveKey;
        this.autoSaveTimer = null;
    }

    /**
     * 保存游戏
     */
    save() {
        try {
            const saveData = {
                state: STATE.serialize(),
                timestamp: new Date().toISOString(),
                version: CONFIG.version
            };

            localStorage.setItem(this.saveKey, JSON.stringify(saveData));
            UI.addLog('💾 游戏已保存');
            return true;
        } catch (error) {
            console.error('保存失败:', error);
            UI.addLog('保存失败: ' + error.message);
            return false;
        }
    }

    /**
     * 加载游戏
     */
    load() {
        try {
            const saveDataString = localStorage.getItem(this.saveKey);
            if (!saveDataString) {
                UI.addLog('没有找到存档');
                return false;
            }

            const saveData = JSON.parse(saveDataString);

            // 检查版本兼容性
            if (saveData.version !== CONFIG.version) {
                UI.addLog('⚠️ 存档版本不匹配，可能存在问题');
            }

            // 恢复状态
            STATE.deserialize(saveData.state);

            // 更新UI
            STATS_SYSTEM.updateAll();
            TIME_SYSTEM.updateDisplay();
            this.updateAIStats();

            const saveDate = new Date(saveData.timestamp);
            UI.addLog(`📂 存档已加载 (${saveDate.toLocaleString()})`);

            return true;
        } catch (error) {
            console.error('加载失败:', error);
            UI.addLog('加载失败: ' + error.message);
            return false;
        }
    }

    /**
     * 删除存档
     */
    delete() {
        try {
            localStorage.removeItem(this.saveKey);
            UI.addLog('存档已删除');
            return true;
        } catch (error) {
            console.error('删除存档失败:', error);
            return false;
        }
    }

    /**
     * 检查是否有存档
     */
    hasSave() {
        return localStorage.getItem(this.saveKey) !== null;
    }

    /**
     * 获取存档信息
     */
    getSaveInfo() {
        try {
            const saveDataString = localStorage.getItem(this.saveKey);
            if (!saveDataString) return null;

            const saveData = JSON.parse(saveDataString);
            return {
                timestamp: new Date(saveData.timestamp),
                version: saveData.version,
                totalDays: saveData.state.time.totalDays,
                stats: saveData.state.stats
            };
        } catch (error) {
            return null;
        }
    }

    /**
     * 启动自动保存
     */
    startAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
        }

        this.autoSaveTimer = setInterval(() => {
            if (!STATE.game.isOver) {
                this.save();
            }
        }, CONFIG.storage.autoSaveInterval);

        console.log('自动保存已启动');
    }

    /**
     * 停止自动保存
     */
    stopAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
            this.autoSaveTimer = null;
        }
    }

    /**
     * 导出存档
     */
    export() {
        try {
            const saveDataString = localStorage.getItem(this.saveKey);
            if (!saveDataString) {
                UI.addLog('没有存档可导出');
                return false;
            }

            // 创建下载链接
            const blob = new Blob([saveDataString], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `hikikomori_save_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);

            UI.addLog('存档已导出');
            return true;
        } catch (error) {
            console.error('导出失败:', error);
            UI.addLog('导出失败: ' + error.message);
            return false;
        }
    }

    /**
     * 导入存档
     */
    import(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const saveData = JSON.parse(e.target.result);

                    // 验证存档格式
                    if (!saveData.state || !saveData.timestamp) {
                        throw new Error('无效的存档格式');
                    }

                    // 保存到localStorage
                    localStorage.setItem(this.saveKey, JSON.stringify(saveData));

                    // 加载存档
                    this.load();
                    resolve(true);
                } catch (error) {
                    reject(error);
                }
            };

            reader.onerror = () => {
                reject(new Error('读取文件失败'));
            };

            reader.readAsText(file);
        });
    }

    /**
     * 更新AI统计显示
     */
    updateAIStats() {
        const aiCallsElement = document.getElementById('ai-calls');
        if (aiCallsElement) {
            aiCallsElement.textContent = STATE.ai.totalCalls;
        }
    }
}

// 创建全局存档系统实例
window.SAVE_SYSTEM = new SaveSystem();
