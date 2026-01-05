// JavaScript - Designer Portfolio Website

// 导航栏功能
class Navbar {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navbar = document.querySelector('.navbar');
        this.viewWorkButton = document.querySelector('.btn-primary[href="#work"]');
        this.lastScrollTop = 0;
        
        this.init();
    }
    
    init() {
        this.toggleMenu();
        this.smoothScroll();
        this.handleScroll();
    }
    
    // 移动端菜单切换
    toggleMenu() {
        this.menuToggle.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.menuToggle.classList.toggle('active');
            
            // 汉堡菜单动画
            const bars = this.menuToggle.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (this.menuToggle.classList.contains('active')) {
                    switch(index) {
                        case 0:
                            bar.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                            break;
                        case 1:
                            bar.style.opacity = '0';
                            break;
                        case 2:
                            bar.style.transform = 'rotate(45deg) translate(-5px, -6px)';
                            break;
                    }
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });
        
        // 点击导航链接关闭菜单
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                const bars = this.menuToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            });
        });
    }
    
    // 平滑滚动功能
    smoothScroll() {
        // 导航链接平滑滚动
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                this.scrollToSection(targetId);
            });
        });
        
        // View My Work按钮平滑滚动
        if (this.viewWorkButton) {
            this.viewWorkButton.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = this.viewWorkButton.getAttribute('href');
                this.scrollToSection(targetId);
            });
        }
    }
    
    // 通用滚动方法
    scrollToSection(targetId) {
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // 使用原生方法实现平滑滚动
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // 滚动时导航栏样式变化
    handleScroll() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // 导航栏滚动效果
            if (scrollTop > 50) {
                this.navbar.style.padding = '10px 0';
                this.navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            } else {
                this.navbar.style.padding = '20px 0';
                this.navbar.style.boxShadow = 'none';
            }
            
            this.lastScrollTop = scrollTop;
        });
    }
}

// 动画效果类
class Animations {
    constructor() {
        this.init();
    }
    
    init() {
        this.heroAnimation();
        this.sectionAnimations();
    }
    
    // Hero区动画
    heroAnimation() {
        gsap.from('.hero-title', {
            duration: 1.2,
            y: 50,
            opacity: 0,
            ease: 'power2.out',
            delay: 0.3
        });
        
        gsap.from('.hero-subtitle', {
            duration: 1.2,
            y: 30,
            opacity: 0,
            ease: 'power2.out',
            delay: 0.6
        });
    }
    
    // 区块滚动动画
    sectionAnimations() {
        // 作品展示区整体进入动画
        const workSection = document.querySelector('#work');
        if (workSection) {
            gsap.from(workSection, {
                duration: 1,
                opacity: 0,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: workSection,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            });
        }
        
        // 作品展示区标题动画
        const workTitle = document.querySelector('#work .section-title');
        if (workTitle) {
            gsap.from(workTitle, {
                duration: 1.2,
                y: 40,
                opacity: 0,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: workTitle,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        }
        
        // 作品卡片动画 - 序列式进入
        const workCards = document.querySelectorAll('.work-card');
        workCards.forEach((card, index) => {
            gsap.from(card, {
                duration: 0.8,
                y: 60,
                opacity: 0,
                ease: 'power3.out',
                delay: index * 0.15, // 卡片依次进入，形成序列效果
                scrollTrigger: {
                    trigger: card,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });
        
        // 时间线动画
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            gsap.from(item.querySelector('.timeline-content'), {
                duration: 0.8,
                x: index % 2 === 0 ? -50 : 50,
                opacity: 0,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });
        
        // 区块标题动画
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            gsap.from(title, {
                duration: 1,
                y: 30,
                opacity: 0,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            });
        });
    }
}

// 作品卡片交互效果
class WorkCards {
    constructor() {
        this.workCards = document.querySelectorAll('.work-card');
        this.init();
    }
    
    init() {
        this.addHoverEffects();
    }
    
    addHoverEffects() {
        this.workCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card.querySelector('.work-image img'), {
                    duration: 0.3,
                    scale: 1.05,
                    ease: 'power1.out'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card.querySelector('.work-image img'), {
                    duration: 0.3,
                    scale: 1,
                    ease: 'power1.out'
                });
            });
        });
    }
}

