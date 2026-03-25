/**
 * 家里蹲模拟器 - Canvas渲染器
 * 处理像素风格图形渲染
 */

class Renderer {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.sprites = {};
        this.animationFrame = null;
        this.currentTimeOfDay = 'day';
        // 不在构造函数中调用init()
    }

    /**
     * 初始化渲染器
     */
    init() {
        this.canvas = document.getElementById('game-canvas');
        if (!this.canvas) {
            console.error('找不到canvas元素');
            return;
        }

        this.ctx = this.canvas.getContext('2d');

        // 设置像素风格
        this.ctx.imageSmoothingEnabled = false;

        // 设置画布尺寸
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // 开始渲染循环
        this.startRenderLoop();

        // 初始绘制
        this.drawScene();
    }

    /**
     * 调整画布尺寸
     */
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const rect = container.getBoundingClientRect();

        // 设置画布内部尺寸（保持像素比例）
        this.canvas.width = 400;
        this.canvas.height = 300;
    }

    /**
     * 开始渲染循环
     */
    startRenderLoop() {
        const render = () => {
            this.update();
            this.drawScene();
            this.animationFrame = requestAnimationFrame(render);
        };
        render();
    }

    /**
     * 停止渲染循环
     */
    stopRenderLoop() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
    }

    /**
     * 更新状态
     */
    update() {
        // 根据时间更新日夜状态
        const hour = new Date().getHours();
        this.currentTimeOfDay = (hour >= 6 && hour < 18) ? 'day' : 'night';
    }

    /**
     * 绘制场景
     */
    drawScene() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;

        // 清空画布
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, width, height);

        // 绘制背景
        this.drawBackground(width, height);

        // 绘制房间
        this.drawRoom(width, height);

        // 绘制角色
        this.drawCharacter(width, height);

        // 绘制UI元素
        this.drawUI(width, height);
    }

    /**
     * 绘制背景
     */
    drawBackground(width, height) {
        const ctx = this.ctx;

        // 创建渐变背景
        const gradient = ctx.createLinearGradient(0, 0, 0, height);

        if (this.currentTimeOfDay === 'day') {
            gradient.addColorStop(0, '#87CEEB');
            gradient.addColorStop(1, '#E0F7FA');
        } else {
            gradient.addColorStop(0, '#1a1a2e');
            gradient.addColorStop(1, '#16213e');
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // 绘制窗户
        this.drawWindow(width, height);
    }

    /**
     * 绘制窗户
     */
    drawWindow(width, height) {
        const ctx = this.ctx;
        const windowX = width - 100;
        const windowY = 30;
        const windowWidth = 60;
        const windowHeight = 60;

        // 窗框
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(windowX - 5, windowY - 5, windowWidth + 10, windowHeight + 10);

        // 玻璃
        if (this.currentTimeOfDay === 'day') {
            ctx.fillStyle = '#87CEEB';
        } else {
            ctx.fillStyle = '#2c3e50';
        }
        ctx.fillRect(windowX, windowY, windowWidth, windowHeight);

        // 窗格
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(windowX + windowWidth / 2 - 2, windowY, 4, windowHeight);
        ctx.fillRect(windowX, windowY + windowHeight / 2 - 2, windowWidth, 4);

        // 夜晚的星星
        if (this.currentTimeOfDay === 'night') {
            ctx.fillStyle = '#FFF';
            for (let i = 0; i < 5; i++) {
                const x = windowX + 10 + i * 10;
                const y = windowY + 10 + (i % 3) * 15;
                ctx.fillRect(x, y, 2, 2);
            }
        }
    }

    /**
     * 绘制房间
     */
    drawRoom(width, height) {
        const ctx = this.ctx;

        // 地板
        ctx.fillStyle = '#8B7355';
        ctx.fillRect(0, height - 80, width, 80);

        // 地板纹理
        ctx.fillStyle = '#6B5344';
        for (let i = 0; i < 10; i++) {
            ctx.fillRect(i * (width / 10), height - 80, 2, 80);
        }

        // 墙壁
        ctx.fillStyle = '#f5f5dc';
        ctx.fillRect(0, 80, width, height - 160);

        // 踢脚线
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, height - 85, width, 5);
    }

    /**
     * 绘制角色（像素风格）
     */
    drawCharacter(width, height) {
        const ctx = this.ctx;
        const charX = width / 2 - 25;
        const charY = height - 180;
        const charWidth = 50;
        const charHeight = 80;

        // 简单的像素角色
        const pixelSize = 5;

        // 身体
        ctx.fillStyle = '#4a90d9';
        this.drawPixelRect(charX, charY + 30, charWidth, charHeight - 30, pixelSize);

        // 头
        ctx.fillStyle = '#ffdbac';
        this.drawPixelRect(charX + 10, charY, 30, 30, pixelSize);

        // 头发
        ctx.fillStyle = '#3d2314';
        this.drawPixelRect(charX + 8, charY - 5, 34, 15, pixelSize);

        // 眼睛
        ctx.fillStyle = '#000';
        this.drawPixelRect(charX + 15, charY + 12, 5, 5, pixelSize);
        this.drawPixelRect(charX + 30, charY + 12, 5, 5, pixelSize);

        // 根据心情改变表情
        const mood = STATE.getStat('mood');
        if (mood >= 60) {
            // 微笑
            ctx.fillStyle = '#000';
            this.drawPixelRect(charX + 15, charY + 22, 20, 3, pixelSize);
        } else if (mood >= 30) {
            // 中性
            ctx.fillStyle = '#000';
            this.drawPixelRect(charX + 15, charY + 22, 20, 2, pixelSize);
        } else {
            // 悲伤
            ctx.fillStyle = '#000';
            this.drawPixelRect(charX + 15, charY + 24, 20, 2, pixelSize);
        }

        // 电脑桌
        ctx.fillStyle = '#8B4513';
        this.drawPixelRect(charX - 30, charY + 60, 110, 10, pixelSize);

        // 电脑屏幕
        ctx.fillStyle = '#333';
        this.drawPixelRect(charX, charY + 35, 40, 25, pixelSize);

        // 屏幕发光
        ctx.fillStyle = '#4a90d9';
        this.drawPixelRect(charX + 3, charY + 38, 34, 19, pixelSize);
    }

    /**
     * 绘制像素矩形
     */
    drawPixelRect(x, y, width, height, pixelSize) {
        const ctx = this.ctx;
        for (let px = 0; px < width; px += pixelSize) {
            for (let py = 0; py < height; py += pixelSize) {
                ctx.fillRect(x + px, y + py, pixelSize - 1, pixelSize - 1);
            }
        }
    }

    /**
     * 绘制UI元素
     */
    drawUI(width, height) {
        const ctx = this.ctx;

        // 绘制状态图标
        const health = STATE.getStat('health');
        const mood = STATE.getStat('mood');

        // 健康图标
        ctx.fillStyle = health > 50 ? '#4ade80' : '#ef4444';
        ctx.font = '20px Arial';
        ctx.fillText('❤', 20, 30);

        // 心情图标
        ctx.fillStyle = mood > 50 ? '#06b6d4' : '#64748b';
        ctx.fillText('😊', 50, 30);

        // 日期
        ctx.fillStyle = '#fff';
        ctx.font = '12px monospace';
        const dateText = `Day ${STATE.time.totalDays}`;
        ctx.fillText(dateText, width - 60, 20);
    }

    /**
     * 设置时间
     */
    setTimeOfDay(time) {
        this.currentTimeOfDay = time;
    }

    /**
     * 获取当前时间
     */
    getTimeOfDay() {
        return this.currentTimeOfDay;
    }
}

// 创建全局渲染器实例
window.RENDERER = new Renderer();
