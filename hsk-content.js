// HSK Content Pack — version navigateur (variables globales)
// HSK Content Pack — Vocabulaire + Structures HSK 1+2+3
// Total : 585 mots, 53 structures grammaticales
// Source : HSK officiel 2010

// HSK 1 — 150 mots officiels (HSK 2010)
// Format : { id, hanzi, pinyin, fr, type, tags }
// type : noun, verb, adj, adv, pron, num, mw (mesure), part (particule), conj, prep, intj, time, place
// tags : catégories sémantiques pour grouper

const HSK1 = [
  // Pronoms personnels
  { id: 1, hanzi: '我', pinyin: 'wǒ', fr: 'je, moi', type: 'pron', tags: ['hsk1', 'personne'] },
  { id: 2, hanzi: '你', pinyin: 'nǐ', fr: 'tu, toi', type: 'pron', tags: ['hsk1', 'personne'] },
  { id: 3, hanzi: '您', pinyin: 'nín', fr: 'vous (poli)', type: 'pron', tags: ['hsk1', 'personne'] },
  { id: 4, hanzi: '他', pinyin: 'tā', fr: 'il, lui', type: 'pron', tags: ['hsk1', 'personne'] },
  { id: 5, hanzi: '她', pinyin: 'tā', fr: 'elle', type: 'pron', tags: ['hsk1', 'personne'] },
  { id: 6, hanzi: '们', pinyin: 'men', fr: 'suffixe pluriel (pour personnes)', type: 'part', tags: ['hsk1', 'grammaire'] },
  { id: 7, hanzi: '这', pinyin: 'zhè', fr: 'ceci, ce', type: 'pron', tags: ['hsk1', 'demonstratif'] },
  { id: 8, hanzi: '那', pinyin: 'nà', fr: 'cela, ça', type: 'pron', tags: ['hsk1', 'demonstratif'] },

  // Mots interrogatifs
  { id: 9, hanzi: '什么', pinyin: 'shénme', fr: 'quoi, que', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 10, hanzi: '谁', pinyin: 'shéi', fr: 'qui', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 11, hanzi: '哪', pinyin: 'nǎ', fr: 'lequel, où', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 12, hanzi: '哪儿', pinyin: 'nǎr', fr: 'où', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 13, hanzi: '怎么', pinyin: 'zěnme', fr: 'comment', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 14, hanzi: '怎么样', pinyin: 'zěnmeyàng', fr: 'comment ça va, comment c\'est', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 15, hanzi: '多少', pinyin: 'duōshǎo', fr: 'combien (>10)', type: 'pron', tags: ['hsk1', 'question'] },
  { id: 16, hanzi: '几', pinyin: 'jǐ', fr: 'combien (<10)', type: 'pron', tags: ['hsk1', 'question'] },

  // Nombres
  { id: 17, hanzi: '一', pinyin: 'yī', fr: 'un, 1', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 18, hanzi: '二', pinyin: 'èr', fr: 'deux, 2', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 19, hanzi: '三', pinyin: 'sān', fr: 'trois, 3', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 20, hanzi: '四', pinyin: 'sì', fr: 'quatre, 4', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 21, hanzi: '五', pinyin: 'wǔ', fr: 'cinq, 5', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 22, hanzi: '六', pinyin: 'liù', fr: 'six, 6', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 23, hanzi: '七', pinyin: 'qī', fr: 'sept, 7', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 24, hanzi: '八', pinyin: 'bā', fr: 'huit, 8', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 25, hanzi: '九', pinyin: 'jiǔ', fr: 'neuf, 9', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 26, hanzi: '十', pinyin: 'shí', fr: 'dix, 10', type: 'num', tags: ['hsk1', 'nombre'] },
  { id: 27, hanzi: '零', pinyin: 'líng', fr: 'zéro, 0', type: 'num', tags: ['hsk1', 'nombre'] },

  // Personnes / famille
  { id: 28, hanzi: '人', pinyin: 'rén', fr: 'personne, être humain', type: 'noun', tags: ['hsk1', 'personne'] },
  { id: 29, hanzi: '爸爸', pinyin: 'bàba', fr: 'papa', type: 'noun', tags: ['hsk1', 'famille'] },
  { id: 30, hanzi: '妈妈', pinyin: 'māma', fr: 'maman', type: 'noun', tags: ['hsk1', 'famille'] },
  { id: 31, hanzi: '儿子', pinyin: 'érzi', fr: 'fils', type: 'noun', tags: ['hsk1', 'famille'] },
  { id: 32, hanzi: '女儿', pinyin: 'nǚ\'ér', fr: 'fille (de qqn)', type: 'noun', tags: ['hsk1', 'famille'] },
  { id: 33, hanzi: '老师', pinyin: 'lǎoshī', fr: 'professeur', type: 'noun', tags: ['hsk1', 'profession'] },
  { id: 34, hanzi: '学生', pinyin: 'xuéshēng', fr: 'élève, étudiant', type: 'noun', tags: ['hsk1', 'profession'] },
  { id: 35, hanzi: '同学', pinyin: 'tóngxué', fr: 'camarade de classe', type: 'noun', tags: ['hsk1', 'personne'] },
  { id: 36, hanzi: '朋友', pinyin: 'péngyǒu', fr: 'ami', type: 'noun', tags: ['hsk1', 'personne'] },
  { id: 37, hanzi: '医生', pinyin: 'yīshēng', fr: 'médecin', type: 'noun', tags: ['hsk1', 'profession'] },
  { id: 38, hanzi: '先生', pinyin: 'xiānsheng', fr: 'monsieur', type: 'noun', tags: ['hsk1', 'personne'] },
  { id: 39, hanzi: '小姐', pinyin: 'xiǎojiě', fr: 'mademoiselle', type: 'noun', tags: ['hsk1', 'personne'] },

  // Pays / lieux
  { id: 40, hanzi: '中国', pinyin: 'Zhōngguó', fr: 'Chine', type: 'noun', tags: ['hsk1', 'lieu', 'pays'] },
  { id: 41, hanzi: '北京', pinyin: 'Běijīng', fr: 'Pékin', type: 'noun', tags: ['hsk1', 'lieu', 'ville'] },
  { id: 42, hanzi: '家', pinyin: 'jiā', fr: 'maison, famille', type: 'noun', tags: ['hsk1', 'lieu'] },
  { id: 43, hanzi: '学校', pinyin: 'xuéxiào', fr: 'école', type: 'noun', tags: ['hsk1', 'lieu'] },
  { id: 44, hanzi: '饭店', pinyin: 'fàndiàn', fr: 'restaurant, hôtel', type: 'noun', tags: ['hsk1', 'lieu'] },
  { id: 45, hanzi: '商店', pinyin: 'shāngdiàn', fr: 'magasin', type: 'noun', tags: ['hsk1', 'lieu'] },
  { id: 46, hanzi: '医院', pinyin: 'yīyuàn', fr: 'hôpital', type: 'noun', tags: ['hsk1', 'lieu'] },
  { id: 47, hanzi: '火车站', pinyin: 'huǒchēzhàn', fr: 'gare', type: 'noun', tags: ['hsk1', 'lieu', 'transport'] },

  // Temps
  { id: 48, hanzi: '今天', pinyin: 'jīntiān', fr: 'aujourd\'hui', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 49, hanzi: '明天', pinyin: 'míngtiān', fr: 'demain', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 50, hanzi: '昨天', pinyin: 'zuótiān', fr: 'hier', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 51, hanzi: '上午', pinyin: 'shàngwǔ', fr: 'matin', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 52, hanzi: '中午', pinyin: 'zhōngwǔ', fr: 'midi', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 53, hanzi: '下午', pinyin: 'xiàwǔ', fr: 'après-midi', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 54, hanzi: '年', pinyin: 'nián', fr: 'année, an', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 55, hanzi: '月', pinyin: 'yuè', fr: 'mois', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 56, hanzi: '日', pinyin: 'rì', fr: 'jour (date)', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 57, hanzi: '号', pinyin: 'hào', fr: 'numéro, jour (date)', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 58, hanzi: '星期', pinyin: 'xīngqī', fr: 'semaine', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 59, hanzi: '点', pinyin: 'diǎn', fr: 'heure (point)', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 60, hanzi: '分钟', pinyin: 'fēnzhōng', fr: 'minute', type: 'noun', tags: ['hsk1', 'temps'] },
  { id: 61, hanzi: '现在', pinyin: 'xiànzài', fr: 'maintenant', type: 'time', tags: ['hsk1', 'temps'] },
  { id: 62, hanzi: '时候', pinyin: 'shíhou', fr: 'moment, quand', type: 'noun', tags: ['hsk1', 'temps'] },

  // Verbes courants
  { id: 63, hanzi: '是', pinyin: 'shì', fr: 'être', type: 'verb', tags: ['hsk1', 'verbe-essentiel'] },
  { id: 64, hanzi: '有', pinyin: 'yǒu', fr: 'avoir, il y a', type: 'verb', tags: ['hsk1', 'verbe-essentiel'] },
  { id: 65, hanzi: '在', pinyin: 'zài', fr: 'être à, en train de', type: 'verb', tags: ['hsk1', 'verbe-essentiel'] },
  { id: 66, hanzi: '叫', pinyin: 'jiào', fr: 's\'appeler, appeler', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 67, hanzi: '看', pinyin: 'kàn', fr: 'regarder, voir, lire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 68, hanzi: '听', pinyin: 'tīng', fr: 'écouter', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 69, hanzi: '说', pinyin: 'shuō', fr: 'parler, dire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 70, hanzi: '说话', pinyin: 'shuōhuà', fr: 'parler', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 71, hanzi: '读', pinyin: 'dú', fr: 'lire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 72, hanzi: '写', pinyin: 'xiě', fr: 'écrire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 73, hanzi: '看见', pinyin: 'kànjiàn', fr: 'voir, apercevoir', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 74, hanzi: '吃', pinyin: 'chī', fr: 'manger', type: 'verb', tags: ['hsk1', 'verbe', 'nourriture'] },
  { id: 75, hanzi: '喝', pinyin: 'hē', fr: 'boire', type: 'verb', tags: ['hsk1', 'verbe', 'nourriture'] },
  { id: 76, hanzi: '睡觉', pinyin: 'shuìjiào', fr: 'dormir', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 77, hanzi: '打电话', pinyin: 'dǎ diànhuà', fr: 'téléphoner', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 78, hanzi: '做', pinyin: 'zuò', fr: 'faire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 79, hanzi: '买', pinyin: 'mǎi', fr: 'acheter', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 80, hanzi: '开', pinyin: 'kāi', fr: 'ouvrir, conduire', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 81, hanzi: '坐', pinyin: 'zuò', fr: 's\'asseoir, prendre (transport)', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 82, hanzi: '住', pinyin: 'zhù', fr: 'habiter', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 83, hanzi: '学习', pinyin: 'xuéxí', fr: 'étudier, apprendre', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 84, hanzi: '工作', pinyin: 'gōngzuò', fr: 'travailler, travail', type: 'verb', tags: ['hsk1', 'verbe', 'profession'] },
  { id: 85, hanzi: '下雨', pinyin: 'xiàyǔ', fr: 'pleuvoir', type: 'verb', tags: ['hsk1', 'verbe', 'meteo'] },
  { id: 86, hanzi: '回', pinyin: 'huí', fr: 'retourner, revenir', type: 'verb', tags: ['hsk1', 'verbe', 'mouvement'] },
  { id: 87, hanzi: '去', pinyin: 'qù', fr: 'aller', type: 'verb', tags: ['hsk1', 'verbe', 'mouvement'] },
  { id: 88, hanzi: '来', pinyin: 'lái', fr: 'venir', type: 'verb', tags: ['hsk1', 'verbe', 'mouvement'] },
  { id: 89, hanzi: '请', pinyin: 'qǐng', fr: 'inviter, s\'il vous plaît', type: 'verb', tags: ['hsk1', 'verbe', 'politesse'] },
  { id: 90, hanzi: '认识', pinyin: 'rènshi', fr: 'connaître (qqn)', type: 'verb', tags: ['hsk1', 'verbe'] },
  { id: 91, hanzi: '爱', pinyin: 'ài', fr: 'aimer (fort)', type: 'verb', tags: ['hsk1', 'verbe', 'sentiment'] },
  { id: 92, hanzi: '喜欢', pinyin: 'xǐhuan', fr: 'aimer, apprécier', type: 'verb', tags: ['hsk1', 'verbe', 'sentiment'] },
  { id: 93, hanzi: '想', pinyin: 'xiǎng', fr: 'penser, vouloir', type: 'verb', tags: ['hsk1', 'verbe-modal'] },
  { id: 94, hanzi: '会', pinyin: 'huì', fr: 'savoir (faire), pouvoir', type: 'verb', tags: ['hsk1', 'verbe-modal'] },
  { id: 95, hanzi: '能', pinyin: 'néng', fr: 'pouvoir (capacité)', type: 'verb', tags: ['hsk1', 'verbe-modal'] },

  // Adjectifs
  { id: 96, hanzi: '好', pinyin: 'hǎo', fr: 'bon, bien', type: 'adj', tags: ['hsk1', 'adjectif'] },
  { id: 97, hanzi: '大', pinyin: 'dà', fr: 'grand', type: 'adj', tags: ['hsk1', 'adjectif', 'taille'] },
  { id: 98, hanzi: '小', pinyin: 'xiǎo', fr: 'petit', type: 'adj', tags: ['hsk1', 'adjectif', 'taille'] },
  { id: 99, hanzi: '多', pinyin: 'duō', fr: 'nombreux, beaucoup', type: 'adj', tags: ['hsk1', 'adjectif', 'quantite'] },
  { id: 100, hanzi: '少', pinyin: 'shǎo', fr: 'peu', type: 'adj', tags: ['hsk1', 'adjectif', 'quantite'] },
  { id: 101, hanzi: '冷', pinyin: 'lěng', fr: 'froid', type: 'adj', tags: ['hsk1', 'adjectif', 'meteo'] },
  { id: 102, hanzi: '热', pinyin: 'rè', fr: 'chaud', type: 'adj', tags: ['hsk1', 'adjectif', 'meteo'] },
  { id: 103, hanzi: '高兴', pinyin: 'gāoxìng', fr: 'content', type: 'adj', tags: ['hsk1', 'adjectif', 'sentiment'] },
  { id: 104, hanzi: '漂亮', pinyin: 'piàoliang', fr: 'beau, joli', type: 'adj', tags: ['hsk1', 'adjectif'] },

  // Adverbes
  { id: 105, hanzi: '不', pinyin: 'bù', fr: 'ne...pas', type: 'adv', tags: ['hsk1', 'adverbe', 'negation'] },
  { id: 106, hanzi: '没', pinyin: 'méi', fr: 'ne...pas (avec 有)', type: 'adv', tags: ['hsk1', 'adverbe', 'negation'] },
  { id: 107, hanzi: '很', pinyin: 'hěn', fr: 'très', type: 'adv', tags: ['hsk1', 'adverbe', 'intensite'] },
  { id: 108, hanzi: '太', pinyin: 'tài', fr: 'trop, très', type: 'adv', tags: ['hsk1', 'adverbe', 'intensite'] },
  { id: 109, hanzi: '都', pinyin: 'dōu', fr: 'tous, tout', type: 'adv', tags: ['hsk1', 'adverbe'] },
  { id: 110, hanzi: '也', pinyin: 'yě', fr: 'aussi', type: 'adv', tags: ['hsk1', 'adverbe'] },

  // Particules
  { id: 111, hanzi: '吗', pinyin: 'ma', fr: 'particule interrogative', type: 'part', tags: ['hsk1', 'particule', 'question'] },
  { id: 112, hanzi: '呢', pinyin: 'ne', fr: 'particule (et toi ?)', type: 'part', tags: ['hsk1', 'particule', 'question'] },
  { id: 113, hanzi: '了', pinyin: 'le', fr: 'particule d\'aspect (accompli)', type: 'part', tags: ['hsk1', 'particule', 'grammaire'] },
  { id: 114, hanzi: '的', pinyin: 'de', fr: 'particule possessive', type: 'part', tags: ['hsk1', 'particule', 'grammaire'] },
  { id: 115, hanzi: '不客气', pinyin: 'bú kèqi', fr: 'de rien, pas de quoi', type: 'intj', tags: ['hsk1', 'politesse'] },

  // Mesures (classificateurs)
  { id: 116, hanzi: '个', pinyin: 'gè', fr: 'mesure générique', type: 'mw', tags: ['hsk1', 'mesure'] },
  { id: 117, hanzi: '岁', pinyin: 'suì', fr: 'an (âge)', type: 'mw', tags: ['hsk1', 'mesure', 'temps'] },
  { id: 118, hanzi: '本', pinyin: 'běn', fr: 'mesure (livres)', type: 'mw', tags: ['hsk1', 'mesure'] },
  { id: 119, hanzi: '些', pinyin: 'xiē', fr: 'quelques, des', type: 'mw', tags: ['hsk1', 'mesure'] },
  { id: 120, hanzi: '块', pinyin: 'kuài', fr: 'morceau, yuan', type: 'mw', tags: ['hsk1', 'mesure', 'argent'] },

  // Direction / position
  { id: 121, hanzi: '上', pinyin: 'shàng', fr: 'sur, dessus', type: 'noun', tags: ['hsk1', 'position'] },
  { id: 122, hanzi: '下', pinyin: 'xià', fr: 'sous, dessous', type: 'noun', tags: ['hsk1', 'position'] },
  { id: 123, hanzi: '前面', pinyin: 'qiánmiàn', fr: 'devant', type: 'noun', tags: ['hsk1', 'position'] },
  { id: 124, hanzi: '后面', pinyin: 'hòumiàn', fr: 'derrière', type: 'noun', tags: ['hsk1', 'position'] },
  { id: 125, hanzi: '里', pinyin: 'lǐ', fr: 'dans, à l\'intérieur', type: 'noun', tags: ['hsk1', 'position'] },

  // Objets / nourriture / vie quotidienne
  { id: 126, hanzi: '书', pinyin: 'shū', fr: 'livre', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 127, hanzi: '电视', pinyin: 'diànshì', fr: 'télévision', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 128, hanzi: '电脑', pinyin: 'diànnǎo', fr: 'ordinateur', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 129, hanzi: '电影', pinyin: 'diànyǐng', fr: 'film', type: 'noun', tags: ['hsk1', 'loisir'] },
  { id: 130, hanzi: '杯子', pinyin: 'bēizi', fr: 'verre, tasse', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 131, hanzi: '桌子', pinyin: 'zhuōzi', fr: 'table', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 132, hanzi: '椅子', pinyin: 'yǐzi', fr: 'chaise', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 133, hanzi: '衣服', pinyin: 'yīfu', fr: 'vêtement', type: 'noun', tags: ['hsk1', 'objet'] },
  { id: 134, hanzi: '钱', pinyin: 'qián', fr: 'argent', type: 'noun', tags: ['hsk1', 'argent'] },
  { id: 135, hanzi: '飞机', pinyin: 'fēijī', fr: 'avion', type: 'noun', tags: ['hsk1', 'transport'] },
  { id: 136, hanzi: '出租车', pinyin: 'chūzūchē', fr: 'taxi', type: 'noun', tags: ['hsk1', 'transport'] },
  { id: 137, hanzi: '米饭', pinyin: 'mǐfàn', fr: 'riz cuit', type: 'noun', tags: ['hsk1', 'nourriture'] },
  { id: 138, hanzi: '水', pinyin: 'shuǐ', fr: 'eau', type: 'noun', tags: ['hsk1', 'nourriture'] },
  { id: 139, hanzi: '茶', pinyin: 'chá', fr: 'thé', type: 'noun', tags: ['hsk1', 'nourriture'] },
  { id: 140, hanzi: '水果', pinyin: 'shuǐguǒ', fr: 'fruit', type: 'noun', tags: ['hsk1', 'nourriture'] },
  { id: 141, hanzi: '苹果', pinyin: 'píngguǒ', fr: 'pomme', type: 'noun', tags: ['hsk1', 'nourriture'] },
  { id: 142, hanzi: '菜', pinyin: 'cài', fr: 'plat, légume', type: 'noun', tags: ['hsk1', 'nourriture'] },

  // Animaux
  { id: 143, hanzi: '狗', pinyin: 'gǒu', fr: 'chien', type: 'noun', tags: ['hsk1', 'animal'] },
  { id: 144, hanzi: '猫', pinyin: 'māo', fr: 'chat', type: 'noun', tags: ['hsk1', 'animal'] },

  // Autres mots essentiels
  { id: 145, hanzi: '名字', pinyin: 'míngzi', fr: 'nom, prénom', type: 'noun', tags: ['hsk1', 'identite'] },
  { id: 146, hanzi: '汉语', pinyin: 'Hànyǔ', fr: 'chinois (langue)', type: 'noun', tags: ['hsk1', 'langue'] },
  { id: 147, hanzi: '字', pinyin: 'zì', fr: 'caractère, mot', type: 'noun', tags: ['hsk1', 'langue'] },
  { id: 148, hanzi: '喂', pinyin: 'wèi', fr: 'allô, eh', type: 'intj', tags: ['hsk1', 'expression'] },
  { id: 149, hanzi: '再见', pinyin: 'zàijiàn', fr: 'au revoir', type: 'intj', tags: ['hsk1', 'politesse'] },
  { id: 150, hanzi: '谢谢', pinyin: 'xièxie', fr: 'merci', type: 'intj', tags: ['hsk1', 'politesse'] },
];