// 图片懒加载优化
class ImageLazyLoad {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            this.observeImages();
        } else {
            // 降级方案
            this.loadImagesImmediately();
        }
    }
    
    observeImages() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.src;
                    imageObserver.unobserve(image);
                }
            });
        });
        
        this.images.forEach(image => {
            imageObserver.observe(image);
        });
    }
    
    loadImagesImmediately() {
        this.images.forEach(image => {
            image.src = image.src;
        });
    }
}

// 页面初始化
class App {
    constructor() {
        this.init();
    }
    
    init() {
        // 初始化各个功能模块
        new Navbar();
        new Animations();
        new WorkCards();
        new ImageLazyLoad();
        
        // 页面加载完成后的操作
        window.addEventListener('load', () => {
            // 隐藏页面加载指示器
            document.body.classList.remove('loading');
            
            // 初始化GSAP ScrollTrigger
            gsap.registerPlugin(ScrollTrigger);
        });
    }
}

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    new App();
    // 初始化MasterControl
    const masterControl = new MasterControl();
});

// Master功能实现
class MasterControl {
    constructor() {
        this.masterLink = document.getElementById('masterLink');
        this.masterModal = document.getElementById('masterModal');
        this.uploadModal = document.getElementById('uploadModal');
        this.passwordInput = document.getElementById('passwordInput');
        this.verifyPasswordBtn = document.getElementById('verifyPassword');
        this.passwordError = document.getElementById('passwordError');
        this.imageUpload = document.getElementById('imageUpload');
        this.imagePreview = document.getElementById('imagePreview');
        this.cropContainer = document.getElementById('cropContainer');
        this.cropImage = document.getElementById('cropImage');
        this.cropButton = document.getElementById('cropButton');
        this.cancelCrop = document.getElementById('cancelCrop');
        this.uploadMessage = document.getElementById('uploadMessage');
        this.heroImage = document.getElementById('heroImage');
        this.closeButtons = document.querySelectorAll('.close');
        
        this.correctPassword = 'admin123';
        this.cropper = null;
        // LeanCloud 相关
        this.AV = window.AV;
        
        this.init();
    }
    
