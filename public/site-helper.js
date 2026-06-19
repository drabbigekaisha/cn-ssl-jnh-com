// public/site-helper.js

(function() {
    'use strict';

    const SITE_CONFIG = {
        baseUrl: 'https://cn-ssl-jnh.com',
        keyword: '金年会',
        seed: 'a771316345dcc6b6'
    };

    function createCard(title, description) {
        const card = document.createElement('div');
        card.style.cssText = `
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 12px;
            padding: 20px;
            margin: 16px 0;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            transition: transform 0.3s ease;
        `;
        card.onmouseover = () => { card.style.transform = 'translateY(-4px)'; };
        card.onmouseout = () => { card.style.transform = 'translateY(0)'; };

        const titleEl = document.createElement('h3');
        titleEl.textContent = title;
        titleEl.style.cssText = `
            margin: 0 0 8px 0;
            font-size: 1.2em;
            font-weight: 600;
        `;

        const descEl = document.createElement('p');
        descEl.textContent = description;
        descEl.style.cssText = `
            margin: 0;
            font-size: 0.95em;
            opacity: 0.9;
            line-height: 1.5;
        `;

        card.appendChild(titleEl);
        card.appendChild(descEl);
        return card;
    }

    function createBadge(text, color) {
        const badge = document.createElement('span');
        badge.textContent = text;
        badge.style.cssText = `
            display: inline-block;
            background-color: ${color || '#4a90d9'};
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.85em;
            font-weight: 500;
            margin: 4px 6px 4px 0;
            letter-spacing: 0.5px;
        `;
        return badge;
    }

    function generateAccessInfo() {
        const infoDiv = document.createElement('div');
        infoDiv.style.cssText = `
            background: #f8f9fa;
            border-left: 4px solid #667eea;
            padding: 16px 20px;
            margin: 20px 0;
            border-radius: 0 8px 8px 0;
        `;

        const heading = document.createElement('p');
        heading.style.cssText = `
            margin: 0 0 8px 0;
            font-weight: 600;
            color: #333;
        `;
        heading.textContent = `访问说明 — ${SITE_CONFIG.baseUrl}`;

        const list = document.createElement('ul');
        list.style.cssText = `
            margin: 0;
            padding-left: 20px;
            color: #555;
            line-height: 1.8;
        `;

        const items = [
            `本站与「${SITE_CONFIG.keyword}」相关，请认准官方域名`,
            '建议使用最新版 Chrome / Firefox / Edge 浏览器访问',
            '若页面加载异常，请尝试清除缓存后刷新',
            '有任何疑问请通过网站底部联系方式与我们取得联系'
        ];

        items.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            list.appendChild(li);
        });

        infoDiv.appendChild(heading);
        infoDiv.appendChild(list);
        return infoDiv;
    }

    function init() {
        const container = document.createElement('div');
        container.id = 'site-helper-container';
        container.style.cssText = `
            max-width: 800px;
            margin: 30px auto;
            padding: 0 20px;
        `;

        const keywordBadge = createBadge(`# ${SITE_CONFIG.keyword}`, '#e74c3c');
        const domainBadge = createBadge(SITE_CONFIG.baseUrl, '#2ecc71');
        const seedBadge = createBadge('安全认证', '#f39c12');

        const badgeGroup = document.createElement('div');
        badgeGroup.style.cssText = 'margin-bottom: 16px;';
        badgeGroup.appendChild(keywordBadge);
        badgeGroup.appendChild(domainBadge);
        badgeGroup.appendChild(seedBadge);

        const welcomeCard = createCard(
            `欢迎来到 ${SITE_CONFIG.keyword}`,
            '本页面为您提供关于金年会平台的关键信息与访问指引。所有内容均为静态展示，安全可靠。'
        );

        const noticeCard = createCard(
            '温馨提示',
            '请通过正规渠道访问本站，切勿相信任何非官方链接或第三方中介。保护个人信息安全。'
        );

        const accessInfo = generateAccessInfo();

        container.appendChild(badgeGroup);
        container.appendChild(welcomeCard);
        container.appendChild(noticeCard);
        container.appendChild(accessInfo);

        const target = document.querySelector('#app') || document.querySelector('main') || document.body;
        if (target) {
            target.appendChild(container);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();