// HSK 2 — 150 mots additionnels (HSK 2010), au-delà du HSK 1
// IDs commencent à 151 pour ne pas collisionner

const HSK2 = [
  // Famille
  { id: 151, hanzi: '哥哥', pinyin: 'gēge', fr: 'grand frère', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 152, hanzi: '姐姐', pinyin: 'jiějie', fr: 'grande sœur', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 153, hanzi: '弟弟', pinyin: 'dìdi', fr: 'petit frère', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 154, hanzi: '妹妹', pinyin: 'mèimei', fr: 'petite sœur', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 155, hanzi: '丈夫', pinyin: 'zhàngfu', fr: 'mari', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 156, hanzi: '妻子', pinyin: 'qīzi', fr: 'épouse', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 157, hanzi: '孩子', pinyin: 'háizi', fr: 'enfant', type: 'noun', tags: ['hsk2', 'famille'] },
  { id: 158, hanzi: '男人', pinyin: 'nánrén', fr: 'homme', type: 'noun', tags: ['hsk2', 'personne'] },
  { id: 159, hanzi: '女人', pinyin: 'nǚrén', fr: 'femme', type: 'noun', tags: ['hsk2', 'personne'] },

  // Pronoms / mots interrogatifs supplémentaires
  { id: 160, hanzi: '它', pinyin: 'tā', fr: 'il/elle (animal/objet)', type: 'pron', tags: ['hsk2', 'personne'] },
  { id: 161, hanzi: '每', pinyin: 'měi', fr: 'chaque', type: 'pron', tags: ['hsk2'] },
  { id: 162, hanzi: '为什么', pinyin: 'wèishénme', fr: 'pourquoi', type: 'pron', tags: ['hsk2', 'question'] },

  // Nombres / ordinaux
  { id: 163, hanzi: '百', pinyin: 'bǎi', fr: 'cent', type: 'num', tags: ['hsk2', 'nombre'] },
  { id: 164, hanzi: '千', pinyin: 'qiān', fr: 'mille', type: 'num', tags: ['hsk2', 'nombre'] },
  { id: 165, hanzi: '两', pinyin: 'liǎng', fr: 'deux (avec mesure)', type: 'num', tags: ['hsk2', 'nombre'] },
  { id: 166, hanzi: '第一', pinyin: 'dì-yī', fr: 'premier', type: 'num', tags: ['hsk2', 'nombre'] },

  // Temps
  { id: 167, hanzi: '早上', pinyin: 'zǎoshang', fr: 'matin tôt', type: 'time', tags: ['hsk2', 'temps'] },
  { id: 168, hanzi: '晚上', pinyin: 'wǎnshang', fr: 'soir', type: 'time', tags: ['hsk2', 'temps'] },
  { id: 169, hanzi: '小时', pinyin: 'xiǎoshí', fr: 'heure (durée)', type: 'noun', tags: ['hsk2', 'temps'] },
  { id: 170, hanzi: '去年', pinyin: 'qùnián', fr: 'l\'année dernière', type: 'time', tags: ['hsk2', 'temps'] },
  { id: 171, hanzi: '以前', pinyin: 'yǐqián', fr: 'avant, autrefois', type: 'time', tags: ['hsk2', 'temps'] },
  { id: 172, hanzi: '一起', pinyin: 'yìqǐ', fr: 'ensemble', type: 'adv', tags: ['hsk2', 'adverbe'] },

  // Lieux
  { id: 173, hanzi: '房间', pinyin: 'fángjiān', fr: 'chambre', type: 'noun', tags: ['hsk2', 'lieu'] },
  { id: 174, hanzi: '教室', pinyin: 'jiàoshì', fr: 'salle de classe', type: 'noun', tags: ['hsk2', 'lieu'] },
  { id: 175, hanzi: '公司', pinyin: 'gōngsī', fr: 'entreprise', type: 'noun', tags: ['hsk2', 'lieu'] },
  { id: 176, hanzi: '机场', pinyin: 'jīchǎng', fr: 'aéroport', type: 'noun', tags: ['hsk2', 'lieu', 'transport'] },
  { id: 177, hanzi: '路', pinyin: 'lù', fr: 'route, chemin', type: 'noun', tags: ['hsk2', 'lieu'] },
  { id: 178, hanzi: '外', pinyin: 'wài', fr: 'extérieur, dehors', type: 'noun', tags: ['hsk2', 'position'] },
  { id: 179, hanzi: '旁边', pinyin: 'pángbiān', fr: 'à côté de', type: 'noun', tags: ['hsk2', 'position'] },
  { id: 180, hanzi: '左边', pinyin: 'zuǒbian', fr: 'à gauche', type: 'noun', tags: ['hsk2', 'position'] },
  { id: 181, hanzi: '右边', pinyin: 'yòubian', fr: 'à droite', type: 'noun', tags: ['hsk2', 'position'] },

  // Verbes courants
  { id: 182, hanzi: '问', pinyin: 'wèn', fr: 'demander, questionner', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 183, hanzi: '回答', pinyin: 'huídá', fr: 'répondre', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 184, hanzi: '告诉', pinyin: 'gàosu', fr: 'dire à, informer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 185, hanzi: '让', pinyin: 'ràng', fr: 'laisser, faire faire', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 186, hanzi: '帮助', pinyin: 'bāngzhù', fr: 'aider', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 187, hanzi: '介绍', pinyin: 'jièshào', fr: 'présenter', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 188, hanzi: '准备', pinyin: 'zhǔnbèi', fr: 'préparer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 189, hanzi: '开始', pinyin: 'kāishǐ', fr: 'commencer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 190, hanzi: '完', pinyin: 'wán', fr: 'finir, terminé', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 191, hanzi: '考试', pinyin: 'kǎoshì', fr: 'examen, passer un examen', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 192, hanzi: '懂', pinyin: 'dǒng', fr: 'comprendre', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 193, hanzi: '知道', pinyin: 'zhīdào', fr: 'savoir, connaître', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 194, hanzi: '觉得', pinyin: 'juéde', fr: 'penser, trouver', type: 'verb', tags: ['hsk2', 'verbe', 'sentiment'] },
  { id: 195, hanzi: '希望', pinyin: 'xīwàng', fr: 'espérer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 196, hanzi: '欢迎', pinyin: 'huānyíng', fr: 'accueillir, bienvenue', type: 'verb', tags: ['hsk2', 'verbe', 'politesse'] },
  { id: 197, hanzi: '送', pinyin: 'sòng', fr: 'envoyer, offrir, accompagner', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 198, hanzi: '给', pinyin: 'gěi', fr: 'donner, à', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 199, hanzi: '找', pinyin: 'zhǎo', fr: 'chercher', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 200, hanzi: '到', pinyin: 'dào', fr: 'arriver, atteindre', type: 'verb', tags: ['hsk2', 'verbe', 'mouvement'] },
  { id: 201, hanzi: '出', pinyin: 'chū', fr: 'sortir', type: 'verb', tags: ['hsk2', 'verbe', 'mouvement'] },
  { id: 202, hanzi: '进', pinyin: 'jìn', fr: 'entrer', type: 'verb', tags: ['hsk2', 'verbe', 'mouvement'] },
  { id: 203, hanzi: '走', pinyin: 'zǒu', fr: 'marcher, partir', type: 'verb', tags: ['hsk2', 'verbe', 'mouvement'] },
  { id: 204, hanzi: '跑步', pinyin: 'pǎobù', fr: 'courir', type: 'verb', tags: ['hsk2', 'verbe', 'sport'] },
  { id: 205, hanzi: '运动', pinyin: 'yùndòng', fr: 'faire du sport, sport', type: 'verb', tags: ['hsk2', 'sport'] },
  { id: 206, hanzi: '游泳', pinyin: 'yóuyǒng', fr: 'nager, natation', type: 'verb', tags: ['hsk2', 'verbe', 'sport'] },
  { id: 207, hanzi: '踢足球', pinyin: 'tī zúqiú', fr: 'jouer au football', type: 'verb', tags: ['hsk2', 'verbe', 'sport'] },
  { id: 208, hanzi: '打篮球', pinyin: 'dǎ lánqiú', fr: 'jouer au basket', type: 'verb', tags: ['hsk2', 'verbe', 'sport'] },
  { id: 209, hanzi: '唱歌', pinyin: 'chànggē', fr: 'chanter', type: 'verb', tags: ['hsk2', 'verbe', 'loisir'] },
  { id: 210, hanzi: '跳舞', pinyin: 'tiàowǔ', fr: 'danser', type: 'verb', tags: ['hsk2', 'verbe', 'loisir'] },
  { id: 211, hanzi: '旅游', pinyin: 'lǚyóu', fr: 'voyager', type: 'verb', tags: ['hsk2', 'verbe', 'loisir'] },
  { id: 212, hanzi: '玩', pinyin: 'wán', fr: 'jouer, s\'amuser', type: 'verb', tags: ['hsk2', 'verbe', 'loisir'] },
  { id: 213, hanzi: '休息', pinyin: 'xiūxi', fr: 'se reposer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 214, hanzi: '起床', pinyin: 'qǐchuáng', fr: 'se lever', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 215, hanzi: '洗', pinyin: 'xǐ', fr: 'laver', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 216, hanzi: '生病', pinyin: 'shēngbìng', fr: 'tomber malade', type: 'verb', tags: ['hsk2', 'verbe', 'sante'] },
  { id: 217, hanzi: '穿', pinyin: 'chuān', fr: 'porter (vêtement)', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 218, hanzi: '笑', pinyin: 'xiào', fr: 'rire, sourire', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 219, hanzi: '哭', pinyin: 'kū', fr: 'pleurer', type: 'verb', tags: ['hsk2', 'verbe'] },
  { id: 220, hanzi: '可以', pinyin: 'kěyǐ', fr: 'pouvoir (permission)', type: 'verb', tags: ['hsk2', 'verbe-modal'] },
  { id: 221, hanzi: '要', pinyin: 'yào', fr: 'vouloir, devoir', type: 'verb', tags: ['hsk2', 'verbe-modal'] },
  { id: 222, hanzi: '应该', pinyin: 'yīnggāi', fr: 'devoir (obligation)', type: 'verb', tags: ['hsk2', 'verbe-modal'] },

  // Adjectifs
  { id: 223, hanzi: '高', pinyin: 'gāo', fr: 'haut, grand (taille)', type: 'adj', tags: ['hsk2', 'adjectif', 'taille'] },
  { id: 224, hanzi: '矮', pinyin: 'ǎi', fr: 'petit (taille), bas', type: 'adj', tags: ['hsk2', 'adjectif', 'taille'] },
  { id: 225, hanzi: '长', pinyin: 'cháng', fr: 'long', type: 'adj', tags: ['hsk2', 'adjectif', 'taille'] },
  { id: 226, hanzi: '短', pinyin: 'duǎn', fr: 'court', type: 'adj', tags: ['hsk2', 'adjectif', 'taille'] },
  { id: 227, hanzi: '快', pinyin: 'kuài', fr: 'rapide', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 228, hanzi: '慢', pinyin: 'màn', fr: 'lent', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 229, hanzi: '早', pinyin: 'zǎo', fr: 'tôt', type: 'adj', tags: ['hsk2', 'adjectif', 'temps'] },
  { id: 230, hanzi: '晚', pinyin: 'wǎn', fr: 'tard', type: 'adj', tags: ['hsk2', 'adjectif', 'temps'] },
  { id: 231, hanzi: '新', pinyin: 'xīn', fr: 'nouveau', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 232, hanzi: '旧', pinyin: 'jiù', fr: 'vieux (objet), ancien', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 233, hanzi: '远', pinyin: 'yuǎn', fr: 'loin', type: 'adj', tags: ['hsk2', 'adjectif', 'distance'] },
  { id: 234, hanzi: '近', pinyin: 'jìn', fr: 'proche', type: 'adj', tags: ['hsk2', 'adjectif', 'distance'] },
  { id: 235, hanzi: '贵', pinyin: 'guì', fr: 'cher (prix)', type: 'adj', tags: ['hsk2', 'adjectif', 'argent'] },
  { id: 236, hanzi: '便宜', pinyin: 'piányi', fr: 'pas cher', type: 'adj', tags: ['hsk2', 'adjectif', 'argent'] },
  { id: 237, hanzi: '好吃', pinyin: 'hǎochī', fr: 'délicieux', type: 'adj', tags: ['hsk2', 'adjectif', 'nourriture'] },
  { id: 238, hanzi: '忙', pinyin: 'máng', fr: 'occupé', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 239, hanzi: '累', pinyin: 'lèi', fr: 'fatigué', type: 'adj', tags: ['hsk2', 'adjectif', 'sentiment'] },
  { id: 240, hanzi: '错', pinyin: 'cuò', fr: 'faux, erreur', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 241, hanzi: '对', pinyin: 'duì', fr: 'juste, correct', type: 'adj', tags: ['hsk2', 'adjectif'] },
  { id: 242, hanzi: '白', pinyin: 'bái', fr: 'blanc', type: 'adj', tags: ['hsk2', 'adjectif', 'couleur'] },
  { id: 243, hanzi: '黑', pinyin: 'hēi', fr: 'noir', type: 'adj', tags: ['hsk2', 'adjectif', 'couleur'] },
  { id: 244, hanzi: '红', pinyin: 'hóng', fr: 'rouge', type: 'adj', tags: ['hsk2', 'adjectif', 'couleur'] },
  { id: 245, hanzi: '阴', pinyin: 'yīn', fr: 'nuageux, sombre', type: 'adj', tags: ['hsk2', 'adjectif', 'meteo'] },
  { id: 246, hanzi: '晴', pinyin: 'qíng', fr: 'ensoleillé', type: 'adj', tags: ['hsk2', 'adjectif', 'meteo'] },

  // Adverbes
  { id: 247, hanzi: '非常', pinyin: 'fēicháng', fr: 'extrêmement', type: 'adv', tags: ['hsk2', 'adverbe', 'intensite'] },
  { id: 248, hanzi: '真', pinyin: 'zhēn', fr: 'vraiment', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 249, hanzi: '最', pinyin: 'zuì', fr: 'le plus, super', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 250, hanzi: '已经', pinyin: 'yǐjīng', fr: 'déjà', type: 'adv', tags: ['hsk2', 'adverbe', 'temps'] },
  { id: 251, hanzi: '正在', pinyin: 'zhèngzài', fr: 'en train de', type: 'adv', tags: ['hsk2', 'adverbe', 'aspect'] },
  { id: 252, hanzi: '就', pinyin: 'jiù', fr: 'précisément, alors', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 253, hanzi: '还', pinyin: 'hái', fr: 'encore, toujours', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 254, hanzi: '一下', pinyin: 'yíxià', fr: 'un peu, brièvement', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 255, hanzi: '别', pinyin: 'bié', fr: 'ne pas (impératif)', type: 'adv', tags: ['hsk2', 'adverbe', 'negation'] },

  // Particules / connecteurs
  { id: 256, hanzi: '吧', pinyin: 'ba', fr: 'particule (suggestion)', type: 'part', tags: ['hsk2', 'particule'] },
  { id: 257, hanzi: '过', pinyin: 'guo', fr: 'particule (avoir déjà)', type: 'part', tags: ['hsk2', 'particule', 'aspect'] },
  { id: 258, hanzi: '得', pinyin: 'de', fr: 'particule complément (degré)', type: 'part', tags: ['hsk2', 'particule', 'grammaire'] },
  { id: 259, hanzi: '从', pinyin: 'cóng', fr: 'depuis, à partir de', type: 'prep', tags: ['hsk2', 'preposition'] },
  { id: 260, hanzi: '向', pinyin: 'xiàng', fr: 'vers, en direction de', type: 'prep', tags: ['hsk2', 'preposition'] },
  { id: 261, hanzi: '离', pinyin: 'lí', fr: 'loin de, depuis', type: 'prep', tags: ['hsk2', 'preposition'] },
  { id: 262, hanzi: '比', pinyin: 'bǐ', fr: 'par rapport à (comparaison)', type: 'prep', tags: ['hsk2', 'preposition'] },
  { id: 263, hanzi: '为', pinyin: 'wèi', fr: 'pour, à cause de', type: 'prep', tags: ['hsk2', 'preposition'] },
  { id: 264, hanzi: '因为', pinyin: 'yīnwèi', fr: 'parce que', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 265, hanzi: '所以', pinyin: 'suǒyǐ', fr: 'donc, c\'est pourquoi', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 266, hanzi: '但是', pinyin: 'dànshì', fr: 'mais', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 267, hanzi: '虽然', pinyin: 'suīrán', fr: 'bien que', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 268, hanzi: '或者', pinyin: 'huòzhě', fr: 'ou (déclaratif)', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 269, hanzi: '还是', pinyin: 'háishi', fr: 'ou (interrogatif)', type: 'conj', tags: ['hsk2', 'connecteur'] },
  { id: 270, hanzi: '和', pinyin: 'hé', fr: 'et, avec', type: 'conj', tags: ['hsk2', 'connecteur'] },

  // Mesures
  { id: 271, hanzi: '次', pinyin: 'cì', fr: 'fois, occurrence', type: 'mw', tags: ['hsk2', 'mesure'] },
  { id: 272, hanzi: '件', pinyin: 'jiàn', fr: 'mesure (vêtement, affaire)', type: 'mw', tags: ['hsk2', 'mesure'] },
  { id: 273, hanzi: '张', pinyin: 'zhāng', fr: 'mesure (papier, lit)', type: 'mw', tags: ['hsk2', 'mesure'] },
  { id: 274, hanzi: '只', pinyin: 'zhī', fr: 'mesure (animal)', type: 'mw', tags: ['hsk2', 'mesure'] },
  { id: 275, hanzi: '门', pinyin: 'mén', fr: 'porte ; mesure (cours)', type: 'noun', tags: ['hsk2', 'mesure', 'objet'] },

  // Vie quotidienne / objets
  { id: 276, hanzi: '面条', pinyin: 'miàntiáo', fr: 'nouilles', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 277, hanzi: '牛奶', pinyin: 'niúnǎi', fr: 'lait', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 278, hanzi: '咖啡', pinyin: 'kāfēi', fr: 'café', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 279, hanzi: '鸡蛋', pinyin: 'jīdàn', fr: 'œuf', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 280, hanzi: '鱼', pinyin: 'yú', fr: 'poisson', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 281, hanzi: '羊肉', pinyin: 'yángròu', fr: 'mouton (viande)', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 282, hanzi: '西瓜', pinyin: 'xīguā', fr: 'pastèque', type: 'noun', tags: ['hsk2', 'nourriture'] },
  { id: 283, hanzi: '报纸', pinyin: 'bàozhǐ', fr: 'journal', type: 'noun', tags: ['hsk2', 'objet'] },
  { id: 284, hanzi: '手表', pinyin: 'shǒubiǎo', fr: 'montre', type: 'noun', tags: ['hsk2', 'objet'] },
  { id: 285, hanzi: '手机', pinyin: 'shǒujī', fr: 'téléphone portable', type: 'noun', tags: ['hsk2', 'objet'] },
  { id: 286, hanzi: '票', pinyin: 'piào', fr: 'billet, ticket', type: 'noun', tags: ['hsk2', 'objet'] },
  { id: 287, hanzi: '颜色', pinyin: 'yánsè', fr: 'couleur', type: 'noun', tags: ['hsk2', 'concept'] },
  { id: 288, hanzi: '问题', pinyin: 'wèntí', fr: 'question, problème', type: 'noun', tags: ['hsk2', 'concept'] },
  { id: 289, hanzi: '事情', pinyin: 'shìqing', fr: 'affaire, chose', type: 'noun', tags: ['hsk2', 'concept'] },
  { id: 290, hanzi: '题', pinyin: 'tí', fr: 'sujet, exercice', type: 'noun', tags: ['hsk2', 'concept'] },
  { id: 291, hanzi: '生日', pinyin: 'shēngrì', fr: 'anniversaire', type: 'noun', tags: ['hsk2', 'evenement'] },
  { id: 292, hanzi: '雪', pinyin: 'xuě', fr: 'neige', type: 'noun', tags: ['hsk2', 'meteo'] },

  // Langue / éducation
  { id: 293, hanzi: '英语', pinyin: 'Yīngyǔ', fr: 'anglais (langue)', type: 'noun', tags: ['hsk2', 'langue'] },
  { id: 294, hanzi: '课', pinyin: 'kè', fr: 'cours, leçon', type: 'noun', tags: ['hsk2', 'education'] },
  { id: 295, hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', fr: 'bus', type: 'noun', tags: ['hsk2', 'transport'] },

  // Identité
  { id: 296, hanzi: '姓', pinyin: 'xìng', fr: 'nom de famille', type: 'noun', tags: ['hsk2', 'identite'] },

  // Vocabulaire utile
  { id: 297, hanzi: '可能', pinyin: 'kěnéng', fr: 'peut-être, possible', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 298, hanzi: '一定', pinyin: 'yídìng', fr: 'certainement', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 299, hanzi: '当然', pinyin: 'dāngrán', fr: 'bien sûr', type: 'adv', tags: ['hsk2', 'adverbe'] },
  { id: 300, hanzi: '又', pinyin: 'yòu', fr: 'encore, de nouveau', type: 'adv', tags: ['hsk2', 'adverbe'] },
];


// HSK 3 — 300 mots additionnels (HSK 2010), au-delà du HSK 1+2
// IDs commencent à 301

const HSK3 = [
  // === Personnes / relations ===
  { id: 301, hanzi: '阿姨', pinyin: 'āyí', fr: 'tante (maternelle), madame', type: 'noun', tags: ['hsk3', 'famille'] },
  { id: 302, hanzi: '叔叔', pinyin: 'shūshu', fr: 'oncle, monsieur', type: 'noun', tags: ['hsk3', 'famille'] },
  { id: 303, hanzi: '爷爷', pinyin: 'yéye', fr: 'grand-père (paternel)', type: 'noun', tags: ['hsk3', 'famille'] },
  { id: 304, hanzi: '奶奶', pinyin: 'nǎinai', fr: 'grand-mère (paternelle)', type: 'noun', tags: ['hsk3', 'famille'] },
  { id: 305, hanzi: '校长', pinyin: 'xiàozhǎng', fr: 'directeur d\'école', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 306, hanzi: '经理', pinyin: 'jīnglǐ', fr: 'manager, directeur', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 307, hanzi: '司机', pinyin: 'sījī', fr: 'chauffeur', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 308, hanzi: '邻居', pinyin: 'línjū', fr: 'voisin', type: 'noun', tags: ['hsk3', 'personne'] },
  { id: 309, hanzi: '客人', pinyin: 'kèrén', fr: 'invité, client', type: 'noun', tags: ['hsk3', 'personne'] },

  // === Pronoms / démonstratifs ===
  { id: 310, hanzi: '自己', pinyin: 'zìjǐ', fr: 'soi-même', type: 'pron', tags: ['hsk3'] },
  { id: 311, hanzi: '其他', pinyin: 'qítā', fr: 'autre, les autres', type: 'pron', tags: ['hsk3'] },
  { id: 312, hanzi: '别人', pinyin: 'biérén', fr: 'autrui, les autres gens', type: 'pron', tags: ['hsk3', 'personne'] },
  { id: 313, hanzi: '大家', pinyin: 'dàjiā', fr: 'tout le monde', type: 'pron', tags: ['hsk3', 'personne'] },

  // === Lieux ===
  { id: 314, hanzi: '城市', pinyin: 'chéngshì', fr: 'ville', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 315, hanzi: '国家', pinyin: 'guójiā', fr: 'pays', type: 'noun', tags: ['hsk3', 'lieu', 'pays'] },
  { id: 316, hanzi: '世界', pinyin: 'shìjiè', fr: 'monde', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 317, hanzi: '地方', pinyin: 'dìfāng', fr: 'endroit, lieu', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 318, hanzi: '附近', pinyin: 'fùjìn', fr: 'environs, proximité', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 319, hanzi: '中间', pinyin: 'zhōngjiān', fr: 'milieu, centre', type: 'noun', tags: ['hsk3', 'position'] },
  { id: 320, hanzi: '北方', pinyin: 'běifāng', fr: 'nord', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 321, hanzi: '南', pinyin: 'nán', fr: 'sud', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 322, hanzi: '东', pinyin: 'dōng', fr: 'est', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 323, hanzi: '西', pinyin: 'xī', fr: 'ouest', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 324, hanzi: '银行', pinyin: 'yínháng', fr: 'banque', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 325, hanzi: '图书馆', pinyin: 'túshūguǎn', fr: 'bibliothèque', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 326, hanzi: '宾馆', pinyin: 'bīnguǎn', fr: 'hôtel', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 327, hanzi: '超市', pinyin: 'chāoshì', fr: 'supermarché', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 328, hanzi: '公园', pinyin: 'gōngyuán', fr: 'parc', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 329, hanzi: '洗手间', pinyin: 'xǐshǒujiān', fr: 'toilettes', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 330, hanzi: '厨房', pinyin: 'chúfáng', fr: 'cuisine (pièce)', type: 'noun', tags: ['hsk3', 'lieu'] },

  // === Temps ===
  { id: 331, hanzi: '一会儿', pinyin: 'yíhuìr', fr: 'un instant, un moment', type: 'time', tags: ['hsk3', 'temps'] },
  { id: 332, hanzi: '半', pinyin: 'bàn', fr: 'moitié, demi', type: 'num', tags: ['hsk3', 'nombre'] },
  { id: 333, hanzi: '刚才', pinyin: 'gāngcái', fr: 'à l\'instant', type: 'time', tags: ['hsk3', 'temps'] },
  { id: 334, hanzi: '后来', pinyin: 'hòulái', fr: 'plus tard, ensuite', type: 'time', tags: ['hsk3', 'temps'] },
  { id: 335, hanzi: '以后', pinyin: 'yǐhòu', fr: 'après, plus tard', type: 'time', tags: ['hsk3', 'temps'] },
  { id: 336, hanzi: '最近', pinyin: 'zuìjìn', fr: 'récemment', type: 'time', tags: ['hsk3', 'temps'] },
  { id: 337, hanzi: '春', pinyin: 'chūn', fr: 'printemps', type: 'noun', tags: ['hsk3', 'temps', 'saison'] },
  { id: 338, hanzi: '夏', pinyin: 'xià', fr: 'été', type: 'noun', tags: ['hsk3', 'temps', 'saison'] },
  { id: 339, hanzi: '秋', pinyin: 'qiū', fr: 'automne', type: 'noun', tags: ['hsk3', 'temps', 'saison'] },
  { id: 340, hanzi: '冬', pinyin: 'dōng', fr: 'hiver', type: 'noun', tags: ['hsk3', 'temps', 'saison'] },
  { id: 341, hanzi: '季节', pinyin: 'jìjié', fr: 'saison', type: 'noun', tags: ['hsk3', 'temps'] },
  { id: 342, hanzi: '月亮', pinyin: 'yuèliang', fr: 'lune', type: 'noun', tags: ['hsk3', 'nature'] },
  { id: 343, hanzi: '太阳', pinyin: 'tàiyáng', fr: 'soleil', type: 'noun', tags: ['hsk3', 'nature'] },

  // === Verbes courants ===
  { id: 344, hanzi: '相信', pinyin: 'xiāngxìn', fr: 'croire', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 345, hanzi: '明白', pinyin: 'míngbai', fr: 'comprendre clairement', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 346, hanzi: '记得', pinyin: 'jìde', fr: 'se souvenir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 347, hanzi: '忘记', pinyin: 'wàngjì', fr: 'oublier', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 348, hanzi: '同意', pinyin: 'tóngyì', fr: 'être d\'accord', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 349, hanzi: '决定', pinyin: 'juédìng', fr: 'décider', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 350, hanzi: '注意', pinyin: 'zhùyì', fr: 'faire attention', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 351, hanzi: '小心', pinyin: 'xiǎoxīn', fr: 'faire attention, prudence', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 352, hanzi: '感冒', pinyin: 'gǎnmào', fr: 'attraper un rhume', type: 'verb', tags: ['hsk3', 'sante'] },
  { id: 353, hanzi: '发烧', pinyin: 'fāshāo', fr: 'avoir de la fièvre', type: 'verb', tags: ['hsk3', 'sante'] },
  { id: 354, hanzi: '检查', pinyin: 'jiǎnchá', fr: 'examiner, vérifier', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 355, hanzi: '锻炼', pinyin: 'duànliàn', fr: 's\'entraîner, exercer', type: 'verb', tags: ['hsk3', 'sport'] },
  { id: 356, hanzi: '搬', pinyin: 'bān', fr: 'déménager, déplacer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 357, hanzi: '搬家', pinyin: 'bānjiā', fr: 'déménager (de maison)', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 358, hanzi: '清楚', pinyin: 'qīngchu', fr: 'clair, net', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 359, hanzi: '解决', pinyin: 'jiějué', fr: 'résoudre', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 360, hanzi: '影响', pinyin: 'yǐngxiǎng', fr: 'influencer, influence', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 361, hanzi: '关心', pinyin: 'guānxīn', fr: 'se soucier de', type: 'verb', tags: ['hsk3', 'verbe', 'sentiment'] },
  { id: 362, hanzi: '害怕', pinyin: 'hàipà', fr: 'avoir peur', type: 'verb', tags: ['hsk3', 'verbe', 'sentiment'] },
  { id: 363, hanzi: '担心', pinyin: 'dānxīn', fr: 's\'inquiéter', type: 'verb', tags: ['hsk3', 'verbe', 'sentiment'] },
  { id: 364, hanzi: '生气', pinyin: 'shēngqì', fr: 'se fâcher', type: 'verb', tags: ['hsk3', 'verbe', 'sentiment'] },
  { id: 365, hanzi: '满意', pinyin: 'mǎnyì', fr: 'satisfait', type: 'adj', tags: ['hsk3', 'adjectif', 'sentiment'] },
  { id: 366, hanzi: '难过', pinyin: 'nánguò', fr: 'triste', type: 'adj', tags: ['hsk3', 'adjectif', 'sentiment'] },
  { id: 367, hanzi: '舒服', pinyin: 'shūfu', fr: 'à l\'aise, confortable', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 368, hanzi: '愿意', pinyin: 'yuànyì', fr: 'vouloir bien, accepter', type: 'verb', tags: ['hsk3', 'verbe-modal'] },
  { id: 369, hanzi: '必须', pinyin: 'bìxū', fr: 'devoir absolument', type: 'verb', tags: ['hsk3', 'verbe-modal'] },
  { id: 370, hanzi: '需要', pinyin: 'xūyào', fr: 'avoir besoin de', type: 'verb', tags: ['hsk3', 'verbe-modal'] },
  { id: 372, hanzi: '能够', pinyin: 'nénggòu', fr: 'être capable de', type: 'verb', tags: ['hsk3', 'verbe-modal'] },
  { id: 373, hanzi: '试', pinyin: 'shì', fr: 'essayer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 374, hanzi: '练习', pinyin: 'liànxí', fr: 's\'exercer, pratiquer', type: 'verb', tags: ['hsk3', 'verbe', 'education'] },
  { id: 375, hanzi: '复习', pinyin: 'fùxí', fr: 'réviser', type: 'verb', tags: ['hsk3', 'verbe', 'education'] },
  { id: 376, hanzi: '教', pinyin: 'jiāo', fr: 'enseigner', type: 'verb', tags: ['hsk3', 'verbe', 'education'] },
  { id: 377, hanzi: '念', pinyin: 'niàn', fr: 'lire à voix haute, étudier', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 378, hanzi: '画', pinyin: 'huà', fr: 'dessiner, peinture', type: 'verb', tags: ['hsk3', 'verbe', 'loisir'] },
  { id: 379, hanzi: '聊天', pinyin: 'liáotiān', fr: 'discuter, bavarder', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 381, hanzi: '使用', pinyin: 'shǐyòng', fr: 'utiliser', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 382, hanzi: '选择', pinyin: 'xuǎnzé', fr: 'choisir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 383, hanzi: '换', pinyin: 'huàn', fr: 'changer, échanger', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 384, hanzi: '提高', pinyin: 'tígāo', fr: 'améliorer, élever', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 385, hanzi: '完成', pinyin: 'wánchéng', fr: 'achever, terminer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 386, hanzi: '结束', pinyin: 'jiéshù', fr: 'finir, terminer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 387, hanzi: '出现', pinyin: 'chūxiàn', fr: 'apparaître', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 388, hanzi: '发生', pinyin: 'fāshēng', fr: 'se produire, arriver', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 389, hanzi: '遇到', pinyin: 'yùdào', fr: 'rencontrer (par hasard)', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 390, hanzi: '见面', pinyin: 'jiànmiàn', fr: 'se rencontrer, se voir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 391, hanzi: '迟到', pinyin: 'chídào', fr: 'arriver en retard', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 392, hanzi: '离开', pinyin: 'líkāi', fr: 'partir, quitter', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 393, hanzi: '出去', pinyin: 'chūqù', fr: 'sortir', type: 'verb', tags: ['hsk3', 'verbe', 'mouvement'] },
  { id: 394, hanzi: '回家', pinyin: 'huíjiā', fr: 'rentrer chez soi', type: 'verb', tags: ['hsk3', 'verbe', 'mouvement'] },
  { id: 395, hanzi: '骑', pinyin: 'qí', fr: 'enfourcher (vélo, cheval)', type: 'verb', tags: ['hsk3', 'verbe', 'transport'] },
  { id: 396, hanzi: '爬山', pinyin: 'páshān', fr: 'faire de la randonnée', type: 'verb', tags: ['hsk3', 'verbe', 'sport'] },
  { id: 397, hanzi: '刷牙', pinyin: 'shuāyá', fr: 'se brosser les dents', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 398, hanzi: '洗澡', pinyin: 'xǐzǎo', fr: 'se laver, se doucher', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 399, hanzi: '打扫', pinyin: 'dǎsǎo', fr: 'nettoyer, balayer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 400, hanzi: '照顾', pinyin: 'zhàogù', fr: 'prendre soin de', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 401, hanzi: '关', pinyin: 'guān', fr: 'fermer, éteindre', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 402, hanzi: '拿', pinyin: 'ná', fr: 'prendre, tenir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 403, hanzi: '放', pinyin: 'fàng', fr: 'poser, mettre, lâcher', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 404, hanzi: '带', pinyin: 'dài', fr: 'apporter, emmener', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 405, hanzi: '接', pinyin: 'jiē', fr: 'recevoir, attraper, accueillir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 406, hanzi: '寄', pinyin: 'jì', fr: 'envoyer (par la poste)', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 408, hanzi: '花', pinyin: 'huā', fr: 'dépenser ; fleur', type: 'verb', tags: ['hsk3', 'verbe', 'argent'] },
  { id: 409, hanzi: '付钱', pinyin: 'fùqián', fr: 'payer', type: 'verb', tags: ['hsk3', 'verbe', 'argent'] },
  { id: 410, hanzi: '借', pinyin: 'jiè', fr: 'emprunter, prêter', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 412, hanzi: '比较', pinyin: 'bǐjiào', fr: 'comparer, relativement', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 413, hanzi: '关于', pinyin: 'guānyú', fr: 'à propos de, concernant', type: 'prep', tags: ['hsk3', 'preposition'] },
  { id: 414, hanzi: '根据', pinyin: 'gēnjù', fr: 'selon, d\'après', type: 'prep', tags: ['hsk3', 'preposition'] },
  { id: 415, hanzi: '除了', pinyin: 'chúle', fr: 'sauf, à part', type: 'prep', tags: ['hsk3', 'preposition'] },
  { id: 416, hanzi: '把', pinyin: 'bǎ', fr: 'particule (objet → action)', type: 'prep', tags: ['hsk3', 'grammaire'] },
  { id: 417, hanzi: '被', pinyin: 'bèi', fr: 'particule passive', type: 'prep', tags: ['hsk3', 'grammaire'] },
  { id: 418, hanzi: '跟', pinyin: 'gēn', fr: 'avec, suivre', type: 'prep', tags: ['hsk3', 'preposition'] },

  // === Adjectifs ===
  { id: 419, hanzi: '难', pinyin: 'nán', fr: 'difficile', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 420, hanzi: '容易', pinyin: 'róngyì', fr: 'facile', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 421, hanzi: '简单', pinyin: 'jiǎndān', fr: 'simple', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 422, hanzi: '重要', pinyin: 'zhòngyào', fr: 'important', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 423, hanzi: '聪明', pinyin: 'cōngmíng', fr: 'intelligent', type: 'adj', tags: ['hsk3', 'adjectif', 'caractere'] },
  { id: 424, hanzi: '认真', pinyin: 'rènzhēn', fr: 'sérieux, consciencieux', type: 'adj', tags: ['hsk3', 'adjectif', 'caractere'] },
  { id: 425, hanzi: '努力', pinyin: 'nǔlì', fr: 'efforcer, travailleur', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 426, hanzi: '老', pinyin: 'lǎo', fr: 'vieux (personne)', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 427, hanzi: '年轻', pinyin: 'niánqīng', fr: 'jeune', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 428, hanzi: '健康', pinyin: 'jiànkāng', fr: 'en bonne santé, santé', type: 'adj', tags: ['hsk3', 'adjectif', 'sante'] },
  { id: 429, hanzi: '安静', pinyin: 'ānjìng', fr: 'tranquille, calme', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 430, hanzi: '热情', pinyin: 'rèqíng', fr: 'chaleureux, passionné', type: 'adj', tags: ['hsk3', 'adjectif', 'caractere'] },
  { id: 431, hanzi: '热闹', pinyin: 'rènao', fr: 'animé, bruyant', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 432, hanzi: '干净', pinyin: 'gānjìng', fr: 'propre', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 433, hanzi: '奇怪', pinyin: 'qíguài', fr: 'étrange, bizarre', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 434, hanzi: '有名', pinyin: 'yǒumíng', fr: 'célèbre', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 435, hanzi: '有意思', pinyin: 'yǒuyìsi', fr: 'intéressant', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 436, hanzi: '可爱', pinyin: 'kě\'ài', fr: 'mignon', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 437, hanzi: '甜', pinyin: 'tián', fr: 'sucré', type: 'adj', tags: ['hsk3', 'adjectif', 'gout'] },
  { id: 438, hanzi: '渴', pinyin: 'kě', fr: 'assoiffé', type: 'adj', tags: ['hsk3', 'adjectif', 'sensation'] },
  { id: 439, hanzi: '饿', pinyin: 'è', fr: 'avoir faim', type: 'adj', tags: ['hsk3', 'adjectif', 'sensation'] },
  { id: 440, hanzi: '饱', pinyin: 'bǎo', fr: 'rassasié', type: 'adj', tags: ['hsk3', 'adjectif', 'sensation'] },
  { id: 441, hanzi: '蓝', pinyin: 'lán', fr: 'bleu', type: 'adj', tags: ['hsk3', 'couleur'] },
  { id: 442, hanzi: '绿', pinyin: 'lǜ', fr: 'vert', type: 'adj', tags: ['hsk3', 'couleur'] },
  { id: 443, hanzi: '黄', pinyin: 'huáng', fr: 'jaune', type: 'adj', tags: ['hsk3', 'couleur'] },

  // === Adverbes / connecteurs ===
  { id: 444, hanzi: '一直', pinyin: 'yìzhí', fr: 'tout droit, sans cesse', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 445, hanzi: '一般', pinyin: 'yìbān', fr: 'en général, ordinaire', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 446, hanzi: '终于', pinyin: 'zhōngyú', fr: 'enfin, finalement', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 447, hanzi: '突然', pinyin: 'tūrán', fr: 'soudainement', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 449, hanzi: '马上', pinyin: 'mǎshàng', fr: 'tout de suite', type: 'adv', tags: ['hsk3', 'adverbe', 'temps'] },
  { id: 450, hanzi: '总是', pinyin: 'zǒngshì', fr: 'toujours', type: 'adv', tags: ['hsk3', 'adverbe', 'frequence'] },
  { id: 451, hanzi: '经常', pinyin: 'jīngcháng', fr: 'souvent', type: 'adv', tags: ['hsk3', 'adverbe', 'frequence'] },
  { id: 452, hanzi: '有时候', pinyin: 'yǒu shíhou', fr: 'parfois', type: 'adv', tags: ['hsk3', 'adverbe', 'frequence'] },
  { id: 453, hanzi: '几乎', pinyin: 'jīhū', fr: 'presque', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 455, hanzi: '只有', pinyin: 'zhǐyǒu', fr: 'seulement si', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 456, hanzi: '才', pinyin: 'cái', fr: 'seulement, alors seulement', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 457, hanzi: '刚', pinyin: 'gāng', fr: 'à peine, juste', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 458, hanzi: '其实', pinyin: 'qíshí', fr: 'en fait, en réalité', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 459, hanzi: '特别', pinyin: 'tèbié', fr: 'particulièrement', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 460, hanzi: '更', pinyin: 'gèng', fr: 'plus, encore plus', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 461, hanzi: '多么', pinyin: 'duōme', fr: 'tellement, comme', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 463, hanzi: '如果', pinyin: 'rúguǒ', fr: 'si (condition)', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 464, hanzi: '要是', pinyin: 'yàoshi', fr: 'si (condition)', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 465, hanzi: '虽然...但是', pinyin: 'suīrán...dànshì', fr: 'bien que...mais', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 466, hanzi: '一边', pinyin: 'yìbiān', fr: 'd\'un côté, en même temps', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 467, hanzi: '又...又', pinyin: 'yòu...yòu', fr: 'à la fois...et', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 468, hanzi: '一...就', pinyin: 'yī...jiù', fr: 'dès que...alors', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 469, hanzi: '然后', pinyin: 'ránhòu', fr: 'ensuite, puis', type: 'conj', tags: ['hsk3', 'connecteur'] },
  { id: 470, hanzi: '再', pinyin: 'zài', fr: 'encore, à nouveau', type: 'adv', tags: ['hsk3', 'adverbe'] },

  // === Mesures / quantité ===
  { id: 471, hanzi: '位', pinyin: 'wèi', fr: 'mesure (personne polie)', type: 'mw', tags: ['hsk3', 'mesure'] },
  { id: 472, hanzi: '层', pinyin: 'céng', fr: 'mesure (étage, couche)', type: 'mw', tags: ['hsk3', 'mesure'] },
  { id: 473, hanzi: '段', pinyin: 'duàn', fr: 'mesure (segment, période)', type: 'mw', tags: ['hsk3', 'mesure'] },
  { id: 474, hanzi: '元', pinyin: 'yuán', fr: 'yuan (monnaie)', type: 'mw', tags: ['hsk3', 'argent'] },
  { id: 475, hanzi: '角', pinyin: 'jiǎo', fr: 'jiao (1/10 yuan)', type: 'mw', tags: ['hsk3', 'argent'] },
  { id: 476, hanzi: '一点儿', pinyin: 'yìdiǎnr', fr: 'un peu', type: 'mw', tags: ['hsk3', 'quantite'] },

  // === Vie quotidienne / objets / nourriture ===
  { id: 477, hanzi: '面包', pinyin: 'miànbāo', fr: 'pain', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 478, hanzi: '蛋糕', pinyin: 'dàngāo', fr: 'gâteau', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 479, hanzi: '香蕉', pinyin: 'xiāngjiāo', fr: 'banane', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 480, hanzi: '饮料', pinyin: 'yǐnliào', fr: 'boisson', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 481, hanzi: '啤酒', pinyin: 'píjiǔ', fr: 'bière', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 482, hanzi: '葡萄', pinyin: 'pútáo', fr: 'raisin', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 483, hanzi: '糖', pinyin: 'táng', fr: 'sucre, bonbon', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 484, hanzi: '果汁', pinyin: 'guǒzhī', fr: 'jus de fruit', type: 'noun', tags: ['hsk3', 'nourriture'] },
  { id: 485, hanzi: '帽子', pinyin: 'màozi', fr: 'chapeau', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 486, hanzi: '裙子', pinyin: 'qúnzi', fr: 'jupe', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 487, hanzi: '裤子', pinyin: 'kùzi', fr: 'pantalon', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 488, hanzi: '衬衫', pinyin: 'chènshān', fr: 'chemise', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 489, hanzi: '皮鞋', pinyin: 'píxié', fr: 'chaussures en cuir', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 490, hanzi: '行李箱', pinyin: 'xínglǐxiāng', fr: 'valise', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 491, hanzi: '冰箱', pinyin: 'bīngxiāng', fr: 'réfrigérateur', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 492, hanzi: '空调', pinyin: 'kōngtiáo', fr: 'climatisation', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 493, hanzi: '电梯', pinyin: 'diàntī', fr: 'ascenseur', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 494, hanzi: '灯', pinyin: 'dēng', fr: 'lampe, lumière', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 495, hanzi: '地图', pinyin: 'dìtú', fr: 'carte (géographique)', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 496, hanzi: '照片', pinyin: 'zhàopiàn', fr: 'photo', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 497, hanzi: '相机', pinyin: 'xiàngjī', fr: 'appareil photo', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 498, hanzi: '邮件', pinyin: 'yóujiàn', fr: 'mail, courrier', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 499, hanzi: '词典', pinyin: 'cídiǎn', fr: 'dictionnaire', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 500, hanzi: '故事', pinyin: 'gùshi', fr: 'histoire, récit', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 501, hanzi: '新闻', pinyin: 'xīnwén', fr: 'nouvelles, actualités', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 502, hanzi: '音乐', pinyin: 'yīnyuè', fr: 'musique', type: 'noun', tags: ['hsk3', 'loisir'] },
  { id: 503, hanzi: '节目', pinyin: 'jiémù', fr: 'programme, émission', type: 'noun', tags: ['hsk3', 'loisir'] },
  { id: 504, hanzi: '体育', pinyin: 'tǐyù', fr: 'sport, éducation physique', type: 'noun', tags: ['hsk3', 'sport'] },
  { id: 505, hanzi: '比赛', pinyin: 'bǐsài', fr: 'compétition, match', type: 'noun', tags: ['hsk3', 'sport'] },
  { id: 506, hanzi: '会议', pinyin: 'huìyì', fr: 'réunion', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 507, hanzi: '办公室', pinyin: 'bàngōngshì', fr: 'bureau (lieu)', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 508, hanzi: '电子邮件', pinyin: 'diànzǐ yóujiàn', fr: 'e-mail', type: 'noun', tags: ['hsk3', 'objet'] },

  // === Animaux / nature ===
  { id: 509, hanzi: '鸟', pinyin: 'niǎo', fr: 'oiseau', type: 'noun', tags: ['hsk3', 'animal'] },
  { id: 510, hanzi: '马', pinyin: 'mǎ', fr: 'cheval', type: 'noun', tags: ['hsk3', 'animal'] },
  { id: 511, hanzi: '熊猫', pinyin: 'xióngmāo', fr: 'panda', type: 'noun', tags: ['hsk3', 'animal'] },
  { id: 512, hanzi: '草', pinyin: 'cǎo', fr: 'herbe', type: 'noun', tags: ['hsk3', 'nature'] },
  { id: 513, hanzi: '树', pinyin: 'shù', fr: 'arbre', type: 'noun', tags: ['hsk3', 'nature'] },
  { id: 515, hanzi: '河', pinyin: 'hé', fr: 'rivière, fleuve', type: 'noun', tags: ['hsk3', 'nature'] },
  { id: 516, hanzi: '山', pinyin: 'shān', fr: 'montagne', type: 'noun', tags: ['hsk3', 'nature'] },

  // === Concepts / abstraits ===
  { id: 517, hanzi: '意思', pinyin: 'yìsi', fr: 'sens, signification', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 518, hanzi: '办法', pinyin: 'bànfǎ', fr: 'méthode, solution', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 519, hanzi: '机会', pinyin: 'jīhuì', fr: 'occasion, opportunité', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 521, hanzi: '兴趣', pinyin: 'xìngqù', fr: 'intérêt', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 522, hanzi: '爱好', pinyin: 'àihào', fr: 'hobby, passion', type: 'noun', tags: ['hsk3', 'loisir'] },
  { id: 523, hanzi: '梦', pinyin: 'mèng', fr: 'rêve', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 524, hanzi: '礼物', pinyin: 'lǐwù', fr: 'cadeau', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 525, hanzi: '礼貌', pinyin: 'lǐmào', fr: 'politesse', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 526, hanzi: '习惯', pinyin: 'xíguàn', fr: 'habitude, s\'habituer', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 527, hanzi: '关系', pinyin: 'guānxi', fr: 'relation', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 528, hanzi: '环境', pinyin: 'huánjìng', fr: 'environnement', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 529, hanzi: '文化', pinyin: 'wénhuà', fr: 'culture', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 530, hanzi: '历史', pinyin: 'lìshǐ', fr: 'histoire (discipline)', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 531, hanzi: '水平', pinyin: 'shuǐpíng', fr: 'niveau', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 532, hanzi: '成绩', pinyin: 'chéngjì', fr: 'note, résultat', type: 'noun', tags: ['hsk3', 'education'] },
  { id: 533, hanzi: '年级', pinyin: 'niánjí', fr: 'classe, niveau scolaire', type: 'noun', tags: ['hsk3', 'education'] },
  { id: 534, hanzi: '校园', pinyin: 'xiàoyuán', fr: 'campus', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 535, hanzi: '黑板', pinyin: 'hēibǎn', fr: 'tableau noir', type: 'noun', tags: ['hsk3', 'education'] },
  { id: 536, hanzi: '铅笔', pinyin: 'qiānbǐ', fr: 'crayon', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 537, hanzi: '盘子', pinyin: 'pánzi', fr: 'assiette', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 538, hanzi: '碗', pinyin: 'wǎn', fr: 'bol', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 539, hanzi: '筷子', pinyin: 'kuàizi', fr: 'baguettes (à manger)', type: 'noun', tags: ['hsk3', 'objet'] },
  { id: 540, hanzi: '勺子', pinyin: 'sháozi', fr: 'cuillère', type: 'noun', tags: ['hsk3', 'objet'] },

  // === Corps / santé ===
  { id: 542, hanzi: '身体', pinyin: 'shēntǐ', fr: 'corps, santé', type: 'noun', tags: ['hsk3', 'corps', 'sante'] },
  { id: 543, hanzi: '脸', pinyin: 'liǎn', fr: 'visage', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 544, hanzi: '眼睛', pinyin: 'yǎnjing', fr: 'yeux', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 545, hanzi: '耳朵', pinyin: 'ěrduo', fr: 'oreille', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 546, hanzi: '鼻子', pinyin: 'bízi', fr: 'nez', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 547, hanzi: '嘴', pinyin: 'zuǐ', fr: 'bouche', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 548, hanzi: '头发', pinyin: 'tóufa', fr: 'cheveux', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 549, hanzi: '手', pinyin: 'shǒu', fr: 'main', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 550, hanzi: '脚', pinyin: 'jiǎo', fr: 'pied', type: 'noun', tags: ['hsk3', 'corps'] },
  { id: 551, hanzi: '药', pinyin: 'yào', fr: 'médicament', type: 'noun', tags: ['hsk3', 'sante'] },

  // === Travail / argent ===
  { id: 552, hanzi: '工资', pinyin: 'gōngzī', fr: 'salaire', type: 'noun', tags: ['hsk3', 'argent', 'profession'] },
  { id: 553, hanzi: '工程师', pinyin: 'gōngchéngshī', fr: 'ingénieur', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 554, hanzi: '护士', pinyin: 'hùshì', fr: 'infirmier/ière', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 555, hanzi: '服务员', pinyin: 'fúwùyuán', fr: 'serveur/euse', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 556, hanzi: '警察', pinyin: 'jǐngchá', fr: 'policier', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 557, hanzi: '律师', pinyin: 'lǜshī', fr: 'avocat', type: 'noun', tags: ['hsk3', 'profession'] },

  // === Verbes commerciaux / actions ===
  { id: 558, hanzi: '卖', pinyin: 'mài', fr: 'vendre', type: 'verb', tags: ['hsk3', 'verbe', 'argent'] },
  { id: 559, hanzi: '送给', pinyin: 'sònggěi', fr: 'offrir à', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 561, hanzi: '提供', pinyin: 'tígōng', fr: 'fournir, offrir', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 562, hanzi: '改变', pinyin: 'gǎibiàn', fr: 'changer, modifier', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 563, hanzi: '发展', pinyin: 'fāzhǎn', fr: 'se développer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 564, hanzi: '增加', pinyin: 'zēngjiā', fr: 'augmenter', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 565, hanzi: '减少', pinyin: 'jiǎnshǎo', fr: 'diminuer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 566, hanzi: '认为', pinyin: 'rènwéi', fr: 'estimer, considérer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 567, hanzi: '感到', pinyin: 'gǎndào', fr: 'ressentir', type: 'verb', tags: ['hsk3', 'verbe', 'sentiment'] },
  { id: 568, hanzi: '表示', pinyin: 'biǎoshì', fr: 'exprimer, indiquer', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 569, hanzi: '感谢', pinyin: 'gǎnxiè', fr: 'remercier', type: 'verb', tags: ['hsk3', 'verbe', 'politesse'] },
  { id: 570, hanzi: '道歉', pinyin: 'dàoqiàn', fr: 's\'excuser', type: 'verb', tags: ['hsk3', 'verbe', 'politesse'] },
  { id: 571, hanzi: '原谅', pinyin: 'yuánliàng', fr: 'pardonner', type: 'verb', tags: ['hsk3', 'verbe'] },
  { id: 572, hanzi: '帮忙', pinyin: 'bāngmáng', fr: 'donner un coup de main', type: 'verb', tags: ['hsk3', 'verbe'] },

  // === Expressions / interjections ===
  { id: 573, hanzi: '请问', pinyin: 'qǐngwèn', fr: 'puis-je vous demander', type: 'verb', tags: ['hsk3', 'politesse'] },
  { id: 574, hanzi: '没关系', pinyin: 'méi guānxi', fr: 'pas grave', type: 'intj', tags: ['hsk3', 'politesse'] },
  { id: 575, hanzi: '不好意思', pinyin: 'bù hǎoyìsi', fr: 'désolé, gêné', type: 'intj', tags: ['hsk3', 'politesse'] },
  { id: 576, hanzi: '对不起', pinyin: 'duìbuqǐ', fr: 'pardon, excusez-moi', type: 'intj', tags: ['hsk3', 'politesse'] },

  // === Quelques compléments thématiques ===
  { id: 578, hanzi: '主要', pinyin: 'zhǔyào', fr: 'principal', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 579, hanzi: '一样', pinyin: 'yíyàng', fr: 'identique, pareil', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 580, hanzi: '不同', pinyin: 'bùtóng', fr: 'différent', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 581, hanzi: '差不多', pinyin: 'chàbuduō', fr: 'à peu près', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 583, hanzi: '差', pinyin: 'chà', fr: 'manquer, mauvais', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 584, hanzi: '安全', pinyin: 'ānquán', fr: 'sécurité, sûr', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 585, hanzi: '危险', pinyin: 'wēixiǎn', fr: 'danger, dangereux', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 586, hanzi: '便', pinyin: 'biàn', fr: 'pratique, alors', type: 'adv', tags: ['hsk3', 'adverbe'] },
  { id: 588, hanzi: '可怕', pinyin: 'kěpà', fr: 'effrayant', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 589, hanzi: '坏', pinyin: 'huài', fr: 'mauvais, abîmé', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 590, hanzi: '甜的', pinyin: 'tián de', fr: 'sucré', type: 'adj', tags: ['hsk3', 'adjectif'] },
  { id: 591, hanzi: '街道', pinyin: 'jiēdào', fr: 'rue', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 593, hanzi: '中文', pinyin: 'Zhōngwén', fr: 'chinois (écrit, langue)', type: 'noun', tags: ['hsk3', 'langue'] },
  { id: 594, hanzi: '同事', pinyin: 'tóngshì', fr: 'collègue', type: 'noun', tags: ['hsk3', 'personne'] },
  { id: 595, hanzi: '记者', pinyin: 'jìzhě', fr: 'journaliste', type: 'noun', tags: ['hsk3', 'profession'] },
  { id: 596, hanzi: '邮局', pinyin: 'yóujú', fr: 'poste, bureau de poste', type: 'noun', tags: ['hsk3', 'lieu'] },
  { id: 597, hanzi: '空气', pinyin: 'kōngqì', fr: 'air', type: 'noun', tags: ['hsk3', 'nature'] },
  { id: 598, hanzi: '声音', pinyin: 'shēngyīn', fr: 'son, voix', type: 'noun', tags: ['hsk3', 'concept'] },
  { id: 599, hanzi: '兴趣班', pinyin: 'xìngqùbān', fr: 'cours de loisir', type: 'noun', tags: ['hsk3', 'loisir'] },
  { id: 600, hanzi: '愿望', pinyin: 'yuànwàng', fr: 'souhait', type: 'noun', tags: ['hsk3', 'concept'] },
];


// Structures grammaticales HSK 1+2+3
// Chaque pattern : { id, level, name, pattern, fr, example, used_words }
// "pattern" utilise des placeholders : {S}=sujet, {V}=verbe, {O}=objet, {ADJ}=adjectif, {ADV}=adverbe, {N}=nom, {LIEU}, {TEMPS}

const STRUCTURES = [
  // ============ HSK 1 ============
  {
    id: 'S001', level: 1, name: 'Affirmation simple avec 是',
    pattern: '{S} 是 {N}', fr: '{S} est {N}',
    example: { zh: '我是学生。', pinyin: 'Wǒ shì xuéshēng.', fr: 'Je suis étudiant.' },
    used_words: ['是']
  },
  {
    id: 'S002', level: 1, name: 'Négation avec 不',
    pattern: '{S} 不 {V} {O}', fr: '{S} ne {V} pas {O}',
    example: { zh: '我不喝茶。', pinyin: 'Wǒ bù hē chá.', fr: 'Je ne bois pas de thé.' },
    used_words: ['不']
  },
  {
    id: 'S003', level: 1, name: 'Question avec 吗',
    pattern: '{S} {V} {O} 吗?', fr: 'Est-ce que {S} {V} {O} ?',
    example: { zh: '你是老师吗？', pinyin: 'Nǐ shì lǎoshī ma?', fr: 'Es-tu professeur ?' },
    used_words: ['吗']
  },
  {
    id: 'S004', level: 1, name: 'Question avec 什么',
    pattern: '{S} {V} 什么?', fr: 'Que {V} {S} ?',
    example: { zh: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', fr: 'Comment t\'appelles-tu ?' },
    used_words: ['什么', '叫', '名字']
  },
  {
    id: 'S005', level: 1, name: 'Possessif avec 的',
    pattern: '{S1} 的 {N}', fr: 'le {N} de {S1}',
    example: { zh: '我的朋友', pinyin: 'wǒ de péngyǒu', fr: 'mon ami' },
    used_words: ['的']
  },
  {
    id: 'S006', level: 1, name: 'Existence avec 有',
    pattern: '{S} 有 {N}', fr: '{S} a {N}',
    example: { zh: '我有一个哥哥。', pinyin: 'Wǒ yǒu yí gè gēge.', fr: 'J\'ai un grand frère.' },
    used_words: ['有', '个']
  },
  {
    id: 'S007', level: 1, name: 'Localisation avec 在',
    pattern: '{S} 在 {LIEU}', fr: '{S} est à {LIEU}',
    example: { zh: '我在学校。', pinyin: 'Wǒ zài xuéxiào.', fr: 'Je suis à l\'école.' },
    used_words: ['在']
  },
  {
    id: 'S008', level: 1, name: 'Adjectif prédicatif avec 很',
    pattern: '{S} 很 {ADJ}', fr: '{S} est (très) {ADJ}',
    example: { zh: '今天很冷。', pinyin: 'Jīntiān hěn lěng.', fr: 'Il fait froid aujourd\'hui.' },
    used_words: ['很']
  },
  {
    id: 'S009', level: 1, name: 'Mesure avec classificateur',
    pattern: '{NUM} {MW} {N}', fr: '{NUM} {N}',
    example: { zh: '三个朋友', pinyin: 'sān gè péngyǒu', fr: 'trois amis' },
    used_words: ['个']
  },
  {
    id: 'S010', level: 1, name: 'Aspect accompli avec 了',
    pattern: '{S} {V} 了 {O}', fr: '{S} a {V} {O}',
    example: { zh: '我吃了。', pinyin: 'Wǒ chī le.', fr: 'J\'ai mangé.' },
    used_words: ['了']
  },
  {
    id: 'S011', level: 1, name: 'Verbe modal avec 想',
    pattern: '{S} 想 {V} {O}', fr: '{S} veut {V} {O}',
    example: { zh: '我想去中国。', pinyin: 'Wǒ xiǎng qù Zhōngguó.', fr: 'Je veux aller en Chine.' },
    used_words: ['想']
  },
  {
    id: 'S012', level: 1, name: 'Capacité avec 会',
    pattern: '{S} 会 {V}', fr: '{S} sait {V}',
    example: { zh: '我会说汉语。', pinyin: 'Wǒ huì shuō Hànyǔ.', fr: 'Je sais parler chinois.' },
    used_words: ['会', '说']
  },
  {
    id: 'S013', level: 1, name: 'Question avec 几',
    pattern: '{S} 有 几 {MW} {N}?', fr: 'Combien de {N} a {S} ?',
    example: { zh: '你有几个孩子？', pinyin: 'Nǐ yǒu jǐ gè háizi?', fr: 'Combien d\'enfants as-tu ?' },
    used_words: ['几']
  },
  {
    id: 'S014', level: 1, name: 'Question avec 多少',
    pattern: '{N} 多少 钱?', fr: 'Combien coûte {N} ?',
    example: { zh: '这个多少钱？', pinyin: 'Zhè ge duōshǎo qián?', fr: 'Combien ça coûte ?' },
    used_words: ['多少', '钱']
  },
  {
    id: 'S015', level: 1, name: '"Aussi" avec 也',
    pattern: '{S} 也 {V}', fr: '{S} aussi {V}',
    example: { zh: '我也喜欢。', pinyin: 'Wǒ yě xǐhuan.', fr: 'Moi aussi j\'aime.' },
    used_words: ['也']
  },
  {
    id: 'S016', level: 1, name: '"Tous" avec 都',
    pattern: '{S} 都 {V}', fr: '{S} tous {V}',
    example: { zh: '我们都是学生。', pinyin: 'Wǒmen dōu shì xuéshēng.', fr: 'Nous sommes tous étudiants.' },
    used_words: ['都']
  },
  {
    id: 'S017', level: 1, name: 'Date',
    pattern: '{NUM} 年 {NUM} 月 {NUM} 号', fr: 'le {NUM}/{NUM}/{NUM}',
    example: { zh: '二零二五年五月八号', pinyin: 'èr líng èr wǔ nián wǔ yuè bā hào', fr: 'le 8 mai 2025' },
    used_words: ['年', '月', '号']
  },
  {
    id: 'S018', level: 1, name: 'Heure',
    pattern: '{NUM} 点 {NUM} 分', fr: 'à {NUM}h{NUM}',
    example: { zh: '现在三点。', pinyin: 'Xiànzài sān diǎn.', fr: 'Il est trois heures.' },
    used_words: ['点', '分钟', '现在']
  },

  // ============ HSK 2 ============
  {
    id: 'S101', level: 2, name: 'Comparaison avec 比',
    pattern: '{A} 比 {B} {ADJ}', fr: '{A} est plus {ADJ} que {B}',
    example: { zh: '我比他高。', pinyin: 'Wǒ bǐ tā gāo.', fr: 'Je suis plus grand que lui.' },
    used_words: ['比']
  },
  {
    id: 'S102', level: 2, name: 'Action en cours avec 正在',
    pattern: '{S} 正在 {V} {O}', fr: '{S} est en train de {V}',
    example: { zh: '我正在学习。', pinyin: 'Wǒ zhèngzài xuéxí.', fr: 'Je suis en train d\'étudier.' },
    used_words: ['正在']
  },
  {
    id: 'S103', level: 2, name: 'Expérience avec 过',
    pattern: '{S} {V} 过 {O}', fr: '{S} a déjà {V} {O}',
    example: { zh: '我去过北京。', pinyin: 'Wǒ qù guo Běijīng.', fr: 'Je suis déjà allé à Pékin.' },
    used_words: ['过', '去']
  },
  {
    id: 'S104', level: 2, name: 'Suggestion avec 吧',
    pattern: '{S} {V} {O} 吧', fr: '{S} {V} {O}, allez',
    example: { zh: '我们走吧。', pinyin: 'Wǒmen zǒu ba.', fr: 'Allons-y.' },
    used_words: ['吧', '走']
  },
  {
    id: 'S105', level: 2, name: 'Cause-conséquence',
    pattern: '因为 {C}, 所以 {E}', fr: 'parce que {C}, donc {E}',
    example: { zh: '因为下雨，所以我不去。', pinyin: 'Yīnwèi xiàyǔ, suǒyǐ wǒ bú qù.', fr: 'Parce qu\'il pleut, je n\'y vais pas.' },
    used_words: ['因为', '所以']
  },
  {
    id: 'S106', level: 2, name: 'Concession avec 但是',
    pattern: '{P1}, 但是 {P2}', fr: '{P1}, mais {P2}',
    example: { zh: '我累，但是很高兴。', pinyin: 'Wǒ lèi, dànshì hěn gāoxìng.', fr: 'Je suis fatigué, mais content.' },
    used_words: ['但是']
  },
  {
    id: 'S107', level: 2, name: 'Distance avec 离',
    pattern: '{A} 离 {B} 远/近', fr: '{A} est loin/proche de {B}',
    example: { zh: '学校离家很近。', pinyin: 'Xuéxiào lí jiā hěn jìn.', fr: 'L\'école est près de la maison.' },
    used_words: ['离', '远', '近']
  },
  {
    id: 'S108', level: 2, name: 'Direction avec 从...到',
    pattern: '从 {A} 到 {B}', fr: 'de {A} à {B}',
    example: { zh: '从家到学校。', pinyin: 'Cóng jiā dào xuéxiào.', fr: 'De la maison à l\'école.' },
    used_words: ['从', '到']
  },
  {
    id: 'S109', level: 2, name: 'Possibilité avec 可以',
    pattern: '{S} 可以 {V} 吗?', fr: 'Est-ce que {S} peut {V} ?',
    example: { zh: '我可以进来吗？', pinyin: 'Wǒ kěyǐ jìnlái ma?', fr: 'Puis-je entrer ?' },
    used_words: ['可以']
  },
  {
    id: 'S110', level: 2, name: 'Devoir avec 应该',
    pattern: '{S} 应该 {V}', fr: '{S} devrait {V}',
    example: { zh: '你应该休息。', pinyin: 'Nǐ yīnggāi xiūxi.', fr: 'Tu devrais te reposer.' },
    used_words: ['应该']
  },
  {
    id: 'S111', level: 2, name: 'Question alternative avec 还是',
    pattern: '{S} {V1} 还是 {V2}?', fr: '{S} {V1} ou {V2} ?',
    example: { zh: '你喝茶还是喝咖啡？', pinyin: 'Nǐ hē chá háishi hē kāfēi?', fr: 'Tu bois du thé ou du café ?' },
    used_words: ['还是']
  },
  {
    id: 'S112', level: 2, name: 'Coordination avec 和',
    pattern: '{A} 和 {B}', fr: '{A} et {B}',
    example: { zh: '我和我的朋友', pinyin: 'wǒ hé wǒ de péngyǒu', fr: 'mon ami et moi' },
    used_words: ['和']
  },
  {
    id: 'S113', level: 2, name: 'Déjà accompli avec 已经',
    pattern: '{S} 已经 {V} 了', fr: '{S} a déjà {V}',
    example: { zh: '我已经吃了。', pinyin: 'Wǒ yǐjīng chī le.', fr: 'J\'ai déjà mangé.' },
    used_words: ['已经', '了']
  },
  {
    id: 'S114', level: 2, name: 'Complément de degré avec 得',
    pattern: '{S} {V} 得 {ADJ}', fr: '{S} {V} {ADJ}ment',
    example: { zh: '他说得很好。', pinyin: 'Tā shuō de hěn hǎo.', fr: 'Il parle (très) bien.' },
    used_words: ['得']
  },
  {
    id: 'S115', level: 2, name: 'Pour qui/quoi avec 为',
    pattern: '{S} 为 {N} {V}', fr: '{S} {V} pour {N}',
    example: { zh: '我为你做。', pinyin: 'Wǒ wèi nǐ zuò.', fr: 'Je le fais pour toi.' },
    used_words: ['为']
  },

  // ============ HSK 3 ============
  {
    id: 'S201', level: 3, name: 'Construction passive avec 被',
    pattern: '{S} 被 {Agent} {V} 了', fr: '{S} a été {V} par {Agent}',
    example: { zh: '我的书被他拿走了。', pinyin: 'Wǒ de shū bèi tā ná zǒu le.', fr: 'Mon livre a été pris par lui.' },
    used_words: ['被']
  },
  {
    id: 'S202', level: 3, name: 'Construction avec 把',
    pattern: '{S} 把 {O} {V} 了', fr: '{S} a {V} {O} (objet déplacé)',
    example: { zh: '我把书放在桌子上。', pinyin: 'Wǒ bǎ shū fàng zài zhuōzi shàng.', fr: 'J\'ai posé le livre sur la table.' },
    used_words: ['把', '放']
  },
  {
    id: 'S203', level: 3, name: 'Conditionnelle avec 如果',
    pattern: '如果 {C}, 就 {E}', fr: 'si {C}, alors {E}',
    example: { zh: '如果下雨，就别出去。', pinyin: 'Rúguǒ xiàyǔ, jiù bié chūqù.', fr: 'S\'il pleut, ne sors pas.' },
    used_words: ['如果', '就']
  },
  {
    id: 'S204', level: 3, name: 'Concession avec 虽然...但是',
    pattern: '虽然 {P1}, 但是 {P2}', fr: 'bien que {P1}, {P2}',
    example: { zh: '虽然累，但是很开心。', pinyin: 'Suīrán lèi, dànshì hěn kāixīn.', fr: 'Bien que fatigué, je suis content.' },
    used_words: ['虽然', '但是']
  },
  {
    id: 'S205', level: 3, name: 'Exclusion avec 除了...都',
    pattern: '除了 {N}, {S} 都 {V}', fr: 'à part {N}, {S} tous {V}',
    example: { zh: '除了他，我们都去。', pinyin: 'Chúle tā, wǒmen dōu qù.', fr: 'À part lui, nous y allons tous.' },
    used_words: ['除了', '都']
  },
  {
    id: 'S206', level: 3, name: 'Comparaison avec 比较',
    pattern: '{S} 比较 {ADJ}', fr: '{S} est relativement {ADJ}',
    example: { zh: '今天比较冷。', pinyin: 'Jīntiān bǐjiào lěng.', fr: 'Aujourd\'hui il fait plutôt froid.' },
    used_words: ['比较']
  },
  {
    id: 'S207', level: 3, name: 'Simultanéité avec 一边...一边',
    pattern: '{S} 一边 {V1} 一边 {V2}', fr: '{S} {V1} en même temps que {V2}',
    example: { zh: '他一边吃饭一边看电视。', pinyin: 'Tā yìbiān chīfàn yìbiān kàn diànshì.', fr: 'Il mange en regardant la télé.' },
    used_words: ['一边']
  },
  {
    id: 'S208', level: 3, name: 'Dès que avec 一...就',
    pattern: '{S} 一 {V1} 就 {V2}', fr: 'dès que {S} {V1}, il {V2}',
    example: { zh: '我一回家就吃饭。', pinyin: 'Wǒ yī huíjiā jiù chīfàn.', fr: 'Dès que je rentre, je mange.' },
    used_words: ['一...就']
  },
  {
    id: 'S209', level: 3, name: 'Encore plus avec 更',
    pattern: '{A} 比 {B} 更 {ADJ}', fr: '{A} est encore plus {ADJ} que {B}',
    example: { zh: '他比我更聪明。', pinyin: 'Tā bǐ wǒ gèng cōngmíng.', fr: 'Il est encore plus intelligent que moi.' },
    used_words: ['比', '更']
  },
  {
    id: 'S210', level: 3, name: 'Identité avec 一样',
    pattern: '{A} 跟 {B} 一样 {ADJ}', fr: '{A} est aussi {ADJ} que {B}',
    example: { zh: '我跟他一样高。', pinyin: 'Wǒ gēn tā yíyàng gāo.', fr: 'Je suis aussi grand que lui.' },
    used_words: ['跟', '一样']
  },
  {
    id: 'S211', level: 3, name: 'Différence avec 不同',
    pattern: '{A} 跟 {B} 不同', fr: '{A} est différent de {B}',
    example: { zh: '中国跟法国不同。', pinyin: 'Zhōngguó gēn Fǎguó bùtóng.', fr: 'La Chine est différente de la France.' },
    used_words: ['跟', '不同']
  },
  {
    id: 'S212', level: 3, name: 'Action soudaine avec 突然',
    pattern: '突然 {S} {V}', fr: 'soudainement, {S} {V}',
    example: { zh: '突然下雨了。', pinyin: 'Tūrán xiàyǔ le.', fr: 'Il s\'est mis à pleuvoir soudainement.' },
    used_words: ['突然']
  },
  {
    id: 'S213', level: 3, name: 'Enfin avec 终于',
    pattern: '{S} 终于 {V} 了', fr: '{S} a enfin {V}',
    example: { zh: '我终于到了。', pinyin: 'Wǒ zhōngyú dào le.', fr: 'Je suis enfin arrivé.' },
    used_words: ['终于', '到']
  },
  {
    id: 'S214', level: 3, name: 'Fréquence avec 每',
    pattern: '每 {TEMPS} {S} {V}', fr: 'chaque {TEMPS}, {S} {V}',
    example: { zh: '每天我学习汉语。', pinyin: 'Měi tiān wǒ xuéxí Hànyǔ.', fr: 'Chaque jour j\'étudie le chinois.' },
    used_words: ['每']
  },
  {
    id: 'S215', level: 3, name: 'Pendant combien de temps',
    pattern: '{S} {V} 了 {TEMPS}', fr: '{S} a {V} pendant {TEMPS}',
    example: { zh: '我学了三年汉语。', pinyin: 'Wǒ xué le sān nián Hànyǔ.', fr: 'J\'apprends le chinois depuis 3 ans.' },
    used_words: ['了']
  },
  {
    id: 'S216', level: 3, name: 'A propos de avec 关于',
    pattern: '关于 {N}', fr: 'à propos de {N}',
    example: { zh: '关于这个问题', pinyin: 'guānyú zhè ge wèntí', fr: 'à propos de cette question' },
    used_words: ['关于', '问题']
  },
  {
    id: 'S217', level: 3, name: 'Selon avec 根据',
    pattern: '根据 {N}, {P}', fr: "d'après {N}, {P}",
    example: { zh: '根据老师，这个很重要。', pinyin: 'Gēnjù lǎoshī, zhè ge hěn zhòngyào.', fr: 'D\'après le prof, c\'est important.' },
    used_words: ['根据', '重要']
  },
  {
    id: 'S218', level: 3, name: 'Augmentation avec 越来越',
    pattern: '{S} 越来越 {ADJ}', fr: '{S} devient de plus en plus {ADJ}',
    example: { zh: '天气越来越冷。', pinyin: 'Tiānqì yuè lái yuè lěng.', fr: 'Il fait de plus en plus froid.' },
    used_words: ['越来越']
  },
  {
    id: 'S219', level: 3, name: 'Probabilité avec 可能',
    pattern: '{S} 可能 {V}', fr: '{S} {V} peut-être',
    example: { zh: '他可能不来了。', pinyin: 'Tā kěnéng bù lái le.', fr: 'Il ne viendra peut-être pas.' },
    used_words: ['可能']
  },
  {
    id: 'S220', level: 3, name: 'Quelques avec 一些',
    pattern: '{S} 有 一些 {N}', fr: '{S} a quelques {N}',
    example: { zh: '我有一些问题。', pinyin: 'Wǒ yǒu yìxiē wèntí.', fr: 'J\'ai quelques questions.' },
    used_words: ['些', '问题']
  },
];



// Export consolidé
const HSK_VOCAB = [...HSK1, ...HSK2, ...HSK3];
const HSK_STRUCTURES = STRUCTURES;