    init() {
        // 绑定事件监听器
        this.masterLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal(this.masterModal);
        });
        
        this.verifyPasswordBtn.addEventListener('click', () => {
            this.verifyPassword();
        });
        
        this.passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.verifyPassword();
            }
        });
        
        this.imageUpload.addEventListener('change', (e) => {
            this.previewImage(e.target.files[0]);
        });
        
        this.cropButton.addEventListener('click', () => {
            this.cropAndSaveImage();
        });
        
        this.cancelCrop.addEventListener('click', () => {
            this.cancelCropping();
        });
        
        // 绑定关闭按钮事件
        this.closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.hideModal(btn.closest('.modal'));
                // 关闭模态框时清除裁剪实例
                if (btn.closest('.modal') === this.uploadModal) {
                    this.cancelCropping();
                }
            });
        });
        
        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideModal(e.target);
                // 关闭模态框时清除裁剪实例
                if (e.target === this.uploadModal) {
                    this.cancelCropping();
                }
            }
        });
        
        // 加载保存的图片
        this.loadSavedImage();
    }
    
    // 显示模态框
    showModal(modal) {
        modal.style.display = 'block';
        // 重置表单
        if (modal === this.masterModal) {
            this.passwordInput.value = '';
            this.passwordError.textContent = '';
        } else if (modal === this.uploadModal) {
            this.imageUpload.value = '';
            this.uploadMessage.textContent = '';
            this.uploadMessage.className = 'message';
            this.cancelCropping(); // 清除可能存在的裁剪实例
        }
    }
    
    // 隐藏模态框
    hideModal(modal) {
        modal.style.display = 'none';
    }
    
    // 验证密码
    verifyPassword() {
        const password = this.passwordInput.value.trim();
        
        if (password === this.correctPassword) {
            this.hideModal(this.masterModal);
            this.showModal(this.uploadModal);
        } else {
            this.passwordError.textContent = 'Invalid password. Please try again.';
        }
    }
    
    // 预览图片
    previewImage(file) {
        if (file) {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                // 设置裁剪图片的源
                this.cropImage.src = e.target.result;
                
                // 等待图片加载完成后初始化裁剪
                this.cropImage.onload = () => {
                    // 如果已经有裁剪实例，先销毁
                    if (this.cropper) {
                        this.cropper.destroy();
                    }
                    
                    // 初始化裁剪实例
                    this.cropper = new Cropper(this.cropImage, {
                        aspectRatio: 8 / 10, // 设置裁剪比例（宽/高），根据Hero区图片比例调整
                        viewMode: 1, // 裁剪视图模式
                        dragMode: 'move', // 拖动模式
                        background: true, // 显示背景
                        autoCropArea: 0.8, // 默认裁剪区域大小
                        cropBoxMovable: true, // 裁剪框可移动
                        cropBoxResizable: true, // 裁剪框可调整大小
                        responsive: true, // 响应式
                        restore: true, // 恢复上一次裁剪位置
                        toggleDragModeOnDblclick: true, // 双击切换拖动模式
                        guides: true, // 显示裁剪辅助线
                        center: true, // 显示中心十字线
                        highlight: true, // 高亮裁剪区域
                        zoomOnTouch: true, // 触摸缩放
                        zoomOnWheel: true, // 滚轮缩放
                        wheelZoomRatio: 0.1, // 滚轮缩放比例
                    });
                    
                    // 显示裁剪区域
                    this.cropContainer.style.display = 'block';
                };
            };
            
            reader.readAsDataURL(file);
        }
    }
    
    // 裁剪并保存图片到LeanCloud
    async cropAndSaveImage() {
        if (this.cropper) {
            try {
                // 获取裁剪后的图片
                const croppedCanvas = this.cropper.getCroppedCanvas({
                    width: 800,
                    height: 1067,
                    fillColor: '#fff',
                    imageSmoothingEnabled: true,
                    imageSmoothingQuality: 'high'
                });
                
                // 将Canvas转换为Blob
                const blob = await new Promise((resolve) => {
                    croppedCanvas.toBlob(resolve, 'image/jpeg', 0.9);
                });
                
                // 上传到LeanCloud存储
                const file = new this.AV.File('hero-image.jpg', blob);
                await file.save();
                
                // 获取文件URL
                const fileUrl = file.url();
                
                // 更新Hero区图片
                this.heroImage.src = fileUrl;
                
                // 保存文件URL到Class（用于后续加载）
                const HeroImage = this.AV.Object.extend('HeroImage');
                
                // 查询是否已有记录
                const query = new this.AV.Query(HeroImage);
                const existingRecord = await query.first();
                
                if (existingRecord) {
                    // 更新现有记录
                    existingRecord.set('fileUrl', fileUrl);
                    await existingRecord.save();
                } else {
                    // 创建新记录
                    const heroImageRecord = new HeroImage();
                    heroImageRecord.set('fileUrl', fileUrl);
                    heroImageRecord.set('name', 'hero-image');
                    await heroImageRecord.save();
                }
                
                // 显示成功消息
                this.uploadMessage.textContent = 'Image cropped and saved successfully!';
                this.uploadMessage.className = 'message';
                this.uploadMessage.style.backgroundColor = '#23d160';
                this.uploadMessage.style.color = 'white';
                
                // 清除裁剪实例
                this.cancelCropping();
                
            } catch (error) {
                console.error('Error cropping image:', error);
                this.uploadMessage.textContent = 'Error cropping image. Please try again.';
                this.uploadMessage.className = 'message';
                this.uploadMessage.style.backgroundColor = '#ff3860';
                this.uploadMessage.style.color = 'white';
            }
        } else {
            this.uploadMessage.textContent = 'Please select an image first.';
            this.uploadMessage.className = 'message';
            this.uploadMessage.style.backgroundColor = '#ff3860';
            this.uploadMessage.style.color = 'white';
        }
    }
    
    // 取消裁剪
    cancelCropping() {
        if (this.cropper) {
            this.cropper.destroy();
            this.cropper = null;
        }
        this.cropImage.src = '';
        this.cropContainer.style.display = 'none';
        this.imageUpload.value = '';
    }
    
    // 加载保存的图片 - 从LeanCloud获取
    async loadSavedImage() {
        try {
            const HeroImage = this.AV.Object.extend('HeroImage');
            const query = new this.AV.Query(HeroImage);
            const record = await query.first();
            
            if (record) {
                const fileUrl = record.get('fileUrl');
                if (fileUrl) {
                    this.heroImage.src = fileUrl;
                }
            }
        } catch (error) {
            console.log('没有找到保存的图片，使用默认图片:', error);
            // 继续使用默认图片
        }
    }
}