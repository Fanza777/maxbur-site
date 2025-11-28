// Конфигурационный файл с данными компании MAXBUR

const siteConfig = {
    // Контактная информация
    phone: '+7 919 389-61-81',
    whatsapp: '79193896181', // без + и пробелов
    telegram: '79193896181', // номер для Telegram
    email1: 'info@maxbur.ru',
    email2: '',
    
    // Адрес
    address: 'Екатеринбург и область',
    
    // Информация о компании
    companyName: 'MAXBUR',
    companyFounded: 2021,
    companyDescription: 'Наша компания была основана в 2021 году и специализируется на алмазной резке и бурении отверстий в бетоне. Наше предприятие оснащено современным оборудованием и укомплектовано специалистами с большим опытом.',
    
    // Информация о руководителе
    teamLeader: {
        name: 'Максим',
        photo: 'images/team-leader.jpg',
        quote: 'Подстроимся под желание заказчика и вашу цену. Работаем на совесть и всегда оправдываем доверие заказчиков.',
        description: 'Привет, меня зовут Максим, я профессионально занимаюсь алмазным сверлением / бурением любых материалов. Так же есть штат с сотрудниками.'
    },
    
    // Статистика
    stats: {
        yearsExperience: 5, // Опыт работы более 5 лет
        averageDays: 0, // Не используется
        satisfiedClients: 67 // Отзывы на Avito
    },
    
    // Социальные сети
    social: {
        telegram: 'https://t.me/+79193896181',
        avito: 'https://www.avito.ru/user/50b353157f5ab29ea7c9be1d8e49f912/profile?src=sharing',
        whatsapp: 'https://wa.me/79193896181'
    },
    
    // Услуги
    services: {
        drilling: {
            minDiameter: 32,
            maxDiameter: 300,
            description: 'Бурение отверстий для прокладки инженерных коммуникаций (водопровод, канализация, электричество)'
        },
        cutting: {
            description: 'Создание и расширение проемов в стенах'
        }
    },
    
    // Текст политики конфиденциальности
    privacyPolicyUrl: '#privacy-policy'
};

// Функция для применения конфигурации к странице
function applyConfig() {
    // Телефон
    document.querySelectorAll('#footerPhone, .phone-link').forEach(el => {
        if (el.tagName === 'A') {
            el.href = `tel:${siteConfig.phone.replace(/\s/g, '')}`;
            el.textContent = siteConfig.phone;
        } else {
            el.textContent = siteConfig.phone;
        }
    });
    
    // WhatsApp
    document.querySelectorAll('.whatsapp-btn, .whatsapp-link, .btn-whatsapp, .footer-whatsapp').forEach(el => {
        el.href = `https://wa.me/${siteConfig.whatsapp}`;
    });
    
    // Telegram
    document.querySelectorAll('.telegram-btn, .btn-telegram, .footer-telegram').forEach(el => {
        el.href = siteConfig.social.telegram;
    });
    
    // Email
    const email1El = document.getElementById('footerEmail1');
    const email2El = document.getElementById('footerEmail2');
    if (email1El) {
        email1El.href = `mailto:${siteConfig.email1}`;
        email1El.textContent = siteConfig.email1;
    }
    if (email2El) {
        email2El.href = `mailto:${siteConfig.email2}`;
        email2El.textContent = siteConfig.email2;
    }
    
    // Адрес
    const addressEl = document.getElementById('footerAddress');
    if (addressEl) {
        addressEl.textContent = siteConfig.address;
    }
    
    // Руководитель команды
    const leaderNameEl = document.getElementById('teamLeaderName');
    const leaderPhotoEl = document.getElementById('teamLeaderPhoto');
    const leaderQuoteEl = document.getElementById('teamLeaderQuote');
    if (leaderNameEl) {
        leaderNameEl.textContent = siteConfig.teamLeader.name;
    }
    if (leaderPhotoEl) {
        leaderPhotoEl.src = siteConfig.teamLeader.photo;
        leaderPhotoEl.alt = siteConfig.teamLeader.name;
    }
    if (leaderQuoteEl) {
        leaderQuoteEl.textContent = siteConfig.teamLeader.quote;
    }
    
    // Статистика
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 3) {
        statNumbers[0].setAttribute('data-count', siteConfig.stats.yearsExperience);
        statNumbers[1].setAttribute('data-count', siteConfig.stats.satisfiedClients);
        if (statNumbers[2]) {
            statNumbers[2].setAttribute('data-count', siteConfig.services.drilling.maxDiameter);
        }
    }
    
    // Социальные сети
    const socialLinks = document.querySelectorAll('.social-link');
    if (socialLinks.length >= 4) {
        socialLinks[0].href = siteConfig.social.telegram; // Telegram
        socialLinks[1].href = siteConfig.social.vk; // VK
        socialLinks[2].href = `tel:${siteConfig.phone.replace(/\s/g, '')}`; // Phone
        socialLinks[3].href = siteConfig.social.whatsapp; // WhatsApp
    }
}

// Применяем конфигурацию при загрузке страницы
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyConfig);
} else {
    applyConfig();
}
