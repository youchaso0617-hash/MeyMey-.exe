document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step');
    const nextBtns = document.querySelectorAll('.btn-next');
    const prevBtns = document.querySelectorAll('.btn-prev');
    const progressFill = document.querySelector('.progress-fill');
    const generateBtn = document.getElementById('generate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const body = document.body;

    let currentStep = 1;
    const formData = { category: '', language: '', vibe: '' };

    const updateStep = (direction) => {
        steps[currentStep - 1].classList.remove('active');
        currentStep += direction;
        steps[currentStep - 1].classList.add('active');
        progressFill.style.width = `${(currentStep / 4) * 100}%`;
    };

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep === 1) formData.category = document.getElementById('input-category').value || '何か';
            if (currentStep === 2) formData.language = document.getElementById('input-language').value || 'ファンタジー';
            updateStep(1);
        });
    });

    prevBtns.forEach(btn => { btn.addEventListener('click', () => updateStep(-1)); });

    const dictionary = {
        vibes: {
            holy: {
                german: [{w: 'Heilig', m: '神聖', r: 'ハイリヒ'}, {w: 'Licht', m: '光', r: 'リヒト'}, {w: 'Engel', m: '天使', r: 'エンゲル'}],
                latin: [{w: 'Sanct', m: '聖なる', r: 'サンクト'}, {w: 'Lux', m: '光', r: 'ルクス'}, {w: 'Deus', m: '神', r: 'デウス'}],
                english: [{w: 'Holy', m: '聖なる', r: 'ホーリー'}, {w: 'Radiant', m: '輝く', r: 'ラディアント'}, {w: 'Divine', m: '神聖な', r: 'ディヴァイン'}],
                japanese: [{w: '神', r:'カミ', m:'神'}, {w: '聖', r:'セイ', m:'聖'}, {w: '天', r:'テン', m:'天'}],
                fantasy: [{w: 'Lumi', m: '光', r: 'ルミ'}, {w: 'Celest', m: '天界', r: 'セレスト'}, {w: 'Aura', m: '気高く', r: 'オーラ'}]
            },
            dark: {
                german: [{w: 'Schwarz', m: '黒', r: 'シュヴァルツ'}, {w: 'Schatten', m: '影', r: 'シャッテン'}, {w: 'Nacht', m: '夜', r: 'ナハト'}],
                latin: [{w: 'Noct', m: '夜', r: 'ノクト'}, {w: 'Tenebr', m: '暗闇', r: 'テネブル'}, {w: 'Mal', m: '悪', r: 'マル'}],
                english: [{w: 'Dark', m: '暗黒', r: 'ダーク'}, {w: 'Shadow', m: '影', r: 'シャドウ'}, {w: 'Abyss', m: '深淵', r: 'アビス'}],
                japanese: [{w: '闇', r:'ヤミ', m:'闇'}, {w: '黒', r:'クロ', m:'黒'}, {w: '魔', r:'マ', m:'魔'}],
                fantasy: [{w: 'Mor', m: '闇', r: 'モル'}, {w: 'Zar', m: '影', r: 'ザル'}, {w: 'Void', m: '虚無', r: 'ヴォイド'}]
            },
            fire: {
                german: [{w: 'Feuer', m: '火', r: 'フォイアー'}, {w: 'Flamme', m: '炎', r: 'フラメ'}],
                latin: [{w: 'Ignis', m: '火', r: 'イグニス'}, {w: 'Flam', m: '炎', r: 'フラム'}],
                english: [{w: 'Fire', m: '火', r: 'ファイア'}, {w: 'Flame', m: '炎', r: 'フレイム'}, {w: 'Inferno', m: '業火', r: 'インフェルノ'}],
                japanese: [{w: '炎', r:'ホノオ', m:'炎'}, {w: '紅', r:'グレナイ', m:'紅'}, {w: '烈', r:'レツ', m:'激しい'}],
                fantasy: [{w: 'Pyr', m: '火', r: 'ピル'}, {w: 'Ign', m: '炎', r: 'イグン'}, {w: 'Ash', m: '灰', r: 'アッシュ'}]
            },
            water: {
                german: [{w: 'Wasser', m: '水', r: 'ヴァッサー'}, {w: 'Eis', m: '氷', r: 'アイス'}, {w: 'Meer', m: '海', r: 'メーア'}],
                latin: [{w: 'Aqu', m: '水', r: 'アク'}, {w: 'Glaci', m: '氷', r: 'グラシ'}, {w: 'Mar', m: '海', r: 'マル'}],
                english: [{w: 'Water', m: '水', r: 'ウォーター'}, {w: 'Frost', m: '霜', r: 'フロスト'}, {w: 'Ocean', m: '海', r: 'オーシャン'}],
                japanese: [{w: '水', r:'ミズ', m:'水'}, {w: '氷', r:'コオリ', m:'氷'}, {w: '蒼', r:'アオ', m:'蒼'}],
                fantasy: [{w: 'Hydr', m: '水', r: 'ハイドラ'}, {w: 'Aqu', m: '水', r: 'アク'}, {w: 'Cryo', m: '氷', r: 'クライオ'}]
            },
            nature: {
                german: [{w: 'Wald', m: '森', r: 'ヴァルト'}, {w: 'Gruen', m: '緑', r: 'グリューン'}, {w: 'Baum', m: '木', r: 'バウム'}],
                latin: [{w: 'Silv', m: '森', r: 'シルヴ'}, {w: 'Natur', m: '自然', r: 'ナトゥール'}, {w: 'Flor', m: '花', r: 'フロール'}],
                english: [{w: 'Wood', m: '森', r: 'ウッド'}, {w: 'Green', m: '緑', r: 'グリーン'}, {w: 'Nature', m: '自然', r: 'ネイチャー'}],
                japanese: [{w: '森', r:'モリ', m:'森'}, {w: '緑', r:'ミドリ', m:'緑'}, {w: '樹', r:'キ', m:'樹'}],
                fantasy: [{w: 'Sylv', m: '森', r: 'シルヴ'}, {w: 'Flor', m: '花', r: 'フロール'}, {w: 'Lea', m: '葉', r: 'リー'}]
            },
            cyber: {
                german: [{w: 'Technik', m: '技術', r: 'テヒニク'}, {w: 'Zukunft', m: '未来', r: 'ツークンフト'}],
                latin: [{w: 'Nov', m: '新しい', r: 'ノヴ'}, {w: 'Machin', m: '機械', r: 'マキン'}],
                english: [{w: 'Neon', m: 'ネオン', r: 'ネオン'}, {w: 'Cyber', m: '電脳', r: 'サイバー'}, {w: 'Core', m: '核', r: 'コア'}],
                japanese: [{w: '電', r:'デン', m:'電気'}, {w: '機', r:'キ', m:'機械'}, {w: '新', r:'シン', m:'新しい'}],
                fantasy: [{w: 'Neo', m: '新', r: 'ネオ'}, {w: 'Syn', m: '合成', r: 'シン'}, {w: 'Tek', m: '技術', r: 'テック'}]
            },
            cute: {
                german: [{w: 'Suess', m: '甘い', r: 'ズュース'}, {w: 'Klein', m: '小さい', r: 'クライン'}],
                latin: [{w: 'Dulci', m: '甘い', r: 'ドゥルキ'}, {w: 'Parv', m: '小さい', r: 'パルヴ'}],
                english: [{w: 'Sweet', m: '甘い', r: 'スウィート'}, {w: 'Little', m: '小さい', r: 'リトル'}, {w: 'Star', m: '星', r: 'スター'}],
                japanese: [{w: '星', r:'ホシ', m:'星'}, {w: '夢', r:'ユメ', m:'夢'}, {w: '愛', r:'アイ', m:'愛'}],
                fantasy: [{w: 'Lili', m: '百合', r: 'リリ'}, {w: 'Mimi', m: '可愛い音', r: 'ミミ'}, {w: 'Pupu', m: '柔らかい音', r: 'ププ'}]
            },
            cool: {
                german: [{w: 'Kalt', m: '冷たい', r: 'カルト'}, {w: 'Stahl', m: '鋼', r: 'シュタール'}],
                latin: [{w: 'Gelid', m: '冷たい', r: 'ゲリド'}, {w: 'Ferr', m: '鉄', r: 'フェル'}],
                english: [{w: 'Edge', m: '刃', r: 'エッジ'}, {w: 'Blade', m: '剣', r: 'ブレイド'}, {w: 'Zero', m: 'ゼロ', r: 'ゼロ'}],
                japanese: [{w: '刃', r:'ヤイバ', m:'刃'}, {w: '零', r:'ゼロ', m:'ゼロ'}, {w: '絶', r:'ゼツ', m:'絶つ'}],
                fantasy: [{w: 'Zan', m: '斬る', r: 'ザン'}, {w: 'Xen', m: '異邦', r: 'ゼン'}, {w: 'Vex', m: '鋭い', r: 'ヴェックス'}]
            },
            neutral: {
                german: [{w: 'Welt', m: '世界', r: 'ヴェルト'}, {w: 'Zeit', m: '時間', r: 'ツァイト'}],
                latin: [{w: 'Orbis', m: '世界', r: 'オルビス'}, {w: 'Aev', m: '時代', r: 'アエヴ'}],
                english: [{w: 'World', m: '世界', r: 'ワールド'}, {w: 'Time', m: '時間', r: 'タイム'}, {w: 'Era', m: '時代', r: 'エラ'}],
                japanese: [{w: '界', r:'カイ', m:'世界'}, {w: '時', r:'トキ', m:'時間'}, {w: '空', r:'ソラ', m:'空'}],
                fantasy: [{w: 'Ael', m: '世界', r: 'アエル'}, {w: 'Chron', m: '時', r: 'クロン'}, {w: 'Eon', m: '永遠', r: 'イオン'}]
            }
        },
        categories: {
            place: {
                german: [{w: 'burg', m: '城塞', r: 'ブルク'}, {w: 'stadt', m: '都市', r: 'シュタット'}, {w: 'dorf', m: '村', r: 'ドルフ'}, {w: 'heim', m: '故郷', r: 'ハイム'}],
                latin: [{w: 'ia', m: '国・土地', r: 'イア'}, {w: 'ium', m: '場所', r: 'イウム'}, {w: 'polis', m: '都市', r: 'ポリス'}],
                english: [{w: 'ville', m: '街', r: 'ヴィル'}, {w: 'ton', m: '町', r: 'トン'}, {w: 'land', m: '国', r: 'ランド'}, {w: 'wood', m: '森', r: 'ウッド'}],
                japanese: [{w: '村', r:'ムラ', m:'村'}, {w: '町', r:'マチ', m:'町'}, {w: '京', r:'キョウ', m:'都'}, {w: '国', r:'コク', m:'国'}],
                fantasy: [{w: 'dor', m: '地', r: 'ドール'}, {w: 'as', m: '都', r: 'アス'}, {w: 'rion', m: '領域', r: 'リオン'}]
            },
            item: {
                german: [{w: 'schwert', m: '剣', r: 'シュヴェルト'}, {w: 'schild', m: '盾', r: 'シルト'}, {w: 'stein', m: '石', r: 'シュタイン'}],
                latin: [{w: 'gladius', m: '剣', r: 'グラディウス'}, {w: 'scutum', m: '盾', r: 'スクトゥム'}, {w: 'lapis', m: '石', r: 'ラピス'}],
                english: [{w: 'Blade', m: '刃', r: 'ブレイド'}, {w: 'Shield', m: '盾', r: 'シールド'}, {w: 'Heart', m: '心臓', r: 'ハート'}, {w: 'Star', m: '星', r: 'スター'}],
                japanese: [{w: '剣', r:'ケン', m:'剣'}, {w: '盾', r:'タテ', m:'盾'}, {w: '玉', r:'タマ', m:'宝石'}],
                fantasy: [{w: 'nir', m: '宝具', r: 'ニル'}, {w: 'dris', m: '刃', r: 'ドリス'}, {w: 'core', m: '核', r: 'コア'}]
            },
            character: {
                german: [{w: 'hart', m: '強い者', r: 'ハルト'}, {w: 'rich', m: '支配者', r: 'リヒ'}, {w: 'mund', m: '守護者', r: 'ムント'}],
                latin: [{w: 'us', m: '男性名', r: 'ウス'}, {w: 'a', m: '女性名', r: 'ア'}, {w: 'or', m: '者', r: 'オル'}],
                english: [{w: 'son', m: '息子', r: 'ソン'}, {w: 'er', m: '者', r: 'アー'}, {w: 'ell', m: '者', r: 'エル'}],
                japanese: [{w: '太郎', r:'タロウ', m:'長男'}, {w: '丸', r:'マル', m:'人'}, {w: '子', r:'コ', m:'子'}, {w: '美', r:'ミ', m:'美しい人'}],
                fantasy: [{w: 'el', m: '者', r: 'エル'}, {w: 'ion', m: '息子', r: 'イオン'}, {w: 'driel', m: '乙女', r: 'ドリエル'}]
            },
            magic: {
                german: [{w: 'zauber', m: '魔法', r: 'ツァウバー'}, {w: 'kraft', m: '力', r: 'クラフト'}],
                latin: [{w: 'magia', m: '魔法', r: 'マギア'}, {w: 'vis', m: '力', r: 'ヴィス'}, {w: 'cantus', m: '詠唱', r: 'カントゥス'}],
                english: [{w: 'Spell', m: '呪文', r: 'スペル'}, {w: 'Force', m: '力', r: 'フォース'}, {w: 'Aura', m: 'オーラ', r: 'オーラ'}],
                japanese: [{w: '魔法', r:'マホウ', m:'魔法'}, {w: '術', r:'ジュツ', m:'術'}, {w: '陣', r:'ジン', m:'陣'}],
                fantasy: [{w: 'zan', m: '術', r: 'ザン'}, {w: 'fey', m: '魔', r: 'フェイ'}, {w: 'lux', m: '光', r: 'ルクス'}]
            }
        }
    };

    const getAdvancedSuggestion = (data) => {
        const textCat = data.category.toLowerCase();
        const textLang = data.language.toLowerCase();
        const textVibe = data.vibe.toLowerCase();
        let langKey = 'fantasy';
        if (textLang.match(/ドイツ|german/)) langKey = 'german';
        else if (textLang.match(/ラテン|ローマ|latin/)) langKey = 'latin';
        else if (textLang.match(/英語|イギリス|アメリカ|english/)) langKey = 'english';
        else if (textLang.match(/日本|和風|和|japanese|漢字/)) langKey = 'japanese';
        let catKey = 'character';
        if (textCat.match(/街|町|村|都市|国|大陸|地方|town|city|country/)) catKey = 'place';
        else if (textCat.match(/剣|盾|槍|弓|杖|鎧|アイテム|武器|防具|item|weapon|armor/)) catKey = 'item';
        else if (textCat.match(/魔法|スキル|技|magic|skill/)) catKey = 'magic';
        let vibeKey = 'neutral';
        let theme = 'theme-default';
        if (textVibe.match(/光|聖|神|輝く|白|天使|light|holy/)) { vibeKey = 'holy'; theme = 'theme-epic'; }
        else if (textVibe.match(/闇|悪|魔|死|黒|不気味|暗い|dark|evil/)) { vibeKey = 'dark'; theme = 'theme-dark'; }
        else if (textVibe.match(/火|炎|熱|赤|fire|flame/)) { vibeKey = 'fire'; theme = 'theme-epic'; }
        else if (textVibe.match(/水|氷|海|青|冷たい|water|ice/)) { vibeKey = 'water'; theme = 'theme-default'; }
        else if (textVibe.match(/自然|森|木|緑|大地|nature|forest/)) { vibeKey = 'nature'; theme = 'theme-default'; }
        else if (textVibe.match(/未来|サイバー|機械|宇宙|sf|cyber|future/)) { vibeKey = 'cyber'; theme = 'theme-cyber'; }
        else if (textVibe.match(/可愛い|キュート|ポップ|cute|pop/)) { vibeKey = 'cute'; theme = 'theme-cute'; }
        else if (textVibe.match(/かっこいい|クール|スタイリッシュ|cool/)) { vibeKey = 'cool'; theme = 'theme-cyber'; }
        else if (textVibe.match(/レトロ|昔|ドット/)) { vibeKey = 'neutral'; theme = 'theme-retro'; }
        const getRand = (arr) => arr[Math.floor(Math.random() * arr.length)];
        let vibeData = dictionary.vibes[vibeKey][langKey] || dictionary.vibes.neutral[langKey] || dictionary.vibes[vibeKey]['fantasy'];
        let catData = dictionary.categories[catKey][langKey] || dictionary.categories.character[langKey] || dictionary.categories[catKey]['fantasy'];
        let word1 = getRand(vibeData);
        let word2 = getRand(catData);
        let finalName = '';
        let readingKatakana = '';
        let explanation = '';
        const patternRoll = Math.random();
        if (patternRoll < 0.25) {
            finalName = `${word1.w} & ${word2.w}`;
            readingKatakana = `${word1.r}・アンド・${word2.r}`;
            if (langKey === 'japanese') finalName = `${word1.w}＆${word2.w}`;
            else finalName = word1.w.charAt(0).toUpperCase() + word1.w.slice(1) + " & " + word2.w.charAt(0).toUpperCase() + word2.w.slice(1);
            explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（ブランド・組織形式）</strong><br><br>「${data.vibe}」を表す『${word1.w}（${word1.m}）』と、「${data.category}」を表す『${word2.w}（${word2.m}）』を『＆』で結合。企業やギルドを思わせる洗練された形式です。`;
        } else if (patternRoll < 0.5 && catKey === 'character') {
            finalName = `${word1.w} ${word2.w}`;
            readingKatakana = `${word1.r}・${word2.r}`;
            if (langKey === 'japanese') { finalName = `${word1.w} ${word2.w}`; readingKatakana = `${word1.r} ${word2.r}`; }
            else finalName = word1.w.charAt(0).toUpperCase() + word1.w.slice(1) + " " + word2.w.charAt(0).toUpperCase() + word2.w.slice(1);
            explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（姓名・称号形式）</strong><br><br>「名」と「姓」の2語構成。人物としての深みとスケール感を表現しました。`;
        } else if (patternRoll < 0.65 && langKey === 'english') {
            finalName = `The ${word1.w.charAt(0).toUpperCase() + word1.w.slice(1)} ${word2.w.charAt(0).toUpperCase() + word2.w.slice(1)}`;
            readingKatakana = `ザ・${word1.r}・${word2.r}`;
            explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（二つ名形式）</strong><br><br>冠詞「The」により唯一無二の存在感を強調。『${word1.w}』な『${word2.w}』という意味です。`;
        } else {
            if (langKey === 'japanese') { finalName = `${word1.w}${word2.w}`; readingKatakana = `${word1.r}${word2.r}`; explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（複合語）</strong><br><br>「${word1.m}」の『${word1.w}』と「${word2.m}」の『${word2.w}』を結合。単一の造語として錬成。`; }
            else if (langKey === 'english') { finalName = `${word1.w} ${word2.w}`; readingKatakana = `${word1.r}・${word2.r}`; explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（形容詞＋名詞）</strong><br><br>「${word1.m}」と「${word2.m}」を自然に掛け合わせた英語圏のネーミング。`; }
            else {
                let combined = word1.w + word2.w.toLowerCase();
                if (langKey === 'latin' || langKey === 'fantasy') combined = word1.w + word2.w;
                finalName = combined.charAt(0).toUpperCase() + combined.slice(1);
                readingKatakana = `${word1.r}${word2.r}`;
                explanation = `<strong style="color:var(--accent)">■ AIの命名ロジック（造語）</strong><br><br>語幹『${word1.w}』に接尾辞『${word2.w}』を融合させ、世界観を持つ新しい単語を錬成。`;
            }
        }
        return { name: finalName, reading: readingKatakana, explanation: explanation, theme: theme };
    };

    generateBtn.addEventListener('click', () => {
        formData.vibe = document.getElementById('input-vibe').value || '普通';
        document.getElementById('loading').style.display = 'block';
        document.getElementById('result-area').style.opacity = '0';
        updateStep(1);
        setTimeout(() => {
            const result = getAdvancedSuggestion(formData);
            body.className = result.theme;
            document.getElementById('suggested-name').innerText = result.name;
            document.getElementById('suggested-reading').innerText = result.reading;
            document.getElementById('name-meaning').innerHTML = result.explanation;
            document.getElementById('vibe-display').innerText = `解析要素: ${formData.category} / ${formData.language} / ${formData.vibe}`;
            document.getElementById('loading').style.display = 'none';
            document.getElementById('result-area').style.opacity = '1';
        }, 1800);
    });

    resetBtn.addEventListener('click', () => {
        body.className = 'theme-default';
        currentStep = 4;
        updateStep(-3);
        document.querySelectorAll('input').forEach(input => input.value = '');
    });
});
