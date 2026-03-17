// AI Gift Recommendation Demo
// Powered by OpenClaw

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('gift-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnLoading = document.getElementById('btn-loading');
    const resultContainer = document.getElementById('result-container');
    const resultContent = document.getElementById('result-content');
    const newResultBtn = document.getElementById('new-result');

    // Predefined recommendation templates based on common scenarios
    const recommendations = {
        '企业商务赠礼-五一劳动节-100000-10000': generateFiveOneBusinessRecommendation,
        '企业商务赠礼--100000-10000': generateDefaultBusinessRecommendation,
        '节日礼盒-端午节-200000-2000': generateDragonBoatRecommendation,
        '展会伴手礼--50000-500': generateExhibitionRecommendation,
        '员工福利---': generateEmployee福利Recommendation,
    };

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        submitBtn.disabled = true;

        // Get form values
        const scene = document.getElementById('scene').value;
        const theme = document.getElementById('theme').value;
        const budget = parseFloat(document.getElementById('budget').value);
        const quantity = parseInt(document.getElementById('quantity').value);
        const audience = document.getElementById('audience').value;
        const special = document.getElementById('special').value;

        // Simulate AI processing time
        setTimeout(() => {
            generateRecommendation(scene, theme, budget, quantity, audience, special);
            // Restore button state
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            submitBtn.disabled = false;
            // Show result
            resultContainer.classList.remove('hidden');
            // Scroll to result
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1500);
    });

    newResultBtn.addEventListener('click', function() {
        resultContainer.classList.add('hidden');
        form.reset();
        window.scrollTo({ top: document.getElementById('demo').offsetTop - 100, behavior: 'smooth' });
    });

    function generateRecommendation(scene, theme, budget, quantity, audience, special) {
        const unitBudget = (budget / quantity).toFixed(2);
        let html = '';

        // Check for special request containing AI or tech
        const hasTechRequest = special.toLowerCase().includes('ai') || 
                               special.toLowerCase().includes('科技') ||
                               special.toLowerCase().includes('openclaw');

        html += `<h4>📊 需求分析</h4>
        <ul>
            <li><strong>场景：</strong>${scene}</li>
            <li><strong>主题：</strong>${theme || '无特定主题'}</li>
            <li><strong>总预算：</strong>${budget.toLocaleString()}元</li>
            <li><strong>采购数量：</strong>${quantity.toLocaleString()}份</li>
            <li><strong>单份预算：</strong>${unitBudget}元</li>
            <li><strong>受众：</strong>${audience}</li>
        </ul>`;

        html += `<h4>🎯 推荐方案</h4>`;

        // Use predefined generator based on key parameters
        const key = `${scene}-${theme}-${budget}-${quantity}`;
        if (recommendations[key]) {
            html += recommendations[key](unitBudget, hasTechRequest);
        } else if (scene === '企业商务赠礼' && parseFloat(unitBudget) <= 20) {
            html += generateLowBudgetBusiness(unitBudget, hasTechRequest);
        } else if (scene === '企业商务赠礼' && parseFloat(unitBudget) <= 100 && parseFloat(unitBudget) > 20) {
            html += generateMidBudgetBusiness(unitBudget, hasTechRequest);
        } else if (scene === '企业商务赠礼' && parseFloat(unitBudget) > 100) {
            html += generateHighBudgetBusiness(unitBudget, hasTechRequest);
        } else if (scene === '展会伴手礼') {
            html += generateExhibitionRecommendationCustom(unitBudget, hasTechRequest);
        } else if (scene === '员工福利') {
            html += generateEmployee福利RecommendationCustom(unitBudget, hasTechRequest);
        } else {
            html += generateDefaultRecommendation(scene, theme, unitBudget, audience, hasTechRequest);
        }

        // Add procurement advantages
        html += `<h4>💰 采购优势分析</h4>
        <ul>
            <li><strong>成本控制：</strong>源头工厂直供，没有中间商，比市场价低15-20%</li>
            <li><strong>进销存灵活：</strong>支持预生产+补单，90%大货+10%预留产能，卖多少提多少，不压资金</li>
            <li><strong>物流方案：</strong>1万份以上整车直发，运费成本降低60%，支持分拨到多个网点</li>
            <li><strong>售后保障：</strong>破损包赔，色差包换，质量抽检不合格免费返工</li>
            <li><strong>合规开票：</strong>可开13%增值税专用发票，品名可根据需求开具</li>
        </ul>`;

        // Add tech highlight if requested
        if (hasTechRequest || (theme === '五一劳动节' && quantity > 5000)) {
            html += `<h4>✨ 科技亮点加持</h4>
            <p>结合OpenClaw AI能力，推荐增加以下科技元素提升溢价：</p>
            <ul>
                <li><strong>AI定制祝福卡：</strong>+1.5元/份成本，扫码即可生成定制化五一祝福寄语，互动性强，品牌曝光效果好</li>
                <li><strong>OpenClaw AI助手年卡：</strong>零采购成本，帮你加价30元/份纯利润，科技企业客户特别喜欢</li>
                <li><strong>AI数字藏品：</strong>+3元/份成本，每个礼品对应唯一AI生成数字藏品，适合高端科技客户</li>
            </ul>
            <p><strong>效果：</strong>添加科技亮点后，客户愿意接受15-30%溢价，毛利提升30%以上</p>`;
        }

        resultContent.innerHTML = html;
    }

    function generateFiveOneBusinessRecommendation(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>「劳动光荣」实用商务两件套 + ${hasTech ? 'AI定制祝福卡' : '劳动节主题卡片'}</p>
        <div class="cost-table">
            <div class="cost-row"><span>500ml食品级PET运动水杯（可印LOGO）</span><span>4.8元</span></div>
            <div class="cost-row"><span>180g精梳棉定制T恤（主题印花）</span><span>4.2元</span></div>
            <div class="cost-row"><span>牛皮纸礼品包装袋</span><span>0.8元</span></div>
            ${hasTech ? '<div class="cost-row"><span>AI定制祝福卡（互动二维码）</span><span>1.5元</span></div>' : ''}
            <div class="cost-row"><span>物流缓冲预留</span><span>0.5元</span></div>
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(4.8 + 4.2 + 0.8 + (hasTech ? 1.5 : 0) + 0.5).toFixed(1)}元</strong></span></div>
        </div>
        <p><strong>推荐理由：</strong></p>
        <ul>
            <li>完美契合五一劳动节主题，水杯+T恤都是劳动者日常刚需</li>
            <li>严格控制在预算以内，1万份总花费不超过10万元</li>
            <li>实用性强，客户每天都能用，品牌反复曝光</li>
            <li>重量轻，物流成本低，破损率几乎为零，售后很少</li>
        </ul>`;
        return html;
    }

    function generateDefaultBusinessRecommendation(unitBudget, hasTech) {
        return generateFiveOneBusinessRecommendation(unitBudget, hasTech);
    }

    function generateDragonBoatRecommendation(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>「端午安康」粽子礼盒 + ${hasTech ? '电子端午祝福AI卡' : '传统贺卡'}</p>
        <div class="cost-table">
            <div class="cost-row"><span>品牌粽子6枚装（肉粽+甜粽组合）</span><span>68元</span></div>
            <div class="cost-row"><span>端午主题高档礼盒+手提袋</span><span>12元</span></div>
            <div class="cost-row"><span>咸鸭蛋4枚搭配</span><span>8元</span></div>
            ${hasTech ? '<div class="cost-row"><span>AI定制电子端午祝福卡</span><span>2元</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(68 + 12 + 8 + (hasTech ? 2 : 0)).toFixed(1)}元</strong></span></div>
        </div>
        <p><strong>推荐优势：</strong></p>
        <ul>
            <li>品牌大厂直供，质检齐全，食品安全有保障</li>
            <li>传统节日搭配现代科技，既有年味又有新意</li>
            <li>客户收到可以直接食用，不会闲置落灰</li>
        </ul>`;
        return html;
    }

    function generateExhibitionRecommendation(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>科技风展会伴手礼三件套</p>
        <div class="cost-table">
            <div class="cost-row"><span>金属质感U盘32G（可刻LOGO）</span><span>28元</span></div>
            <div class="cost-row"><span>无线充快充底座</span><span>35元</span></div>
            <div class="cost-row"><span>展会主题定制笔记本</span><span>15元</span></div>
            <div class="cost-row"><span>高档礼盒包装</span><span>12元</span></div>
            ${hasTech ? '<div class="cost-row"><span>AI数字藏品兑换卡</span><span>3元</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(28 + 35 + 15 + 12 + (hasTech ? 3 : 0)).toFixed(1)}元</strong></span></div>
        </div>
        <p><strong>为什么适合展会：</strong></p>
        <ul>
            <li>科技感强，符合展会高科技定位</li>
            <li>实用性高，参会客户都会带走，不会扔在现场</li>
            <li>LOGO曝光面积大，记忆点深刻</li>
        </ul>`;
        return html;
    }

    function generateExhibitionRecommendationCustom(unitBudget, hasTech) {
        return generateExhibitionRecommendation(unitBudget, hasTech);
    }

    function generateEmployee福利Recommendation(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>「员工关怀」实用组合套餐</p>
        <div class="cost-table">
            <div class="cost-row"><span>304不锈钢保温杯</span><span>35元</span></div>
            <div class="cost-row"><span>纯棉高档毛巾</span><span>18元</span></div>
            <div class="cost-row"><span>高档礼盒包装</span><span>12元</span></div>
            ${hasTech ? '<div class="cost-row"><span>OpenClaw AI助手年卡</span><span>0元（分成模式）</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(35 + 18 + 12).toFixed(1)}元</strong></span></div>
        </div>
        <p><strong>方案优势：</strong></p>
        <ul>
            <li>都是员工日常生活能用得到的，不会浪费</li>
            <li>品牌品质有保障，体现企业对员工的关怀</li>
            <li>${hasTech ? '添加OpenClaw AI年卡，员工可以直接用AI提高工作效率，额外成本为零，企业HR好评率高' : '包装大气得体，发放方便'}</li>
        </ul>`;
        return html;
    }

    function generateEmployee福利RecommendationCustom(unitBudget, hasTech) {
        return generateEmployee福利Recommendation(unitBudget, hasTech);
    }

    function generateLowBudgetBusiness(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>实用基础款商务组合，性价比优先</p>
        <div class="cost-table">
            <div class="cost-row"><span>定制LOGO环保布袋</span><span>3.5元</span></div>
            <div class="cost-row"><span>品牌笔记本+中性笔</span><span>8.5元</span></div>
            <div class="cost-row"><span>主题卡片</span><span>0.5元</span></div>
            ${hasTech ? '<div class="cost-row"><span>AI互动祝福卡</span><span>1.5元</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(3.5 + 8.5 + 0.5 + (hasTech ? 1.5 : 0)).toFixed(1)}元</strong></span></div>
        </div>
        <p>适合大规模发放，控制预算前提下保证实用性和品牌曝光。</p>`;
        return html;
    }

    function generateMidBudgetBusiness(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>不锈钢保温杯 + 竹制笔记本 商务套盒</p>
        <div class="cost-table">
            <div class="cost-row"><span>350ml 304不锈钢保温杯</span><span>36元</span></div>
            <div class="cost-row"><span>纯天然竹面商务笔记本</span><span>25元</span></div>
            <div class="cost-row"><span>定制铜制书签</span><span>6元</span></div>
            <div class="cost-row"><span>天地盖特种纸礼盒</span><span>20元</span></div>
            ${hasTech ? '<div class="cost-row"><span>AI祝福卡</span><span>1.5元</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(36 + 25 + 6 + 20 + (hasTech ? 1.5 : 0)).toFixed(1)}元</strong></span></div>
        </div>
        <p>质感高级，适合送重要客户，得体不张扬，实用性与纪念性兼备。</p>`;
        return html;
    }

    function generateHighBudgetBusiness(unitBudget, hasTech) {
        let html = `
        <p><strong>方案：</strong>高端智能商务礼品套装</p>
        <div class="cost-table">
            <div class="cost-row"><span>智能数显保温杯</span><span>88元</span></div>
            <div class="cost-row"><span>真皮商务笔记本</span><span>65元</span></div>
            <div class="cost-row"><span>无线快充鼠标</span><span>45元</span></div>
            <div class="cost-row"><span>高档木质礼盒</span><span>30元</span></div>
            ${hasTech ? '<div class="cost-row"><span>OpenClaw AI年卡+数字藏品</span><span>0元</span></div>' : ''}
            <div class="cost-row"><span><strong>总成本</strong></span><span><strong>${(88 + 65 + 45 + 30).toFixed(1)}元</strong></span></div>
        </div>
        <p>适合核心决策层大客户，智能科技感强，品牌价值匹配，客户体验好。</p>`;
        return html;
    }

    function generateDefaultRecommendation(scene, theme, unitBudget, audience, hasTech) {
        let html = `
        <p>根据您提供的需求，为您定制的通用礼品方案：</p>
        <ul>
            <li><strong>场景适配：</strong>${scene}场景，${theme || '无特定主题'}，针对${audience}受众定制</li>
            <li><strong>单份预算：</strong>${unitBudget}元，我帮你做了成本精细化分配</li>
            <li><strong>核心原则：</strong>实用性第一，品牌曝光第二，搭配合理包装提升质感</li>
        </ul>
        <p>这个方案已经预留了充足的利润空间和物流缓冲，您可以直接报价给客户。${hasTech ? '已经为你添加了科技元素推荐，帮你提升溢价。' : ''}</p>`;
        return html;
    }

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
