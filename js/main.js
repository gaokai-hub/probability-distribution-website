// Main JavaScript file for Probability Distributions website

// 等待DOM加载完成
 document.addEventListener('DOMContentLoaded', function() {
    // 页面加载动画
    document.body.classList.add('loaded');
    
    // 滚动时导航栏样式变化
    function handleNavbarScroll() {
        const navbar = document.getElementById('main-navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }
    
    // 平滑滚动功能 - 增强版
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 添加滚动动画类
                targetElement.classList.add('scroll-target');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // 减去导航栏高度
                    behavior: 'smooth'
                });
                
                // 更新活动导航项
                updateActiveNavItem(targetId);
                
                // 滚动结束后移除目标类
                setTimeout(() => {
                    targetElement.classList.remove('scroll-target');
                }, 1000);
            }
        });
    });
    
    // 更新活动导航项
    function updateActiveNavItem(targetId) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    // 导航项高亮 - 增强版
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        let scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 70;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavItem(`#${sectionId}`);
                
                // 添加淡入动画
                if (!section.classList.contains('visible')) {
                    section.classList.add('fade-in', 'visible');
                }
            }
        });
    }
    
    // 增强卡片交互效果
    function enhanceCardInteractions() {
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            // 添加卡片点击效果
            card.addEventListener('click', function() {
                if (this.querySelector('a')) {
                    const link = this.querySelector('a').getAttribute('href');
                    if (link) {
                        window.location.href = link;
                    }
                }
            });
            
            // 添加键盘可访问性
            card.setAttribute('tabindex', '0');
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
    }
    
    // 数字格式化函数 - 增强版
    window.formatNumber = function(num) {
        if (typeof num !== 'number') return 'Invalid input';
        
        if (Math.abs(num) < 0.000001 && num !== 0) {
            return num.toExponential(6);
        } else if (Math.abs(num) >= 1000000) {
            return num.toExponential(3);
        }
        return num.toFixed(6).replace(/\.?0+$/, '');
    };
    
    // 添加输入字段动画效果
    function enhanceInputFields() {
        const inputFields = document.querySelectorAll('input, select, textarea');
        
        inputFields.forEach(field => {
            field.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
                this.style.transition = 'all 0.3s ease';
            });
            
            field.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
    }
    
    // 添加按钮波纹效果
    function addButtonRippleEffect() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                const rippleEl = this.querySelector('.ripple');
                if (rippleEl) {
                    rippleEl.remove();
                }
                
                this.appendChild(ripple);
            });
        });
    }
    
    // 添加窗口大小变化响应
    function handleResize() {
        // 调整图表大小
        const charts = document.querySelectorAll('.chart-container canvas');
        charts.forEach(canvas => {
            const parent = canvas.parentElement;
            canvas.style.width = parent.offsetWidth + 'px';
        });
    }
    
    // 初始化工具提示 - 增强版
    function initTooltips() {
        if (typeof bootstrap !== 'undefined') {
            const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
            tooltipTriggerList.forEach(trigger => {
                new bootstrap.Tooltip(trigger, {
                    animation: true,
                    delay: { show: 300, hide: 100 }
                });
            });
        }
    }
    
    // 页面滚动进度指示器
    function addScrollProgressIndicator() {
        const progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.position = 'fixed';
        progressBar.style.top = '0';
        progressBar.style.left = '0';
        progressBar.style.height = '4px';
        progressBar.style.backgroundColor = '#0d6efd';
        progressBar.style.width = '0%';
        progressBar.style.zIndex = '9999';
        progressBar.style.transition = 'width 0.2s ease';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('scroll-progress').style.width = scrolled + '%';
        });
    }
    
    // 加载指示器 - 增强版
    function initLoadingIndicator() {
        window.addEventListener('load', function() {
            const loadingIndicator = document.getElementById('loading-indicator');
            if (loadingIndicator) {
                // 淡出效果
                loadingIndicator.style.transition = 'opacity 0.5s ease';
                loadingIndicator.style.opacity = '0';
                setTimeout(() => {
                    loadingIndicator.style.display = 'none';
                }, 500);
            }
        });
    }
    
    // 添加加载指示器功能
    window.showLoading = function() {
        const loadingElement = document.createElement('div');
        loadingElement.className = 'loading-indicator';
        loadingElement.innerHTML = '<div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div>';
        loadingElement.style.position = 'fixed';
        loadingElement.style.top = '50%';
        loadingElement.style.left = '50%';
        loadingElement.style.transform = 'translate(-50%, -50%)';
        loadingElement.style.zIndex = '9999';
        loadingElement.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        loadingElement.style.padding = '20px';
        loadingElement.style.borderRadius = '8px';
        
        document.body.appendChild(loadingElement);
        return loadingElement;
    };

    window.hideLoading = function(loadingElement) {
        if (loadingElement && loadingElement.parentNode) {
            loadingElement.parentNode.removeChild(loadingElement);
        }
    };
    
    // 初始化所有事件监听器
    function initEventListeners() {
        window.addEventListener('scroll', handleNavbarScroll);
        window.addEventListener('scroll', highlightNavigation);
        window.addEventListener('resize', handleResize);
    }
    
    // 初始化所有功能
    function initialize() {
        // 初始调用
        handleNavbarScroll();
        highlightNavigation();
        handleResize();
        
        // 增强功能
        enhanceCardInteractions();
        enhanceInputFields();
        addButtonRippleEffect();
        initTooltips();
        addScrollProgressIndicator();
        initLoadingIndicator();
        
        // 初始化事件监听器
        initEventListeners();
        
        // 初始化可视化功能
        initVisualization();
    }
    
    // 启动初始化
    initialize();
});

