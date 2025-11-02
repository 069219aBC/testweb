// 鸿钰家居APP交互功能
class HongyuApp {
    constructor() {
        this.inspirationData = [];
        this.filteredData = [];
        this.currentFilter = '全部';
        this.likedItems = new Set();
        this.init();
    }

    init() {
        this.generateInspirationData();
        this.renderInspirationGrid();
        this.setupEventListeners();
        this.setupNavigation();
    }

    // 生成模拟灵感数据
    generateInspirationData() {
        const styles = ['现代', '简约', '中式', '欧式'];
        const roomTypes = ['客厅', '卧室', '厨房', '卫生间', '书房', '阳台'];
        const colors = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
        ];

        const icons = [
            'fas fa-couch', 'fas fa-bed', 'fas fa-utensils', 
            'fas fa-bath', 'fas fa-book', 'fas fa-sun'
        ];

        this.inspirationData = Array.from({ length: 24 }, (_, index) => {
            const style = styles[Math.floor(Math.random() * styles.length)];
            const roomType = roomTypes[Math.floor(Math.random() * roomTypes.length)];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const icon = icons[Math.floor(Math.random() * icons.length)];
            
            return {
                id: index + 1,
                title: `${style}风格${roomType}设计`,
                description: `精心设计的${style}风格${roomType}，融合现代美学与传统工艺`,
                style: style,
                roomType: roomType,
                color: color,
                icon: icon,
                views: Math.floor(Math.random() * 1000) + 100,
                likes: Math.floor(Math.random() * 200) + 50,
                isLiked: false
            };
        });

