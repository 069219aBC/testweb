class HongyuWebsite {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 3;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupSmoothScroll();
        this.setupFormValidation();
        this.animateStats();
        this.setupNavigation();
    }

    setupEventListeners() {
        // 表单提交事件
        const form = document.getElementById('designForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // 窗口滚动事件
        window.addEventListener('scroll', () => this.handleScroll());

        // 导航链接点击事件
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }

    setupSmoothScroll() {
        // 平滑滚动到指定部分
        window.scrollToSection = (sectionId) => {
            const element = document.getElementById(sectionId);
            if (element) {
                const offsetTop = element.offsetTop - 70; // 减去导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        };
    }

    setupFormValidation() {
        // 实时表单验证
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    setupNavigation() {
        // 导航栏滚动效果
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = 'var(--bg-white)';
                navbar.style.backdropFilter = 'none';
            }

            // 隐藏/显示导航栏
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScrollTop = scrollTop;
        });
    }

    handleScroll() {
        // 激活当前可见部分的导航链接
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        this.scrollToSection(targetId);
    }

    // 多步骤表单功能
    nextStep(currentStep) {
        if (this.validateStep(currentStep)) {
            this.hideStep(currentStep);
            this.showStep(currentStep + 1);
            this.updateProgress(currentStep + 1);
            this.currentStep = currentStep + 1;
        }
    }

    prevStep(currentStep) {
        this.hideStep(currentStep);
        this.showStep(currentStep - 1);
        this.updateProgress(currentStep - 1);
        this.currentStep = currentStep - 1;
    }

    hideStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        if (stepElement) {
            stepElement.classList.remove('active');
        }
    }

    showStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        if (stepElement) {
            stepElement.classList.add('active');
        }
    }

    updateProgress(step) {
        const progressSteps = document.querySelectorAll('.progress-step');
        progressSteps.forEach((progressStep, index) => {
            if (index + 1 <= step) {
                progressStep.classList.add('active');
            } else {
                progressStep.classList.remove('active');
            }
        });
    }

    validateStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = stepElement.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        let isValid = true;
        let errorMessage = '';

        // 清除之前的错误状态
        this.clearFieldError(field);

        // 验证规则
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = '此字段为必填项';
        } else if (field.type === 'email' && field.value && !this.isValidEmail(field.value)) {
            isValid = false;
            errorMessage = '请输入有效的邮箱地址';
        } else if (field.type === 'tel' && field.value && !this.isValidPhone(field.value)) {
            isValid = false;
            errorMessage = '请输入有效的手机号码';
        } else if (field.type === 'number' && field.value && field.value < 0) {
            isValid = false;
            errorMessage = '请输入有效的数值';
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        const phoneRegex = /^1[3-9]\d{9}$/;
        return phoneRegex.test(phone);
    }

    showFieldError(field, message) {
        field.style.borderColor = 'var(--accent-color)';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.color = 'var(--accent-color)';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '0.5rem';
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        if (this.validateStep(this.currentStep)) {
            // 显示加载状态
            const submitBtn = document.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '提交中...';
            submitBtn.disabled = true;

            try {
                // 模拟API调用
                await this.submitFormData();
                
                // 显示成功消息
                this.showSuccessMessage();
                
            } catch (error) {
                console.error('表单提交失败:', error);
                this.showError('提交失败，请稍后重试');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    }

    async submitFormData() {
        // 模拟API调用延迟
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve();
            }, 2000);
        });
    }

    showSuccessMessage() {
        const form = document.getElementById('designForm');
        const successMessage = document.getElementById('successMessage');
        
        if (form && successMessage) {
            form.classList.add('hidden');
            successMessage.classList.remove('hidden');
            
            // 滚动到成功消息
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }
    }

    showError(message) {
        // 创建错误提示
        const errorToast = document.createElement('div');
        errorToast.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--accent-color);
            color: white;
            padding: 1rem 2rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        errorToast.textContent = message;
        
        document.body.appendChild(errorToast);
        
        // 3秒后自动移除
        setTimeout(() => {
            errorToast.remove();
        }, 3000);
    }

    resetForm() {
        const form = document.getElementById('designForm');
        const successMessage = document.getElementById('successMessage');
        
        if (form && successMessage) {
            form.reset();
            form.classList.remove('hidden');
            successMessage.classList.add('hidden');
            
            // 重置到第一步
            this.hideStep(this.currentStep);
            this.showStep(1);
            this.updateProgress(1);
            this.currentStep = 1;
            
            // 滚动到表单
            this.scrollToSection('design');
        }
    }

    // 数字统计动画
    animateStats() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startCounting(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(number => observer.observe(number));
    }

    startCounting(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000; // 2秒
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
}

// 全局函数供HTML调用
function nextStep(step) {
    if (window.hongyuWebsite) {
        window.hongyuWebsite.nextStep(step);
    }
}

function prevStep(step) {
    if (window.hongyuWebsite) {
        window.hongyuWebsite.prevStep(step);
    }
}

function resetForm() {
    if (window.hongyuWebsite) {
        window.hongyuWebsite.resetForm();
    }
}

function scrollToSection(sectionId) {
    if (window.hongyuWebsite) {
        window.hongyuWebsite.scrollToSection(sectionId);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    window.hongyuWebsite = new HongyuWebsite();
});

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);