// 初始化可视化图表
function initVisualization() {
    // 检查页面是否包含可视化图表容器
    const chartContainer = document.getElementById('distributionChart');
    if (!chartContainer) return;

    // 获取DOM元素
    const distributionSelector = document.getElementById('distributionSelector');
    const chartType = document.getElementById('chartType');
    const chartTitle = document.getElementById('chartTitle');
    
    // 范围输入元素
    const normalMean = document.getElementById('normalMean');
    const normalStd = document.getElementById('normalStd');
    const normalMeanValue = document.getElementById('normalMeanValue');
    const normalStdValue = document.getElementById('normalStdValue');
    
    const binomialN = document.getElementById('binomialN');
    const binomialP = document.getElementById('binomialP');
    const binomialNValue = document.getElementById('binomialNValue');
    const binomialPValue = document.getElementById('binomialPValue');
    
    const poissonLambda = document.getElementById('poissonLambda');
    const poissonLambdaValue = document.getElementById('poissonLambdaValue');
    
    const uniformA = document.getElementById('uniformA');
    const uniformB = document.getElementById('uniformB');
    const uniformAValue = document.getElementById('uniformAValue');
    const uniformBValue = document.getElementById('uniformBValue');
    
    // 控制区域元素
    const normalControls = document.getElementById('normalControls');
    const binomialControls = document.getElementById('binomialControls');
    const poissonControls = document.getElementById('poissonControls');
    const uniformControls = document.getElementById('uniformControls');
    
    // 初始化图表
    const ctx = chartContainer.getContext('2d');
    let distributionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Probability Density Function',
                data: [],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderWidth: 2,
                fill: true,
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Probability'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Value'
                    }
                }
            }
        }
    });
    
    // 显示/隐藏控制区域
    distributionSelector.addEventListener('change', function() {
        const type = this.value;
        
        // 隐藏所有控制区域
        normalControls.style.display = 'none';
        binomialControls.style.display = 'none';
        poissonControls.style.display = 'none';
        uniformControls.style.display = 'none';
        
        // 显示选定的控制区域
        document.getElementById(`${type}Controls`).style.display = 'block';
        
        // 更新图表标题
        chartTitle.textContent = type.charAt(0).toUpperCase() + type.slice(1) + ' Distribution';
        
        // 更新图表
        updateChart();
    });
    
    // 范围输入事件监听器
    normalMean.addEventListener('input', function() {
        normalMeanValue.textContent = this.value;
        updateChart();
    });
    
    normalStd.addEventListener('input', function() {
        normalStdValue.textContent = this.value;
        updateChart();
    });
    
    binomialN.addEventListener('input', function() {
        binomialNValue.textContent = this.value;
        updateChart();
    });
    
    binomialP.addEventListener('input', function() {
        binomialPValue.textContent = this.value;
        updateChart();
    });
    
    poissonLambda.addEventListener('input', function() {
        poissonLambdaValue.textContent = this.value;
        updateChart();
    });
    
    uniformA.addEventListener('input', function() {
        // 确保最小值小于最大值
        if (parseFloat(this.value) >= parseFloat(uniformB.value)) {
            this.value = (parseFloat(uniformB.value) - 1).toString();
        }
        uniformAValue.textContent = this.value;
        updateChart();
    });
    
    uniformB.addEventListener('input', function() {
        // 确保最大值大于最小值
        if (parseFloat(this.value) <= parseFloat(uniformA.value)) {
            this.value = (parseFloat(uniformA.value) + 1).toString();
        }
        uniformBValue.textContent = this.value;
        updateChart();
    });
    
    // 图表类型更改事件
    chartType.addEventListener('change', updateChart);
    
    // 初始更新图表
    updateChart();
    
    // 更新图表函数
    function updateChart() {
        const type = distributionSelector.value;
        const isPDF = chartType.value === 'pdf';
        
        let data, labels;
        
        // 根据选择的分布类型生成数据
        switch (type) {
            case 'normal':
                const mean = parseFloat(normalMean.value);
                const std = parseFloat(normalStd.value);
                const normalData = generateNormalData(mean, std, isPDF);
                labels = normalData.map(point => point.x.toFixed(2));
                data = normalData.map(point => point.y);
                break;
                
            case 'binomial':
                const n = parseInt(binomialN.value);
                const p = parseFloat(binomialP.value);
                const binomialData = generateBinomialData(n, p, isPDF);
                labels = binomialData.map(point => point.x);
                data = binomialData.map(point => point.y);
                // 对于二项分布，使用柱状图显示PMF
                distributionChart.config.type = isPDF ? 'bar' : 'line';
                break;
                
            case 'poisson':
                const lambda = parseFloat(poissonLambda.value);
                const poissonData = generatePoissonData(lambda, isPDF);
                labels = poissonData.map(point => point.x);
                data = poissonData.map(point => point.y);
                // 对于泊松分布，使用柱状图显示PMF
                distributionChart.config.type = isPDF ? 'bar' : 'line';
                break;
                
            case 'uniform':
                const a = parseFloat(uniformA.value);
                const b = parseFloat(uniformB.value);
                const uniformData = generateUniformData(a, b, isPDF);
                labels = uniformData.map(point => point.x.toFixed(2));
                data = uniformData.map(point => point.y);
                break;
        }
        
        // 更新图表数据
        distributionChart.data.labels = labels;
        distributionChart.data.datasets[0].data = data;
        distributionChart.data.datasets[0].label = isPDF ? 
            (type === 'normal' || type === 'uniform' ? 'Probability Density Function' : 'Probability Mass Function') : 
            'Cumulative Distribution Function';
        
        // 更新图表
        distributionChart.update();
    }
    
    // 生成正态分布数据
    function generateNormalData(mean, std, isPDF) {
        const data = [];
        const start = mean - 4 * std;
        const end = mean + 4 * std;
        const step = (end - start) / 100;
        
        for (let x = start; x <= end; x += step) {
            const y = isPDF ? normalPDF(x, mean, std) : normalCDF(x, mean, std);
            data.push({ x, y });
        }
        
        return data;
    }
    
    // 生成二项分布数据
    function generateBinomialData(n, p, isPDF) {
        const data = [];
        
        for (let k = 0; k <= n; k++) {
            const y = isPDF ? binomialPMF(k, n, p) : binomialCDF(k, n, p);
            data.push({ x: k, y });
        }
        
        return data;
    }
    
    // 生成泊松分布数据
    function generatePoissonData(lambda, isPDF) {
        const data = [];
        const maxK = Math.ceil(lambda + 4 * Math.sqrt(lambda)); // 合理的最大值
        
        for (let k = 0; k <= maxK; k++) {
            const y = isPDF ? poissonPMF(k, lambda) : poissonCDF(k, lambda);
            data.push({ x: k, y });
        }
        
        return data;
    }
    
    // 生成均匀分布数据
    function generateUniformData(a, b, isPDF) {
        const data = [];
        const start = a - (b - a) / 2;
        const end = b + (b - a) / 2;
        const step = (end - start) / 100;
        
        for (let x = start; x <= end; x += step) {
            const y = isPDF ? uniformPDF(x, a, b) : uniformCDF(x, a, b);
            data.push({ x, y });
        }
        
        return data;
    }
    
    // 正态分布PDF
    function normalPDF(x, mean, std) {
        const coefficient = 1 / (std * Math.sqrt(2 * Math.PI));
        const exponent = -0.5 * Math.pow((x - mean) / std, 2);
        return coefficient * Math.exp(exponent);
    }
    
    // 正态分布CDF（使用近似计算）
    function normalCDF(x, mean, std) {
        const z = (x - mean) / std;
        return 0.5 * (1 + erf(z / Math.sqrt(2)));
    }
    
    // 误差函数近似
    function erf(x) {
        const sign = x >= 0 ? 1 : -1;
        x = Math.abs(x);
        
        // 误差函数近似公式
        const a1 = 0.254829592;
        const a2 = -0.284496736;
        const a3 = 1.421413741;
        const a4 = -1.453152027;
        const a5 = 1.061405429;
        const p = 0.3275911;
        
        const t = 1.0 / (1.0 + p * x);
        const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
        
        return sign * y;
    }
    
    // 阶乘函数
    function factorial(n) {
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    // 组合数函数
    function combination(n, k) {
        if (k < 0 || k > n) return 0;
        if (k === 0 || k === n) return 1;
        k = Math.min(k, n - k); // 利用对称性减少计算
        let result = 1;
        for (let i = 1; i <= k; i++) {
            result = result * (n - k + i) / i;
        }
        return result;
    }
    
    // 二项分布PMF
    function binomialPMF(k, n, p) {
        return combination(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    }
    
    // 二项分布CDF
    function binomialCDF(k, n, p) {
        let sum = 0;
        for (let i = 0; i <= k; i++) {
            sum += binomialPMF(i, n, p);
        }
        return sum;
    }
    
    // 泊松分布PMF
    function poissonPMF(k, lambda) {
        return Math.pow(lambda, k) * Math.exp(-lambda) / factorial(k);
    }
    
    // 泊松分布CDF
    function poissonCDF(k, lambda) {
        let sum = 0;
        for (let i = 0; i <= k; i++) {
            sum += poissonPMF(i, lambda);
        }
        return sum;
    }
    
    // 均匀分布PDF
    function uniformPDF(x, a, b) {
        if (x < a || x > b) return 0;
        return 1 / (b - a);
    }
    
    // 均匀分布CDF
    function uniformCDF(x, a, b) {
        if (x < a) return 0;
        if (x > b) return 1;
        return (x - a) / (b - a);
    }
}