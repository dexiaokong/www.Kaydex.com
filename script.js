// 包豪斯风格个人网站 - 交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 主题切换
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // 检查本地存储的主题偏好
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }
    
    // 导航菜单激活状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // 更新激活状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // 滚动到对应区域
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 网站收藏功能
    const collectionsGrid = document.getElementById('collectionsGrid');
    const addSiteBtn = document.getElementById('addSiteBtn');
    const siteNameInput = document.getElementById('siteName');
    const siteUrlInput = document.getElementById('siteUrl');
    const siteCategorySelect = document.getElementById('siteCategory');
    
    // 从本地存储加载收藏网站
    let collections = JSON.parse(localStorage.getItem('collections')) || [];
    
    // 默认收藏网站
    const defaultCollections = [
        {
            id: 1,
            name: '四川大学',
            url: 'https://www.scu.edu.cn',
            category: 'study',
            icon: 'university'
        },
        {
            id: 2,
            name: 'GitHub',
            url: 'https://github.com',
            category: 'work',
            icon: 'code'
        },
        {
            id: 3,
            name: 'Google',
            url: 'https://google.com',
            category: 'work',
            icon: 'search'
        },
        {
            id: 4,
            name: 'YouTube',
            url: 'https://youtube.com',
            category: 'life',
            icon: 'video'
        },
        {
            id: 5,
            name: '包豪斯资料',
            url: 'https://www.bauhaus.de',
            category: 'art',
            icon: 'palette'
        },
        {
            id: 6,
            name: 'OpenClaw',
            url: 'https://openclaw.ai',
            category: 'work',
            icon: 'robot'
        }
    ];
    
    // 如果没有收藏，使用默认
    if (collections.length === 0) {
        collections = defaultCollections;
        saveCollections();
    }
    
    // 渲染收藏网站
    function renderCollections() {
        collectionsGrid.innerHTML = '';
        
        collections.forEach(site => {
            const categoryColors = {
                'work': 'red',
                'study': 'blue',
                'life': 'yellow',
                'art': 'red',
                'other': 'black'
            };
            
            const categoryNames = {
                'work': '工作',
                'study': '学习',
                'life': '生活',
                'art': '艺术',
                'other': '其他'
            };
            
            const iconMap = {
                'university': 'fas fa-university',
                'code': 'fas fa-code',
                'search': 'fas fa-search',
                'video': 'fas fa-video',
                'palette': 'fas fa-palette',
                'robot': 'fas fa-robot',
                'default': 'fas fa-link'
            };
            
            const card = document.createElement('a');
            card.href = site.url;
            card.target = '_blank';
            card.className = `collection-card ${categoryColors[site.category]}-border`;
            card.dataset.id = site.id;
            
            card.innerHTML = `
                <div class="card-icon ${categoryColors[site.category]}-bg">
                    <i class="${iconMap[site.icon] || iconMap.default}"></i>
                </div>
                <h3 class="card-title">${site.name}</h3>
                <p class="card-url">${site.url}</p>
                <span class="card-category ${categoryColors[site.category]}-bg">
                    ${categoryNames[site.category]}
                </span>
                <button class="delete-btn" data-id="${site.id}" style="
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    cursor: pointer;
                    font-size: 0.875rem;
                ">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            collectionsGrid.appendChild(card);
            
            // 添加删除功能
            const deleteBtn = card.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const id = parseInt(this.dataset.id);
                deleteCollection(id);
            });
        });
    }
    
    // 保存收藏到本地存储
    function saveCollections() {
        localStorage.setItem('collections', JSON.stringify(collections));
    }
    
    // 添加新网站
    function addCollection(name, url, category) {
        const newId = collections.length > 0 ? Math.max(...collections.map(s => s.id)) + 1 : 1;
        
        const newSite = {
            id: newId,
            name: name,
            url: url.startsWith('http') ? url : `https://${url}`,
            category: category,
            icon: 'default'
        };
        
        collections.push(newSite);
        saveCollections();
        renderCollections();
        
        // 清空表单
        siteNameInput.value = '';
        siteUrlInput.value = '';
        siteCategorySelect.value = 'work';
        
        // 显示成功消息
        showMessage('网站添加成功！', 'success');
    }
    
    // 删除网站
    function deleteCollection(id) {
        if (confirm('确定要删除这个网站吗？')) {
            collections = collections.filter(site => site.id !== id);
            saveCollections();
            renderCollections();
            showMessage('网站已删除', 'info');
        }
    }
    
    // 添加网站按钮事件
    addSiteBtn.addEventListener('click', function() {
        const name = siteNameInput.value.trim();
        const url = siteUrlInput.value.trim();
        const category = siteCategorySelect.value;
        
        if (!name || !url) {
            showMessage('请填写网站名称和网址', 'error');
            return;
        }
        
        addCollection(name, url, category);
    });
    
    // 回车键添加
    siteNameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSiteBtn.click();
        }
    });
    
    siteUrlInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSiteBtn.click();
        }
    });
    
    // 快速搜索功能
    const searchInput = document.getElementById('searchInput');
    const quickSearchBtn = document.getElementById('quickSearch');
    
    quickSearchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const query = searchInput.value.trim();
        
        if (!query) {
            showMessage('请输入搜索内容或网址', 'error');
            return;
        }
        
        // 如果是网址格式，直接跳转
        if (query.includes('.') || query.startsWith('http')) {
            const url = query.startsWith('http') ? query : `https://${query}`;
            window.open(url, '_blank');
            showMessage(`正在打开: ${url}`, 'success');
        } else {
            // 否则在收藏中搜索
            const results = collections.filter(site => 
                site.name.toLowerCase().includes(query.toLowerCase()) ||
                site.url.toLowerCase().includes(query.toLowerCase())
            );
            
            if (results.length > 0) {
                // 如果有结果，跳转到第一个
                window.open(results[0].url, '_blank');
                showMessage(`找到匹配网站: ${results[0].name}`, 'success');
            } else {
                // 没有结果，使用Google搜索
                window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
                showMessage(`正在Google搜索: ${query}`, 'info');
            }
        }
        
        searchInput.value = '';
    }
    
    // 今日日程功能
    const todaySchedule = document.getElementById('todaySchedule');
    
    function loadTodaySchedule() {
        const schedule = JSON.parse(localStorage.getItem('todaySchedule')) || [
            { time: '09:00', task: '科目二考试', completed: false },
            { time: '10:00', task: '焦院办公室拿电脑', completed: false },
            { time: '14:00', task: '党务工作', completed: false },
            { time: '17:00', task: '下班找贝贝', completed: false }
        ];
        
        todaySchedule.innerHTML = '';
        
        schedule.forEach(item => {
            const scheduleItem = document.createElement('div');
            scheduleItem.className = 'schedule-item';
            scheduleItem.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 8px 0;
                border-bottom: 1px solid var(--border-color);
            `;
            
            scheduleItem.innerHTML = `
                <div>
                    <span style="font-weight: 600; color: var(--bauhaus-red);">${item.time}</span>
                    <span style="margin-left: 12px;">${item.task}</span>
                </div>
                <input type="checkbox" ${item.completed ? 'checked' : ''} 
                    style="cursor: pointer;"
                    data-time="${item.time}">
            `;
            
            todaySchedule.appendChild(scheduleItem);
            
            // 复选框事件
            const checkbox = scheduleItem.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', function() {
                const time = this.dataset.time;
                const updatedSchedule = schedule.map(s => 
                    s.time === time ? { ...s, completed: this.checked } : s
                );
                localStorage.setItem('todaySchedule', JSON.stringify(updatedSchedule));
            });
        });
    }
    
    // 快速笔记功能
    const quickNote = document.getElementById('quickNote');
    const saveNoteBtn = document.getElementById('saveNote');
    
    // 加载保存的笔记
    const savedNote = localStorage.getItem('quickNote') || '';
    quickNote.value = savedNote;
    
    saveNoteBtn.addEventListener('click', function() {
        localStorage.setItem('quickNote', quickNote.value);
        showMessage('笔记已保存', 'success');
    });
    
    // 自动保存笔记（每10秒）
    setInterval(() => {
        if (quickNote.value !== localStorage.getItem('quickNote')) {
            localStorage.setItem('quickNote', quickNote.value);
        }
    }, 10000);
    
    // 链接生成功能
    const linkInput = document.getElementById('linkInput');
    const generateLinkBtn = document.getElementById('generateLink');
    const linkResult = document.getElementById('linkResult');
    
    generateLinkBtn.addEventListener('click', function() {
        const url = linkInput.value.trim();
        
        if (!url) {
            showMessage('请输入链接', 'error');
            return;
        }
        
        // 简单的"短链接"生成（实际应用中应该调用API）
        const shortCode = Math.random().toString(36).substring(2, 8);
        const shortUrl = `https://short.url/${shortCode}`;
        
        linkResult.innerHTML = `
            <div style="margin-bottom: 8px;">
                <strong>短链接:</strong> 
                <a href="${shortUrl}" target="_blank" style="color: var(--bauhaus-blue);">
                    ${shortUrl}
                </a>
            </div>
            <div>
                <strong>原链接:</strong> ${url}
            </div>
            <button onclick="copyToClipboard('${shortUrl}')" 
                style="margin-top: 8px; padding: 4px 12px; background: var(--bauhaus-black); color: white; border: none; border-radius: 4px; cursor: pointer;">
                复制链接
            </button>
        `;
        
        showMessage('短链接已生成', 'success');
    });
    
    // 消息提示函数
    function showMessage(text, type) {
        // 移除现有的消息
        const existingMessage = document.querySelector('.message-toast');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const message = document.createElement('div');
        message.className = `message-toast message-${type}`;
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        if (type === 'success') {
            message.style.backgroundColor = '#10B981';
        } else if (type === 'error') {
            message.style.backgroundColor = '#EF4444';
        } else if (type === 'info') {
            message.style.backgroundColor = '#3B82F6';
        }
        
        document.body.appendChild(message);
        
        // 3秒后自动消失
        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => message.remove(), 300);
        }, 3000);
        
        // 添加CSS动画
        if (!document.querySelector('#message-styles')) {
            const style = document.createElement('style');
            style.id = 'message-styles';
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // 复制到剪贴板函数（全局）
    window.copyToClipboard = function(text) {
        navigator.clipboard.writeText(text).then(() => {
            showMessage('已复制到剪贴板', 'success');
        }).catch(err => {
            console.error('复制失败:', err);
            showMessage('复制失败', 'error');
        });
    };
    
    // 初始化
    renderCollections();
    loadTodaySchedule();
    
    // 显示欢迎消息
    setTimeout(() => {
        showMessage('欢迎使用包豪斯风格个人空间！', 'success');
    }, 1000);
});