        this.filteredData = [...this.inspirationData];
    }

    // 渲染瀑布流网格
    renderInspirationGrid() {
        const grid = document.getElementById('inspirationGrid');
        grid.innerHTML = '';

        this.filteredData.forEach(item => {
            const card = this.createInspirationCard(item);
            grid.appendChild(card);
        });
    }

    // 创建灵感卡片
    createInspirationCard(item) {
        const card = document.createElement('div');
        card.className = 'inspiration-card';
        card.innerHTML = `
            <div class="card-image" style="background: ${item.color}">
                <i class="${item.icon}"></i>
            </div>
            <div class="card-content">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.description}</p>
                <div class="card-actions">
                    <button class="like-btn ${item.isLiked ? 'liked' : ''}" data-id="${item.id}">
                        <i class="${item.isLiked ? 'fas' : 'far'} fa-heart"></i>
                        <span>${item.likes}</span>
                    </button>
                    <div class="view-count">
                        <i class="fas fa-eye"></i>
                        <span>${item.views}</span>
                    </div>
                </div>
            </div>
        `;

        // 添加点击事件打开模态框
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.like-btn')) {
                this.openImageModal(item);
            }
        });

        return card;
    }

    // 打开图片模态框
    openImageModal(item) {
        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImg');
        const modalTitle = document.getElementById('modalTitle');
        const modalDesc = document.getElementById('modalDesc');
        const modalLike = document.getElementById('modalLike');

        // 设置模态框内容
        modalImg.style.background = item.color;
        modalImg.innerHTML = `<i class="${item.icon}"></i>`;
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.description;

        // 更新收藏按钮状态
        modalLike.className = `like-btn ${item.isLiked ? 'liked' : ''}`;
        modalLike.innerHTML = `
            <i class="${item.isLiked ? 'fas' : 'far'} fa-heart"></i>
            <span>收藏</span>
        `;

        // 模态框收藏按钮事件
        modalLike.onclick = () => this.toggleLike(item.id, modalLike);

        // 显示模态框
        modal.classList.add('show');

        // 记录浏览时长（模拟数据收集）
        this.recordViewTime(item.id);
    }

    // 记录浏览时长
    recordViewTime(itemId) {
        console.log(`开始记录项目 ${itemId} 的浏览时长`);
        // 在实际应用中，这里会发送数据到后端
    }

    // 切换收藏状态
    toggleLike(itemId, button = null) {
        const item = this.inspirationData.find(item => item.id === itemId);
        if (!item) return;

        item.isLiked = !item.isLiked;
        item.likes += item.isLiked ? 1 : -1;

        if (item.isLiked) {
            this.likedItems.add(itemId);
        } else {
            this.likedItems.delete(itemId);
        }

        // 更新卡片上的收藏按钮
        const cardLikeBtn = document.querySelector(`.like-btn[data-id="${itemId}"]`);
        if (cardLikeBtn) {
            cardLikeBtn.className = `like-btn ${item.isLiked ? 'liked' : ''}`;
            cardLikeBtn.innerHTML = `
                <i class="${item.isLiked ? 'fas' : 'far'} fa-heart"></i>
                <span>${item.likes}</span>
            `;
        }

        // 更新模态框中的收藏按钮
        if (button) {
            button.className = `like-btn ${item.isLiked ? 'liked' : ''}`;
            button.innerHTML = `
                <i class="${item.isLiked ? 'fas' : 'far'} fa-heart"></i>
                <span>收藏</span>
            `;
        }

        // 触发收藏点击率统计（模拟）
        this.recordLikeInteraction(itemId);
    }

    // 记录收藏交互
    recordLikeInteraction(itemId) {
        console.log(`项目 ${itemId} 收藏状态变更`);
        // 在实际应用中，这里会发送数据到后端用于分析
    }

    // 过滤灵感数据
    filterInspirations(style) {
        this.currentFilter = style;
        
        if (style === '全部') {
            this.filteredData = [...this.inspirationData];
        } else {
            this.filteredData = this.inspirationData.filter(item => item.style === style);
        }

        this.renderInspirationGrid();
        
        // 更新过滤按钮状态
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.textContent === style);
        });
    }

    // 设置事件监听器
    setupEventListeners() {
        // 过滤按钮
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterInspirations(btn.textContent);
            });
        });

        // 模态框关闭
        const modal = document.getElementById('imageModal');
        const closeBtn = document.querySelector('.close-btn');
        
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });

        // 搜索功能
        const searchInput = document.querySelector('.search-bar input');
        searchInput.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // 免费设计CTA按钮
        const ctaBtn = document.querySelector('.cta-btn');
        ctaBtn.addEventListener('click', () => {
            this.openDesignForm();
        });

        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modal.classList.remove('show');
            }
        });
    }

    // 搜索处理
    handleSearch(query) {
        if (!query.trim()) {
            this.filterInspirations(this.currentFilter);
            return;
        }

        const searchTerm = query.toLowerCase();
        this.filteredData = this.inspirationData.filter(item => 
            item.title.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.style.toLowerCase().includes(searchTerm) ||
            item.roomType.toLowerCase().includes(searchTerm)
        );

        this.renderInspirationGrid();
    }

    // 打开设计表单
    openDesignForm() {
        alert('即将跳转到免费设计申请页面...');
        // 在实际应用中，这里会导航到设计表单页面
        console.log('打开免费设计表单');
    }

    // 设置导航
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                
                // 更新活动状态
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                
                // 处理导航切换
                const navText = item.querySelector('span').textContent;
                this.handleNavigation(navText);
            });
        });
    }

    // 处理导航切换
    handleNavigation(section) {
        console.log(`切换到 ${section} 页面`);
        
        // 在实际应用中，这里会加载不同的页面内容
        switch(section) {
            case '发现':
                this.showDiscoverySection();
                break;
            case '灵感库':
                this.showInspirationSection();
                break;
            case '商城':
                this.showMarketSection();
                break;
            case '我的':
                this.showProfileSection();
                break;
        }
    }

    // 显示发现页面
    showDiscoverySection() {
        // 实现发现页面逻辑
        console.log('显示发现页面');
    }

    // 显示灵感库页面
    showInspirationSection() {
        // 当前已经在灵感库页面
        console.log('显示灵感库页面');
    }

    // 显示商城页面
    showMarketSection() {
        // 实现商城页面逻辑
        console.log('显示商城页面');
    }

    // 显示个人页面
    showProfileSection() {
        // 实现个人页面逻辑
        console.log('显示个人页面');
    }

    // 模拟数据统计（用于展示STAR情景中的成果）
    simulatePerformanceMetrics() {
        console.log('=== 鸿钰家居APP性能指标 ===');
        console.log('• 瀑布流布局优化：图片间距从10px调整为8px，提升15%屏幕空间利用率');
        console.log('• 收藏按钮微动效：增强交互反馈，提升收藏点击率');
        console.log('• 用户平均浏览时长：增加25秒');
        console.log('• 图片收藏点击率：提升18%');
        console.log('==========================');
    }
}

// 页面加载完成后初始化APP
document.addEventListener('DOMContentLoaded', () => {
    const app = new HongyuApp();
    
    // 模拟性能指标展示
    setTimeout(() => {
        app.simulatePerformanceMetrics();
    }, 2000);
});

// 添加一些实用工具函数
const AppUtils = {
    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // 格式化数字
    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    },

    // 生成随机ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
};
