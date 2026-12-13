const weddings = [
  {
    id: "japan",
    name: "日本神道婚礼",
    region: "东亚 · 日本",
    lat: 35.68, lng: 139.69,
    customs: "神前式：在神社由神主主持，三献之仪（sansankudo）——新人从三只杯子各饮三次清酒，象征两家结合。新娘先穿纯白 shiromuku，后换色彩丰富的 uchikake。注重简洁、肃穆与家族传承。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Shinto_wedding_ceremony.jpg/800px-Shinto_wedding_ceremony.jpg",
    video: "https://www.youtube.com/results?search_query=Japanese+Shinto+wedding+sansankudo",
    sources: ["https://www.weddingtraditions.org/", "https://en.wikipedia.org/wiki/Marriage_in_Japan", "https://commons.wikimedia.org/wiki/File:Shinto_wedding_ceremony.jpg"]
  },
  {
    id: "india",
    name: "印度教婚礼",
    region: "南亚 · 印度",
    lat: 28.61, lng: 77.23,
    customs: "多日庆典：Mehndi（海娜夜）、Sangeet（歌舞）、Vivaah 主仪式。Saptapadi（七步绕火）是核心誓约。新娘常穿红金 lehenga 或 sari，象征吉祥与繁荣。强调家庭、宗教与社区参与。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Indian_wedding.jpg/800px-Indian_wedding.jpg",
    video: "https://www.youtube.com/results?search_query=Indian+Hindu+wedding+saptapadi",
    sources: ["https://www.theknot.com/content/favorite-wedding-traditions-from-around-the-world", "https://en.wikipedia.org/wiki/Hindu_wedding", "https://commons.wikimedia.org/wiki/File:Indian_wedding.jpg"]
  },
  {
    id: "china",
    name: "中国传统婚礼",
    region: "东亚 · 中国",
    lat: 39.90, lng: 116.40,
    customs: "红色为主色，象征喜庆与好运。敬茶仪式（敬茶给长辈）。新娘穿红色旗袍或中式礼服，绣龙凤。现代多与西式白纱结合。注重孝道与家族秩序。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Chinese_wedding.jpg/800px-Chinese_wedding.jpg",
    video: "https://www.youtube.com/results?search_query=Chinese+traditional+wedding+tea+ceremony",
    sources: ["https://bolenbliss.com/2026/08/26/marriage-customs-around-the-world-traditions-by-country", "https://en.wikipedia.org/wiki/Chinese_wedding"]
  },
  {
    id: "nigeria",
    name: "尼日利亚传统婚礼",
    region: "西非 · 尼日利亚",
    lat: 6.52, lng: 3.38,
    customs: "Money spray（撒钱舞）：宾客向新人撒纸币，象征繁荣与社区支持。结合传统、民事与宗教仪式。新娘常穿华丽 gele 头饰与 aso-oke 织物。强调家族介绍与祝福。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Nigerian_wedding.jpg/800px-Nigerian_wedding.jpg",
    video: "https://www.youtube.com/results?search_query=Nigerian+wedding+money+spray",
    sources: ["https://www.rockmywedding.co.uk/wedding-planning/wedding-traditions-around-the-world", "https://en.wikipedia.org/wiki/Marriage_in_Nigeria"]
  },
  {
    id: "mexico",
    name: "墨西哥天主教婚礼",
    region: "拉丁美洲 · 墨西哥",
    lat: 19.43, lng: -99.13,
    customs: "El Lazo（套索）：padrinos 将装饰绳或念珠以八字形绕在新人肩上，象征永恒结合。常有 mariachi 音乐与盛大家庭宴会。融合天主教与地方习俗。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Mexican_wedding_lazo.jpg/800px-Mexican_wedding_lazo.jpg",
    video: "https://www.youtube.com/results?search_query=Mexican+wedding+lazo+ceremony",
    sources: ["https://www.vogue.com/article/wedding-traditions-from-around-the-world", "https://en.wikipedia.org/wiki/Marriage_in_Mexico"]
  },
  {
    id: "greece",
    name: "希腊东正教婚礼",
    region: "欧洲 · 希腊",
    lat: 37.98, lng: 23.73,
    customs: "Stefana（冠冕）：用丝带相连的两顶冠冕在新人头上交换，象征结合。Koumbaro（伴郎）有重要角色。仪式庄严，后有盛大舞蹈与宴会。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Greek_Orthodox_wedding.jpg/800px-Greek_Orthodox_wedding.jpg",
    video: "https://www.youtube.com/results?search_query=Greek+Orthodox+wedding+stefana",
    sources: ["https://www.theknot.com/", "https://en.wikipedia.org/wiki/Marriage_in_Greece"]
  },
  {
    id: "jewish",
    name: "犹太婚礼",
    region: "全球 · 犹太传统",
    lat: 31.77, lng: 35.21,
    customs: "Chuppah（华盖）下举行。打碎玻璃杯（纪念耶路撒冷圣殿被毁）。七祝福（Sheva Brachot）。强调契约、喜悦与历史记忆。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Jewish_wedding_chuppah.jpg/800px-Jewish_wedding_chuppah.jpg",
    video: "https://www.youtube.com/results?search_query=Jewish+wedding+chuppah+breaking+glass",
    sources: ["https://www.weddingtraditions.org/", "https://en.wikipedia.org/wiki/Jewish_wedding"]
  },
  {
    id: "muslim",
    name: "伊斯兰 Nikah",
    region: "全球 · 穆斯林世界",
    lat: 21.42, lng: 39.82,
    customs: "Nikah（婚约）在证人面前签订，宣读经文。Mahr（聘礼）由新郎提供。Walima（婚宴）由新郎家举办。强调契约、双方同意与社区见证。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Islamic_wedding.jpg/800px-Islamic_wedding.jpg",
    video: "https://www.youtube.com/results?search_query=Islamic+nikah+wedding+ceremony",
    sources: ["https://shunbridal.com/wedding-traditions", "https://en.wikipedia.org/wiki/Islamic_marital_practices"]
  }
];
