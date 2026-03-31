// 游戏数据
const gamesData = [
    {
        id: 1,
        title: "死亡搁浅",
        releaseDate: "2019-11-08",
        platform: "PS4",
        description: "一款由小岛秀夫工作室开发的开放世界动作游戏，玩家扮演山姆·波特，在末日世界中传递重要物资。",
        descriptionFull: "《死亡搁浅》是小岛秀夫离开科乐美后的首款作品，游戏设定在一个被称为'死亡搁浅'的事件后，美国分崩离析，玩家扮演山姆·波特·布里吉斯，一个负责在这个危险世界中传递物资的'派送员'。游戏融合了开放世界探索、第三人称射击和社交元素，以其独特的游戏机制和深刻的主题而闻名。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Death%20Stranding%20game%20screenshot%20with%20Sam%20carrying%20packages%20in%20a%20post-apocalyptic%20world&image_size=landscape_16_9",
        rating: 8.9,
        developer: "Kojima Productions",
        publisher: "Sony Interactive Entertainment",
        genre: "开放世界, 动作",
        link: "https://www.deathstranding.com/"
    },
    {
        id: 2,
        title: "最后生还者重制版",
        releaseDate: "2022-09-02",
        platform: "PS5",
        description: "经典末日生存游戏的重制版，讲述乔尔和艾莉在僵尸病毒爆发后的美国大陆上的冒险。",
        descriptionFull: "《最后生还者重制版》是2013年同名游戏的完全重制版，利用PS5的强大硬件能力，重新构建了游戏的图形和玩法。故事发生在2013年真菌病毒爆发20年后，玩家控制乔尔，一个走私犯，被雇佣护送14岁的艾莉穿越被感染的美国。游戏以其深刻的角色发展、紧张的生存机制和引人入胜的剧情而备受赞誉。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Last%20of%20Us%20Remake%20game%20screenshot%20with%20Joel%20and%20Ellie%20in%20a%20post-apocalyptic%20city&image_size=landscape_16_9",
        rating: 9.3,
        developer: "Naughty Dog",
        publisher: "Sony Interactive Entertainment",
        genre: "动作冒险, 生存恐怖",
        link: "https://www.playstation.com/en-us/games/the-last-of-us-part-i/"
    },
    {
        id: 3,
        title: "地铁：离去",
        releaseDate: "2019-02-15",
        platform: "PC",
        description: "基于 Dmitry Glukhovsky 的小说系列，玩家在核战后的俄罗斯地铁系统中生存。",
        descriptionFull: "《地铁：离去》是地铁系列的第三部作品，改编自 Dmitry Glukhovsky 的同名小说。游戏设定在核战后的俄罗斯，玩家控制阿尔乔姆，一个前斯巴达 Ranger，与他的妻子安娜和其他幸存者一起离开地铁系统，寻找新的生活。游戏融合了第一人称射击、潜行和生存元素，以其大气的环境和紧张的 gameplay 而闻名。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Metro%20Exodus%20game%20screenshot%20with%20Artyom%20in%20a%20post-nuclear%20wasteland&image_size=landscape_16_9",
        rating: 8.5,
        developer: "4A Games",
        publisher: "Deep Silver",
        genre: "第一人称射击, 生存",
        link: "https://www.metrothegame.com/"
    },
    {
        id: 4,
        title: "孤岛惊魂：新曙光",
        releaseDate: "2019-02-15",
        platform: "PC, PS4, Xbox One",
        description: "核战后的蒙大拿州，玩家在充满危险的开放世界中生存，对抗残暴的双胞胎姐妹。",
        descriptionFull: "《孤岛惊魂：新曙光》是《孤岛惊魂5》的直接续作，设定在核战后的蒙大拿州希望郡。游戏发生在核爆17年后，世界已经变成了一个色彩斑斓但危险的'彩虹末日'。玩家必须在这个充满变异生物和敌对帮派的世界中生存，同时对抗残暴的双胞胎姐妹米凯拉和卢，她们领导着一个名为' Highwaymen'的掠夺者组织。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Far%20Cry%20New%20Dawn%20game%20screenshot%20with%20colorful%20post-apocalyptic%20landscape&image_size=landscape_16_9",
        rating: 7.5,
        developer: "Ubisoft Montreal",
        publisher: "Ubisoft",
        genre: "开放世界, 第一人称射击",
        link: "https://www.ubisoft.com/en-us/game/far-cry/new-dawn"
    },
    {
        id: 5,
        title: "辐射4",
        releaseDate: "2015-11-10",
        platform: "PC, PS4, Xbox One",
        description: "Bethesda 的开放世界 RPG，玩家在核战后的波士顿废土中寻找失踪的儿子。",
        descriptionFull: "《辐射4》是 Bethesda Game Studios 开发的开放世界角色扮演游戏，是辐射系列的第五部主要作品。游戏设定在2077年核战争后的波士顿地区，玩家扮演一个从避难所中苏醒的幸存者，在废土中寻找失踪的儿子。游戏以其庞大的开放世界、丰富的角色定制和自由的游戏玩法而闻名，玩家可以选择成为英雄或恶棍，探索废土的各个角落。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fallout%204%20game%20screenshot%20with%20the%20Sole%20Survivor%20in%20the%20Boston%20wasteland&image_size=landscape_16_9",
        rating: 8.8,
        developer: "Bethesda Game Studios",
        publisher: "Bethesda Softworks",
        genre: "角色扮演, 开放世界",
        link: "https://bethesda.net/en/game/fallout4"
    },
    {
        id: 6,
        title: "僵尸世界大战",
        releaseDate: "2019-04-16",
        platform: "PC, PS4, Xbox One",
        description: "基于同名电影，玩家与其他三人合作，在全球各地对抗僵尸潮。",
        descriptionFull: "《僵尸世界大战》是一款基于2013年同名电影的合作射击游戏，由 Saber Interactive 开发。游戏中，玩家与其他三名队友合作，在全球各地（包括纽约、莫斯科和耶路撒冷）对抗汹涌的僵尸潮。游戏以其大规模的僵尸群和紧张的合作 gameplay 而闻名，玩家需要利用各种武器和环境来生存。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=World%20War%20Z%20game%20screenshot%20with%20players%20fighting%20hordes%20of%20zombies&image_size=landscape_16_9",
        rating: 7.2,
        developer: "Saber Interactive",
        publisher: "Mad Dog Games",
        genre: "第一人称射击, 合作",
        link: "https://worldwarzgame.com/"
    },
    {
        id: 7,
        title: "生存之旅2",
        releaseDate: "2009-11-17",
        platform: "PC, Xbox 360, PS3",
        description: "经典合作生存游戏，四名幸存者在僵尸横行的世界中寻找安全之地。",
        descriptionFull: "《生存之旅2》是 Valve 开发的合作第一人称射击游戏，是《生存之旅》的续作。游戏设定在丧尸病毒爆发后的美国南部，四名幸存者必须穿越各种环境，包括城市、沼泽和乡村，寻找安全之地。游戏以其紧张的合作 gameplay、动态的 AI 导演系统和丰富的武器选择而闻名，支持最多四名玩家在线合作。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Left%204%20Dead%202%20game%20screenshot%20with%20four%20survivors%20fighting%20zombies&image_size=landscape_16_9",
        rating: 9.0,
        developer: "Valve",
        publisher: "Valve",
        genre: "第一人称射击, 合作",
        link: "https://store.steampowered.com/app/550/Left_4_Dead_2/"
    },
    {
        id: 8,
        title: "缺氧",
        releaseDate: "2019-05-28",
        platform: "PC",
        description: "Klei Entertainment 的太空殖民地模拟游戏，玩家需要管理资源和生存环境。",
        descriptionFull: "《缺氧》是 Klei Entertainment 开发的太空殖民地模拟游戏，玩家需要管理一个地下殖民地的资源、氧气、温度和居民。游戏设定在一个遥远的星球上，玩家必须通过建造设施、研究技术和管理资源来确保殖民地的生存和发展。游戏以其深度的系统和挑战性的 gameplay 而闻名，需要玩家平衡各种资源和需求。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Oxygen%20Not%20Included%20game%20screenshot%20of%20a%20space%20colony%20with%20duplicants&image_size=landscape_16_9",
        rating: 8.5,
        developer: "Klei Entertainment",
        publisher: "Klei Entertainment",
        genre: "模拟, 生存",
        link: "https://www.klei.com/games/oxygen-not-included"
    },
    {
        id: 9,
        title: "潜行者：切尔诺贝利的阴影",
        releaseDate: "2007-03-20",
        platform: "PC",
        description: "设定在切尔诺贝利核电站周围的隔离区，玩家探索危险的辐射区域。",
        descriptionFull: "《潜行者：切尔诺贝利的阴影》是 GSC Game World 开发的第一人称射击游戏，设定在切尔诺贝利核电站周围的隔离区。游戏融合了射击、角色扮演和生存元素，玩家扮演一个被称为'潜行者'的雇佣兵，在充满辐射、变异生物和其他潜行者的危险区域中探索。游戏以其 atmospheric 的环境和非线性的剧情而闻名。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=S.T.A.L.K.E.R.%20Shadow%20of%20Chernobyl%20game%20screenshot%20in%20the%20Chernobyl%20Exclusion%20Zone&image_size=landscape_16_9",
        rating: 8.2,
        developer: "GSC Game World",
        publisher: "THQ",
        genre: "第一人称射击, 角色扮演",
        link: "https://www.gsc-game.com/"
    },
    {
        id: 10,
        title: "明日之后",
        releaseDate: "2018-11-06",
        platform: "Mobile",
        description: "网易开发的末日生存手游，玩家在病毒爆发后的世界中建造基地、收集资源。",
        descriptionFull: "《明日之后》是网易游戏开发的末日生存手游，设定在病毒爆发后的世界。玩家需要在这个充满危险的世界中建造基地、收集资源、制作武器和装备，同时与其他玩家合作或竞争。游戏融合了生存、建造和社交元素，以其开放世界和丰富的 gameplay 而受到玩家欢迎。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=LifeAfter%20mobile%20game%20screenshot%20with%20players%20building%20a%20base%20in%20a%20post-apocalyptic%20world&image_size=portrait_4_3",
        rating: 7.8,
        developer: "NetEase Games",
        publisher: "NetEase Games",
        genre: "生存, 建造, MMO",
        link: "https://lifeafter.netease.com/"
    }
];

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 渲染时间轴
    renderTimeline(gamesData);
    
    // 搜索功能
    document.getElementById('search-btn').addEventListener('click', function() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const filteredGames = gamesData.filter(game => 
            game.title.toLowerCase().includes(searchTerm) || 
            game.description.toLowerCase().includes(searchTerm)
        );
        renderTimeline(filteredGames);
    });
    
    // 年份筛选
    document.getElementById('year-filter').addEventListener('change', function() {
        const selectedYear = this.value;
        if (selectedYear === 'all') {
            renderTimeline(gamesData);
        } else {
            const filteredGames = gamesData.filter(game => 
                new Date(game.releaseDate).getFullYear() == selectedYear
            );
            renderTimeline(filteredGames);
        }
    });
    
    // 平台筛选
    document.getElementById('platform-filter').addEventListener('change', function() {
        const selectedPlatform = this.value;
        if (selectedPlatform === 'all') {
            renderTimeline(gamesData);
        } else if (selectedPlatform === 'Android' || selectedPlatform === 'iOS') {
            // 安卓和iOS都匹配Mobile平台
            const filteredGames = gamesData.filter(game =>
                game.platform.includes('Mobile')
            );
            renderTimeline(filteredGames);
        } else {
            const filteredGames = gamesData.filter(game =>
                game.platform.includes(selectedPlatform)
            );
            renderTimeline(filteredGames);
        }
    });
    
    // 关闭模态框
    document.querySelector('.close').addEventListener('click', function() {
        document.getElementById('game-modal').style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('game-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// 渲染时间轴
function renderTimeline(games) {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';

    if (games.length === 0) {
        timeline.innerHTML = '<div class="no-results">没有找到符合条件的游戏</div>';
        return;
    }

    // 按游戏标题A-Z排序
    const sortedGames = [...games].sort((a, b) =>
        a.title.localeCompare(b.title, 'zh-CN')
    );

    sortedGames.forEach((game, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${index % 2 === 0 ? 'left' : 'right'}`;
        
        const date = new Date(game.releaseDate);
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        
        timelineItem.innerHTML = `
            <div class="timeline-content" data-game-id="${game.id}">
                <h3>${game.title}</h3>
                <div class="game-date">发布日期: ${formattedDate}</div>
                <span class="game-platform">${game.platform}</span>
                <p class="game-description">${game.description}</p>
                <img src="${game.image}" alt="${game.title}" class="game-image">
                <div class="game-rating">
                    <span>评分:</span>
                    <span>${game.rating}/10</span>
                </div>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
        
        // 添加点击事件
        timelineItem.querySelector('.timeline-content').addEventListener('click', function() {
            const gameId = parseInt(this.dataset.gameId);
            showGameDetails(gameId);
        });
    });
}

// 显示游戏详情
function showGameDetails(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;
    
    const gameDetails = document.getElementById('game-details');
    const date = new Date(game.releaseDate);
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    
    gameDetails.innerHTML = `
        <h2>${game.title}</h2>
        <div class="game-info">
            <div class="info-item">
                <span class="info-label">发布日期:</span>
                <span>${formattedDate}</span>
            </div>
            <div class="info-item">
                <span class="info-label">平台:</span>
                <span>${game.platform}</span>
            </div>
            <div class="info-item">
                <span class="info-label">开发者:</span>
                <span>${game.developer}</span>
            </div>
            <div class="info-item">
                <span class="info-label">发行商:</span>
                <span>${game.publisher}</span>
            </div>
            <div class="info-item">
                <span class="info-label">类型:</span>
                <span>${game.genre}</span>
            </div>
            <div class="info-item">
                <span class="info-label">评分:</span>
                <span>${game.rating}/10</span>
            </div>
        </div>
        <img src="${game.image}" alt="${game.title}" class="game-image-large">
        <p class="game-description-full">${game.descriptionFull}</p>
        <div class="game-links">
            <a href="${game.link}" target="_blank" class="game-link">官方网站</a>
            <a href="https://store.steampowered.com/search/?term=${encodeURIComponent(game.title)}" target="_blank" class="game-link">Steam 商店</a>
        </div>
    `;
    
    document.getElementById('game-modal').style.display = 'block';
}

// 搜索输入框回车事件
document.getElementById('search-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('search-btn').click();
    }
});