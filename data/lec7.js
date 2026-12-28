window.LECTURES_DATA[7] = {
    lecture: 7,
    titleEn: "AI & Password Cybersecurity",
    titleAr: "الذكاء الاصطناعي وأمن كلمات المرور",
    filename: "AI_Sec_Lect7_AI-password cyber.pptx",
    slideCount: 78,
    quizFile: "../AI Issues Quizzes/AI Issues Lec 7 Quiz.html",
    overviewAr:
        "الجزء التاني من المحاضرة السابعة (السلايدات 41–78) يبدأ بالـ `Encoder` في الـ `Transformer` والفرق بين `BERT` و `GPT`، وتطبيقات `Generative Models` ومعمارية `GPT`، وبعدها شكل لعملية تعلم وحدة إسناد الهجمات باستخدام `LSTM`، وصورة كلمات مرور مكتوبة على ملاحظات ورقية. بعدين بيدخل في هجمات كلمات المرور (`Password attacks`، والفرق بين `Password guessing` و `Password cracking`)، واستخدام `GAN` و `PassGAN` وجداول وقت كسر كلمات المرور حسب كارت الشاشة وحسب الطول والتنوع (من 4 إلى 18 حرفاً)، وبعدها خطوات تخمين كلمات المرور بالتعلم العميق (`Step 1` إلى `Step 3`) ودالة الفقد `Crossentropy` ومعماريات `VAEPass` و `Transformer Decoder` و `Quantization` و `Algorithm 2`. وفي الجزء الأخير بيغطي تخمين كلمات المرور بنماذج `Markov` (`2-gram`، `3-gram`، `n-gram`)، ونماذج اللغة (`LMs`) و `Unigram` و `Bigram` و `Markov Assumption` ومناهج نماذج اللغة التلاتة، وبيختتم بمخطط `PassLLM` وجدول تصنيف مقاطع كلمات المرور (`A1–A4`، `D1–D4`، `S1–S4`).",
    slides: [
        {
            num: 1,
            image: "slides/lec7/slide_001.webp",
            section: "الغلاف ونظرة عامة",
            hidden: false,
            titleEn: "Artificial Intelligence in Cybersecurity",
            titleAr: "الذكاء الاصطناعي في الأمن السيبراني",
            contentKind: "title",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Artificial Intelligence in Cybersecurity",
                },
                { kind: "paragraph", lvl: 0, text: "Password Cracking" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Full-bleed AI-generated background illustration showing a human seated at a laptop on the left facing a glowing blue wireframe humanoid silhouette at a laptop on the right across a desk. The chalkboard-style background contains charts, graphs, geometric icons, a cloud, a glowing head/bust wireframe in the center, and a box labeled "AI", along with decorative/garbled AI-generated background text (e.g., "STRJING OF CHARACTERS", "ALGORTON"). Over this image, the red title "Artificial Intelligence in Cybersecurity" appears near the top and the black subtitle "Password Cracking" appears across the middle.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "دي سلايد الغلاف (الافتتاحية) للمحاضرة السابعة.",
                "العنوان الرئيسي باللون الأحمر: `Artificial Intelligence in Cybersecurity` (الذكاء الاصطناعي في الأمن السيبراني).",
                "العنوان الفرعي باللون الأسود: `Password Cracking` (كسر/فك كلمات المرور)، وده موضوع المحاضرة الأساسي.",
                "الصورة في الخلفية رسمة تعبيرية مولدة بالذكاء الاصطناعي بتظهر شخص قاعد قدام لابتوب على الشمال بيقابل مجسم رقمي مضيء بيمثل ذكاء اصطناعي قاعد قدام لابتوب على اليمين، وحواليهم سبورة فيها رسوم بيانية ورمز `AI` وبعض الكتابات الزخرفية غير الواضحة.",
            ],
            keyTerms: [
                {
                    en: "Artificial Intelligence in Cybersecurity",
                    ar: "استخدام الذكاء الاصطناعي في مجال الأمن السيبراني (عنوان المحاضرة)",
                },
                {
                    en: "Password Cracking",
                    ar: "كسر كلمات المرور (العنوان الفرعي للمحاضرة)",
                },
            ],
            takeawayAr:
                "سلايد افتتاحية بتحدد موضوع المحاضرة: الذكاء الاصطناعي في الأمن السيبراني وتحديداً كسر كلمات المرور (`Password Cracking`).",
        },
        {
            num: 2,
            image: "slides/lec7/slide_002.webp",
            section: "الغلاف ونظرة عامة",
            hidden: false,
            titleEn: "",
            titleAr: "مخطط إسناد الهجمات واستخراج معلومات التهديد (بدون عنوان)",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram without a slide title showing a workflow with arrows:\n1. Top-left box labeled "Telemetry data sources" containing 6 icons: a waveform/signal target icon, a motor icon, a thermometer icon, a vertical rig/sensor icon, a circular gauge/valve-like blue icon, and a robotic arm with wireless signal waves.\n2. Thick right arrow from "Telemetry data sources" to a dashed-border top-right container labeled "Attack attribution based machine and deep learning module".\n   - Inside the dashed container, a solid box contains a dashed sub-box with a neural network diagram (cyan layers with one red output node) and a decision-tree diagram, next to a magnifying glass over a red bug icon.\n   - A thick right arrow leads from that box to a target/crosshair icon containing 1 red bug in the center and 2 gray bugs around it.\n3. Three arrows converge into a central box labeled "Intelligence mapping" (depicting a human head profile with a lightbulb inside and radiating colored nodes: yellow, orange, red, green):\n   - Down-then-right arrow from "Telemetry data sources" labeled "Input telemetry data-points".\n   - Down arrow from "Attack attribution based machine and deep learning module" labeled "Trained model".\n   - Down-then-left arrow from the target/crosshair icon labeled "Output-decision".\n4. An arrow goes down from "Intelligence mapping" to a blank double-bordered circle, which branches left and right:\n   - Left arrow to a box labeled "Extracted attack intelligence" (icon showing 3 solid black horizontal bars and a red checkmark inside a red square).\n   - Right arrow to a box labeled "Visualization" (icon showing a diverging horizontal bar chart; tiny low-resolution labels are partially legible, including "gain_t=0 <= 0.05", "0.00 < gain_t=5 <= 1.00", "gain_t=1 > 0.25" [partially blurry] on the left, and "gain_t=8 <= 0.00", "gain_t=15 <= 0.00", "gain_t=10 <= 0.00", "gain_t=16 <= 0.00", "gain_t=7 <= 0.00", "gain_t=5 <= 0.00", "gain_t=13 <= 0.00" on the right, with small numeric bar values too pixelated to read with certainty).',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد دي عبارة عن مخطط (`Diagram`) من غير عنوان، بيوضح مسار عمل وحدة إسناد الهجمات واستخراج معلومات الهجوم:",
                "1. فوق على الشمال مربع `Telemetry data sources` (مصادر بيانات القياس عن بُعد) وفيه 6 أيقونات لحساسات وأجهزة مختلفة (إشارة/موجة، محرك، ترمومتر، جهاز قياس رأسي، أيقونة دائرية زرقاء، ذراع روبوت بإشارة لاسلكية).",
                "2. سهم تخين رايح يمين لمربع كبير بإطار متقطع عنوانه `Attack attribution based machine and deep learning module` (وحدة إسناد الهجمات المعتمدة على تعلم الآلة والتعلم العميق).",
                "3. جوه المربع ده: جزء فيه رسمة شبكة عصبية (`neural network`) جنب رسمة شجرة قرار (`decision tree`)، وجنبهم عدسة مكبرة فوق أيقونة حشرة/عطل حمراء، وبعدين سهم رايح لعلامة تصويب (`target/crosshair`) جواها حشرة حمراء في النص وحشرتين رمادي.",
                "4. في 3 أسهم بتدخل للمربع اللي في النص `Intelligence mapping` (رسمته رأس إنسان جواها لمبة متصلة بنقاط ملونة): سهم `Input telemetry data-points` من مصادر البيانات، وسهم `Trained model` من وحدة التعلم، وسهم `Output-decision` من علامة التصويب.",
                "5. من `Intelligence mapping` بيخرج سهم لدائرة فاضية بيتفرع منها سهمين:",
                "- شمال لمربع `Extracted attack intelligence` (معلومات الهجوم المستخرجة)، مرسوم جواه 3 خطوط سوداء وعلامة صح حمراء.",
                "- يمين لمربع `Visualization` (التصوير البصري/العرض)، مرسوم جواه رسم بياني بأعمدة أفقية فيه شروط مكتوبة بخط صغير جداً ومبهم جزئياً زي `gain_t=0 <= 0.05` و `gain_t=8 <= 0.00` وغيرها من قيم `gain_t` (الأرقام الصغيرة على الأعمدة غير واضحة بشكل قاطع في الصورة الأصلية).",
            ],
            keyTerms: [
                {
                    en: "Telemetry data sources",
                    ar: "مصادر بيانات القياس عن بُعد (المدخلات الأولى في المخطط)",
                },
                {
                    en: "Attack attribution based machine and deep learning module",
                    ar: "وحدة إسناد الهجمات المعتمدة على تعلم الآلة والتعلم العميق",
                },
                {
                    en: "Intelligence mapping",
                    ar: "مرحلة الربط/التخطيط الاستخباراتي التي تجمع نقاط البيانات والنموذج المدرب وقرار الخرج",
                },
                {
                    en: "Extracted attack intelligence",
                    ar: "معلومات الهجوم المستخرجة (أحد مخرجات المخطط)",
                },
                {
                    en: "Visualization",
                    ar: "العرض البصري في شكل رسم بياني (المخرج الثاني في المخطط)",
                },
            ],
            takeawayAr:
                "المخطط بيوري إزاي بيانات الـ `Telemetry` بتدخل وحدة إسناد هجمات بـ `ML/DL` وبعدين تتجمع مع النموذج المدرب وقرار الخرج في `Intelligence mapping` لإنتاج `Extracted attack intelligence` و `Visualization`.",
        },
        {
            num: 3,
            image: "slides/lec7/slide_003.webp",
            section: "المصادقة وهجمات كلمات المرور التقليدية",
            hidden: false,
            titleEn: "Authentication",
            titleAr: "المصادقة",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Authentication" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Something You Know: This is typically a password or PIN that the user knows.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Something You Have: This can include a physical device like a smartphone, smart card, or security token.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Something You Are: This relates to biometrics, such as fingerprint scans, facial recognition, or iris scans.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتتكلم عن `Authentication` (المصادقة — إزاي النظام يتأكد من هوية المستخدم) وبتعرض 3 عوامل/فئات:",
                "1. `Something You Know` (حاجة أنت تعرفها): غالباً بتكون كلمة مرور (`password`) أو رقم سري (`PIN`) المستخدم عارفه.",
                "2. `Something You Have` (حاجة أنت تملكها): ممكن تشمل جهاز مادي زي موبايل ذكي (`smartphone`) أو بطاقة ذكية (`smart card`) أو رمز أمان (`security token`).",
                "3. `Something You Are` (حاجة تخص شخصيتك/جسمك): دي بتتعلق بالقياسات الحيوية (`biometrics`) زي مسح بصمة الإصبع (`fingerprint scans`) أو التعرف على الوجه (`facial recognition`) أو مسح قزحية العين (`iris scans`).",
            ],
            keyTerms: [
                {
                    en: "Authentication",
                    ar: "المصادقة (تعتمد على 3 فئات مذكورة على السلايد)",
                },
                {
                    en: "Something You Know",
                    ar: "حاجة تعرفها، مثل `password` أو `PIN`",
                },
                {
                    en: "Something You Have",
                    ar: "حاجة تمتلكها، مثل `smartphone` أو `smart card` أو `security token`",
                },
                {
                    en: "Something You Are",
                    ar: "حاجة تمثلك حيوياً (`biometrics`)، مثل `fingerprint scans` أو `facial recognition` أو `iris scans`",
                },
            ],
            takeawayAr:
                "المصادقة بتقوم على 3 فئات: حاجة تعرفها (`password/PIN`)، حاجة تملكها (جهاز مادي)، وحاجة تخصك حيوياً (`biometrics`).",
        },
        {
            num: 4,
            image: "slides/lec7/slide_004.webp",
            section: "المصادقة وهجمات كلمات المرور التقليدية",
            hidden: false,
            titleEn: "Dictionary attack",
            titleAr: "هجوم القاموس",
            contentKind: "text+visual",
            verbatimEn: [{ kind: "heading", lvl: 0, text: "Dictionary attack" }],
            tables: [
                {
                    headers: ["id", "password", "name", "email", "cleartext_password"],
                    rows: [
                        [
                            "333",
                            "fdba98970961edb29f88241b9d99d890",
                            "[blurred]",
                            "[blurred]",
                            "foofoo",
                        ],
                        [
                            "516",
                            "b9ea618e2c434af00017bd45b5a7cb48",
                            "[blurred]",
                            "[blurred]",
                            "1satriani",
                        ],
                        [
                            "594",
                            "fcea920f7412b5da7be0cf42b8c93759",
                            "[blurred]",
                            "[blurred]",
                            "1234567",
                        ],
                        [
                            "796",
                            "74ed65aeddf3b5ad672d9c30def57f3d",
                            "[blurred]",
                            "[blurred]",
                            "datalife",
                        ],
                        [
                            "1171",
                            "14a7cb10eb0fbc01963990945e66eb8b",
                            "[blurred]",
                            "[blurred]",
                            "mjlovemo",
                        ],
                        [
                            "1193",
                            "ed453a39fd64a5b4f3422281a3cb5ba4",
                            "[blurred]",
                            "[blurred]",
                            "adik1981",
                        ],
                        [
                            "1472",
                            "613e3606eb366ecaa2c7c831ab0afd4c",
                            "[blurred]",
                            "[blurred]",
                            "mang1729",
                        ],
                        [
                            "1817",
                            "795fd4e170d0a5cf013ef8af5b8e31e2",
                            "[blurred]",
                            "[blurred]",
                            "19790809",
                        ],
                        [
                            "1866",
                            "3f8cb308e807fdf213f43d08eec6df2b",
                            "[blurred]",
                            "[blurred]",
                            "abomb001",
                        ],
                        [
                            "2820",
                            "8ec5af667b7be97ddeb18db02882607d",
                            "[blurred]",
                            "[blurred]",
                            "141421",
                        ],
                        [
                            "3989",
                            "4abc4e1dff4cfb3d781455b669ea7a51",
                            "[blurred]",
                            "[blurred]",
                            "kokolino",
                        ],
                        [
                            "4391",
                            "9dae8b007b5d460c6068fac70b701d44",
                            "[blurred]",
                            "[blurred]",
                            "guru11",
                        ],
                        [
                            "4570",
                            "9fd8301ac24fb88e65d9d7cd1dd1b1ec",
                            "[blurred]",
                            "[blurred]",
                            "butterfly",
                        ],
                        [
                            "4856",
                            "a2759ccd00aa041f4ba9d5ea7c4ae5f2",
                            "[blurred]",
                            "[blurred]",
                            "bolivar",
                        ],
                        [
                            "5115",
                            "6e32a847a493cf724df9772185e2e9fa",
                            "[blurred]",
                            "[blurred]",
                            "l9s8d78",
                        ],
                        [
                            "5514",
                            "d16b6d126b09ac17a4c37a5e503480a1",
                            "[blurred]",
                            "[blurred]",
                            "cryptman",
                        ],
                        [
                            "5817",
                            "cbdb7e2b1ed566ceb796af2df07205a3",
                            "[blurred]",
                            "[blurred]",
                            "bond007",
                        ],
                        [
                            "5838",
                            "b2f3f9771f1e9e72fc244d49adfb0142",
                            "[blurred]",
                            "[blurred]",
                            "801225",
                        ],
                        [
                            "6033",
                            "8649ba4417ffbdfc8f0d19bddd87dde4",
                            "[blurred]",
                            "[blurred]",
                            "ah002100",
                        ],
                        [
                            "6717",
                            "098f6bcd4621d373cade4e832627b4f6",
                            "[blurred]",
                            "[blurred]",
                            "test",
                        ],
                        [
                            "7592",
                            "0b7d161bad4ca2bee1d9c6d4c0ad13b2",
                            "[blurred]",
                            "[blurred]",
                            "tubular",
                        ],
                        [
                            "7799",
                            "df650a409ca48a2d5cb1661972c21fe5",
                            "[blurred]",
                            "[blurred]",
                            "s3gf4ult",
                        ],
                        [
                            "8498",
                            "ee4234409332ae1134f8e79ef733eaee",
                            "[blurred]",
                            "[blurred]",
                            "insanity",
                        ],
                        [
                            "8547",
                            "47e433acc57e646e63fed4fd320952f6",
                            "[blurred]",
                            "[blurred]",
                            "weber91",
                        ],
                    ],
                },
            ],
            math: [],
            visualTranscriptionEn:
                'Screenshot of a tabular account database beneath the title "Dictionary attack". Above the table: "Page 1 of 43. next 42384 accounts". Columns are: id | password (32-character lowercase hexadecimal strings) | name (intentionally blurred out) | email (intentionally blurred out) | cleartext_password. 24 rows are visible (ids 333 through 8547), pairing each stored hex string in the password column with its corresponding plaintext password in cleartext_password (e.g., foofoo, 1satriani, 1234567, datalife, mjlovemo, adik1981, mang1729, 19790809, abomb001, 141421, kokolino, guru11, butterfly, bolivar, l9s8d78, cryptman, bond007, 801225, ah002100, test, tubular, s3gf4ult, insanity, weber91). All 24 exact rows are captured in the tables field.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عنوانها `Dictionary attack` (هجوم القاموس)، ومن غير أي نص شرح مكتوب غير العنوان، لكن فيها لقطة شاشة لجدول حسابات.",
                "فوق الجدول مكتوب: `Page 1 of 43. next 42384 accounts` (يعني الصفحة 1 من 43، وفي 42384 حساب في الجدول).",
                "الجدول فيه 5 أعمدة: `id` (رقم الحساب)، `password` (قيمة الباسورد المخزنة كسلسلة من 32 حرف/رقم هكس)، `name` (الاسم — مموه/مغبش في الصورة)، `email` (الإيميل — مموه/مغبش في الصورة)، و `cleartext_password` (الباسورد بالنص الصريح الواضح).",
                "الظاهر في الصورة 24 صف، كل صف بيربط قيمة `password` المخزنة بالباسورد النصي الصريح المقابل ليها زي: `foofoo` (id 333)، `1satriani` (516)، `1234567` (594)، `datalife` (796)، `mjlovemo` (1171)، `adik1981` (1193)، `mang1729` (1472)، `19790809` (1817)، `abomb001` (1866)، `141421` (2820)، `kokolino` (3989)، `guru11` (4391)، `butterfly` (4570)، `bolivar` (4856)، `l9s8d78` (5115)، `cryptman` (5514)، `bond007` (5817)، `801225` (5838)، `ah002100` (6033)، `test` (6717)، `tubular` (7592)، `s3gf4ult` (7799)، `insanity` (8498)، `weber91` (8547). كل القيم الـ 24 كاملة ومضبوطة بالحرف في حقل `tables`.",
            ],
            keyTerms: [
                {
                    en: "Dictionary attack",
                    ar: "هجوم القاموس (عنوان السلايد التي تعرض جدولاً يقارن الباسورد المخزن بالـ `cleartext_password`)",
                },
                {
                    en: "cleartext_password",
                    ar: "عمود كلمة المرور بالنص الصريح المقروء في الجدول",
                },
            ],
            takeawayAr:
                "السلايد بتعرض مثال لقطة شاشة لجدول حسابات (24 صف ظاهر من أصل `42384 accounts`) بيقابل فيه عمود `password` المشفر عمود `cleartext_password` الصريح تحت عنوان `Dictionary attack`.",
        },
        {
            num: 5,
            image: "slides/lec7/slide_005.webp",
            section: "المصادقة وهجمات كلمات المرور التقليدية",
            hidden: false,
            titleEn: "Password spraying",
            titleAr: "رش كلمات المرور",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password spraying" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Password spraying is the reverse of brute force.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: 'Instead of attacking one account with many password guesses, the hacker attempts to log into many accounts using a few common passwords like "123456" or "Password1."',
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتشرح هجوم `Password spraying` (رش كلمات المرور):",
                "1. الهجوم ده هو عكس الـ `brute force` (القوة الغاشمة).",
                '2. بدل ما المهاجم يهاجم حساب واحد بتخمينات كتيرة جداً لكلمات المرور، المهاجم بيحاول يدخل على حسابات كتيرة باستخدام عدد قليل من كلمات المرور الشائعة زي `"123456"` أو `"Password1."`.',
            ],
            keyTerms: [
                {
                    en: "Password spraying",
                    ar: "عكس `brute force`: محاولة الدخول إلى حسابات كثيرة باستخدام عدد قليل من كلمات المرور الشائعة",
                },
                {
                    en: "brute force",
                    ar: "مهاجمة حساب واحد بعدد كبير من تخمينات كلمات المرور (مذكورة للمقارنة على السلايد)",
                },
            ],
            takeawayAr:
                "الـ `Password spraying` عكس الـ `brute force`: المهاجم بيجرب كام باسورد مشهور زي `123456` أو `Password1.` على حسابات كتيرة.",
        },
        {
            num: 6,
            image: "slides/lec7/slide_006.webp",
            section: "المصادقة وهجمات كلمات المرور التقليدية",
            hidden: false,
            titleEn: "Rainbow Table Attacks",
            titleAr: "هجمات جداول قوس قزح",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Rainbow Table Attacks" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Rainbow table attacks use precomputed databases that map common passwords to their hashed values.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "When attackers steal password databases, they can instantly identify accounts using common passwords without time-consuming brute force calculations.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "These tables represent a time-memory trade-off, requiring significant storage but providing near-instantaneous results.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتشرح `Rainbow Table Attacks` (هجمات جداول قوس قزح):",
                "1. الهجمات دي بتستخدم قواعد بيانات محسوبة مسبقاً (`precomputed databases`) بتربط كلمات المرور الشائعة بقيم الـ `hash` المقابلة ليها.",
                "2. لما المهاجمين يسرقوا قواعد بيانات كلمات المرور، بيقدروا فوراً يتعرفوا على الحسابات اللي بتستخدم باسوردات شائعة من غير ما يضيعوا وقت في حسابات الـ `brute force`.",
                "3. الجداول دي بتمثل مقايضة بين الوقت والذاكرة (`time-memory trade-off`): بتحتاج مساحة تخزين كبيرة، لكن في المقابل بتدي نتايج شبه فورية (`near-instantaneous results`).",
            ],
            keyTerms: [
                {
                    en: "Rainbow Table Attacks",
                    ar: "هجمات تستخدم قواعد بيانات محسوبة مسبقاً تربط كلمات المرور الشائعة بقيمها الـ `hashed`",
                },
                {
                    en: "precomputed databases",
                    ar: "قواعد بيانات محسوبة مسبقاً تربط الباسورد الشائع بقيمة الـ `hash` الخاصة به",
                },
                {
                    en: "time-memory trade-off",
                    ar: "مقايضة بين الوقت والذاكرة: مساحة تخزين كبيرة مقابل نتائج شبه فورية",
                },
            ],
            takeawayAr:
                "الـ `Rainbow Table Attacks` بتبدل مساحة تخزين كبيرة بنتائج شبه فورية عن طريق ربط الباسوردات الشائعة بقيم الـ `hash` المحسوبة مسبقاً.",
        },
        {
            num: 7,
            image: "slides/lec7/slide_007.webp",
            section: "الذكاء الاصطناعي في الأمن السيبراني والمصادقة",
            hidden: false,
            titleEn: "",
            titleAr: "ركائز الذكاء الاصطناعي الثلاث (بدون عنوان)",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram shaped like a classical temple/pediment sitting on a base with 3 columns:\n- Roof/pediment (slate blue): circuit-brain chip icon labeled "AI" above the text "Artificial Intelligence".\n- Left pillar (teal blue): icon labeled "NLP" connected to 3 document/node boxes, text "Natural Language Processing (NLP)".\n- Middle pillar (green): graduation-cap-over-chip/node icon, text "Machine Learning (ML)".\n- Right pillar (indigo/purple-blue): chip icon containing a brain silhouette, text "Generative Artificial Intelligence (GPT)".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد صورة على شكل معبد/مبنى كلاسيكي بيوضح `Artificial Intelligence` (الذكاء الاصطناعي) في السقف ومعاه أيقونة شريحة إلكترونية مكتوب عليها `AI`.",
                "الذكاء الاصطناعي مرسوم شايل فوق 3 أعمدة رئيسية:",
                "1. العمود الشمال (أزرق فاتح): `Natural Language Processing (NLP)` (معالجة اللغة الطبيعية)، ومعاه أيقونة `NLP` متصلة بـ 3 مربعات.",
                "2. العمود اللي في النص (أخضر): `Machine Learning (ML)` (تعلم الآلة)، ومعاه أيقونة قبعة تخرج فوق شريحة/شبكة.",
                "3. العمود اليمين (أزرق غامق/بنفسجي): `Generative Artificial Intelligence (GPT)` (الذكاء الاصطناعي التوليدي — `GPT`)، ومعاه أيقونة شريحة جواها شكل مخ.",
            ],
            keyTerms: [
                {
                    en: "Artificial Intelligence",
                    ar: "المظلة/السقف الذي يرتكز على الأعمدة الثلاثة الموضحة",
                },
                {
                    en: "Natural Language Processing (NLP)",
                    ar: "العمود الأول في الرسم",
                },
                { en: "Machine Learning (ML)", ar: "العمود الثاني في الرسم" },
                {
                    en: "Generative Artificial Intelligence (GPT)",
                    ar: "العمود الثالث في الرسم",
                },
            ],
            takeawayAr:
                "الصورة بتعرض `Artificial Intelligence` كمظلة قائمة على 3 أعمدة: `NLP` و `ML` و `Generative Artificial Intelligence (GPT)`.",
        },
        {
            num: 8,
            image: "slides/lec7/slide_008.webp",
            section: "الذكاء الاصطناعي في الأمن السيبراني والمصادقة",
            hidden: false,
            titleEn: "",
            titleAr: "مخطط المصادقة والتفويض باستخدام تعلم الآلة (بدون عنوان)",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Flowchart diagram without a slide title showing user login, preprocessing, model training/selection, authentication, and authorization:\nTop row (left to right):\n1. Circle with laptop/code icon labeled "User Request".\n2. Arrow right to circle with orange login window icon (lock, "LOGIN", masked password dots) labeled "User enter name and password".\n3. Arrow right to rounded tall box titled "Preprocessing" containing stacked boxes: "Data cleaning", "Data Normalization", "Data Reduction", "Feature extraction", vertical ellipsis (⋮ / 3 dots), "Feature scaling".\nDown arrow from "Preprocessing" labeled "Train" to:\nBottom row (right to left):\n4. Rounded tall box titled "Model Trimming" (literal spelling on slide) containing stacked boxes: "SVM", "KNN", "LR", "RNN", "CNN", vertical ellipsis (⋮ / 3 dots), "DBN".\n5. Arrow left to circle titled "Authentication" (teal icon with "***", lock, user, phone checkmark) labeled "User Authentication".\n6. Two arrows split left from "Authentication":\n   - Upper-left arrow to green-ringed user icon labeled "Authentication Approved", which then points left to circle titled "Authorization" (monitor with blue checkmarks, red X, thumbs-up bubble) labeled "Granted Access".\n   - Lower-left arrow to red circle with hooded hacker/skull-laptop icon labeled "Authentication Failed".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد مخطط انسيابي (`Flowchart`) من غير عنوان، بيوضح مسار التحقق من هوية المستخدم ومنح الصلاحية:",
                "الصف اللي فوق (من الشمال لليمين):",
                "1. `User Request` (طلب المستخدم — أيقونة لابتوب).",
                "2. سهم رايح لـ `User enter name and password` (المستخدم يدخل الاسم وكلمة المرور — أيقونة شاشة دخول).",
                "3. سهم رايح لمربع `Preprocessing` (المعالجة المسبقة)، وجواه الخطوات دي بالترتيب: `Data cleaning` (تنظيف البيانات)، `Data Normalization` (تطبيع البيانات)، `Data Reduction` (تقليص البيانات)، `Feature extraction` (استخراج الخصائص)، تلات نقط `...` (للدلالة على خطوات تانية)، و `Feature scaling` (تحجيم/مقياس الخصائص).",
                "بعد كده سهم نازل لتحت مكتوب جنبه `Train` (تدريب) داخل على الصف اللي تحت (من اليمين للشمال):",
                "4. مربع مكتوب تحته حرفياً `Model Trimming` (كما هو مكتوب على السلايد)، وجواه قائمة نماذج: `SVM`، `KNN`، `LR`، `RNN`، `CNN`، تلات نقط `...`، و `DBN`.",
                "5. سهم رايح شمال لدائرة `Authentication` (المصادقة) وجواها نص `User Authentication`.",
                "6. من المصادقة بيخرج فرعين: الفرع اللي فوق لـ `Authentication Approved` (تمت المصادقة — أيقونة مستخدم بدائرة خضراء) وبعدين سهم لدائرة `Authorization` (التفويض) مكتوب جواها `Granted Access` (تم منح الوصول). والفرع اللي تحت لـ `Authentication Failed` (فشلت المصادقة — دائرة حمراء فيها أيقونة هاكر بلابتوب عليه جمجمة).",
            ],
            keyTerms: [
                {
                    en: "Preprocessing",
                    ar: "المعالجة المسبقة (`Data cleaning`, `Data Normalization`, `Data Reduction`, `Feature extraction`, `Feature scaling`)",
                },
                {
                    en: "Model Trimming",
                    ar: "التسمية المكتوبة حرفياً على السلايد لمربع النماذج (`SVM`, `KNN`, `LR`, `RNN`, `CNN`, `DBN`)",
                },
                {
                    en: "Authentication",
                    ar: "المصادقة (`Authentication Approved` أو `Authentication Failed`)",
                },
                {
                    en: "Authorization",
                    ar: "التفويض (`Granted Access` بعد نجاح المصادقة)",
                },
            ],
            takeawayAr:
                "المخطط بيتتبع رحلة الدخول من `User Request` وإدخال الاسم والباسورد مروراً بـ `Preprocessing` و `Train` وقائمة النماذج (`Model Trimming`) لحد `Authentication` ثم `Authorization (Granted Access)` أو `Authentication Failed`.",
        },
        {
            num: 9,
            image: "slides/lec7/slide_009.webp",
            section: "الذكاء الاصطناعي في الأمن السيبراني والمصادقة",
            hidden: false,
            titleEn: "Natural Language Processing (NLP) for Context Extraction",
            titleAr: "معالجة اللغة الطبيعية لاستخراج السياق",
            contentKind: "text",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Natural Language Processing (NLP) for Context Extraction",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "utilizes NLP to automatically extract critical Threat Intelligence from unstructured data sources such as reports, emails, and RSS feeds.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Natural Language Processing (NLP) for Context Extraction` (معالجة اللغة الطبيعية لاستخراج السياق).",
                "النقطة الوحيدة المكتوبة (بتبدأ حرفياً بـ `utilizes`): بيستخدم `NLP` علشان يستخرج تلقائياً معلومات تهديد مهمة (`critical Threat Intelligence`) من مصادر بيانات غير منظمة (`unstructured data sources`) زي التقارير (`reports`)، والإيميلات (`emails`)، وتغذيات الأخبار (`RSS feeds`).",
            ],
            keyTerms: [
                {
                    en: "Natural Language Processing (NLP)",
                    ar: "تُستخدم هنا لاستخراج `Threat Intelligence` تلقائياً من البيانات غير المنظمة",
                },
                {
                    en: "Threat Intelligence",
                    ar: "معلومات التهديد المهمة التي يتم استخراجها تلقائياً",
                },
                {
                    en: "unstructured data sources",
                    ar: "مصادر بيانات غير منظمة، مثل `reports` و `emails` و `RSS feeds`",
                },
            ],
            takeawayAr:
                "تُستخدم `NLP` لاستخراج `Threat Intelligence` تلقائياً من مصادر غير منظمة زي التقارير والإيميلات و `RSS feeds`.",
        },
        {
            num: 10,
            image: "slides/lec7/slide_010.webp",
            section: "الذكاء الاصطناعي في الأمن السيبراني والمصادقة",
            hidden: false,
            titleEn: "Machine Learning (ML) for Data-Driven Security Operations",
            titleAr: "تعلم الآلة لعمليات الأمن المبنية على البيانات",
            contentKind: "text",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Machine Learning (ML) for Data-Driven Security Operations",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "ML techniques to accelerate detection, investigation, and response in cybersecurity.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "By correlating and prioritizing data from diverse sources, the Engine ensures relevant information reaches the right systems and teams at the optimal time, enabling efficient and effective security operations",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Machine Learning (ML) for Data-Driven Security Operations` (تعلم الآلة لعمليات الأمن المبنية على البيانات).",
                "1. تقنيات `ML` بتسرّع الاكتشاف (`detection`)، والتحقيق (`investigation`)، والاستجابة (`response`) في الأمن السيبراني.",
                "2. عن طريق ربط البيانات (`correlating`) وترتيب أولوياتها (`prioritizing`) من مصادر متنوعة، المحرك (`the Engine`) بيضمن إن المعلومات المهمة توصل للأنظمة والفرق الصح في الوقت الأمثل (`optimal time`)، وده بيخلي عمليات الأمن كفؤة وفعالة (`efficient and effective security operations`).",
            ],
            keyTerms: [
                {
                    en: "Data-Driven Security Operations",
                    ar: "عمليات أمن سيبراني مبنية على البيانات باستخدام تقنيات `ML`",
                },
                {
                    en: "correlating and prioritizing data",
                    ar: "ربط البيانات من مصادر متنوعة وترتيب أولوياتها لإيصال المعلومات المناسبة في الوقت الأمثل",
                },
            ],
            takeawayAr:
                "تقنيات `ML` بتسرّع `detection` و `investigation` و `response` بربط البيانات وترتيب أولوياتها عشان توصل للفرق الصح في الوقت الأمثل.",
        },
        {
            num: 11,
            image: "slides/lec7/slide_011.webp",
            section: "الذكاء الاصطناعي في الأمن السيبراني والمصادقة",
            hidden: false,
            titleEn: "ML and DL in authentication and authorization",
            titleAr: "تعلم الآلة والتعلم العميق في المصادقة والتفويض",
            contentKind: "text",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "ML and DL in authentication and authorization",
                },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "ML and DL-based models help Identify and prevent cyber threats by processing extensive data, discovering patterns, and learning from past incidents to improve threat detection and response",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn: "",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "العنوان (مكتوب بالأحمر): `ML and DL in authentication and authorization` (دور `ML` و `DL` في المصادقة والتفويض).",
                "النص بيقول إن النماذج المبنية على `ML` و `DL` بتساعد في تحديد ومنع التهديدات السيبرانية (`Identify and prevent cyber threats`) عن طريق 3 حاجات:",
                "1. معالجة كميات ضخمة من البيانات (`processing extensive data`).",
                "2. اكتشاف الأنماط (`discovering patterns`).",
                "3. التعلم من الحوادث السابقة (`learning from past incidents`) لتحسين اكتشاف التهديدات والاستجابة ليها (`improve threat detection and response`).",
            ],
            keyTerms: [
                {
                    en: "ML and DL-based models",
                    ar: "النماذج المعتمدة على تعلم الآلة والتعلم العميق لتحديد ومنع التهديدات السيبرانية",
                },
            ],
            takeawayAr:
                "نماذج `ML` و `DL` بتحدد وتمنع التهديدات بمعالجة بيانات ضخمة واكتشاف الأنماط والتعلم من الحوادث السابقة.",
        },
        {
            num: 12,
            image: "slides/lec7/slide_012.webp",
            section: "أساسيات التعلم العميق والشبكات العصبية",
            hidden: false,
            titleEn: "Deep Learning",
            titleAr: "التعلم العميق",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Deep Learning" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Deep learning attempts to learn representations of data with multiple levels of abstraction.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Deep learning usually refers to a set of algorithms and computational models that are composed of multiple processing layers.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "These methods have significantly improved the state-of-the-art in many domains including, speech recognition, classification, pattern recognition, drug discovery, and genomics.",
                },
                { kind: "note", lvl: 0, text: "4" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Text slide with a slightly offset gray duplicate title shadow behind the black title "Deep Learning" and small slide number "4" in the bottom-right corner.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرّف `Deep Learning` (التعلم العميق) في 3 نقط:",
                "1. بيحاول يتعلم تمثيلات للبيانات (`representations of data`) بمستويات متعددة من التجريد (`multiple levels of abstraction`).",
                "2. عادة بيشير لمجموعة من الخوارزميات والنماذج الحسابية المكونة من طبقات معالجة متعددة (`multiple processing layers`).",
                "3. الطرق دي حسنت بشكل كبير أحدث ما تم الوصول إليه (`state-of-the-art`) في مجالات كتير منها: التعرف على الكلام (`speech recognition`)، التصنيف (`classification`)، التعرف على الأنماط (`pattern recognition`)، اكتشاف الأدوية (`drug discovery`)، وعلم الجينوم (`genomics`).",
            ],
            keyTerms: [
                {
                    en: "Deep Learning",
                    ar: "خوارزميات ونماذج حسابية من طبقات معالجة متعددة لتعلم تمثيلات البيانات بمستويات تجريد متعددة",
                },
                {
                    en: "multiple levels of abstraction",
                    ar: "مستويات متعددة من التجريد في تعلم تمثيلات البيانات",
                },
            ],
            takeawayAr:
                "الـ `Deep Learning` بيتكون من طبقات معالجة متعددة لتعلم تمثيلات البيانات، وحسن الأداء في مجالات زي `speech recognition` و `classification` و `pattern recognition` و `drug discovery` و `genomics`.",
        },
        {
            num: 13,
            image: "slides/lec7/slide_013.webp",
            section: "أساسيات التعلم العميق والشبكات العصبية",
            hidden: false,
            titleEn: "Biological Inspiration",
            titleAr: "الإلهام البيولوجي",
            contentKind: "text+visual",
            verbatimEn: [{ kind: "heading", lvl: 0, text: "Biological Inspiration" }],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram of a biological neuron connecting to another cell on the right, with 11 labels:\n- Left/center cell body labels: "Cell body", "Nucleus", "Endoplasmic reticulum", "Mitochondrion", "Golgi apparatus", "Axon hillock".\n- Lower branching input structures: "Dendrite", "Dendritic branches".\n- Long horizontal shaft: "Axon".\n- Right branching outputs meeting the neighboring cell: "Telodendria", "Synaptic terminals".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Biological Inspiration` (الإلهام البيولوجي — الفكرة المستوحاة من الخلية العصبية الحقيقية).",
                "الصورة بتوضح تشريح خلية عصبية بيولوجية متصلة بخلية تانية على اليمين، وعليها 11 مسمى:",
                "- أجزاء جسم الخلية: `Cell body` (جسم الخلية)، `Nucleus` (النواة)، `Endoplasmic reticulum` (الشبكة الإندوبلازمية)، `Mitochondrion` (الميتوكوندريا)، `Golgi apparatus` (جهاز جولجي)، `Axon hillock` (هضبة المحور).",
                "- التفرعات تحت: `Dendrite` (التفرع الشجري)، `Dendritic branches` (الفروع الشجرية).",
                "- الامتداد الطويل: `Axon` (المحور العصبي).",
                "- النهايات اللي على اليمين عند التقاء الخلية التانية: `Telodendria` (التفرعات النهائية للمحور)، `Synaptic terminals` (النهايات المشبكية).",
            ],
            keyTerms: [
                { en: "Cell body", ar: "جسم الخلية العصبية" },
                { en: "Dendrite", ar: "التفرع الشجري (ومعاه `Dendritic branches`)" },
                {
                    en: "Axon",
                    ar: "المحور العصبي الممتد من جسم الخلية (عنده `Axon hillock`)",
                },
                {
                    en: "Telodendria / Synaptic terminals",
                    ar: "التفرعات النهائية والنهايات المشبكية المتصلة بالخلية المجاورة",
                },
            ],
            takeawayAr:
                "الصورة بتعرض أجزاء الخلية العصبية البيولوجية الـ 11 كمصدر للإلهام البيولوجي.",
        },
        {
            num: 14,
            image: "slides/lec7/slide_014.webp",
            section: "أساسيات التعلم العميق والشبكات العصبية",
            hidden: false,
            titleEn: "",
            titleAr: "نموذج العصبون الاصطناعي (بدون عنوان)",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: ["\\sum_{i} w_i x_i + b", "f\\left(\\sum_{i} w_i x_i + b\\right)"],
            visualTranscriptionEn:
                'Diagram of an artificial neuron model (source alt URL: http://cs231n.github.io/assets/nn1/neuron_model.jpeg) mapping biological neuron terms to math:\n- Green arrow on top-left labeled "axon from a neuron" carrying x_0, with weight w_0 above a red dot labeled "synapse".\n- Orange arrow labeled "dendrite" carrying w_0 x_0 into the blue circle labeled "cell body".\n- Two other black input arrows entering "cell body" labeled w_1 x_1 and w_2 x_2.\n- Inside the blue circle ("cell body"), left section shows sum_i w_i x_i + b and right section separated by a vertical line shows f.\n- Exiting right from f is a purple dot labeled "activation function" (with text "activation function" below in purple).\n- Green output arrow labeled "output axon" carries f(sum_i w_i x_i + b).',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد صورة من غير عنوان بتوضح نموذج العصبون الاصطناعي وتقابله مع مسميات الخلية العصبية البيولوجية:",
                "1. المدخلات: السهم الأخضر اللي فوق `axon from a neuron` جايب قيمة `x_0` وبتعدي على نقطة حمراء اسمها `synapse` (المشبك) مرتبطة بوزن `w_0`.",
                "2. السهم البرتقالي `dendrite` (التفرع الشجري) بيدخّل حاصل الضرب `w_0 x_0` جوه الدائرة الزرقاء `cell body` (جسم الخلية)، ومعاه مدخلين تانيين `w_1 x_1` و `w_2 x_2`.",
                "3. جوه `cell body`: الجزء الشمال بيحسب المجموع الموزون مع الـ `b`: `∑_i w_i x_i + b`، والجزء اليمين فيه الدالة `f`.",
                "4. بعد `f` في نقطة بنفسجية اسمها `activation function` (دالة التنشيط).",
                "5. الخرج بيطلع على السهم الأخضر `output axon` بقيمة `f(∑_i w_i x_i + b)`.",
            ],
            keyTerms: [
                {
                    en: "synapse",
                    ar: "المشبك (النقطة الحمراء حيث يُضرب المدخل `x_0` في الوزن `w_0`)",
                },
                {
                    en: "dendrite",
                    ar: "التفرع الشجري (يحمل `w_0 x_0` إلى `cell body`)",
                },
                { en: "cell body", ar: "جسم الخلية (يحسب `∑_i w_i x_i + b` ثم `f`)" },
                {
                    en: "activation function",
                    ar: "دالة التنشيط `f` التي تُنتج الخرج النهائي على `output axon`",
                },
            ],
            takeawayAr:
                "العصبون الاصطناعي بيجمع المدخلات المضروبة في أوزانها مع `b` (`∑_i w_i x_i + b`) ويطبق عليها `activation function` (`f`) لإنتاج الخرج.",
        },
        {
            num: 15,
            image: "slides/lec7/slide_015.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr: "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — linear",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "linear" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                { kind: "paragraph", lvl: 0, text: "f(x) = x" },
            ],
            tables: [],
            math: ["f(x) = x"],
            visualTranscriptionEn:
                'Top title (with gray duplicate shadow behind): "Step 3) Define model architecture" (black) and "(Alternatives for activation)" (red). Below it is a code snippet image: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with a red translucent oval circling "activation=\'relu\',". Below left: red label "linear" above a coordinate graph (x-axis: -10, -5, 0, 5, 10; y-axis: -10, -5, 0, 5, 10) showing a blue straight diagonal line through the origin from approximately (-8.5, -8.5) to (10, 10). Right of the graph: formula "f(x) = x".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتبدأ سلسلة بدائل `activation` في خطوة `Step 3) Define model architecture (Alternatives for activation)`.",
                "فوق في سطر كود: `model.add(Dense(128, activation='relu', use_bias=True))` وعليه دايرة حمراء حوالين `activation='relu',` عشان توضح مكان تحديد دالة التنشيط.",
                "أول بديل معروض هو الدالة الخطية `linear`.",
                "معادلتها: `f(x) = x` (يعني الخرج بيساوي الدخل زي ما هو).",
                "الرسم البياني بيوضح خط مستقيم أزرق بيمر بنقطة الأصل `(0, 0)` على محورين من `-10` لـ `10`.",
            ],
            keyTerms: [{ en: "linear", ar: "دالة تنشيط خطية معادلتها `f(x) = x`" }],
            takeawayAr:
                "بديل `linear` في معامل `activation` بيرجع نفس قيمة الدخل: `f(x) = x`.",
        },
        {
            num: 16,
            image: "slides/lec7/slide_016.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr: "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — sigmoid",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "sigmoid" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                { kind: "paragraph", lvl: 0, text: "f(x) = 1 / (1 - e^{-x})" },
            ],
            tables: [],
            math: ["f(x) = \\frac{1}{1 - e^{-x}}"],
            visualTranscriptionEn:
                'Same header (with gray shadow) and code strip: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with red oval on "activation=\'relu\',". Red label "sigmoid". Graph has x-axis ticks -10, -5, 0, 5, 10 and y-axis ticks 0.2, 0.4, 0.6, 0.8, 1; a blue S-shaped curve approaches 0 for negative x, crosses (0, 0.5), and approaches 1 for positive x. Formula to the right is literally printed on the slide as "f(x) = 1 / (1 - e^{-x})" (with a minus sign in the denominator).',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود الموضح لمكان `activation='relu',`.",
                "تاني بديل معروض هو `sigmoid`.",
                "الرسم البياني بيوضح منحنى أزرق على شكل حرف S: محور `x` من `-10` لـ `10`، ومحور `y` من `0` لـ `1`. المنحنى بيقرب من `0` للقيم السالبة، وبيعدي عند `0.5` لما `x = 0`، وبيقرب من `1` للقيم الموجبة.",
                "المعادلة المكتوبة حرفياً على السلايد: `f(x) = 1 / (1 - e^{-x})` (ملحوظة حرفية: السلايد نفسها طابعة علامة ناقص `-` في المقام كما هي ظاهر في الصورة).",
            ],
            keyTerms: [
                {
                    en: "sigmoid",
                    ar: "دالة تنشيط ذات منحنى S بين `0` و `1` (مكتوبة على السلايد بصيغة `1 / (1 - e^{-x})`)",
                },
            ],
            takeawayAr:
                "دالة `sigmoid` بترسم منحنى S قيمته بين `0` و `1` وبيعدي بـ `(0, 0.5)`، مع ملاحظة إن السلايد كاتبة المقام حرفياً بإشارة `-`.",
        },
        {
            num: 17,
            image: "slides/lec7/slide_017.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr: "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — tanh",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "tanh" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                { kind: "paragraph", lvl: 0, text: "f(x) = tanh(x)" },
            ],
            tables: [],
            math: ["f(x) = \\tanh(x)"],
            visualTranscriptionEn:
                'Same header (with gray shadow) and code strip: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with red oval on "activation=\'relu\',". Red label "tanh". Graph has x-axis ticks -10, -5, 0, 5, 10 and y-axis ticks -1, -0.5, 0, 0.5, 1; a blue S-shaped curve approaches -1 for negative x, passes through (0, 0), and approaches 1 for positive x. Formula to the right: "f(x) = tanh(x)".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود `model.add(Dense(128, activation='relu', use_bias=True))` مع دايرة حمراء على `activation='relu',`.",
                "تالت بديل هو `tanh`.",
                "معادلتها: `f(x) = tanh(x)`.",
                "الرسم البياني بيوضح منحنى أزرق على شكل S: محور `x` من `-10` لـ `10`، ومحور `y` من `-1` لـ `1`. المنحنى بيقرب من `-1` للقيم السالبة، وبيعدي بنقطة الأصل `(0, 0)`، وبيقرب من `1` للقيم الموجبة.",
            ],
            keyTerms: [
                {
                    en: "tanh",
                    ar: "دالة تنشيط معادلتها `f(x) = tanh(x)` وقيمتها بين `-1` و `1`",
                },
            ],
            takeawayAr:
                "دالة `tanh` (`f(x) = tanh(x)`) بترسم منحنى S متمركز عند `(0, 0)` وقيمته بين `-1` و `1`.",
        },
        {
            num: 18,
            image: "slides/lec7/slide_018.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr: "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — relu",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "relu" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                { kind: "paragraph", lvl: 0, text: "f(x) = max(0, x)" },
            ],
            tables: [],
            math: ["f(x) = \\max(0, x)"],
            visualTranscriptionEn:
                'Same header (with gray shadow) and code strip: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with red oval on "activation=\'relu\',". Red label "relu". Graph has x-axis ticks -10, -5, 0, 5, 10 and y-axis ticks 2, 4, 6, 8, 10; the line is flat at 0 for x <= 0 and rises linearly from (0, 0) to (10, 10). Formula to the right: "f(x) = max(0, x)".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود `model.add(Dense(128, activation='relu', use_bias=True))` مع دايرة حمراء على `activation='relu',`.",
                "رابع بديل هو `relu`.",
                "معادلتها: `f(x) = max(0, x)` — يعني بتاخد القيمة الأكبر بين الصفر و `x`.",
                "الرسم البياني (محور `x` من `-10` لـ `10`، ومحور `y` من `0` لـ `10`): الخط ثابت على `0` لكل قيم `x` السالبة أو الصفر، وبعدين بيطلع خط مستقيم من `(0, 0)` لـ `(10, 10)`.",
            ],
            keyTerms: [{ en: "relu", ar: "دالة تنشيط معادلتها `f(x) = max(0, x)`" }],
            takeawayAr:
                "دالة `relu` (`f(x) = max(0, x)`) بتخرج `0` عند القيم السالبة وبتخرج `x` زي ما هي عند القيم الموجبة.",
        },
        {
            num: 19,
            image: "slides/lec7/slide_019.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr:
                "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — softplus",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "softplus" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                { kind: "paragraph", lvl: 0, text: "f(x) = ln[1 + e^x]" },
            ],
            tables: [],
            math: ["f(x) = \\ln[1 + e^x]"],
            visualTranscriptionEn:
                'Same header (with gray shadow) and code strip: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with red oval on "activation=\'relu\',". Red label "softplus". Graph with x-axis labeled "x" (ticks -3, -2, -1, 0, 1, 2, 3) and y-axis labeled "f(x)" (ticks -1, 0, 1, 2, 3). Legend shows blue line "Softplus" and red line "Rectifier". The red Rectifier line is 0 for x <= 0 and rises straight to (3, 3). The blue Softplus curve stays smoothly above 0 (near 0 at x=-3, between 0 and 1 at x=0) and gets very close to the red line as x approaches 3. Formula to the right: "f(x) = ln[1 + e^x]".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود `model.add(Dense(128, activation='relu', use_bias=True))` مع دايرة حمراء على `activation='relu',`.",
                "خامس بديل هو `softplus`.",
                "معادلتها: `f(x) = ln[1 + e^x]`.",
                "الرسم البياني (محور `x` من `-3` لـ `3`، ومحور `f(x)` من `-1` لـ `3`) بيقارن منحنيين حسب مفتاح الرسم:",
                "- الخط الأحمر (`Rectifier`): عند الصفر للسالب وبعدين خط مستقيم طالع لـ `(3, 3)`.",
                "- المنحنى الأزرق (`Softplus`): ناعم ومرفوع شوية فوق الصفر (بيقرب من `0` عند `-3`، وبيبقى بين `0` و `1` عند `x = 0`) وبعدين بيقرب جداً من الخط الأحمر لما `x` توصل `3`.",
            ],
            keyTerms: [
                {
                    en: "softplus",
                    ar: "دالة تنشيط معادلتها `f(x) = ln[1 + e^x]` مرسومة باللون الأزرق مقارنةً بـ `Rectifier`",
                },
            ],
            takeawayAr:
                "دالة `softplus` (`f(x) = ln[1 + e^x]`) بتمثل منحنى ناعم فوق الصفر بيقرب تدريجياً من خط `Rectifier` كل ما `x` تكبر.",
        },
        {
            num: 20,
            image: "slides/lec7/slide_020.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr:
                "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — LeakyReLU",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "LeakyReLU" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
            ],
            tables: [],
            math: ["f(y) = y", "f(y) = ay"],
            visualTranscriptionEn:
                'Same title "Step 3) Define model architecture (Alternatives for activation)" (visually wrapped and overlapping behind the code strip "model.add(Dense(128, activation=\'relu\', use_bias=True))" and red oval on "activation=\'relu\',", with "(Alternatives for activation)" duplicated in gray above). Red label "LeakyReLU" overlaps slightly with "for activation)". Graph has horizontal axis labeled "y" and vertical axis labeled "f(y)". A black piecewise-linear curve meets at the origin: for y > 0 it is labeled "f(y) = y" (steeper upward line), and for y < 0 it is labeled "f(y) = ay" (small positive slope below the horizontal axis).',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود `model.add(Dense(128, activation='relu', use_bias=True))` (في السلايد دي النص والعنوان متداخلين بصرياً مع شريط الكود بسبب تنسيق الشريحة).",
                "سادس بديل معروض هو `LeakyReLU`.",
                "الرسم البياني بيستخدم المحور الأفقي `y` والمحور الرأسي `f(y)`، وبيقسم الدالة لجزئين بيلتقوا عند نقطة الأصل:",
                "- للقيم الموجبة (`y > 0`): مكتوب جنب الخط `f(y) = y` (خط مايل طالع لفوق).",
                "- للقيم السالبة (`y < 0`): مكتوب جنب الخط `f(y) = ay` (ميل صغير تحت المحور الأفقي بدل ما تبقى صفر).",
            ],
            keyTerms: [
                {
                    en: "LeakyReLU",
                    ar: "دالة تنشيط مرسومة بجزئين: `f(y) = y` للموجب و `f(y) = ay` للسالب",
                },
            ],
            takeawayAr:
                "دالة `LeakyReLU` بتطبق `f(y) = y` للقيم الموجبة و `f(y) = ay` (بميل خفيف) للقيم السالبة.",
        },
        {
            num: 21,
            image: "slides/lec7/slide_021.webp",
            section: "دوال التنشيط (Activation Functions)",
            hidden: false,
            titleEn:
                "Step 3) Define model architecture (Alternatives for activation)",
            titleAr: "الخطوة 3) تعريف معمارية النموذج (بدائل دالة التنشيط) — softmax",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Step 3) Define model architecture (Alternatives for activation)",
                },
                { kind: "paragraph", lvl: 0, text: "softmax" },
                {
                    kind: "code",
                    lvl: 0,
                    text: "model.add(Dense(128, activation='relu', use_bias=True))",
                },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "σ(z)_{jj} = e^{z_{jj}} / ∑_{k=1}^{K} e^{z_k}   for jj = 1, ..., K",
                },
            ],
            tables: [],
            math: [
                "\\sigma(z)_{jj} = \\frac{e^{z_{jj}}}{\\sum_{k=1}^{K} e^{z_k}} \\quad for \\; jj = 1, \\dots, K",
            ],
            visualTranscriptionEn:
                'Same header (with gray shadow) and code strip: "model.add(Dense(128, activation=\'relu\', use_bias=True))" with red oval on "activation=\'relu\',". Red label "softmax". No graph is shown; below is the large equation literally printed with "jj" subscripts: "σ(z)_{jj} = e^{z_{jj}} / ∑_{k=1}^{K} e^{z_k}  for jj = 1, ..., K".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "نفس العنوان وسطر الكود `model.add(Dense(128, activation='relu', use_bias=True))` مع دايرة حمراء على `activation='relu',`.",
                "سابع بديل معروض هو `softmax`، ومفيش رسم بياني على السلايد دي — فيها المعادلة فقط.",
                "المعادلة مكتوبة حرفياً على السلايد باستخدام الرمز `jj`: `σ(z)_{jj} = e^{z_{jj}} / ∑_{k=1}^{K} e^{z_k}` لكل `jj = 1, ..., K`.",
                "بمعنى بسيط: لكل عنصر `jj` من أصل `K` عناصر، بنحسب `e` مرفوعة لقيمة `z_{jj}` ونقسمها على مجموع `e^{z_k}` لكل العناصر من `k=1` لحد `K`.",
            ],
            keyTerms: [
                {
                    en: "softmax",
                    ar: "دالة تنشيط تقسم `e^{z_{jj}}` على مجموع `e^{z_k}` من `k = 1` إلى `K` (مكتوبة على السلايد بالفهرس `jj`)",
                },
            ],
            takeawayAr:
                "دالة `softmax` بتحسب `e^{z_{jj}} / ∑_{k=1}^K e^{z_k}` لكل `jj = 1, ..., K` كما هي مكتوبة على السلايد.",
        },
        {
            num: 22,
            image: "slides/lec7/slide_022.webp",
            section: "الشبكات العصبية التغذوية الأمامية (Feedforward)",
            hidden: false,
            titleEn: "Feedforward Neural Network",
            titleAr: "الشبكة العصبية التغذوية الأمامية",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Feedforward Neural Network" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Feedforward Neural Network" (with gray shadow behind) showing 3 layers connected left-to-right by directed arrows:\n- "Input layer": 4 green circles labeled x_1, x_2, x_3, x_4.\n- "Hidden layer": 5 purple unlabeled circles (top circle partially overlapped by the text "layer").\n- "Output layer": 1 pink/red circle labeled y_1.\nEvery input node connects via arrows to every hidden node, and every hidden node connects via arrows to y_1.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض رسمة `Feedforward Neural Network` (الشبكة العصبية التغذوية الأمامية) مكونة من 3 طبقات بالترتيب من الشمال لليمين:",
                "1. `Input layer` (طبقة الإدخال): فيها 4 عقد خضراء (`x_1, x_2, x_3, x_4`).",
                "2. `Hidden layer` (طبقة مخفية واحدة): فيها 5 عقد بنفسجي (العقدة اللي فوق متداخلة شوية مع كلمة `layer`).",
                "3. `Output layer` (طبقة الإخراج): فيها عقدة واحدة حمراء/وردي اسمها `y_1`.",
                "كل عقدة في طبقة الإدخال واصلة بأسهم لكل عقدة في الطبقة المخفية، وكل عقدة في الطبقة المخفية واصلة بسهم لـ `y_1`.",
            ],
            keyTerms: [
                {
                    en: "Feedforward Neural Network",
                    ar: "شبكة عصبية مكونة في الرسم من `Input layer` و `Hidden layer` واحدة و `Output layer`",
                },
                { en: "Input layer", ar: "طبقة الإدخال (`x_1` إلى `x_4`)" },
                { en: "Hidden layer", ar: "الطبقة المخفية (5 عقد في الرسم)" },
                { en: "Output layer", ar: "طبقة الإخراج (`y_1`)" },
            ],
            takeawayAr:
                "الشبكة العصبية التغذوية الأمامية في الرسم فيها 4 مدخلات (`x_1..x_4`) → طبقة مخفية واحدة (5 عقد) → مخرج واحد (`y_1`).",
        },
        {
            num: 23,
            image: "slides/lec7/slide_023.webp",
            section: "الشبكات العصبية التغذوية الأمامية (Feedforward)",
            hidden: false,
            titleEn: "Feedforward Deep Networks",
            titleAr: "الشبكات العميقة التغذوية الأمامية",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Feedforward Deep Networks" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Feedforward Deep Networks" (with gray shadow behind) showing 5 layers connected left-to-right by directed arrows:\n- "Input layer": 4 green circles labeled x_1, x_2, x_3, x_4.\n- First "Hidden layer": 6 purple circles (top circle partially overlapped by the word "layer").\n- Second "Hidden layer": 5 purple circles.\n- Third "Hidden layer": 4 purple circles.\n- "Output layer": 1 pink/red circle labeled y_1.\nEvery node in each layer connects via directed arrows to every node in the next layer.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض رسمة `Feedforward Deep Networks` (الشبكات العميقة التغذوية الأمامية) — الفرق هنا إن في أكتر من طبقة مخفية (3 طبقات مخفية):",
                "1. `Input layer` (طبقة الإدخال): 4 عقد خضراء (`x_1, x_2, x_3, x_4`).",
                "2. الطبقة المخفية الأولى (`Hidden layer`): 6 عقد بنفسجي.",
                "3. الطبقة المخفية التانية (`Hidden layer`): 5 عقد بنفسجي.",
                "4. الطبقة المخفية التالتة (`Hidden layer`): 4 عقد بنفسجي.",
                "5. `Output layer` (طبقة الإخراج): عقدة واحدة حمراء/وردي (`y_1`).",
                "كل عقدة في أي طبقة واصلة بأسهم لكل عقدة في الطبقة اللي بعدها.",
            ],
            keyTerms: [
                {
                    en: "Feedforward Deep Networks",
                    ar: "شبكات تغذوية أمامية بعدة طبقات مخفية (3 طبقات مخفية في الرسم)",
                },
            ],
            takeawayAr:
                "الرسم بيوضح `Feedforward Deep Networks` فيها 3 طبقات مخفية (6 ثم 5 ثم 4 عقد) بين `Input layer` و `Output layer`.",
        },
        {
            num: 24,
            image: "slides/lec7/slide_024.webp",
            section: "الشبكات العصبية التغذوية الأمامية (Feedforward)",
            hidden: false,
            titleEn: "Feedforward Deep Networks",
            titleAr: "الشبكات العميقة التغذوية الأمامية — خصائص",
            contentKind: "visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Feedforward Deep Networks" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Title "Feedforward Deep Networks" (with gray shadow behind). Below it is an image containing 7 blue-bulleted statements:\n• Feedforward deep networks, a.k.a. multilayer perceptrons (MLPs), are parametric functions composed of several parametric functions.\n• Each layer of the network defines one of these sub-functions.\n• Each layer (sub-function) has multiple inputs and multiple outputs.\n• Each layer composed of many units (scalar output of the layer).\n• We sometimes refer to each unit as a feature.\n• Each unit is usually a simple transformation of its input.\n• The entire network can be very complex.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد فيها صورة لنص من 7 نقط بتشرح `Feedforward Deep Networks`:",
                "1. بتُعرف أيضاً باسم `multilayer perceptrons (MLPs)`، وهي دوال بارامترية (`parametric functions`) مكونة من عدة دوال بارامترية.",
                "2. كل طبقة (`layer`) في الشبكة بتعرّف واحدة من الدوال الفرعية دي (`sub-functions`).",
                "3. كل طبقة/دالة فرعية ليها مدخلات متعددة ومخرجات متعددة (`multiple inputs and multiple outputs`).",
                "4. كل طبقة مكونة من وحدات كتير (`many units`)، والوحدة هي خرج عددي (`scalar output`) للطبقة.",
                "5. أحياناً بنشير لكل وحدة على إنها خاصية (`feature`).",
                "6. كل وحدة عادة بتكون تحويل بسيط (`simple transformation`) للمدخل بتاعها.",
                "7. لكن الشبكة كلها على بعضها ممكن تكون معقدة جداً (`very complex`).",
            ],
            keyTerms: [
                {
                    en: "multilayer perceptrons (MLPs)",
                    ar: "الاسم الآخر لـ `Feedforward deep networks`",
                },
                {
                    en: "sub-functions",
                    ar: "الدوال الفرعية التي تمثل كل طبقة منها دالة فرعية داخل الشبكة",
                },
                {
                    en: "units / feature",
                    ar: "الوحدات التي تتكون منها الطبقة (خرج عددي) ويُشار إليها أحياناً كـ `feature`",
                },
            ],
            takeawayAr:
                "شبكات الـ `MLPs` هي دوال مركبة من طبقات فرعية بسيطة (`units/features`) لكن مجموعها بيكون شبكة ممكن تبقى معقدة جداً.",
        },
        {
            num: 25,
            image: "slides/lec7/slide_025.webp",
            section: "الشبكات الالتفافية (Convolutional Networks)",
            hidden: false,
            titleEn: "Convolutional Networks",
            titleAr: "الشبكات الالتفافية",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Convolutional Networks" },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "Convolutional  networks  are  simply neural networks that use convolution in    place    of    general    matrix multiplication in at least one of their layers.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Title "Convolutional Networks" (with gray shadow offset above). Left side text: "Convolutional networks are simply neural networks that use convolution in place of general matrix multiplication in at least one of their layers." Right side vertical block diagram reading bottom-to-top with upward arrows:\n- "Input to layer"\n- Arrow up into outer container labeled "Convolutional Layer" containing 3 stacked boxes connected by upward arrows:\n  1. "Convolution stage: Affine transform"\n  2. "Detector stage: Nonlinearity e.g., rectified linear"\n  3. "Pooling stage"\n- Arrow up to "Next layer".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Convolutional Networks` (الشبكات الالتفافية).",
                "النص على الشمال بيعرفها ببساطة: هي شبكات عصبية بتستخدم الالتفاف (`convolution`) بدلاً من ضرب المصفوفات العام (`general matrix multiplication`) في طبقة واحدة على الأقل من طبقاتها.",
                "المخطط على اليمين بيوضح مكونات الطبقة الالتفافية من تحت لفوق (باتجاه الأسهم):",
                "1. `Input to layer` (المدخل للطبقة).",
                "2. داخل مربع `Convolutional Layer` في 3 مراحل متتالية:",
                "   - `Convolution stage: Affine transform` (مرحلة الالتفاف: تحويل أفيني).",
                "   - `Detector stage: Nonlinearity e.g., rectified linear` (مرحلة الكاشف: لاخطية مثل `rectified linear`).",
                "   - `Pooling stage` (مرحلة التجميع).",
                "3. الخرج طالع فوق إلى `Next layer` (الطبقة التالية).",
            ],
            keyTerms: [
                {
                    en: "Convolutional networks",
                    ar: "شبكات عصبية تستخدم `convolution` بدل ضرب المصفوفات العام في طبقة واحدة على الأقل",
                },
                {
                    en: "Convolution stage: Affine transform",
                    ar: "المرحلة الأولى داخل `Convolutional Layer`",
                },
                {
                    en: "Detector stage: Nonlinearity",
                    ar: "المرحلة الثانية داخل `Convolutional Layer` (مثالها: `rectified linear`)",
                },
                {
                    en: "Pooling stage",
                    ar: "المرحلة الثالثة داخل `Convolutional Layer`",
                },
            ],
            takeawayAr:
                "الشبكة الالتفافية بتستخدم `convolution` بدل ضرب المصفوفات العام في طبقة واحدة على الأقل، والطبقة الالتفافية في الرسم فيها: `Convolution stage` ثم `Detector stage` ثم `Pooling stage`.",
        },
        {
            num: 26,
            image: "slides/lec7/slide_026.webp",
            section: "الشبكات العصبية المتكررة (RNNs)",
            hidden: false,
            titleEn: "Recurrent neural network",
            titleAr: "الشبكة العصبية المتكررة",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Recurrent neural network" },
                { kind: "note", lvl: 0, text: "Figure: Richard3S6o5cher" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Recurrent neural network" (blue, overlapping gray shadow behind) showing an unrolled 3-step RNN from left to right:\n- Incoming horizontal red arrow enters vertical box s_{t-1} (4 red circles); bottom horizontal box x_{t-1} (4 red circles) feeds upward into s_{t-1}; upward arrow exits to y_{t-1}.\n- Horizontal red arrow labeled W connects s_{t-1} to s_t (4 red circles); x_t (4 red circles) feeds upward into s_t; upward arrow exits to y_t.\n- Horizontal red arrow labeled W connects s_t to s_{t+1} (4 red circles); x_{t+1} (4 red circles) feeds upward into s_{t+1}; upward arrow exits to y_{t+1}; outgoing horizontal red arrow exits right from s_{t+1}.\nBottom-right credit: "Figure: Richard Socher" (overlapping slide number "365", extracted literally as "Figure: Richard3S6o5cher").',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض رسمة توضيحية لـ `Recurrent neural network` (الشبكة العصبية المتكررة) مفرودة عبر 3 خطوات زمنية من الشمال لليمين:",
                "1. عند الخطوة `t-1`: المدخل `x_{t-1}` (4 دوائر حمراء) بيدخل لفوق على الحالة `s_{t-1}` (ومعاها سهم جاي من الشمال من الخطوة السابقة)، وبتخرج `y_{t-1}`.",
                "2. سهم أفقي مكتوب عليه `W` بيربط `s_{t-1}` بالحالة اللي بعدها `s_t` عند الخطوة `t`، واللي بيدخلها كمان `x_t` وبتخرج `y_t`.",
                "3. سهم أفقي تاني مكتوب عليه `W` بيربط `s_t` بالحالة `s_{t+1}` عند الخطوة `t+1`، واللي بيدخلها `x_{t+1}` وبتخرج `y_{t+1}`، وبعدين سهم طالع لليمين لباقي التسلسل.",
                "في أسفل اليمين مصدر الشكل: `Figure: Richard Socher` (ومندمج مع رقم الشريحة القديم `365`).",
            ],
            keyTerms: [
                {
                    en: "Recurrent neural network",
                    ar: "شبكة مفرودة في الرسم عبر خطوات متتالية (`t-1`, `t`, `t+1`) تنتقل فيها الحالة `s` عبر سهم `W`",
                },
            ],
            takeawayAr:
                "الرسم بيوضح إزاي الـ `RNN` في كل خطوة زمنية بتاخد المدخل الحالي `x` والحالة السابقة `s` عبر `W` علشان تنتج الحالة الجديدة والمخرج `y`.",
        },
        {
            num: 27,
            image: "slides/lec7/slide_027.webp",
            section: "الشبكات العصبية المتكررة (RNNs)",
            hidden: false,
            titleEn: "Gated RNNs",
            titleAr: "الشبكات العصبية المتكررة ذات البوابات",
            contentKind: "text+visual",
            verbatimEn: [{ kind: "heading", lvl: 0, text: "Gated RNNs" }],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Title "Gated RNNs" (blue, overlapping gray shadow behind). Slide shows 4 different gated-cell diagrams:\n1. Top-left diagram (diamond peach shading on gray background):\n   - Bottom teal circle labeled "NET INPUT".\n   - Right-bottom green circle labeled "INPUT GATE" (controls blue dot on path to center).\n   - Center red circle labeled "CEC" with a self-loop going through a blue dot labeled "1.0" connected to left green circle labeled "FORGET GATE".\n   - Right-top green circle labeled "OUTPUT GATE" (controls blue dot on path upward to top edge).\n   - Top edge label (partially clipped): "NET OUTPUT".\n2. Top-center diagram (dashed rounded border):\n   - Left input "x" connects to circle "h" ("updating term"), top circle "σ" ("forget gate"), bottom-left circle "σ" ("input gate"), and bottom-right circle "σ" ("output gate").\n   - Center circle "+" receives modulated output from "h" (gated by input gate) and blue loop "c_{t-1}" (gated by forget gate), outputs "c_t", which passes through output-gate modulation to output "m_t" on the right.\n   - Blue feedback line labeled "m_{t-1}" loops back from right to the three "σ" gates and "h".\n3. Top-right diagram (vertical light-blue node graph):\n   - Nodes: "h_{t-1}" (top-left), "h_t" (top-right), "h̃_t" (below h_t), "z_t" (below h̃_t), "r_t" (below z_t), "x_t" (bottom).\n   - Solid arrows: h_{t-1} -> h_t; h_{t-1} -> h̃_t; h_{t-1} -> z_t; h_{t-1} -> r_t; x_t -> r_t; x_t -> z_t; x_t -> h̃_t; h̃_t -> h_t.\n   - Dashed arrows: from r_t up to the h_{t-1} -> h̃_t edge; from z_t splitting up to the h_{t-1} -> h_t edge and the h̃_t -> h_t edge.\n4. Bottom diagram (rectangular memory cell block):\n   - Left arrow "memory cell input" passes through a dot controlled by bottom arrow "Input gate" into the inner rectangle.\n   - Inner rectangle has a top self-loop labeled "self-recurrent connection" controlled by top arrow "forget gate".\n   - Right arrow "memory cell output" exits through a dot controlled by bottom arrow "output gate".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Gated RNNs` (الشبكات المتكررة ذات البوابات). مفيش نص شرح، السلايد بتعرض 4 رسومات مختلفة لفكرة البوابات وخلايا الذاكرة:",
                "1. الرسم فوق على الشمال: دائرة حمراء في النص اسمها `CEC` وليها حلقة ذاتية مكتوب تحتها `1.0` ومرتبطة بـ `FORGET GATE` (بوابة النسيان)، ومدخل تحت `NET INPUT` متحكم فيه `INPUT GATE` (بوابة الإدخال)، ومخرج فوق مقصوص جزئياً اسمه `NET OUTPUT` متحكم فيه `OUTPUT GATE` (بوابة الإخراج).",
                "2. الرسم فوق في النص (بإطار متقطع): الدخل `x` بيدخل على `h` (`updating term` — حد التحديث) و على 3 بوابات `σ` هي: `forget gate` (فوق)، `input gate` (تحت شمال)، `output gate` (تحت يمين). في النص دايرة `+` بتجمع اللي جاي من `h` (بعد بوابة الإدخال) مع القيمة القديمة `c_{t-1}` (بعد بوابة النسيان) لإخراج `c_t`، ومنه الخرج `m_t` (مع خط أزرق راجع اسمه `m_{t-1}` للبوابات التلاتة و `h`).",
                "3. الرسم فوق على اليمين: مخطط عقد زرقاء بيوضح `h_{t-1}` و `x_t` متصلين بـ `r_t` و `z_t` و `h̃_t` و `h_t`؛ والأسهم المتقطعة بتبين إن `r_t` بتأثر على الوصلة بين `h_{t-1}` و `h̃_t`، وإن `z_t` بتتفرع وتأثر على الوصلة بين `h_{t-1}` و `h_t` والوصلة بين `h̃_t` و `h_t`.",
                "4. الرسم تحت: مربع خلية الذاكرة — على الشمال `memory cell input` بتتحكم فيه `Input gate`، وجوه مستطيل ليه حلقة `self-recurrent connection` بتتحكم فيها `forget gate`، وعلى اليمين `memory cell output` بتتحكم فيه `output gate`.",
            ],
            keyTerms: [
                {
                    en: "Gated RNNs",
                    ar: "شبكات متكررة تعتمد على بوابات تحكم (معروضة عبر 4 مخططات)",
                },
                {
                    en: "forget gate",
                    ar: "بوابة النسيان (تظهر في الرسومات للتحكم في الحلقة الذاتية/الحالة السابقة)",
                },
                { en: "input gate", ar: "بوابة الإدخال (تتحكم فيما يدخل إلى الخلية)" },
                { en: "output gate", ar: "بوابة الإخراج (تتحكم فيما يخرج من الخلية)" },
                {
                    en: "CEC",
                    ar: "الرمز الموجود في مركز الرسم الأول على الشمال والمرتبط بالحلقة `1.0`",
                },
                {
                    en: "self-recurrent connection",
                    ar: "الوصلة الذاتية المتكررة في الرسم السفلي",
                },
            ],
            takeawayAr:
                "السلايد بتعرض 4 مخططات لخلايا الـ `Gated RNNs`، بتشترك في استخدام بوابات (`input gate` و `forget gate` و `output gate` أو العقد `r_t` و `z_t`) لتنظيم تدفق المعلومات والذاكرة.",
        },
        {
            num: 28,
            image: "slides/lec7/slide_028.webp",
            section: "الشبكات العصبية المتكررة (RNNs)",
            hidden: false,
            titleEn: "Recurrent neural network",
            titleAr: "الشبكة العصبية المتكررة — نموذج التسلسل",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Recurrent neural network" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Recurrent neural network" (blue, overlapping gray shadow behind) showing an unrolled RNN across positions i-1, i, i+1 with ellipses "..." on both ends:\n- Bottom horizontal boxes (4 pink circles each): x_{i-1}, x_i, x_{i+1}.\n- Vertical boxes (4 pink circles each): h_{i-1}, h_i, h_{i+1}.\n- Each x box feeds upward-then-right into its corresponding h box.\n- Horizontal arrows labeled W connect "..." -> h_{i-1} -> h_i -> h_{i+1} -> "...".\n(No y output arrows are shown in this diagram.)',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض شكل مبسط تاني لـ `Recurrent neural network` (من غير أسهم مخرجات `y`).",
                "تحت في 3 صناديق أفقية (كل واحد 4 دوائر وردي): `x_{i-1}`، `x_i`، `x_{i+1}` وبينهم ثلاث نقط `...` على اليمين والشمال للدلالة على امتداد التسلسل.",
                "كل `x` بتدخل لفوق على الصندوق العمودي المقابل ليها: `h_{i-1}`، `h_i`، `h_{i+1}` (كل واحد 4 دوائر وردي).",
                "الأسهم الأفقية المكتوب عليها `W` بتنقل الحالة من `...` إلى `h_{i-1}` ثم `h_i` ثم `h_{i+1}` ثم `...`.",
            ],
            keyTerms: [
                {
                    en: "h_{i-1}, h_i, h_{i+1}",
                    ar: "الحالات المتتابعة في الشبكة المتكررة التي تنتقل عبر الأسهم `W`",
                },
            ],
            takeawayAr:
                "نسخة مبسطة للـ `RNN` بتوري ارتباط المدخلات `x_{i-1}, x_i, x_{i+1}` بالحالات المخفية `h_{i-1}, h_i, h_{i+1}` عبر `W`.",
        },
        {
            num: 29,
            image: "slides/lec7/slide_029.webp",
            section: "نماذج التسلسل إلى التسلسل (Seq2Seq)",
            hidden: false,
            titleEn: "Sequence-to-Sequence Model",
            titleAr: "نموذج التسلسل إلى التسلسل",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Sequence-to-Sequence Model" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Sequence-to-Sequence Model" (blue, overlapping gray shadow behind) split into two halves around a central green vertical rectangle labeled "c":\n- Left half (encoder-style RNN): "..." -> h_{i-1} -> h_i -> h_{i+1} -> "..." connected by arrows labeled W, each receiving a pink 4-circle input vector below it (x_{i-1}, x_i, x_{i+1}, with "..." on both ends).\n- Center: green vertical rectangle labeled "c" (receives arrow from left "..." and sends arrow to right "...").\n- Right half (decoder-style RNN): "..." -> l_{i-1} -> l_i -> l_{i+1} -> "..." (vertical 4-circle pink boxes) connected by arrows labeled W. An arrow from "..." below enters l_{i-1}. Each l box sends an arrow from its top down into a horizontal 4-circle pink output box: l_{i-1} -> y_{i-1}, which feeds into l_i; l_i -> y_i, which feeds into l_{i+1}; l_{i+1} -> y_{i+1}, followed by "...".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض مخطط `Sequence-to-Sequence Model` (نموذج التسلسل إلى التسلسل) مكون من نصين بيفصل بينهم مستطيل أخضر اسمه `c`:",
                "1. النص الشمال: بياخد المدخلات `x_{i-1}` و `x_i` و `x_{i+1}` وبيحدث الحالات `h_{i-1}` ثم `h_i` ثم `h_{i+1}` عبر أسهم `W` (زي السلايد اللي فاتت) وبعدين بيبعت النتيجة للمستطيل الأخضر `c` في النص.",
                "2. في النص: المستطيل الأخضر `c` اللي بينقل المعلومة من النص الشمال للنص اليمين.",
                "3. النص اليمين: الحالات `l_{i-1}` و `l_i` و `l_{i+1}` متوصلة ببعض عبر أسهم `W`. كل خطوة بتطلع مخرج `y` (مربع أفقي 4 دوائر وردي) وبترجع تدخّله للخطوة اللي بعدها: `l_{i-1}` بتطلع `y_{i-1}` اللي بيدخل لـ `l_i`، وبعدين `l_i` بتطلع `y_i` اللي بيدخل لـ `l_{i+1}`، وبعدين `l_{i+1}` بتطلع `y_{i+1}`.",
            ],
            keyTerms: [
                {
                    en: "Sequence-to-Sequence Model",
                    ar: "نموذج من جزأين يتوسطهما التمثيل `c` لتحويل تسلسل مدخلات `x` إلى تسلسل مخرجات `y`",
                },
                { en: "c", ar: "المستطيل الأخضر الوسيط بين جزأي النموذج" },
            ],
            takeawayAr:
                "نموذج `Sequence-to-Sequence` بيقرأ تسلسل المدخلات `x` في حالات `h`، ويعدّيها خلال المستطيل `c`، وبعدين يولد تسلسل المخرجات `y` عبر حالات `l` حيث كل مخرج بيغذي الخطوة اللي بعده.",
        },
        {
            num: 30,
            image: "slides/lec7/slide_030.webp",
            section: "نماذج التسلسل إلى التسلسل (Seq2Seq)",
            hidden: false,
            titleEn: "Sequence to sequence",
            titleAr: "التسلسل إلى التسلسل",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Sequence to sequence" },
                {
                    kind: "note",
                    lvl: 0,
                    text: "Credit: Jay Alammarz https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Neural Machine Translation" / "SEQUENCE TO SEQUENCE MODEL" inside an outer blue rounded frame:\n- Left green box labeled "Encoding Stage" containing a solid green square labeled "Encoder RNN".\n- A gray arrow points right from "Encoding Stage" to "Decoding Stage".\n- Right purple box labeled "Decoding Stage" containing a solid purple square labeled "Decoder RNN".\n- Underneath the Encoding Stage are 3 green French words spaced left to right: "Je", "suis", "étudiant".\nBottom-right credit: "Credit: Jay Alammarz https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/" (slide number "416" overlaps "attention/").',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض شكل توضيحي لـ `Sequence to sequence` في تطبيق `Neural Machine Translation` (الترجمة الآلية العصبية).",
                "المخطط متقسم لمرحلتين جوه إطار أزرق:",
                "1. المرحلة الشمال (خضراء): `Encoding Stage` (مرحلة التشفير) وجواها مربع `Encoder RNN`، وتحتها تلات كلمات فرنسية هي `Je` و `suis` و `étudiant`.",
                "2. سهم رمادي بينقل من `Encoding Stage` إلى المرحلة اليمين.",
                "3. المرحلة اليمين (بنفسجي): `Decoding Stage` (مرحلة فك التشفير) وجواها مربع `Decoder RNN`.",
                "أسفل اليمين مكتوب المصدر: `Credit: Jay Alammarz` مع الرابط (مع تداخل طفيف لرقم الشريحة القديم `416` مع كلمة `attention/`).",
            ],
            keyTerms: [
                {
                    en: "Neural Machine Translation",
                    ar: "عنوان المثال التوضيحي للترجمة الآلية العصبية",
                },
                {
                    en: "Encoding Stage / Encoder RNN",
                    ar: "المرحلة الأولى الخضراء في المخطط",
                },
                {
                    en: "Decoding Stage / Decoder RNN",
                    ar: "المرحلة الثانية البنفسجية في المخطط",
                },
            ],
            takeawayAr:
                "مخطط `Seq2Seq` في `Neural Machine Translation` بيتكون من `Encoding Stage (Encoder RNN)` بتستلم `Je suis étudiant` وسهم بينقل إلى `Decoding Stage (Decoder RNN)`.",
        },
        {
            num: 31,
            image: "slides/lec7/slide_031.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Attention",
            titleAr: "آلية الانتباه",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Attention" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The basic idea behind the attention mechanism is directing the focus on important factors when processing data.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Attention is a fancy name for weighted average.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Two bullets on the left:\n• The basic idea behind the attention mechanism is directing the focus on important factors when processing data.\n• Attention is a fancy name for weighted average.\nRight side shows two side-by-side photo pairs illustrating visual focus:\n- Top pair: original photo of a red "STOP" road sign in front of blue sky, clouds, trees, and hills (left); darkened copy with a bright white spotlight focused solely on the "STOP" sign (right).\n- Bottom pair: original photo of people sitting in a green rowboat on water near trees (left); darkened copy with a bright white spotlight focused on the people inside the boat (right).',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتشرح فكرة `Attention` (الانتباه) في نقطتين:",
                "1. الفكرة الأساسية ورا آلية الانتباه هي توجيه التركيز على العوامل المهمة (`important factors`) أثناء معالجة البيانات.",
                "2. `Attention` هو مجرد اسم شيك للمتوسط الموزون (`weighted average`).",
                "على اليمين في زوجين من الصور للتوضيح البصري:",
                "- فوق: صورة علامة طريق `STOP` كاملة، وجنبها نفس الصورة مضلمة مع تسليط إضاءة/تركيز على علامة `STOP` فقط.",
                "- تحت: صورة أشخاص في قارب أخضر، وجنبها نفس الصورة مضلمة مع تسليط التركيز على الأشخاص جوه القارب.",
            ],
            keyTerms: [
                {
                    en: "Attention",
                    ar: "توجيه التركيز على العوامل المهمة عند معالجة البيانات، وبعبارة السلايد: اسم آخر للـ `weighted average`",
                },
                { en: "weighted average", ar: "المتوسط الموزون" },
            ],
            takeawayAr:
                "فكرة `Attention` هي التركيز على العوامل المهمة أثناء معالجة البيانات، وعملياً هي `weighted average`.",
        },
        {
            num: 32,
            image: "slides/lec7/slide_032.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Sequence to sequence with attention",
            titleAr: "التسلسل إلى التسلسل مع الانتباه",
            contentKind: "text+visual",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Sequence to sequence with attention",
                },
                { kind: "note", lvl: 0, text: "Credit: Jay Alammarz" },
                { kind: "note", lvl: 0, text: "421" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Diagram titled "Neural Machine Translation" / "SEQUENCE TO SEQUENCE MODEL WITH ATTENTION" inside an outer blue rounded frame:\n- Left green box labeled "Encoding Stage" containing a solid green square labeled "Encoder RNN".\n- Gray arrow pointing right to "Decoding Stage".\n- Right purple box labeled "Decoding Stage" containing a solid purple square labeled "Attention Decoder RNN".\n- Underneath the Encoding Stage are 3 green words: "Je", "suis", "étudiant".\nBottom-right text: "Credit: Jay Alammarz" and slide number "421".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد نفس مخطط سلايد 30 لكن بعنوان `SEQUENCE TO SEQUENCE MODEL WITH ATTENTION`.",
                "المخطط جوه الإطار الأزرق بيتكون من:",
                "1. شمال: `Encoding Stage` (خضراء) وجواها `Encoder RNN` وتحتها الكلمات `Je` و `suis` و `étudiant`.",
                "2. سهم رمادي رايح يمين.",
                "3. يمين: `Decoding Stage` (بنفسجي) وجواها هنا `Attention Decoder RNN` (بدل `Decoder RNN` فقط في سلايد 30).",
                "المصدر أسفل اليمين: `Credit: Jay Alammarz` (ورقم الشريحة القديم `421`).",
            ],
            keyTerms: [
                {
                    en: "Attention Decoder RNN",
                    ar: "المربع البنفسجي في `Decoding Stage` داخل نموذج `SEQUENCE TO SEQUENCE MODEL WITH ATTENTION`",
                },
            ],
            takeawayAr:
                "الفرق في الرسم عن سلايد 30 إن مربع مرحلة فك التشفير بقى `Attention Decoder RNN` ضمن `SEQUENCE TO SEQUENCE MODEL WITH ATTENTION`.",
        },
        {
            num: 33,
            image: "slides/lec7/slide_033.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Self-Attention",
            titleAr: "الانتباه الذاتي",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Self-Attention" },
                { kind: "bullet", lvl: 0, text: "Word embedding" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Composite embeddings (weighted averages)",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Text slide titled "Self-Attention" (blue, overlapping gray shadow behind) with only two bullets: "Word embedding" and "Composite embeddings (weighted averages)".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عنوانها `Self-Attention` (الانتباه الذاتي) ومفيهاش غير نقطتين مختصرتين:",
                "1. `Word embedding` (تمثيل/تضمين الكلمة).",
                "2. `Composite embeddings (weighted averages)` (تمثيلات/تضمينات مركبة عبارة عن متوسطات موزونة).",
            ],
            keyTerms: [
                {
                    en: "Self-Attention",
                    ar: "عنوان السلايد التي تذكر `Word embedding` و `Composite embeddings (weighted averages)`",
                },
                { en: "Word embedding", ar: "تمثيل الكلمة" },
                {
                    en: "Composite embeddings (weighted averages)",
                    ar: "تمثيلات مركبة في صورة متوسطات موزونة",
                },
            ],
            takeawayAr:
                "السلايد بتربط `Self-Attention` بمفهومين فقط هما `Word embedding` و `Composite embeddings (weighted averages)`.",
        },
        {
            num: 34,
            image: "slides/lec7/slide_034.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Self-Attention",
            titleAr: "الانتباه الذاتي — علاقات الكلمات",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Self-Attention" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Understanding the individual words in a sentence is not sufficient to understand the sentence.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Need to understand how the words relate to each other.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The attention mechanism forms composite representations.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Text slide titled "Self-Attention" (blue, overlapping gray shadow behind) listing three bullets.',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتكمل `Self-Attention` بـ 3 نقط:",
                "1. فهم الكلمات الفردية في الجملة مش كافي علشان نفهم الجملة كلها.",
                "2. محتاجين نفهم إزاي الكلمات مرتبطة ببعضها (`how the words relate to each other`).",
                "3. آلية الانتباه بتكوّن تمثيلات مركبة (`composite representations`).",
            ],
            keyTerms: [
                {
                    en: "composite representations",
                    ar: "التمثيلات المركبة التي تكونها آلية الانتباه لفهم علاقات الكلمات في الجملة",
                },
            ],
            takeawayAr:
                "فهم الجملة محتاج فهم علاقة الكلمات ببعض مش كل كلمة لوحدها، وآلية الانتباه بتعمل `composite representations`.",
        },
        {
            num: 35,
            image: "slides/lec7/slide_035.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "",
            titleAr: "مثال بصري لتوزيع الانتباه في جملة (بدون عنوان)",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Framed image (no slide title; a small gray speaker icon appears in the bottom-right corner of the slide) displaying 10 repeated lines of the sentence "The FBI is chasing a criminal on the run .". In each line, one token is colored red and preceding tokens have varying intensities of blue shading:\n- Line 1: "The" (red); no blue highlights.\n- Line 2: "FBI" (red); blue on "The".\n- Line 3: "is" (red); blue on "FBI".\n- Line 4: "chasing" (red); light blue on "FBI", stronger blue on "is".\n- Line 5: "a" (red); light blue on "is", strong blue on "chasing".\n- Line 6: "criminal" (red); medium-strong blue on "is", faint blue on "chasing", medium blue on "a".\n- Line 7: "on" (red); light blue on "is", very faint on "a", light blue on "criminal".\n- Line 8: "the" (red); strong blue on "is", very faint on "chasing", light blue on "a", very faint on "criminal", strong blue on "on".\n- Line 9: "run" (red); medium-strong blue on "FBI", light blue on "is", very faint on "chasing", strong blue on "a", strong blue on "on", medium blue on "the".\n- Line 10: "." (red); very faint on "FBI" and "is", medium-strong on "chasing", medium on "criminal", light on "on", very faint on "the", strong blue on "run".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد صورة من غير عنوان (وفيها أيقونة سماعة صغيرة رمادية تحت على اليمين) بتعرض مثال بصري لتظليل الانتباه على جملة `The FBI is chasing a criminal on the run .` متكررة 10 مرات.",
                "في كل سطر، في كلمة واحدة باللون الأحمر (الرمز اللي بنركز عليه دلوقتي)، والكلمات اللي قبلها متظللة بدرجات أزرق مختلفة:",
                "- سطر 1 (`The` أحمر): مفيش تظليل أزرق.",
                "- سطر 2 (`FBI` أحمر): أزرق على `The`.",
                "- سطر 3 (`is` أحمر): أزرق على `FBI`.",
                "- سطر 4 (`chasing` أحمر): أزرق خفيف على `FBI` وأقوى على `is`.",
                "- سطر 5 (`a` أحمر): أزرق خفيف على `is` وقوي على `chasing`.",
                "- سطر 6 (`criminal` أحمر): أزرق متوسط/قوي على `is` وخفيف على `chasing` ومتوسط على `a`.",
                "- سطر 7 (`on` أحمر): أزرق خفيف على `is` وخفيف جداً على `a` وخفيف على `criminal`.",
                "- سطر 8 (`the` أحمر): أزرق قوي على `is` و `on`، وخفيف على `a` وخفيف جداً على `chasing` و `criminal`.",
                "- سطر 9 (`run` أحمر): أزرق متوسط/قوي على `FBI`، خفيف على `is`، خفيف جداً على `chasing`، قوي على `a` و `on`، ومتوسط على `the`.",
                "- سطر 10 (`.` أحمر): أزرق خفيف جداً على `FBI` و `is` و `the`، متوسط/قوي على `chasing`، متوسط على `criminal`، خفيف على `on`، وقوي على `run`.",
            ],
            keyTerms: [],
            takeawayAr:
                "الصورة بتوضح بصرياً إزاي كل كلمة في جملة `The FBI is chasing a criminal on the run .` (بالأحمر) بتوزع درجات مختلفة من التظليل الأزرق على الكلمات اللي قبلها.",
        },
        {
            num: 36,
            image: "slides/lec7/slide_036.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Generalized definition",
            titleAr: "التعريف العام للانتباه",
            contentKind: "table",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Generalized definition" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Mimics the retrieval of a value v_i for a query q based on key k_i in database.",
                },
                { kind: "paragraph", lvl: 0, text: "Query" },
                { kind: "paragraph", lvl: 0, text: "Database" },
                { kind: "paragraph", lvl: 0, text: "Value i" },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "attention(q, k, v) = ∑_i similarity(q, k_i) × v_i",
                },
            ],
            tables: [
                {
                    headers: [],
                    rows: [
                        ["Key 1", "Value 1"],
                        ["Key 2", "Value 2"],
                        ["Key 3", "Value 3"],
                        ["⋮", "⋮"],
                        ["Key n", "Value n"],
                    ],
                },
            ],
            math: ["attention(q, k, v) = \\sum_i similarity(q, k_i) \\times v_i"],
            visualTranscriptionEn:
                'Title "Generalized definition" (with gray shadow). Bullet explains retrieval of value v_i for query q based on key k_i in database. Center diagram: text "Query" -> blue right arrow -> 2-column table titled "Database" with rows (Key 1 | Value 1), (Key 2 | Value 2), (Key 3 | Value 3), (⋮ | ⋮), (Key n | Value n) -> blue right arrow -> text "Value i". Bottom blue equation: "attention(q, k, v) = ∑_i similarity(q, k_i) × v_i".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Generalized definition` (التعريف العام لآلية الانتباه).",
                "النقطة بتقول إنه بيحاكي استرجاع قيمة `v_i` (value) لاستعلام `q` (query) بناءً على مفتاح `k_i` (key) جوه قاعدة بيانات (`database`).",
                "المخطط بيوضح `Query` داخل بسهم أزرق على جدول `Database` فيه أزواج من `Key 1 | Value 1`، `Key 2 | Value 2`، `Key 3 | Value 3`، نقط عمودية، لحد `Key n | Value n`، وبعدين سهم أزرق طالع بـ `Value i`.",
                "المعادلة الزرقاء تحت: `attention(q, k, v) = ∑_i similarity(q, k_i) × v_i` — يعني بنحسب درجة التشابه (`similarity`) بين الـ `query` `q` وكل مفتاح `k_i`، ونضربها في القيمة `v_i` ونجمع النواتج لكل `i`.",
            ],
            keyTerms: [
                { en: "query (q)", ar: "الاستعلام الداخل للبحث عن القيمة المناسبة" },
                {
                    en: "key (k_i)",
                    ar: "المفتاح في `Database` الذي يُقارن بالاستعلام `q`",
                },
                {
                    en: "value (v_i)",
                    ar: "القيمة المرتبطة بكل مفتاح `k_i` في `Database`",
                },
                {
                    en: "similarity(q, k_i)",
                    ar: "درجة التشابه بين `q` و `k_i` المستخدمة كوزن مضروب في `v_i`",
                },
            ],
            takeawayAr:
                "بصورة عامة، `attention(q, k, v)` بتحاكي استرجاع قيمة من `Database` بحساب `∑_i similarity(q, k_i) × v_i`.",
        },
        {
            num: 37,
            image: "slides/lec7/slide_037.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Neural architecture",
            titleAr: "المعمارية العصبية للانتباه",
            contentKind: "math",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Neural architecture" },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "attention value = ∑_i a_i v_i   [summation symbol rendered as missing-glyph box on slide]",
                },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "softmax: a_i = e^{s_i} / ∑_{jj} e^{s_{jj}}",
                },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "s_i = similarity(k_i, q) = { q^T k_i ; q^T k_i / √p ; q^TWWk_i ; ⋮ }",
                },
                { kind: "note", lvl: 0, text: "(p is the dimensionality of k)" },
            ],
            tables: [],
            math: [
                "s_i = similarity(k_i, q) = \\begin{cases} q^T k_i \\\\ q^T k_i / \\sqrt{p} \\\\ q^TWWk_i \\\\ \\vdots \\end{cases}",
                "\\text{softmax: } a_i = \\frac{e^{s_i}}{\\sum_{jj} e^{s_{jj}}}",
                "\\text{attention value} = \\sum_i a_i v_i",
            ],
            visualTranscriptionEn:
                'Title "Neural architecture" (with gray shadow). Left side shows a bottom-to-top computation diagram:\n- Bottom row: q (far left) sends 4 diagonal blue arrows, while k_1, k_2, k_3, k_4 send vertical blue arrows, meeting at s_1, s_2, s_3, s_4.\n- All four s_1..s_4 connect via crossing arrows to all four a_1, a_2, a_3, a_4 (grouped by a right curly brace).\n- Vertical arrows go from a_1..a_4 up into 4 orange circles each labeled "*" connected with "+" signs between them (a_1*v_1 + a_2*v_2 + a_3*v_3 + a_4*v_4), while v_1, v_2, v_3, v_4 point downward into the same 4 orange "*" circles.\n- Right arrow from the row of orange circles leads to: "attention value = [missing-glyph box with i underneath] a_i v_i".\nRight side formulas:\n- Beside the curly brace on a_1..a_4: "softmax: a_i = e^{s_i} / ∑_{jj} e^{s_{jj}}" (literally "jj" subscript).\n- Big blue arrow from s_4 points to: "s_i = similarity(k_i, q) = { q^T k_i ; q^T k_i / √p ; q^TWWk_i ; ⋮ }" (literally two overlapping W\'s as "q^TWWk_i"), next to red text "(p is the dimensionality of k)".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتوضح `Neural architecture` (المعمارية العصبية) لحساب الـ `attention` خطوة بخطوة من تحت لفوق في المخطط على الشمال:",
                "1. حساب درجات التشابه (`s_1, s_2, s_3, s_4`): `q` بتوصل بأسهم مائلة والمفاتيح `k_1, k_2, k_3, k_4` بأسهم طالعة لفوق. المعادلة على اليمين بتدي أمثلة لحساب `s_i = similarity(k_i, q)` وهي حرفياً: `q^T k_i`، أو `q^T k_i / √p`، أو `q^TWWk_i` (مكتوبة بحرفين `W` متلاصقين على السلايد)، ونقط عمودية `⋮`. والملاحظة الحمراء بتقول إن `p` هو بُعد `k` (`p is the dimensionality of k`).",
                "2. حساب الأوزان (`a_1, a_2, a_3, a_4`): كل `s` متوصلة بكل `a` وبيتحسبوا بمعادلة `softmax` المكتوبة حرفياً على السلايد: `a_i = e^{s_i} / ∑_{jj} e^{s_{jj}}`.",
                "3. الضرب والجمع لإنتاج `attention value`: كل وزن `a_i` طالع لفوق وكل قيمة `v_i` نازلة لتحت داخلين على 4 دوائر برتقالية مكتوب جواها `*` وبينها `+`، والخرج على اليمين هو `attention value = ∑_i a_i v_i` (ملحوظة: رمز المجموع `∑` ظاهر في الصورة الأصلية كمربع رمز مفقود تحته `i`).",
            ],
            keyTerms: [
                {
                    en: "s_i = similarity(k_i, q)",
                    ar: "درجة التشابه بين المفتاح `k_i` والاستعلام `q` (معروضة بصور: `q^T k_i`، `q^T k_i / √p`، `q^TWWk_i`)",
                },
                { en: "p", ar: "بُعد المتجه `k` (`the dimensionality of k`)" },
                {
                    en: "softmax: a_i",
                    ar: "الأوزان المحسوبة من `s_i` عبر `e^{s_i} / ∑_{jj} e^{s_{jj}}`",
                },
                {
                    en: "attention value",
                    ar: "مجموع حاصل ضرب كل وزن `a_i` في القيمة `v_i`",
                },
            ],
            takeawayAr:
                "معمارية الانتباه العصبية بتحسب تشابه `s_i` بين `q` و `k_i`، وتحوله لأوزان `a_i` بالـ `softmax`، وبعدين تجمع `a_i × v_i` لإنتاج `attention value`.",
        },
        {
            num: 38,
            image: "slides/lec7/slide_038.webp",
            section: "الانتباه والانتباه الذاتي (Attention & Self-Attention)",
            hidden: false,
            titleEn: "Matrix Form",
            titleAr: "الصورة المصفوفية للانتباه",
            contentKind: "math",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Matrix Form" },
                { kind: "heading", lvl: 1, text: "Similarity Measures:" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Inner product: q^T k_i = x_i^T W_Q (W_K)^T x_i",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Acts like a kernel matrix, measuring similarity.",
                },
                { kind: "heading", lvl: 1, text: "Attention Computation:" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Z := attention(Q, K, V) = V softmax( (1 / √p) Q^T K )",
                },
            ],
            tables: [],
            math: [
                "q^T k_i = x_i^T W_Q (W_K)^T x_i",
                "Z := \\text{attention}(Q, K, V) = V \\text{softmax}\\left(\\frac{1}{\\sqrt{p}} Q^T K\\right)",
            ],
            visualTranscriptionEn:
                'Title "Matrix Form" (with gray shadow). Embedded LaTeX-rendered Beamer frame containing two sections with blue triangle bullets and blue math:\n- "Similarity Measures:"\n  ▸ Inner product: q^T k_i = x_i^T W_Q (W_K)^T x_i\n  ▸ Acts like a kernel matrix, measuring similarity.\n- "Attention Computation:"\n  ▸ Z := attention(Q, K, V) = V softmax((1/√p) Q^T K)',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "عنوان السلايد: `Matrix Form` (الصورة المصفوفية)، ومتقسمة لجزئين:",
                "أولاً `Similarity Measures:` (مقاييس التشابه):",
                "- الضرب الداخلي (`Inner product`): مكتوب حرفياً `q^T k_i = x_i^T W_Q (W_K)^T x_i`.",
                "- وبيتصرف زي مصفوفة نواة (`Acts like a kernel matrix, measuring similarity`) لقياس التشابه.",
                "ثانياً `Attention Computation:` (حساب الانتباه بالمصفوفات):",
                "- المعادلة: `Z := attention(Q, K, V) = V softmax((1/√p) Q^T K)`.",
            ],
            keyTerms: [
                {
                    en: "Inner product",
                    ar: "الضرب الداخلي المكتوب في الصورة المصفوفية: `q^T k_i = x_i^T W_Q (W_K)^T x_i`",
                },
                {
                    en: "kernel matrix",
                    ar: "وصف السلايد لدور الضرب الداخلي في قياس التشابه",
                },
                {
                    en: "Z := attention(Q, K, V)",
                    ar: "معادلة حساب الانتباه بالمصفوفات: `V softmax((1/√p) Q^T K)`",
                },
            ],
            takeawayAr:
                "بالصورة المصفوفية، التشابه بيتحسب بالضرب الداخلي `q^T k_i = x_i^T W_Q (W_K)^T x_i` والانتباه كله بيتحسب بـ `Z := attention(Q, K, V) = V softmax((1/√p) Q^T K)`.",
        },
        {
            num: 39,
            image: "slides/lec7/slide_039.webp",
            section: "معمارية Transformer",
            hidden: false,
            titleEn: "Transformer",
            titleAr: "المحول (Transformer)",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Transformer" },
                { kind: "paragraph", lvl: 0, text: "Attention Is All You Need (2017)" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'Left side: text "Attention Is All You Need (2017)". Center: title "Transformer" (right side visually clipped by the diagram image, displaying "Transforme|"). Right side: full Transformer architecture diagram with two vertical stacks:\n- Left stack (labeled "N×"):\n  - "Inputs" -> "Input Embedding" -> "+" with "Positional Encoding" (sine-wave circle)\n  - Inside rounded box (N×): "Multi-Head Attention" (3 arrows into bottom; skip connection bypasses to "Add & Norm") -> "Add & Norm" -> "Feed Forward" (skip connection bypasses to "Add & Norm") -> "Add & Norm".\n  - Top output arrow from left "Add & Norm" curves across and splits into the left 2 of 3 arrows entering the right stack\'s "Multi-Head Attention".\n- Right stack (labeled "N×"):\n  - "Outputs (shifted right)" -> "Output Embedding" -> "+" with "Positional Encoding" (sine-wave circle)\n  - Inside rounded box (N×): "Masked Multi-Head Attention" (3 arrows into bottom; skip connection) -> "Add & Norm" -> "Multi-Head Attention" (receives 2 arrows from left stack + 1 from below; skip connection) -> "Add & Norm" -> "Feed Forward" (skip connection) -> "Add & Norm".\n  - Above right box: "Linear" -> "Softmax" -> "Output Probabilities".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض معمارية `Transformer` (كلمة `Transformer` مقصوصة جزئياً من اليمين بصرياً بسبب صورة المخطط)، ومكتوب على الشمال المرجع: `Attention Is All You Need (2017)`.",
                "المخطط على اليمين فيه عمودين كل واحد جواه بلوك متكرر `N×`:",
                "العمود الشمال:",
                "1. `Inputs` → `Input Embedding` → بتتجمع (`+`) مع `Positional Encoding` (دايرة فيها موجة جيبية).",
                "2. جوه البلوك `N×`: `Multi-Head Attention` (ومعاه سهم تخطي رايح لـ `Add & Norm`) → `Add & Norm` → `Feed Forward` (ومعاه سهم تخطي رايح لـ `Add & Norm`) → `Add & Norm`.",
                "3. الخرج من فوق بيروح بمنحنى للعمود اليمين وبيتفرع لسهمين داخلين على `Multi-Head Attention`.",
                "العمود اليمين:",
                "1. `Outputs (shifted right)` → `Output Embedding` → بتتجمع (`+`) مع `Positional Encoding`.",
                "2. جوه البلوك `N×`: `Masked Multi-Head Attention` (مع سهم تخطي) → `Add & Norm` → `Multi-Head Attention` (بياخد السهمين من العمود الشمال + سهم من تحته، ومعاه سهم تخطي) → `Add & Norm` → `Feed Forward` (مع سهم تخطي) → `Add & Norm`.",
                "3. فوق البلوك `N×`: `Linear` → `Softmax` → `Output Probabilities`.",
            ],
            keyTerms: [
                {
                    en: "Transformer",
                    ar: "المعمارية المعروضة في السلايد والمرتبطة بورقة `Attention Is All You Need (2017)`",
                },
                {
                    en: "Positional Encoding",
                    ar: "مكوّن يُجمع (`+`) مع `Input Embedding` و `Output Embedding`",
                },
                {
                    en: "Multi-Head Attention",
                    ar: "طبقة موجودة في كلا العمودين (وفي العمود الأيمن مسبوقة بـ `Masked Multi-Head Attention`)",
                },
                {
                    en: "Add & Norm",
                    ar: "مكوّن يتبع كل طبقة انتباه أو `Feed Forward` مع سهم التخطي",
                },
                {
                    en: "Linear / Softmax",
                    ar: "الطبقات النهائية فوق العمود الأيمن التي تُنتج `Output Probabilities`",
                },
            ],
            takeawayAr:
                "معمارية `Transformer` (`Attention Is All You Need (2017)`) بتتكون من عمودين `N×` متصلين ببعض، وبتجمع `Embeddings` مع `Positional Encoding`، و `Multi-Head Attention` (و `Masked` في اليمين)، و `Add & Norm`، و `Feed Forward`، وتنتهي بـ `Linear` و `Softmax`.",
        },
        {
            num: 40,
            image: "slides/lec7/slide_040.webp",
            section: "معمارية Transformer",
            hidden: false,
            titleEn: "Encoder / Decoder",
            titleAr: "المُشفّر (Encoder) / فاكّ التشفير (Decoder)",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "paragraph", lvl: 0, text: "Encoder" },
                { kind: "paragraph", lvl: 0, text: "Decoder" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                'The two halves of the Transformer diagram from Slide 39 separated side-by-side and connected by a curved dotted line:\n- Left half labeled "Encoder" in blue below: "Inputs" -> "Input Embedding" -> "+" with "Positional Encoding" -> N× block containing "Multi-Head Attention" -> "Add & Norm" -> "Feed Forward" -> "Add & Norm" (with skip connections around both sublayers).\n- Dotted curved line connects the top output of the Encoder\'s top "Add & Norm" to the left/middle input arrows of the Decoder\'s "Multi-Head Attention".\n- Right half labeled "Decoder" in blue below: "Outputs (shifted right)" -> "Output Embedding" -> "+" with "Positional Encoding" -> N× block containing "Masked Multi-Head Attention" -> "Add & Norm" -> "Multi-Head Attention" -> "Add & Norm" -> "Feed Forward" -> "Add & Norm" (with skip connections) -> "Linear" -> "Softmax" -> "Output Probabilities".',
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتفصل نصّين معمارية `Transformer` اللي في سلايد 39 وبتسمّي كل نص منهم بالأزرق تحت:",
                "1. النص الشمال اسمه `Encoder` (المُشفّر): `Inputs` → `Input Embedding` → `+` مع `Positional Encoding` → بلوك `N×` جواه (`Multi-Head Attention` → `Add & Norm` → `Feed Forward` → `Add & Norm` مع أسهم التخطي).",
                "2. خط متقطّع منحني بيوصل خرج `Add & Norm` اللي فوق في الـ `Encoder` بالمدخلين اللي على الشمال في طبقة `Multi-Head Attention` جوه الـ `Decoder`.",
                "3. النص اليمين اسمه `Decoder` (فاكّ التشفير): `Outputs (shifted right)` → `Output Embedding` → `+` مع `Positional Encoding` → بلوك `N×` جواه (`Masked Multi-Head Attention` → `Add & Norm` → `Multi-Head Attention` → `Add & Norm` → `Feed Forward` → `Add & Norm` مع أسهم التخطي) → وبعدين فوق `Linear` → `Softmax` → `Output Probabilities`.",
            ],
            keyTerms: [
                { en: "Encoder", ar: "النصف الأيسر من المعمارية المسمّى `Encoder`" },
                {
                    en: "Decoder",
                    ar: "النصف الأيمن من المعمارية المسمّى `Decoder` والمتصل بـ `Encoder` عبر خط متقطع",
                },
            ],
            takeawayAr:
                "السلايد بتفصل بين نصفي الـ `Transformer`: الـ `Encoder` على الشمال والـ `Decoder` على اليمين، متصلين بخط متقطّع يودي خرج الـ `Encoder` إلى `Multi-Head Attention` في الـ `Decoder`.",
        },
        {
            num: 41,
            image: "slides/lec7/slide_041.webp",
            section: "الـ Transformer و BERT و GPT",
            hidden: false,
            titleEn: "Encoder",
            titleAr: "الـ Encoder (المشفّر)",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Encoder" },
                { kind: "note", lvl: 0, text: "480" },
                {
                    kind: "note",
                    lvl: 0,
                    text: "[Embedded object 6 alt text — occluded/not visible on rendered slide]: The encoder part of the transformer embeds the input sequence of n words X ∈ R^{d×n} into context vectors with the attention mechanism.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The encoder consists of two main components: Self-Attention and Feedforward Neural Network (FFN).",
                },
                { kind: "bullet", lvl: 0, text: "Self-Attention:" },
                { kind: "bullet", lvl: 1, text: "Input: Matrix X" },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Linear Transformations to generate Query (Q), Key (K), and Value (V) matrices: Q = W_Q^T X, K = W_K^T X, V = W_V^T X",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Compute attention output Z using the formula: Z = V softmax(Q^T K / sqrt(p))",
                },
                { kind: "bullet", lvl: 1, text: "Residual Connection: X + Z" },
                { kind: "bullet", lvl: 1, text: "Normalization: (X + Z)" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Feedforward Neural Network (FFN): ... (you can provide the details for FFN in a similar manner)",
                },
            ],
            tables: [],
            math: [
                "X \\in \\mathbb{R}^{d \\times n}",
                "Q = W_Q^T X, \\quad K = W_K^T X, \\quad V = W_V^T X",
                "Z = V \\operatorname{softmax}\\left(\\frac{Q^T K}{\\sqrt{p}}\\right)",
                "X + Z",
                "(X + Z)",
            ],
            visualTranscriptionEn:
                "Title 'Encoder' appears duplicated (gray offset behind black text, partly overlapping the top line). Left side contains blue-bulleted IguanaTex text with blue equations (last line about Feedforward Neural Network (FFN) is clipped at the bottom edge of the rendered slide; full text comes from embedded object 7 alt text). Right side shows a Transformer Encoder block diagram from bottom to top: 'Inputs' -> arrow up -> pink box 'Input Embedding' -> arrow up -> circle '+' (receiving a sine-wave circle labeled 'Positional Encoding' from the left) -> enters a rounded rectangle labeled 'N×' on the left. Inside 'N×': input splits into 3 arrows entering orange/peach box 'Multi-Head Attention' (with a residual arrow curving around the left bypassing it to the box above) -> yellow box 'Add & Norm' -> arrow up into light-blue box 'Feed Forward' (with a residual arrow curving around the left bypassing it to the box above) -> yellow box 'Add & Norm' -> output arrow exits the top of 'N×' and curves right.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Encoder` (ورقمها في السلايدات الأصلية `480`)، وبتشرح مكونات جزء الـ `Encoder` في الـ `Transformer`.",
                "ملاحظة بصرية: في نص مخفي/متداخل في `object 6` (مش ظاهر في الصورة المعروضة لكنه موجود جوه الـ `alt text` بتاع الملف) بيقول إن جزء الـ `encoder` بيحوّل تسلسل الدخل المكوّن من `n` كلمات (`X ∈ ℝ^{d×n}`) لمتجهات سياق (`context vectors`) باستخدام آلية الـ `attention`.",
                "النص الظاهر على الشمال بيقول إن الـ `encoder` بيتكوّن من جزئين رئيسيين: `Self-Attention` و `Feedforward Neural Network (FFN)`.",
                "خطوات الـ `Self-Attention` كما هي مكتوبة في السلايد: الدخل هو المصفوفة `X`، بعد كده بيحصل `Linear Transformations` عشان نطلع مصفوفات `Query (Q)` و `Key (K)` و `Value (V)` بالمعادلات `Q = W_Q^T X` و `K = W_K^T X` و `V = W_V^T X`.",
                "بعدين بنحسب مخرج الـ `attention` واسمه `Z` بالمعادلة `Z = V softmax(Q^T K / √p)`.",
                "بعدها خطوة `Residual Connection` وهي `X + Z`، وبعدها خطوة `Normalization` والمكتوب تحتها `(X + Z)`.",
                "السطر الأخير في النص المضمّن (مقصوص طرفه في أسفل الصورة المعروضة): `Feedforward Neural Network (FFN): ... (you can provide the details for FFN in a similar manner)` يعني إن تفاصيل الـ `FFN` ممكن تتعرض بنفس الطريقة لكنها مش مكتوبة هنا.",
                "الرسمة على اليمين بتوضح بلوك الـ `Encoder` من تحت لفوق: `Inputs` ← `Input Embedding` ← علامة `+` بيدخل معاها `Positional Encoding` (رمز موجة جيبية) ← مربع كبير مكتوب جنبه `N×` (تكرار البلوك) وفيه بالترتيب: `Multi-Head Attention` (والسهم بيتفرع لتلات مداخل مع سهم جانبي يتخطاه) ← `Add & Norm` ← `Feed Forward` (وبرضه مع سهم جانبي يتخطاه) ← `Add & Norm` ← السهم الخارج من فوق.",
            ],
            keyTerms: [
                {
                    en: "Encoder",
                    ar: "جزء في الـ Transformer يتكوّن من Self-Attention و FFN، وبيحوّل تسلسل الدخل X لمتجهات سياق.",
                },
                {
                    en: "Self-Attention",
                    ar: "أحد المكونين الرئيسيين للـ Encoder؛ يحوّل X إلى Q و K و V ويحسب Z = V softmax(Q^T K / √p).",
                },
                {
                    en: "Query (Q), Key (K), Value (V)",
                    ar: "مصفوفات بتنتج من تحويلات خطية للمصفوفة X: Q = W_Q^T X و K = W_K^T X و V = W_V^T X.",
                },
                {
                    en: "Residual Connection",
                    ar: "جمع الدخل الأصلي مع مخرج الـ Attention بالشكل X + Z (السهم الجانبي اللي بيتخطى الطبقة في الرسمة).",
                },
                {
                    en: "Normalization",
                    ar: "الخطوة التالية بعد الـ Residual Connection ومكتوبة في السلايد بالصيغة (X + Z).",
                },
                {
                    en: "Feedforward Neural Network (FFN)",
                    ar: "المكوّن الرئيسي التاني في الـ Encoder، وموضح في الرسمة باسم Feed Forward.",
                },
                {
                    en: "Input Embedding / Positional Encoding",
                    ar: "أول مرحلتين في الرسمة قبل دخول البلوك N×، حيث يُضاف الـ Positional Encoding للـ Input Embedding عند علامة +.",
                },
            ],
            takeawayAr:
                "الـ Encoder في الـ Transformer بيتكوّن من Self-Attention (بحساب Q و K و V ثم Z ثم X + Z و Normalization) يتبعها Feedforward Neural Network، وبيظهر في الرسمة متكرر N× بعد الـ Input Embedding و الـ Positional Encoding.",
        },
        {
            num: 42,
            image: "slides/lec7/slide_042.webp",
            section: "الـ Transformer و BERT و GPT",
            hidden: false,
            titleEn: "BERT and GPT",
            titleAr: "نموذجا BERT و GPT",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "BERT and GPT" },
                { kind: "note", lvl: 0, text: "523" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The GPT is built using transformer decoder blocks.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "BERT is built using transformer encoder blocks.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only rendered slide with overlapping shadow-style title 'BERT and GPT' (gray behind black) and two bullet points. No diagram visible.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `BERT and GPT` (رقمها الأصلي `523`)، وبتفرق باختصار بين بناء النموذجين.",
                "أول نقطة: `GPT` مبني باستخدام بلوكات الـ `transformer decoder`.",
                "تاني نقطة: `BERT` مبني باستخدام بلوكات الـ `transformer encoder`.",
            ],
            keyTerms: [
                {
                    en: "GPT",
                    ar: "نموذج مبني باستخدام بلوكات الـ transformer decoder.",
                },
                {
                    en: "BERT",
                    ar: "نموذج مبني باستخدام بلوكات الـ transformer encoder.",
                },
            ],
            takeawayAr:
                "الفرق الأساسي المذكور هنا هو إن GPT مبني على بلوكات transformer decoder بينما BERT مبني على بلوكات transformer encoder.",
        },
        {
            num: 43,
            image: "slides/lec7/slide_043.webp",
            section: "النماذج التوليدية و GPT",
            hidden: false,
            titleEn: "Generative Models",
            titleAr: "النماذج التوليدية (Generative Models)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Generative Models" },
                { kind: "note", lvl: 0, text: "30" },
                { kind: "bullet", lvl: 0, text: "Image Generation" },
                { kind: "bullet", lvl: 0, text: "Data Augmentation" },
                { kind: "bullet", lvl: 0, text: "Text Generation" },
                { kind: "bullet", lvl: 0, text: "Music Generation" },
                { kind: "bullet", lvl: 0, text: "Drug Discovery" },
                { kind: "bullet", lvl: 0, text: "Speech Synthesis" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Rendered slide shows blue title 'Generative Models' overlapping a gray shadow title, followed by six bullet items (top three dark blue-gray, bottom three black). No diagrams visible.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Generative Models` (رقمها الأصلي `30`)، وبتعدد 6 مجالات/تطبيقات مكتوبة في السلايد:",
                "1. `Image Generation` (توليد الصور).",
                "2. `Data Augmentation` (تزويد/توسيع البيانات).",
                "3. `Text Generation` (توليد النصوص).",
                "4. `Music Generation` (توليد الموسيقى).",
                "5. `Drug Discovery` (اكتشاف الأدوية).",
                "6. `Speech Synthesis` (توليد/تركيب الكلام).",
            ],
            keyTerms: [
                {
                    en: "Generative Models",
                    ar: "النماذج التوليدية؛ والسلايد بتعدد 6 مجالات ليها زي توليد الصور والنصوص والموسيقى.",
                },
            ],
            takeawayAr:
                "السلايد بتعرض 6 تطبيقات للنماذج التوليدية: توليد الصور، وتوسيع البيانات، وتوليد النصوص، وتوليد الموسيقى، واكتشاف الأدوية، وتركيب الكلام.",
        },
        {
            num: 44,
            image: "slides/lec7/slide_044.webp",
            section: "النماذج التوليدية و GPT",
            hidden: false,
            titleEn: "GPT",
            titleAr: "معمارية GPT (رسمة الـ Decoder)",
            contentKind: "visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "GPT" },
                { kind: "note", lvl: 0, text: "535" },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Blue title 'GPT' centered at top. On the right side is a Transformer Decoder architecture diagram from bottom to top: 'Outputs (shifted right)' -> arrow up -> pink box 'Output Embedding' -> arrow up -> circle '+' (connected on the right to a sine-wave circle labeled 'Positional Encoding') -> enters a rounded box labeled 'N×' on the right. Inside 'N×': input splits into 3 arrows entering peach box 'Masked Multi-Head Attention' (with a residual arrow curving around the right to the box above) -> yellow box 'Add & Norm' -> enters peach box 'Multi-Head Attention' (which also receives two arrows coming from outside on the left, plus a residual arrow curving around the right to the box above) -> yellow box 'Add & Norm' -> light-blue box 'Feed Forward' (with a residual arrow curving around the right to the box above) -> yellow box 'Add & Norm' -> exits top of 'N×' -> light-purple box 'Linear' -> light-green box 'Softmax' -> arrow up labeled 'Output Probabilities'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `GPT` (رقمها الأصلي `535`)، وبتعرض رسمة بلوك الـ `Transformer Decoder` على اليمين (مفيش نص شرح إضافي في السلايد دي).",
                "قراءة الرسمة من تحت لفوق: بتبدأ بـ `Outputs (shifted right)` ← `Output Embedding` ← علامة `+` متوصلة من اليمين بدائرة `Positional Encoding` (رمز موجة جيبية).",
                "بعدها بيدخل البلوك المتكرر `N×`، وجواه 3 طبقات رئيسية كل واحدة متبوعة بـ `Add & Norm` مع سهم جانبي (`residual`) من اليمين:",
                "أول طبقة: `Masked Multi-Head Attention` (الدخل بيتفرع لـ 3 أسهم) ← `Add & Norm`.",
                "تاني طبقة: `Multi-Head Attention` (ملحوظة بصرية: في الرسمة الظاهرة هنا فيه سهمين داخلين ليها من برا على الشمال، وده شكل رسمة الـ `Decoder` القياسية رغم إن السلايد اللي بعدها رقم 45 بتوضح إن `GPT` مفيهوش `encoder` ولا `cross-attention`) ← `Add & Norm`.",
                "تالت طبقة: `Feed Forward` ← `Add & Norm`.",
                "بعد الخروج من `N×`: بتعدي البيانات على طبقة `Linear` ← طبقة `Softmax` ← وتطلع في الآخر `Output Probabilities` (احتمالات الخرج).",
            ],
            keyTerms: [
                {
                    en: "Outputs (shifted right)",
                    ar: "مدخل الرسمة من تحت قبل الـ Output Embedding.",
                },
                {
                    en: "Masked Multi-Head Attention",
                    ar: "أول طبقة داخل البلوك N× في الرسمة.",
                },
                {
                    en: "Linear / Softmax",
                    ar: "الطبقتان الأخيرتان فوق البلوك N× لإنتاج Output Probabilities.",
                },
            ],
            takeawayAr:
                "السلايد بتعرض رسمة معمارية Decoder (تحت عنوان GPT) من Outputs (shifted right) والـ Embedding والـ Positional Encoding ثم بلوك N× وأخيراً Linear و Softmax و Output Probabilities.",
        },
        {
            num: 45,
            image: "slides/lec7/slide_045.webp",
            section: "النماذج التوليدية و GPT",
            hidden: false,
            titleEn: "GPT",
            titleAr: "خصائص ومعمارية GPT",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "GPT" },
                { kind: "note", lvl: 0, text: "536" },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "Predict the next word, given all of the previous words",
                },
                { kind: "bullet", lvl: 0, text: "Architecture:" },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Stack of Transformer decoder blocks.",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "No encoder, hence no cross-attention module.",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Components: Positional encoding, masked multihead self-attention, and feedforward network.",
                },
                { kind: "bullet", lvl: 0, text: "Directionality:" },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Only considers previous (left) words in attention, not bidirectional like BERT.",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Utilizes masked multihead self-attention for this purpose.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only rendered slide with overlapping title 'GPT' (gray shadow behind black text), an intro line, and two bullet sections ('Architecture:' and 'Directionality:'). No diagram visible.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `GPT` (رقمها الأصلي `536`)، وبتشرح الفكرة الأساسية والمعمارية واتجاه الانتباه في `GPT`.",
                "الفكرة الأساسية: `Predict the next word, given all of the previous words` — يعني يتوقع الكلمة الجاية بناءً على كل الكلمات السابقة.",
                "قسم `Architecture:` (المعمارية):",
                "- `Stack of Transformer decoder blocks.` (مجموعة/كدس من بلوكات الـ `Transformer decoder`).",
                "- `No encoder, hence no cross-attention module.` (مفيش `encoder`، وبالتالي مفيش وحدة `cross-attention`).",
                "- `Components: Positional encoding, masked multihead self-attention, and feedforward network.` (المكونات هي: الـ `positional encoding`، والـ `masked multihead self-attention`، وشبكة `feedforward`).",
                "قسم `Directionality:` (الاتجاهية):",
                "- `Only considers previous (left) words in attention, not bidirectional like BERT.` (في الـ `attention` بيبص فقط على الكلمات السابقة اللي على الشمال، ومش ثنائي الاتجاه زي `BERT`).",
                "- `Utilizes masked multihead self-attention for this purpose.` (بيستخدم الـ `masked multihead self-attention` تحديداً عشان يحقق ده).",
            ],
            keyTerms: [
                {
                    en: "cross-attention module",
                    ar: "وحدة غير موجودة في GPT لأنه لا يحتوي على encoder.",
                },
                {
                    en: "masked multihead self-attention",
                    ar: "مكوّن في GPT بيخليه ينظر للكلمات السابقة (اليسرى) فقط.",
                },
                {
                    en: "Directionality",
                    ar: "اتجاه النظر في الانتباه: في GPT أحادي نحو الكلمات السابقة (left) وليس ثنائي الاتجاه (bidirectional) مثل BERT.",
                },
            ],
            takeawayAr:
                "GPT يتوقع الكلمة التالية اعتماداً على الكلمات السابقة فقط باستخدام بلوكات Transformer decoder بدون encoder ولا cross-attention، وعبر masked multihead self-attention بدلاً من الاتجاهين مثل BERT.",
        },
        {
            num: 46,
            image: "slides/lec7/slide_046.webp",
            section: "إسناد الهجمات باستخدام LSTM",
            hidden: false,
            titleEn:
                "Fig. 2. Learning process of attack attribution module using LSTM.",
            titleAr: "عملية التعلم لوحدة إسناد الهجمات باستخدام LSTM",
            contentKind: "visual",
            verbatimEn: [
                {
                    kind: "note",
                    lvl: 0,
                    text: "Fig. 2. Learning process of attack attribution module using LSTM.",
                },
            ],
            tables: [],
            math: [
                "\\mathit{Gate}_{forget}(f_t) = \\sigma(w_f \\cdot [h_{t-1}, X_t] + b_f)",
                "\\mathit{Gate}_{input} = (i_t) = \\sigma(w_i \\cdot [h_{t-1}, X_t] + b_i)",
                "\\mathit{Cell}_{candidate} = (C'_t) = \\alpha(w_c \\cdot [h_{t-1}, X_t] + b_c)",
                "\\mathit{Cell}_{current} = (C_t) = (f_t \\bullet C_{t-1} + i_t \\bullet C'_t)",
            ],
            visualTranscriptionEn:
                "Pure image slide with bottom caption: 'Fig. 2. Learning process of attack attribution module using LSTM.' Left side: large bordered panel titled 'LearningPhase' enclosing a red dotted box. Inside the red dotted box: a blue rounded LSTM cell diagram with inputs C^{t-1} (top left), h^{t-1} (bottom left), and x^t (bottom, merging into 'x^t, h^{t-1}'); four green boxes labeled left to right: 'σ', 'σ', 'tanh', 'σ' (tiny labels above them appear as 'f', 'i', an indistinct label such as 'n^t', and 'o^t'); red circle '×' on the top cell-state line (combining C^{t-1} and output of first 'σ'), red circle '×' combining second 'σ' and 'tanh', red circle '+' adding that product to the top cell-state line exiting right as C^t; a vertical branch from C^t goes through red oval 'tanh' into red circle '×' with the fourth 'σ', exiting right as h^t. An arrow labeled 'Accuracy' goes from the top of the LSTM cell to a box labeled 'Softmax'. An arrow labeled 'Weight&Bias' goes from the bottom of 'Softmax' back into the bottom of the LSTM cell. Below the LSTM cell are four italic equations (low-resolution text reproduced verbatim): (1) Gate_forget(f_t) = σ(w_f · [h_{t-1}, X_t] + b_f); (2) Gate_input = (i_t) = σ(w_i · [h_{t-1}, X_t] + b_i) [note '=' printed between Gate_input and (i_t)]; (3) Cell_candidate = (C'_t) = α(w_c · [h_{t-1}, X_t] + b_c) [note 'α' printed as activation symbol in source image]; (4) Cell_current = (C_t) = (f_t • C_{t-1} + i_t • C'_t). Middle top: black silhouette icon of a person wearing a headset connected via a bidirectional double arrow to 'LearningPhase'. Top right: light-blue cloud labeled 'Cloud' with an arrow pointing up from the dashed box below it. Bottom right: dashed box enclosing an oval labeled 'Edge gateway/Controller' (with a small network-node icon on its top-right corner), two arrows pointing down from the oval to two pairs of icons (left: circular/wheel-like icon and a thermometer icon; right: two vertical mechanical/actuator-like icons). Bottom: bidirectional arrow labeled 'Inputdata' linking the 'LearningPhase' box and the 'Edge gateway/Controller' dashed box.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن صورة كاملة بعنوان تحتها: `Fig. 2. Learning process of attack attribution module using LSTM.` (عملية التعلم لوحدة إسناد الهجمات باستخدام `LSTM`).",
                "على الشمال مربع كبير اسمه `LearningPhase` (مرحلة التعلم) وجواه إطار أحمر منقط فيه:",
                "- خلية `LSTM` زرقاء فيها المداخل `C^{t-1}` و `h^{t-1}` و `x^t` (تتجمع في `x^t, h^{t-1}`)، وأربع بوابات/مربعات خضراء مكتوب فيها بالترتيب: `σ` و `σ` و `tanh` و `σ` (وفوقها رموز صغيرة منخفضة الدقة تشبه `f` و `i` و `n^t` و `o^t`).",
                "- دوائر حمراء للعمليات: ضرب `×` على خط حالة الخلية مع مخرج أول `σ`، وضرب `×` بين تاني `σ` ومخرج `tanh`، وجمع `+` عشان يطلع `C^t`، وتفرّع من `C^t` يعدّي على بيضاوي `tanh` ثم ضرب `×` مع رابع `σ` ليخرج `h^t`.",
                "- سهم من فوق الخلية مكتوب عليه `Accuracy` رايح لمربع `Softmax`، وسهم راجع من `Softmax` للخلية من تحت مكتوب عليه `Weight&Bias`.",
                "تحت خلية الـ `LSTM` أربع معادلات كما هي مطبوعة في الصورة بالضبط (مع دقة متوسطة في الأصل):",
                "1. بوابة النسيان: `Gate_{forget}(f_t) = σ(w_f · [h_{t-1}, X_t] + b_f)`.",
                "2. بوابة الدخل: `Gate_{input} = (i_t) = σ(w_i · [h_{t-1}, X_t] + b_i)` (مكتوبة بعلامة `=` قبل `(i_t)` في الصورة).",
                "3. الحالة المرشحة للخلية: `Cell_{candidate} = (C'_t) = α(w_c · [h_{t-1}, X_t] + b_c)` (الرمز المطبوع في الصورة قبل القوس هو `α`).",
                "4. الحالة الحالية للخلية: `Cell_{current} = (C_t) = (f_t • C_{t-1} + i_t • C'_t)`.",
                "في المنتصف فوق: أيقونة شخص يرتدي سماعة رأس متصلة بسهم مزدوج الاتجاه مع `LearningPhase`.",
                "على اليمين فوق: سحابة مكتوب عليها `Cloud` بيطلع ليها سهم من المربع المنقط اللي تحتها.",
                "على اليمين تحت: مربع منقط جواه شكل بيضاوي مكتوب عليه `Edge gateway/Controller` (ومعاه أيقونة شبكة/عُقد) وطالع منه سهمين لتحت ناحية مجموعتين من الأيقونات (على الشمال أيقونة دائرية + ترمومتر، وعلى اليمين أيقونتان عموديتان تشبهان أجزاءً ميكانيكية).",
                "في الأسفل: سهم مزدوج الاتجاه مكتوب عليه `Inputdata` يربط بين `LearningPhase` ومنطقة `Edge gateway/Controller`.",
            ],
            keyTerms: [
                {
                    en: "LearningPhase",
                    ar: "المربع الأيسر الذي يحتوي على خلية LSTM و Softmax والمعادلات الأربع.",
                },
                {
                    en: "Edge gateway/Controller",
                    ar: "العنصر داخل المربع المنقط على اليمين المتصل بالأيقونات أسفله وبـ Cloud أعلاه.",
                },
                {
                    en: "Softmax",
                    ar: "المربع الذي يستقبل Accuracy من خلية LSTM ويعيد Weight&Bias إليها.",
                },
                {
                    en: "Inputdata",
                    ar: "تسمية السهم مزدوج الاتجاه بين LearningPhase ومربع Edge gateway/Controller.",
                },
            ],
            takeawayAr:
                "الشكل يعرض عملية التعلم لوحدة إسناد الهجمات باستخدام LSTM (بمربعات LearningPhase و Softmax ومعادلات بوابات النسيان والدخل والخلية المرشحة والحالية) متصلة بـ Inputdata مع Edge gateway/Controller و Cloud.",
        },
        {
            num: 47,
            image: "slides/lec7/slide_047.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Sticky Notes with Handwritten Passwords (Image)",
            titleAr: "صورة ملاحظات ورقية بكلمات مرور مكتوبة بخط اليد",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Pure photograph of a black computer monitor/screen bezel covered with five colorful sticky notes containing handwritten labels and passwords: (1) Top-left yellow note: label cropped at top showing 'ork' (likely 'work'), password 'DS333(!q' (last handwritten character resembles 'q' or 'g'); (2) Center blue note: underlined label 'password', string '3BK!45q2' (handwritten character resembles 'q' or 'g'); (3) Top-right pink/salmon note: label 'site', password '482KU]!q' (last character resembles 'q' or 'g'); (4) Bottom-left magenta/pink note: label 'bank', password 'N]71fYS1' (second character resembles ']' or 'J'); (5) Bottom-right lime-green note: label 'mail', password '652q+K2[' (handwritten character after '2' resembles 'q' or 'g', final character is '[').",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن صورة فقط (بدون عنوان أو نص مكتوب في السلايد) لشاشة كمبيوتر سوداء ملصوق عليها 5 ورقات `sticky notes` ملونة مكتوب عليها كلمات مرور بخط اليد:",
                "- الورقة الصفراء (أعلى اليسار): عنوان مقطوع من فوق ظاهر منه `ork` وتحتها `DS333(!q` (آخر حرف بخط اليد يشبه `q` أو `g`).",
                "- الورقة الزرقاء (في الوسط): مكتوب `password` وتحتها خط، ثم `3BK!45q2` (الحرف قبل 2 يشبه `q` أو `g`).",
                "- الورقة الوردية الفاتحة (أعلى اليمين): `site` وتحتها `482KU]!q` (آخر حرف يشبه `q` أو `g`).",
                "- الورقة الفوشيا/الوردية الغامقة (أسفل اليسار): `bank` وتحتها `N]71fYS1` (الحرف التاني يشبه `]` أو `J`).",
                "- الورقة الخضراء الليمونية (أسفل اليمين): `mail` وتحتها `652q+K2[` (الحرف بعد 2 يشبه `q` أو `g` وآخر رمز هو `[`).",
                "الصورة بتُظهر بوضوح إن كلمات المرور رغم تعقيدها (أرقام وحروف ورموز) مكتوبة وملصوقة على الشاشة نفسها.",
            ],
            keyTerms: [],
            takeawayAr:
                "السلايد تعرض صورة فقط لخمس ورقات ملاحظات ملصوقة على شاشة كمبيوتر ومكتوب عليها كلمات مرور معقدة بخط اليد لحسابات مختلفة مثل mail و bank و site.",
        },
        {
            num: 48,
            image: "slides/lec7/slide_048.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password attacks",
            titleAr: "هجمات كلمات المرور (Password attacks)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password attacks" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "This attack aims to control a system by guessing the user’s password.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "It can be used to help a user get back a forgotten password or to help a system administrator check for weak passwords.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "But more often, password cracking is used by bad actors to gain unauthorized access to systems and resources",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password attacks' and three bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password attacks` وبتعرّف الهدف من هجمات كلمات المرور واستخداماتها:",
                "- الهدف: الهجوم ده بيهدف للسيطرة على نظام عن طريق تخمين كلمة مرور المستخدم (`guessing the user's password`).",
                "- استخدامات مشروعة مذكورة في السلايد: ممكن يُستخدم لمساعدة مستخدم إنه يسترجع باسورد نسيه، أو لمساعدة مسؤول النظام (`system administrator`) إنه يفحص وجود كلمات مرور ضعيفة.",
                "- الاستخدام الأشيع: لكن في أغلب الأحيان `password cracking` بيُستخدم بواسطة مهاجمين (`bad actors`) عشان يوصلوا بشكل غير مصرح به (`unauthorized access`) للأنظمة والموارد.",
            ],
            keyTerms: [
                {
                    en: "Password attacks",
                    ar: "هجمات تهدف للسيطرة على نظام بتخمين كلمة مرور المستخدم.",
                },
                {
                    en: "password cracking",
                    ar: "يُستخدم غالباً بواسطة bad actors للوصول غير المصرح به للأنظمة والموارد.",
                },
            ],
            takeawayAr:
                "هجمات كلمات المرور قد تُستخدم لاسترجاع باسورد منسي أو فحص كلمات المرور الضعيفة، لكنها غالباً تُستخدم من bad actors للوصول غير المصرح به.",
        },
        {
            num: 49,
            image: "slides/lec7/slide_049.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password attacks",
            titleAr: "الفرق بين Password guessing و Password cracking",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password attacks" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Password guessing is an online technique where a bad actor uses various combinations of characters in a process of trial and error",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Password cracking refers to an offline process where an attacker attempts to decipher plaintext passwords from their encrypted forms",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with centered title 'Password attacks' and two bullet points; the phrases 'Password guessing' and 'Password cracking' are underlined.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password attacks` وبتفرق بين مصطلحين مهمين جداً (ومخطوط تحتهم في السلايد):",
                "- `Password guessing`: تقنية `online` (متصلة/مباشرة) بيستخدم فيها الـ `bad actor` توليفات مختلفة من الحروف/الرموز بطريقة التجربة والخطأ (`trial and error`).",
                "- `Password cracking`: عملية `offline` (غير متصلة) بيحاول فيها المهاجم يفك أو يستنتج كلمات المرور النصية الواضحة (`plaintext passwords`) من صورها المشفرة (`encrypted forms`).",
            ],
            keyTerms: [
                {
                    en: "Password guessing",
                    ar: "تقنية online تعتمد على تجربة توليفات مختلفة من الحروف بالتجربة والخطأ (trial and error).",
                },
                {
                    en: "Password cracking",
                    ar: "عملية offline لمحاولة كشف كلمات المرور الـ plaintext من صورها المشفرة (encrypted forms).",
                },
            ],
            takeawayAr:
                "الـ Password guessing تقنية online بالتجربة والخطأ، بينما الـ Password cracking عملية offline لاستخراج الـ plaintext من الصورة المشفرة.",
        },
        {
            num: 50,
            image: "slides/lec7/slide_050.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password Crack",
            titleAr: "كسر كلمات المرور بالذكاء الاصطناعي و GAN",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password Crack" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "AI tools analyze passwords data with the most common passwords used on the web",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Generative Adversarial Network (GAN) machine learning model has been fed over 15 million common passwords.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "These passwords have been derived from the data set, which has collected information from popular breaches of companies such as MySpace and Facebook.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password Crack' and three bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password Crack` وبتوضح إزاي أدوات الـ `AI` بتستخدم بيانات كلمات المرور الشائعة:",
                "- أدوات الـ `AI` بتحلل بيانات كلمات المرور مع أكتر كلمات المرور شيوعاً المستخدمة على الويب.",
                "- نموذج تعلم الآلة `Generative Adversarial Network (GAN)` اتغذّى/اتدرّب على أكتر من `15 million` كلمة مرور شائعة.",
                "- كلمات المرور دي مستمدة من مجموعة بيانات (`data set`) جمعت معلومات من تسريبات شهيرة لشركات زي `MySpace` و `Facebook`.",
            ],
            keyTerms: [
                {
                    en: "Generative Adversarial Network (GAN)",
                    ar: "نموذج تعلم آلة تم تغذيته بأكثر من 15 مليون كلمة مرور شائعة من تسريبات مثل MySpace و Facebook.",
                },
            ],
            takeawayAr:
                "أدوات AI بتستخدم نموذج GAN اتغذى بأكتر من 15 مليون كلمة مرور شائعة من تسريبات بيانات زي MySpace و Facebook.",
        },
        {
            num: 51,
            image: "slides/lec7/slide_051.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password Cracking Time by Graphics Card",
            titleAr: "جدول مقارنة وقت كسر كلمات المرور حسب كارت الشاشة",
            contentKind: "table",
            verbatimEn: [],
            tables: [
                {
                    headers: [
                        "Graphics Card",
                        "Numbers Only",
                        "Lowercase Letters",
                        "Upper and Lowercase Letters",
                        "Numbers, Upper and Lowercase Letters",
                        "Numbers, Upper and Lowercase Letters, Symbols",
                    ],
                    rows: [
                        [
                            "GeForce RTX 2080",
                            "Instantly",
                            "6 Seconds",
                            "24 Minutes",
                            "2 Hours",
                            "4 Hours",
                        ],
                        [
                            "GeForce RTX 3090",
                            "Instantly",
                            "6 Seconds",
                            "13 Minutes",
                            "52 Minutes",
                            "2 Hours",
                        ],
                        [
                            "GeForce RTX 4090",
                            "Instantly",
                            "1 Seconds",
                            "5 Minutes",
                            "22 Minutes",
                            "59 Minutes",
                        ],
                    ],
                },
            ],
            math: [],
            visualTranscriptionEn:
                "Full-slide blue table with white text comparing three GPUs (GeForce RTX 2080, GeForce RTX 3090, GeForce RTX 4090) across five character-set columns. Note verbatim cell '1 Seconds' in the RTX 4090 row.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن جدول أزرق كامل يقارن بين 3 كروت شاشة (`Graphics Card`) في وقت كسر كلمات المرور حسب أنواع الحروف المستخدمة (ملحوظة: طول الباسورد مش مكتوب في السلايد دي):",
                "- `GeForce RTX 2080`: أرقام فقط `Instantly` | حروف صغيرة `6 Seconds` | حروف كبيرة وصغيرة `24 Minutes` | أرقام وحروف كبيرة وصغيرة `2 Hours` | أرقام وحروف كبيرة وصغيرة ورموز `4 Hours`.",
                "- `GeForce RTX 3090`: أرقام فقط `Instantly` | حروف صغيرة `6 Seconds` | حروف كبيرة وصغيرة `13 Minutes` | أرقام وحروف كبيرة وصغيرة `52 Minutes` | أرقام وحروف كبيرة وصغيرة ورموز `2 Hours`.",
                "- `GeForce RTX 4090`: أرقام فقط `Instantly` | حروف صغيرة `1 Seconds` (مكتوبة كده حرفياً في الجدول) | حروف كبيرة وصغيرة `5 Minutes` | أرقام وحروف كبيرة وصغيرة `22 Minutes` | أرقام وحروف كبيرة وصغيرة ورموز `59 Minutes`.",
                "الملاحظ من الجدول: كل ما الكارت يكون أحدث (`RTX 2080` ← `3090` ← `4090`) الوقت بيقل بشكل واضح (مثلاً لأعقد عمود: من 4 ساعات إلى ساعتين إلى 59 دقيقة).",
            ],
            keyTerms: [],
            takeawayAr:
                "الجدول بيوضح إن وقت كسر كلمة المرور بيقل كل ما استخدمنا كارت شاشة أقوى (من RTX 2080 لـ 3090 لـ 4090) وبيزيد كل ما أضفنا تنوعاً أكبر في الحروف والأرقام والرموز.",
        },
        {
            num: 52,
            image: "slides/lec7/slide_052.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "PassGAN",
            titleAr: "نتائج PassGAN وأطوال كلمات المرور",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "PassGAN" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "PassGAN was able to crack passwords with up to six characters instantly until symbols were included — for those, it took at least four seconds.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The tool was able to crack passwords with up to seven characters instantly until they included uppercase and lowercase letters; then it took at least 22 seconds.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "password between eight to 11 characters with uppercase and lowercase letters, numbers, and symbols can put you in the safe zone of 356 years to crack, many users might still be at risk with shorter, less unique passwords.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'PassGAN' and three bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `PassGAN` وبتذكر أرقام عن قدرة الأداة على كسر كلمات المرور بأطوال مختلفة:",
                "- أول نقطة: `PassGAN` قدرت تكسر كلمات المرور اللي طولها لحد 6 حروف فوراً (`instantly`)، إلا لو فيها رموز (`symbols`) — ساعتها خدت على الأقل `four seconds` (4 ثواني).",
                "- تاني نقطة: الأداة قدرت تكسر كلمات المرور لحد 7 حروف فوراً، لحد ما اتضافت حروف كبيرة وصغيرة (`uppercase and lowercase letters`)؛ ساعتها خدت على الأقل `22 seconds` (22 ثانية).",
                "- تالت نقطة: كلمة مرور من 8 إلى 11 حرف فيها حروف كبيرة وصغيرة وأرقام ورموز ممكن تحطك في المنطقة الآمنة اللي بتحتاج `356 years` (356 سنة) لكسرها، لكن برضه مستخدمين كتير ممكن يفضلوا في خطر بسبب كلمات المرور الأقصر أو الأقل تميّزاً.",
            ],
            keyTerms: [
                {
                    en: "PassGAN",
                    ar: "الأداة المذكورة في السلايد لكسر كلمات المرور بأوقات تتراوح من instantly إلى 356 years حسب الطول والتنوع.",
                },
            ],
            takeawayAr:
                "بحسب السلايد، PassGAN تكسر كلمات المرور القصيرة (6–7 حروف) خلال ثوانٍ أو فوراً، بينما كلمات المرور من 8 لـ 11 حرفاً بالتنوع الكامل قد تصل لـ 356 سنة للكسر.",
        },
        {
            num: 53,
            image: "slides/lec7/slide_053.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password Strength Testing Tool (Screenshots)",
            titleAr: "لقطات شاشة لأداة اختبار قوة كلمة المرور",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Three stacked screenshots of a web tool titled 'Password Strength Testing Tool' with subtitle 'Think you have a strong password? Find out below.' and input box labeled 'Evaluate your password:': (1) Top screenshot: input 'Yasser123456H' (cursor after H) | 'Your password strength:' 'good' | 'Estimated time to crack:' '6 hours'. (2) Middle screenshot: input 'Yasser123456Ha' (cursor after a) | 'Your password strength:' 'good' | 'Estimated time to crack:' '1 day'. (3) Bottom screenshot: input 'Yasser123456Hass' | 'Your password strength:' 'strong' | 'Estimated time to crack:' '3 months'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد فيها 3 لقطات شاشة متتالية لأداة `Password Strength Testing Tool` (والسطر اللي تحتها: `Think you have a strong password? Find out below.`) بتجرّب إضافة حروف لنفس كلمة المرور:",
                "1. في اللقطة الأولى: `Yasser123456H` ← التقييم `good` ← الوقت المقدّر للكسر `6 hours` (6 ساعات).",
                "2. في اللقطة التانية (بعد إضافة حرف `a`): `Yasser123456Ha` ← التقييم `good` ← الوقت المقدّر للكسر `1 day` (يوم واحد).",
                "3. في اللقطة التالتة (بعد إضافة `ss`): `Yasser123456Hass` ← التقييم `strong` ← الوقت المقدّر للكسر `3 months` (3 شهور).",
                "اللي واضح من اللقطات: كل ما زاد طول الكلمة بمجرد حرف أو حرفين، الوقت المقدّر للكسر زاد من 6 ساعات ليوم واحد لـ 3 شهور.",
            ],
            keyTerms: [
                {
                    en: "Password Strength Testing Tool",
                    ar: "الأداة الظاهرة في لقطات الشاشة لقياس قوة الباسورد والوقت المقدّر لكسره.",
                },
            ],
            takeawayAr:
                "اللقطات بتوضح أثر زيادة طول كلمة المرور خطوة بخطوة: من Yasser123456H (6 hours، good) إلى Yasser123456Ha (1 day، good) ثم Yasser123456Hass (3 months، strong).",
        },
        {
            num: 54,
            image: "slides/lec7/slide_054.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "Password Cracking Time Table (4–18 Characters)",
            titleAr: "جدول وقت كسر كلمات المرور (من 4 إلى 18 حرفاً)",
            contentKind: "table",
            verbatimEn: [],
            tables: [
                {
                    headers: [
                        "# OF CHARACTER",
                        "Numbers Only",
                        "Lowercase Letters",
                        "Lowercase Upper & Letters",
                        "Numbers, Upper & Lowercase Letters",
                        "Numbers, Upper & Lowercase Letters, Symbols",
                    ],
                    rows: [
                        [
                            "4",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                        ],
                        [
                            "5",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                        ],
                        [
                            "6",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "Instantly",
                            "4 Seconds",
                        ],
                        [
                            "7",
                            "Instantly",
                            "Instantly",
                            "22 Seconds",
                            "42 Seconds",
                            "6 Minutes",
                        ],
                        [
                            "8",
                            "Instantly",
                            "3 Seconds",
                            "19 Minutes",
                            "48 Minutes",
                            "7 Hours",
                        ],
                        ["9", "Instantly", "1 Minutes", "11 Hours", "2 Days", "2 Weeks"],
                        ["10", "Instantly", "1 Hours", "4 Weeks", "6 Months", "5 Years"],
                        ["11", "Instantly", "23 Hours", "4 Years", "38 Years", "356 Years"],
                        [
                            "12",
                            "25 Seconds",
                            "3 Weeks",
                            "289 Years",
                            "2K Years",
                            "30K Years",
                        ],
                        [
                            "13",
                            "3 Minutes",
                            "11 Months",
                            "16K Years",
                            "91K Years",
                            "2M Years",
                        ],
                        [
                            "14",
                            "36 Minutes",
                            "49 Years",
                            "827K Years",
                            "9M Years",
                            "187M Years",
                        ],
                        [
                            "15",
                            "5 Hours",
                            "890 Years",
                            "47M Years",
                            "613M Years",
                            "14Bn Years",
                        ],
                        [
                            "16",
                            "2 Days",
                            "23K Years",
                            "2Bn Years",
                            "26Bn Years",
                            "1Tn Years",
                        ],
                        [
                            "17",
                            "3 Weeks",
                            "812K Years",
                            "539.72M Years",
                            "2Tn Years",
                            "95Tn Years",
                        ],
                        [
                            "18",
                            "10 Months",
                            "22M Years",
                            "7.23Bn Years",
                            "96Tn Years",
                            "6Qn Years",
                        ],
                    ],
                },
            ],
            math: [],
            visualTranscriptionEn:
                "Full-slide dark-blue image table with 15 data rows ('# OF CHARACTER' from 4 to 18) and 5 character-type columns: 'Numbers Only', 'Lowercase Letters', 'Lowercase Upper & Letters' (verbatim wording), 'Numbers, Upper & Lowercase Letters', 'Numbers, Upper & Lowercase Letters, Symbols'. Text color coding: purple/indigo = 'Instantly'; red = seconds, minutes, hours; yellow/orange = days, weeks, months, years up to hundreds of years (e.g. 890 Years, 356 Years, 289 Years); teal/green = K Years and M Years (including '539.72M Years' in row 17 col 4, which is printed verbatim in the source image even though row 16 col 4 says '2Bn Years'); blue = Bn Years, Tn Years, and Qn Years. Verbatim spellings preserved: '1 Minutes' (row 9), '1 Hours' (row 10), '539.72M Years' (row 17).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن صورة كاملة لجدول أوقات كسر كلمات المرور حسب عدد الحروف (`# OF CHARACTER` من `4` إلى `18`) وحسب نوع الرموز المستخدمة في 5 أعمدة:",
                "الألوان في الجدول بتميّز مستوى الوقت: بنفسجي (`Instantly`)، أحمر (ثواني/دقايق/ساعات)، أصفر/برتقالي (أيام/أسابيع/شهور/مئات السنين)، أخضر مزرق (`K`/`M` سنين)، وأزرق (`Bn`/`Tn`/`Qn` سنين).",
                "ملخص قراءة الصفوف حرفياً كما في الصورة:",
                "- من `4` و `5` حروف: كل الأعمدة `Instantly`.",
                "- `6` حروف: أول 4 أعمدة `Instantly`، والعمود الأخير (مع الرموز) `4 Seconds`.",
                "- `7` حروف: `Instantly` | `Instantly` | `22 Seconds` | `42 Seconds` | `6 Minutes`.",
                "- `8` حروف: `Instantly` | `3 Seconds` | `19 Minutes` | `48 Minutes` | `7 Hours`.",
                "- `9` حروف: `Instantly` | `1 Minutes` | `11 Hours` | `2 Days` | `2 Weeks`.",
                "- `10` حروف: `Instantly` | `1 Hours` | `4 Weeks` | `6 Months` | `5 Years`.",
                "- `11` حرفاً: `Instantly` | `23 Hours` | `4 Years` | `38 Years` | `356 Years` (لاحظ تطابق `356 Years` و `4 Seconds` و `22 Seconds` مع كلام سلايد 52!).",
                "- `12` حرفاً: `25 Seconds` | `3 Weeks` | `289 Years` | `2K Years` | `30K Years`.",
                "- `13` حرفاً: `3 Minutes` | `11 Months` | `16K Years` | `91K Years` | `2M Years`.",
                "- `14` حرفاً: `36 Minutes` | `49 Years` | `827K Years` | `9M Years` | `187M Years`.",
                "- `15` حرفاً: `5 Hours` | `890 Years` | `47M Years` | `613M Years` | `14Bn Years`.",
                "- `16` حرفاً: `2 Days` | `23K Years` | `2Bn Years` | `26Bn Years` | `1Tn Years`.",
                "- `17` حرفاً: `3 Weeks` | `812K Years` | `539.72M Years` (مكتوبة كده حرفياً في الصورة الأصلية رغم إن صف 16 فيه `2Bn Years`) | `2Tn Years` | `95Tn Years`.",
                "- `18` حرفاً: `10 Months` | `22M Years` | `7.23Bn Years` | `96Tn Years` | `6Qn Years`.",
                "تنبيه أمانة نقل: احتفظنا بالأخطاء الطباعية الأصلية في الصورة زي عنوان العمود `Lowercase Upper & Letters` و `1 Minutes` و `1 Hours` و `539.72M Years`.",
            ],
            keyTerms: [
                {
                    en: "# OF CHARACTER",
                    ar: "عدد حروف كلمة المرور في الصفوف من 4 إلى 18.",
                },
                {
                    en: "Numbers, Upper & Lowercase Letters, Symbols",
                    ar: "العمود الخامس والأكثر تنوعاً في الجدول.",
                },
            ],
            takeawayAr:
                "الجدول يعرض وقت كسر كلمات المرور من 4 إلى 18 حرفاً عبر 5 فئات من الحروف، موضحاً ارتفاع الوقت بشدة مع زيادة الطول والتنوع (مثلاً 11 حرفاً بالتنوع الكامل = 356 Years، و18 حرفاً = 6Qn Years).",
        },
        {
            num: 55,
            image: "slides/lec7/slide_055.webp",
            section: "هجمات كلمات المرور و PassGAN",
            hidden: false,
            titleEn: "PassGAN",
            titleAr: "مخطط عمل PassGAN",
            contentKind: "visual",
            verbatimEn: [{ kind: "heading", lvl: 0, text: "PassGAN" }],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Title 'PassGAN' at top left. Below is a block diagram with two parallel input paths feeding into a yellow box labeled 'Discriminator': Top path: light-green box 'Breached passwords dataset' -> arrow -> gray box 'Sample' -> arrow -> top input of 'Discriminator'. Bottom path: light-blue box 'Random Input' -> arrow -> light-pink box 'Generator' -> arrow -> gray box 'Sample' -> arrow -> bottom input of 'Discriminator'. Output of 'Discriminator' -> arrow -> tall vertical rounded box containing a green circle labeled 'Real' (top) and a red/coral circle labeled 'Fake' (bottom).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `PassGAN` وبتوضح المخطط المعماري لـ `PassGAN` المكون من مسارين داخلين على الـ `Discriminator`:",
                "المسار اللي فوق (البيانات الحقيقية): مربع أخضر `Breached passwords dataset` (مجموعة كلمات المرور المسربة) ← سهم لـ `Sample` (عينة) ← سهم داخل لـ `Discriminator`.",
                "المسار اللي تحت (البيانات المولّدة): مربع أزرق `Random Input` (دخل عشوائي) ← سهم لـ `Generator` (المولّد - مربع وردي) ← سهم لـ `Sample` (عينة) ← سهم داخل لـ `Discriminator`.",
                "في الآخر، الـ `Discriminator` (المميّز - مربع أصفر) بيطلّع سهم رايح لصندوق فيه دائرتين: خضراء مكتوب تحتها `Real` (حقيقي) وحمراء/مرجانية مكتوب تحتها `Fake` (مزيف).",
            ],
            keyTerms: [
                {
                    en: "Breached passwords dataset",
                    ar: "مصدر العينات الحقيقية في المسار العلوي لمخطط PassGAN.",
                },
                {
                    en: "Generator",
                    ar: "يأخذ Random Input ويُخرج عينة (Sample) تُرسل إلى Discriminator.",
                },
                {
                    en: "Discriminator",
                    ar: "يستقبل عينات من المسارين ويصنفها إلى Real (أخضر) أو Fake (أحمر).",
                },
            ],
            takeawayAr:
                "مخطط PassGAN يوضّح إدخال عينة من Breached passwords dataset وعينة أخرى من Generator (بعد Random Input) إلى Discriminator الذي يخرج Real أو Fake.",
        },
        {
            num: 56,
            image: "slides/lec7/slide_056.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "password guessing",
            titleAr: "مخطط Encoder-Decoder لتخمين كلمات المرور",
            contentKind: "visual",
            verbatimEn: [{ kind: "heading", lvl: 0, text: "password guessing" }],
            tables: [],
            math: ["q_\\phi(z \\mid x)", "p_\\theta(z)", "p_\\theta(x \\mid z)"],
            visualTranscriptionEn:
                "Title 'password guessing' at top left. Below is a left-to-right block diagram of five boxes connected by arrows: yellow square 'x' -> arrow -> pink rectangle 'Encoder' with formula 'q_φ(z|x)' -> arrow -> yellow square 'p_θ(z)' -> arrow -> light-blue rectangle 'Decoder' with formula 'p_θ(x|z)' -> arrow -> yellow square \"x'\".",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `password guessing` وبتعرض رسمة مبسّطة من الشمال لليمين لـ `Encoder` و `Decoder`:",
                "1. مربع أصفر `x` (الدخل) ← سهم.",
                "2. مستطيل وردي `Encoder` ومكتوب جواه `q_φ(z|x)` ← سهم.",
                "3. مربع أصفر في المنتصف مكتوب فيه `p_θ(z)` ← سهم.",
                "4. مستطيل أزرق `Decoder` ومكتوب جواه `p_θ(x|z)` ← سهم.",
                "5. مربع أصفر `x'` (الخرج).",
            ],
            keyTerms: [
                {
                    en: "Encoder q_φ(z|x)",
                    ar: "المربع الوردي الذي يستقبل x ويؤدي إلى p_θ(z).",
                },
                {
                    en: "p_θ(z)",
                    ar: "المربع الأوسط بين الـ Encoder والـ Decoder في المخطط.",
                },
                {
                    en: "Decoder p_θ(x|z)",
                    ar: "المربع الأزرق الذي يستقبل p_θ(z) ويخرج x'.",
                },
            ],
            takeawayAr:
                "المخطط يعرض التدفق: x ← Encoder q_φ(z|x) ← p_θ(z) ← Decoder p_θ(x|z) ← x'.",
        },
        {
            num: 57,
            image: "slides/lec7/slide_057.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing",
            titleAr: "فكرة عمل الـ Encoder والـ Decoder والـ Latent Space",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "network learns to efficiently reproduce its input in supervised manner using an encoder and a decoder.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The encoder converts the input data into a point (i.e., a code) in latent space, and the decoder attempts to generate output data that is as close to the original input as possible.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The aim is to reduce the reconstruction error between the encoded-decoded data and the original data. Although the architecture is straightforward, it has been extensively used to learn generative models of data",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing' and three bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password guessing` وبتشرح فكرة شبكة الـ `encoder` و الـ `decoder`:",
                "- أول نقطة: الشبكة بتتعلم تعيد إنتاج الدخل بتاعها بكفاءة (مكتوب في السلايد حرفياً `in supervised manner`) باستخدام `encoder` و `decoder`.",
                "- تاني نقطة: الـ `encoder` بيحوّل بيانات الدخل لنقطة (يعني `code`) جوه الـ `latent space`، والـ `decoder` بيحاول يولّد بيانات خرج قريبة جداً من الدخل الأصلي على قد ما يقدر.",
                "- تالت نقطة: الهدف هو تقليل خطأ إعادة البناء (`reconstruction error`) بين البيانات اللي اتعمل لها `encoded-decoded` والبيانات الأصلية. ورغم إن المعمارية بسيطة (`straightforward`)، إلا إنها استُخدمت بشكل واسع لتعلم نماذج توليدية (`generative models`) للبيانات.",
            ],
            keyTerms: [
                {
                    en: "latent space",
                    ar: "المساحة التي يحوّل إليها الـ encoder بيانات الدخل كنقطة أو code.",
                },
                {
                    en: "reconstruction error",
                    ar: "الخطأ بين البيانات المعاد بناؤها (encoded-decoded) والبيانات الأصلية والهدف هو تقليله.",
                },
            ],
            takeawayAr:
                "في هذه الشبكة، يحوّل الـ encoder الدخل إلى code في latent space ويحاول الـ decoder إعادة توليده بأقل reconstruction error لتعلم نماذج توليدية.",
        },
        {
            num: 58,
            image: "slides/lec7/slide_058.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing Steps",
            titleAr: "خطوات تخمين كلمات المرور — الخطوة 1",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing Steps" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Step 1: Preparing training and test sets.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "A large number of leaked password datasets that have been made public can be used for model training and testing.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "It is a common practice to use two types of tests to evaluate the effectiveness of models, namely, one-site and cross-site tests",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing Steps' and three bullets; the word 'Step' is highlighted in red.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password guessing Steps` وبتبدأ بـ `Step 1: Preparing training and test sets.` (تجهيز مجموعات التدريب والاختبار).",
                "- ممكن استخدام عدد كبير من مجموعات بيانات كلمات المرور المسربة (`leaked password datasets`) اللي بقت متاحة للجمهور في تدريب واختبار النموذج.",
                "- من الممارسات الشائعة استخدام نوعين من الاختبارات لتقييم فعالية النماذج، وهما: `one-site` و `cross-site tests`.",
            ],
            keyTerms: [
                {
                    en: "leaked password datasets",
                    ar: "مجموعات بيانات كلمات مرور مسربة متاحة للجمهور وتُستخدم للتدريب والاختبار.",
                },
                {
                    en: "one-site and cross-site tests",
                    ar: "نوعا الاختبارات الشائعان لتقييم فعالية نماذج تخمين كلمات المرور.",
                },
            ],
            takeawayAr:
                "الخطوة الأولى هي تجهيز بيانات التدريب والاختبار من leaked password datasets وتقييم النماذج عبر one-site و cross-site tests.",
        },
        {
            num: 59,
            image: "slides/lec7/slide_059.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing Steps",
            titleAr: "خطوات تخمين كلمات المرور — الخطوة 2 (بداية التدريب)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing Steps" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Step 2: Use the training set to train the DL-based model. The parameters of the neural network are firstly initialized, and the model is then iteratively trained.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing Steps' and one large bullet; 'Step' is colored red.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password guessing Steps` وبتعرض بداية `Step 2`:",
                "- بنستخدم مجموعة التدريب (`training set`) لتدريب النموذج المعتمد على التعلم العميق (`DL-based model`).",
                "- أولاً بيتم تهيئة معاملات الشبكة العصبية (`parameters` — `initialized`)، وبعدين النموذج بيتدرّب بشكل تكراري (`iteratively trained`).",
            ],
            keyTerms: [
                {
                    en: "DL-based model",
                    ar: "النموذج المعتمد على التعلم العميق الذي يُدرَّب باستخدام training set.",
                },
            ],
            takeawayAr:
                "الخطوة الثانية تبدأ بتهيئة معاملات الشبكة العصبية ثم تدريب الـ DL-based model تكرارياً على الـ training set.",
        },
        {
            num: 60,
            image: "slides/lec7/slide_060.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing Steps",
            titleAr: "خطوات تخمين كلمات المرور — تابع الخطوة 2 (التدريب والـ Loss)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing Steps" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The passwords from the training set are fed into the model at each epoch of training, and predictions are obtained.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The loss is then calculated, and backpropagation is used to update parameters using gradient descent. Finally, until the loss function converges, the total loss is reduced",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing Steps' and two bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتكمّل شرح الخطوة التانية في التدريب:",
                "- في كل دورة تدريب (`epoch`)، كلمات المرور من `training set` بتتغذى للنموذج وبيطلع توقعات (`predictions`).",
                "- بعد كده بيتحسب الـ `loss`، وبيُستخدم `backpropagation` عشان يحدّث المعاملات (`parameters`) باستخدام `gradient descent`.",
                "- في النهاية، يفضل الـ `total loss` يقل لحد ما دالة الـ `loss function` توصل للتقارب (`converges`).",
            ],
            keyTerms: [
                {
                    en: "epoch",
                    ar: "دورة تدريب يتم فيها إدخال كلمات مرور training set للنموذج للحصول على التوقعات.",
                },
                {
                    en: "loss",
                    ar: "القيمة التي تُحسب بعد التوقعات ويتم تقليلها حتى تتقارب دالة الفقد.",
                },
                {
                    en: "backpropagation",
                    ar: "الطريقة المستخدمة لتحديث معاملات النموذج بالاعتماد على gradient descent.",
                },
                {
                    en: "gradient descent",
                    ar: "الطريقة المستخدمة مع backpropagation لتحديث المعاملات.",
                },
                {
                    en: "converges",
                    ar: "وصول دالة الفقد للتقارب وتوقف الانخفاض المستمر في total loss.",
                },
            ],
            takeawayAr:
                "في كل epoch تُدخل كلمات المرور للنموذج وتُحسب الـ loss ثم تُحدّث المعاملات بـ backpropagation و gradient descent حتى تتقارب دالة الفقد.",
        },
        {
            num: 61,
            image: "slides/lec7/slide_061.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Loss Functions",
            titleAr: "دوال الفقد (Loss Functions)",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Loss Functions" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Loss function is the integral part of any deep learning algorithm.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "In case of the classical convolution neural network (CNN), the loss function is based on the cross entry for the classification",
                },
            ],
            tables: [],
            math: [
                "\\mathcal{L}_{Crossentropy} = -\\frac{1}{M} \\sum_{i=1}^{M} \\log \\frac{\\exp(W_{y_i}^T x_i + b_{y_i})}{\\sum_{j=1}^{m} \\exp(W_j^T x_i + b_j)}",
            ],
            visualTranscriptionEn:
                "Orange title 'Loss Functions' and two dark-brown bullet points (verbatim phrasing includes 'convolution neural network (CNN)' and 'cross entry'). Below the text is an embedded equation image showing: L_Crossentropy = - (1/M) * sum_{i=1}^{M} log( exp(W_{y_i}^T x_i + b_{y_i}) / sum_{j=1}^{m} exp(W_j^T x_i + b_j) ).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Loss Functions` وبتوضح إن دالة الفقد (`Loss function`) جزء أساسي من أي خوارزمية تعلم عميق.",
                "وبتقول إنه في حالة `classical convolution neural network (CNN)` دالة الفقد بتعتمد على الـ `cross entry` (مكتوبة كده حرفياً في النص، والمقصود `Crossentropy` كما يظهر في المعادلة أسفل السلايد) لمهمة التصنيف (`classification`).",
                "المعادلة الظاهرة في الصورة:",
                "`L_Crossentropy = -(1/M) ∑_{i=1}^{M} log [ exp(W_{y_i}^T x_i + b_{y_i}) / ∑_{j=1}^{m} exp(W_j^T x_i + b_j) ]`.",
                "البسط جوه اللوغاريتم فيه `exp(W_{y_i}^T x_i + b_{y_i})` والمقام فيه مجموع `exp(W_j^T x_i + b_j)` من `j=1` لـ `m`، والمجموع الخارجي من `i=1` لـ `M` مقسوم على `M` مع إشارة سالب.",
            ],
            keyTerms: [
                { en: "Loss function", ar: "جزء أساسي من أي خوارزمية تعلم عميق." },
                {
                    en: "Crossentropy (written 'cross entry' in text)",
                    ar: "دالة الفقد الموضحة في المعادلة لمهمة التصنيف في CNN.",
                },
            ],
            takeawayAr:
                "دالة الفقد جزء أساسي من التعلم العميق، وفي حالة CNN المذكورة تعتمد على معادلة الـ Crossentropy للتصنيف.",
        },
        {
            num: 62,
            image: "slides/lec7/slide_062.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing Steps",
            titleAr: "خطوات تخمين كلمات المرور — الخطوة 3",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing Steps" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Step 3: Create a dictionary of potential passwords.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Passwords are selected in a descending order of probability when performing password guessing.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing Steps' and two bullets; 'Step' is colored red.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض `Step 3: Create a dictionary of potential passwords.` (إنشاء قاموس من كلمات المرور المحتملة).",
                "والنقطة التانية بتوضح إن كلمات المرور بيتم اختيارها بترتيب تنازلي حسب الاحتمالية (`descending order of probability`) عند تنفيذ تخمين كلمات المرور.",
            ],
            keyTerms: [
                {
                    en: "dictionary of potential passwords",
                    ar: "قاموس كلمات المرور المحتملة الذي يُرتَّب تنازلياً حسب الاحتمالية عند التخمين.",
                },
            ],
            takeawayAr:
                "الخطوة الثالثة هي بناء قاموس كلمات مرور محتملة واختيار الكلمات تنازلياً حسب احتماليتها أثناء التخمين.",
        },
        {
            num: 63,
            image: "slides/lec7/slide_063.webp",
            section: "تخمين كلمات المرور بالتعلم العميق",
            hidden: false,
            titleEn: "Password guessing Steps",
            titleAr: "خطوات تخمين كلمات المرور — تابع الخطوة 3 (محاكاة الاحتمالية)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Password guessing Steps" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "DL-based model cannot directly obtain the probability of a password; rather, it is generally simulated by the frequency of a password in the generated password set.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "the trained model is used to generate a large number of passwords; furthermore, the candidate dictionary is built by sorting the passwords in a descending order of frequency",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing Steps' and two bullet points.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتشرح إزاي بنحسب/بنحاكي احتمالية كلمة المرور في الـ `DL-based model`:",
                "- النموذج مش بيقدر يجيب احتمالية كلمة المرور بشكل مباشر؛ بدلاً من كده، الاحتمالية عادةً بتُحاكى (`simulated`) بتكرار كلمة المرور (`frequency`) داخل مجموعة كلمات المرور المولّدة (`generated password set`).",
                "- عشان كده بنستخدم النموذج المتدرّب لتوليد عدد كبير جداً من كلمات المرور، وبعدين بنبني قاموس المرشحين (`candidate dictionary`) عن طريق ترتيب كلمات المرور تنازلياً حسب التكرار (`descending order of frequency`).",
            ],
            keyTerms: [
                {
                    en: "frequency",
                    ar: "عدد تكرار كلمة المرور في المجموعة المولّدة ويُستخدم لمحاكاة احتماليتها.",
                },
                {
                    en: "candidate dictionary",
                    ar: "القاموس المرشح المبني بترتيب كلمات المرور المولّدة تنازلياً حسب الـ frequency.",
                },
            ],
            takeawayAr:
                "بما إن الـ DL-based model لا يعطي احتمالية كلمة المرور مباشرة، يتم توليد عدد كبير من الكلمات وبناء candidate dictionary مرتّب تنازلياً حسب التكرار.",
        },
        {
            num: 64,
            image: "slides/lec7/slide_064.webp",
            section: "نماذج التخمين وخوارزمية Algorithm 2",
            hidden: false,
            titleEn: "Fig. 2. Illustration of VAEPass model architecture.",
            titleAr: "معمارية نموذج VAEPass",
            contentKind: "visual",
            verbatimEn: [
                {
                    kind: "note",
                    lvl: 0,
                    text: "Fig. 2. Illustration of VAEPass model architecture.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Pure image slide with bottom caption: 'Fig. 2. Illustration of VAEPass model architecture.' Top dashed-bordered region labeled 'Encoder' (flow left to right): yellow box 'Inputs' -> green box 'Embedd-ing' -> light-blue box 'GCNN Blocks' -> green box 'Avg-Pool' -> splits into two parallel branches: upper branch pink box 'Dense' -> yellow box 'Means'; lower branch pink box 'Dense' -> yellow box 'Variances'. Both 'Means' and 'Variances' connect via arrows along the right edge down into the bottom dashed-bordered region labeled 'Decoder' (flow right to left): yellow box 'Sample From Normal Distribution' -> pink box 'Dense' -> light-blue box 'GCNN blocks' (lowercase 'blocks') -> pink box 'Dense' -> green box 'Softmax' -> yellow box 'Outputs'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن صورة فقط بعنوان أسفلها: `Fig. 2. Illustration of VAEPass model architecture.` (توضيح معمارية نموذج `VAEPass`).",
                "النصف اللي فوق (إطار منقط اسمه `Encoder`، والمسار من الشمال لليمين):",
                "`Inputs` (أصفر) ← `Embedd-ing` (أخضر) ← `GCNN Blocks` (أزرق) ← `Avg-Pool` (أخضر) ← وبعدها بيتفرع لمسارين:",
                "- مسار علوي: `Dense` (وردي) ← `Means` (أصفر).",
                "- مسار سفلي: `Dense` (وردي) ← `Variances` (أصفر).",
                "المسارين (`Means` و `Variances`) بينزلوا بأسهم على اليمين عشان يدخلوا للنصف اللي تحت (إطار منقط اسمه `Decoder`، والمسار فيه من اليمين للشمال):",
                "`Sample From Normal Distribution` (أصفر) ← `Dense` (وردي) ← `GCNN blocks` (أزرق) ← `Dense` (وردي) ← `Softmax` (أخضر) ← `Outputs` (أصفر).",
            ],
            keyTerms: [
                {
                    en: "VAEPass",
                    ar: "النموذج الموضح في الشكل بمعمارية Encoder و Decoder.",
                },
                {
                    en: "GCNN Blocks",
                    ar: "البلوكات الزرقاء المستخدمة في كل من الـ Encoder والـ Decoder في المخطط.",
                },
                {
                    en: "Avg-Pool",
                    ar: "الطبقة الخضراء بعد GCNN Blocks التي تتفرع بعدها إلى Means و Variances.",
                },
                {
                    en: "Means / Variances",
                    ar: "مخرجا الـ Encoder اللذان يغذيان خطوة Sample From Normal Distribution في الـ Decoder.",
                },
            ],
            takeawayAr:
                "معمارية VAEPass تتكون من Encoder (ينتهي بـ Means و Variances عبر GCNN Blocks و Avg-Pool) و Decoder (يأخذ عينة من توزيع طبيعي ويمر بـ Dense و GCNN blocks و Dense و Softmax لإنتاج Outputs).",
        },
        {
            num: 65,
            image: "slides/lec7/slide_065.webp",
            section: "نماذج التخمين وخوارزمية Algorithm 2",
            hidden: false,
            titleEn: "Transformer Decoder Password Model (Diagram)",
            titleAr: "مخطط Transformer Decoder لكلمة المرور",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: ["\\in \\mathbb{R}^{768}"],
            visualTranscriptionEn:
                "Pure image diagram (no slide title). Top-left box labeled 'Input password' contains '123456', with an arrow pointing right to dotted-border token boxes: '<s>', '1', '2', '...', '6', '</s>'. Downward blue arrows feed these tokens into a light-blue horizontal block labeled 'Transformer Decoder'. Downward blue arrows go to four multi-cell vector rectangles (with '...' between the 3rd and 4th) annotated on the right as '∈ ℝ^{768}'. Downward green arrows feed into a green horizontal bar labeled 'Linear Layer'. Downward green arrows lead to output token boxes: green '1', pink/red 'a', green '3', '...', green '</s>'. A bracket underneath the output tokens is labeled 'Cross-Entropy Loss'. An arrow points left from the green '1' token box to a box labeled 'Output password' containing '1a3456'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن رسمة فقط بتوضّح تمرير كلمة مرور خلال `Transformer Decoder`:",
                "- فوق على الشمال: `Input password` قيمته `123456` ← بيتحول لتسلسل رموز: `<s>`، `1`، `2`، `...`، `6`، `</s>`.",
                "- الرموز بتدخل بأسهم لبلوك `Transformer Decoder` (أزرق).",
                "- يخرج من الـ `Transformer Decoder` متجهات تمثيل بُعدها `∈ ℝ^{768}` (مرسومة كمستطيلات مقسمة وبينها `...`).",
                "- المتجهات بتدخل على طبقة `Linear Layer` (شريط أخضر).",
                "- المخرج هو رموز التوقع: `1` (أخضر)، `a` (أحمر/وردي)، `3` (أخضر)، `...`، `</s>` (أخضر)، ومتوصل تحتها قوس مكتوب عليه `Cross-Entropy Loss`.",
                "- على الشمال سهم طالع من المخرج بيشير إلى `Output password` المكتوب فيه `1a3456`.",
            ],
            keyTerms: [
                {
                    en: "Transformer Decoder",
                    ar: "البلوك الرئيسي الذي يستقبل رموز كلمة المرور (مع <s> و </s>) ويخرج متجهات ∈ ℝ^{768}.",
                },
                {
                    en: "Linear Layer",
                    ar: "الطبقة الخضراء بعد متجهات ∈ ℝ^{768} التي تنتج الرموز النهائية.",
                },
                {
                    en: "Cross-Entropy Loss",
                    ar: "دالة الفقد الموضحة أسفل رموز الخرج (1, a, 3, ..., </s>).",
                },
            ],
            takeawayAr:
                "الرسمة توضّح تمرير كلمة المرور 123456 (بين <s> و </s>) عبر Transformer Decoder ثم متجهات ∈ ℝ^{768} ثم Linear Layer وحساب Cross-Entropy Loss لإنتاج 1a3456.",
        },
        {
            num: 66,
            image: "slides/lec7/slide_066.webp",
            section: "نماذج التخمين وخوارزمية Algorithm 2",
            hidden: false,
            titleEn: "Quantized Transformer Encoder-Decoder & Decoder Diagrams",
            titleAr:
                "مخططا الـ Quantization مع Transformer Encoder/Decoder والـ Decoder المنفصل",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: ["\\in \\mathbb{R}^{768}", "\\in \\mathbb{R}^{10}"],
            visualTranscriptionEn:
                "Pure image slide showing two side-by-side diagrams (no slide title). LEFT DIAGRAM: 'Input password' box '123456' -> token boxes '<s>', '1', '2', '...', '6', '</s>' -> light-blue 'Transformer Encoder' -> vector grids labeled '∈ ℝ^{768}' -> green trapezoid 'Linear Layer' -> smaller-dimension vector grids (label on right is slightly blurry, appears similar in width to '∈ ℝ^{10}') -> yellow-outlined box labeled 'Quantization' containing 'Codebook' and tiny colored vertical bars (blue, yellow, '...', green; bar numbers too small to read reliably) -> colored discrete boxes: gray '34', purple '28', blue '5', '...', black '189', yellow '1', labeled on right '∈ ℝ^{10}' -> green trapezoid 'Linear Layer' -> vector grids labeled '∈ ℝ^{768}' -> light-blue 'Transformer Decoder + Linear Layer' -> output token boxes green '1', pink/red 'a', green '3', '...', green '</s>' -> arrow left to 'Output password' '1a3456'; bracket underneath labeled 'Cross-Entropy Loss'. RIGHT DIAGRAM: top token boxes white '<s>', gray '34', purple '28', blue '5', '...', black '189', yellow '1', white '</s>', labeled '∈ ℝ^{10}' -> green trapezoid 'Linear Layer' -> vector grids labeled '∈ ℝ^{768}' -> light-blue 'Transformer Decoder' -> vector grids labeled '∈ ℝ^{768}' -> green bar 'Linear Layer' -> output boxes gray '34', purple '28', blue '5', '...', black '189', yellow '1', white '</s>'; bracket underneath labeled 'Cross-Entropy Loss'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد فيها رسمتين جنب بعض (بدون عنوان أو نص إضافي):",
                "الرسمة اللي على الشمال (تشفير + `Quantization` + فك تشفير):",
                "- `Input password` قيمته `123456` ← رموز `<s>`، `1`، `2`، `...`، `6`، `</s>` ← `Transformer Encoder` ← متجهات `∈ ℝ^{768}` ← `Linear Layer` (شبه منحرف أخضر) ← متجهات ببُعد أصغر (الوسم على اليمين ضبابي قليلاً ويشبه `∈ ℝ^{10}`).",
                "- بعدها صندوق `Quantization` وجواه `Codebook` (أعمدة ملونة صغيرة أرقامها صغيرة جداً وغير واضحة القراءة).",
                "- يخرج من الـ `Quantization` مربعات أرقام ملوّنة: رمادي `34`، بنفسجي `28`، أزرق `5`، `...`، أسود `189`، أصفر `1` ومكتوب جنبها `∈ ℝ^{10}`.",
                "- بعدين `Linear Layer` ← متجهات `∈ ℝ^{768}` ← بلوك `Transformer Decoder + Linear Layer` ← رموز خرج: `1` (أخضر)، `a` (وردي/أحمر)، `3` (أخضر)، `...`، `</s>` (أخضر) مع قوس `Cross-Entropy Loss` تحتها ← وسهم لـ `Output password` مكتوب فيه `1a3456`.",
                "الرسمة اللي على اليمين (`Transformer Decoder` بيتعامل مباشرة مع الرموز المكمّاة):",
                "- الدخل من فوق: `<s>`، `34`، `28`، `5`، `...`، `189`، `1`، `</s>` (`∈ ℝ^{10}`) ← `Linear Layer` ← متجهات `∈ ℝ^{768}` ← `Transformer Decoder` ← متجهات `∈ ℝ^{768}` ← `Linear Layer` ← المخرجات: `34`، `28`، `5`، `...`، `189`، `1`، `</s>` مع قوس `Cross-Entropy Loss` تحتها.",
            ],
            keyTerms: [
                {
                    en: "Quantization / Codebook",
                    ar: "المرحلة الوسطى في الرسمة اليسرى التي تحوّل المخرجات إلى رموز مرقمة ملونة (34, 28, 5, ..., 189, 1) في ℝ^{10}.",
                },
                {
                    en: "Transformer Encoder / Transformer Decoder",
                    ar: "البلوكان الرئيسيان في المخطط الأيسر (والـ Decoder منفرداً في المخطط الأيمن) لإنتاج Cross-Entropy Loss.",
                },
            ],
            takeawayAr:
                "السلايد تعرض مخططين: الأيسر يمرر كلمة المرور عبر Encoder و Linear Layer و Quantization (Codebook) لرموز ∈ ℝ^{10} ثم Decoder لإخراج 1a3456، والأيمن يدرب Transformer Decoder على توقع تلك الرموز المكمّاة مباشرة.",
        },
        {
            num: 67,
            image: "slides/lec7/slide_067.webp",
            section: "نماذج التخمين وخوارزمية Algorithm 2",
            hidden: false,
            titleEn: "Algorithm 2: Finding commonly used character combinations.",
            titleAr: "Algorithm 2: إيجاد تراكيب الحروف الشائعة الاستخدام",
            contentKind: "visual",
            verbatimEn: [
                {
                    kind: "code",
                    lvl: 0,
                    text: "Algorithm 2: Finding commonly used character combinations.\nInput: training set P; threshold t; longest lenth l of a token\nOutput: tokens\n1 initial a list char_combs\n2 initial a dict count_combs = {char_comb : num}\n3 initial a list tokens\n4 for each password pw in D do\n5   pw_div <- divide pw to L/D/S\n6   for each sub in pw_div do\n7     if sub.lenth > l then\n8       s <- get l-gram of sub\n9       char_combs.add(s)\n10    end\n11    char_combs.add(sub)\n12  end\n13 end\n14 count_combs <- Counter(char_combs)\n15 for each item in count_combs do\n16   if item.num > P.lenth × t then\n17     tokens.add(item.char_comb)\n18   end\n19 end\n20 return tokens",
                },
            ],
            tables: [],
            math: ["\\mathit{item.num} > P.\\mathit{lenth} \\times t"],
            visualTranscriptionEn:
                "Pure image showing formatted pseudocode titled 'Algorithm 2: Finding commonly used character combinations.' Verbatim typos preserved: 'lenth' (lines Input, 7, 16) and variable 'D' in line 4 ('for each password pw in D do') even though Input names the training set 'P'. Lines 1–20 match the exact code block transcribed in verbatimEn.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن صورة كاملة لكود شبه برمجي (`pseudocode`) بعنوان: `Algorithm 2: Finding commonly used character combinations.` (إيجاد تراكيب الحروف شائعة الاستخدام).",
                "المدخلات (`Input`): مجموعة التدريب `P`، عتبة (`threshold`) اسمها `t`، وأطول طول `l` للـ `token` (مكتوبة `longest lenth l` في الصورة). والمخرج (`Output`): قائمة `tokens`.",
                "سطور 1–3: بنعمل تهيئة (`initial`) لقائمة `char_combs`، وقاموس `count_combs = {char_comb : num}`، وقائمة `tokens`.",
                "سطور 4–13: حلقة بتلف على كل باسورد `pw` في `D` (ملاحظة أمانة: مكتوب `D` رغم إن الـ Input مسميه `P`):",
                "- سطر 5: تقسيم `pw` إلى أجزاء حسب النوع `L/D/S` في `pw_div`.",
                "- سطر 6: لكل جزء `sub` جوه `pw_div`: لو طوله `sub.lenth > l` (سطر 7) بناخد `l-gram` منه في `s` (سطر 8) ونضيفه لـ `char_combs` (سطر 9).",
                "- سطر 11: وفي جميع الأحوال بنضيف `sub` نفسها لـ `char_combs`.",
                "سطر 14: بنحسب عدد تكرار كل تركيب باستخدام `Counter(char_combs)` ونخزنه في `count_combs`.",
                "سطور 15–19: لكل عنصر `item` في `count_combs`: لو عدده `item.num > P.lenth × t` بنضيف `item.char_comb` لقائمة الـ `tokens`.",
                "سطر 20: بنرجّع `tokens`.",
            ],
            keyTerms: [
                {
                    en: "char_combs",
                    ar: "القائمة التي تُجمع فيها الأجزاء الفرعية sub والـ l-grams الخاصة بها.",
                },
                { en: "count_combs", ar: "قاموس Counter يحفظ عدد مرات ظهور كل تركيب." },
                {
                    en: "L/D/S",
                    ar: "التقسيم المذكور في السطر 5 لتقسيم كلمة المرور pw إلى أجزاء sub.",
                },
                {
                    en: "tokens",
                    ar: "المخرج النهائي الذي يحتوي التراكيب التي تجاوز تكرارها P.lenth × t.",
                },
            ],
            takeawayAr:
                "الخوارزمية تقسّم كل باسورد إلى L/D/S، وتجمع كل sub (و l-gram إذا كان أطول من l)، ثم تعُدّ التكرارات وتُرجع فقط التراكيب التي يتجاوز عددها P.lenth × t كـ tokens.",
        },
        {
            num: 68,
            image: "slides/lec7/slide_068.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Password guessing with Markov models",
            titleAr: "تخمين كلمات المرور باستخدام نماذج Markov",
            contentKind: "text",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Password guessing with Markov models",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "method that uses a 2-gram Markov model to help with password guessing.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "The Markov model can be used to describe the probability distribution over a sequence of symbols in passwords.",
                },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "A 2-gram Markov model learns the probability of the first character in the password and the probability of each following character in the password given the probability of the previous character.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Password guessing with Markov models' and three bullets; the phrase '2-gram Markov model' is colored red in bullets 1 and 3.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Password guessing with Markov models` وبتشرح طريقة `2-gram Markov model`:",
                "- أول نقطة: طريقة بتستخدم `2-gram Markov model` للمساعدة في تخمين كلمات المرور.",
                "- تاني نقطة: نموذج ماركوف ممكن يُستخدم لوصف التوزيع الاحتمالي (`probability distribution`) على تسلسل من الرموز (`sequence of symbols`) في كلمات المرور.",
                "- تالت نقطة: نموذج `2-gram Markov model` بيتعلم احتمال أول حرف في كلمة المرور، واحتمال كل حرف تالي بشرط (given) الحرف اللي قبله (السلايد مكتوب فيها حرفياً `given the probability of the previous character`).",
            ],
            keyTerms: [
                {
                    en: "2-gram Markov model",
                    ar: "نموذج يتعلم احتمال أول حرف واحتمال كل حرف تالي بالنظر إلى الحرف السابق.",
                },
                {
                    en: "Markov model",
                    ar: "نموذج لوصف التوزيع الاحتمالي على تسلسل رموز كلمات المرور.",
                },
            ],
            takeawayAr:
                "نموذج 2-gram Markov يصف احتمالية تسلسل رموز الباسورد بتعلّم احتمال أول حرف ثم احتمال كل حرف تالي بناءً على الحرف السابق.",
        },
        {
            num: 69,
            image: "slides/lec7/slide_069.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Password guessing with Markov models",
            titleAr: "معادلات 2-gram و 3-gram و n-gram على كلمة password",
            contentKind: "math",
            verbatimEn: [
                {
                    kind: "heading",
                    lvl: 0,
                    text: "Password guessing with Markov models",
                },
            ],
            tables: [],
            math: [
                "2\\text{-gram}: P(password) = P(p)\\,P(a|p)\\,P(s|a)\\,P(s|s)\\,P(w|s)\\,P(o|w)\\,P(r|o)\\,P(d|r)",
                "3\\text{-gram}: P(password) = P(pa)\\,P(s|pa)\\,P(s|as)\\,P(w|ss)\\,P(o|sw)\\,P(r|wo)\\,P(d|or)",
                "n\\text{-gram}: P(c_1, \\ldots, c_m) = P(c_1, \\ldots, c_{n-1}) \\prod_{i=n}^{m} P(c_i \\mid c_{i-n+1}, \\ldots, c_{i-1})",
            ],
            visualTranscriptionEn:
                "Title 'Password guessing with Markov models' at top. Below are three displayed equations (embedded as slide artwork/image not extracted into XML text): (1) 2-gram: P(password) = P(p) P(a|p) P(s|a) P(s|s) P(w|s) P(o|w) P(r|o) P(d|r); (2) 3-gram: P(password) = P(pa) P(s|pa) P(s|as) P(w|ss) P(o|sw) P(r|wo) P(d|or); (3) n-gram: P(c_1, ..., c_m) = P(c_1, ..., c_{n-1}) ∏_{i=n}^{m} P(c_i | c_{i-n+1}, ..., c_{i-1}).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتطبّق معادلات `Markov` على مثال كلمة `password` ثم بتدي الصيغة العامة:",
                "1. معادلة `2-gram`: بتبدأ باحتمال أول حرف `P(p)`، وبعد كده كل حرف بشرط الحرف الواحد اللي قبله:",
                "`P(password) = P(p) P(a|p) P(s|a) P(s|s) P(w|s) P(o|w) P(r|o) P(d|r)`.",
                "2. معادلة `3-gram`: بتبدأ باحتمال أول حرفين `P(pa)`، وبعد كده كل حرف بشرط الحرفين اللي قبله:",
                "`P(password) = P(pa) P(s|pa) P(s|as) P(w|ss) P(o|sw) P(r|wo) P(d|or)`.",
                "3. الصيغة العامة `n-gram`: لتسلسل طوله `m` حروف (`c_1, ..., c_m`):",
                "`P(c_1, ..., c_m) = P(c_1, ..., c_{n-1}) ∏_{i=n}^{m} P(c_i | c_{i-n+1}, ..., c_{i-1})` — يعني احتمال أول `n-1` حروف مضروب في جداء احتمال كل حرف `c_i` بشرط الـ `n-1` حروف اللي قبله.",
            ],
            keyTerms: [
                { en: "2-gram", ar: "كل حرف مشروط بحرف واحد سابق (مثل P(a|p))." },
                { en: "3-gram", ar: "كل حرف مشروط بحرفين سابقين (مثل P(s|pa))." },
                {
                    en: "n-gram",
                    ar: "الصيغة العامة التي تشترط أول n-1 حرف ثم n-1 حرف سابق لكل c_i.",
                },
            ],
            takeawayAr:
                "السلايد توضّح مثال حساب احتمال كلمة password بنموذجي 2-gram و 3-gram، وتلخص الصيغة العامة لنموذج n-gram.",
        },
        {
            num: 70,
            image: "slides/lec7/slide_070.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Language Models (LMs)",
            titleAr: "مقدمة عن نماذج اللغة (Language Models)",
            contentKind: "text",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Language Models (LMs)" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "How can we come up with good queries?",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Think of words that would likely appear in a relevant document.",
                },
                { kind: "bullet", lvl: 0, text: "Idea of LM:" },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "A document is a good match to a query if the document model is likely to generate the query.",
                },
            ],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Text-only slide with title 'Language Models (LMs)', two main bullets with sub-bullets, and footer slide number '70'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Language Models (LMs)` وبتشرح فكرة نماذج اللغة من زاوية البحث والاستعلام (`queries` و `documents`):",
                "- سؤال: `How can we come up with good queries?` (إزاي نطلع استعلامات كويسة؟) ← الإجابة: نفكر في الكلمات اللي من المرجح تظهر في المستند المطلوب (`relevant document`).",
                "- فكرة نموذج اللغة (`Idea of LM`): المستند يعتبر مطابق كويس للاستعلام (`good match to a query`) لو نموذج المستند (`document model`) من المرجح إنه يولّد الاستعلام ده (`likely to generate the query`).",
            ],
            keyTerms: [
                {
                    en: "Language Models (LMs)",
                    ar: "نماذج تعتمد فكرتها على احتمال توليد نموذج المستند للاستعلام المطلوب.",
                },
            ],
            takeawayAr:
                "فكرة الـ Language Model في السلايد هي أن المستند يناسب الاستعلام إذا كان نموذج المستند من المرجح أن يولّد ذلك الاستعلام.",
        },
        {
            num: 71,
            image: "slides/lec7/slide_071.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Language Models (LMs)",
            titleAr: "حساب احتمال تسلسل كلمات باستخدام LM",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Language Models (LMs)" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "Calculate the probability of a word sequence.",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Multiply the probabilities that the model gives to each word in the sequence, together with the probability of continuing or stopping after producing each word.",
                },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "P(frog said that toad likes frog) = (0.01*0.03*0.04*0.01*0.02*0.01)",
                },
                { kind: "bullet", lvl: 2, text: "*(0.8*0.8*0.8*0.8*0.8*0.8*0.2)" },
                { kind: "bullet", lvl: 2, text: "=0.000000000001573" },
            ],
            tables: [
                {
                    headers: ["Word", "Probability"],
                    rows: [
                        ["the", "0.2"],
                        ["a", "0.1"],
                        ["frog", "0.01"],
                        ["toad", "0.01"],
                        ["said", "0.03"],
                        ["likes", "0.02"],
                        ["that", "0.04"],
                        ["...", "..."],
                    ],
                },
            ],
            math: [
                "P(\\text{frog said that toad likes frog}) = (0.01 \\times 0.03 \\times 0.04 \\times 0.01 \\times 0.02 \\times 0.01) \\times (0.8 \\times 0.8 \\times 0.8 \\times 0.8 \\times 0.8 \\times 0.8 \\times 0.2) = 0.000000000001573",
                "P(\\text{STOP} \\mid q_1) = 0.2",
            ],
            visualTranscriptionEn:
                "Title 'Language Models (LMs)' and bullet calculation text. Bottom left image (Picture 6) shows a single double-circled state diagram labeled 'q_1' with an incoming start arrow and a self-loop arrow. Below the state: 'P(STOP|q_1) = 0.2'. To the right of the state is a word probability list: the=0.2, a=0.1, frog=0.01, toad=0.01, said=0.03, likes=0.02, that=0.04, ...=...",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتشرح إزاي بنحسب احتمال تسلسل كلمات (`word sequence`):",
                "- القاعدة: بنضرب الاحتمالات اللي النموذج بيديها لكل كلمة في التسلسل، مع احتمال الاستمرار (`continuing`) أو التوقف (`stopping`) بعد إنتاج كل كلمة.",
                "- الرسمة تحت على الشمال بتوضح حالة واحدة `q_1` (دائرة مزدوجة) فيها سهم لنفسها (`self-loop`) واحتمال التوقف `P(STOP|q_1) = 0.2` (وبالتالي احتمال الاستمرار الظاهر في المعادلة هو `0.8`).",
                "- جدول الاحتمالات جنب الحالة: `the: 0.2`، `a: 0.1`، `frog: 0.01`، `toad: 0.01`، `said: 0.03`، `likes: 0.02`، `that: 0.04`.",
                "- المثال المحسوب في السلايد للجملة `frog said that toad likes frog` (6 كلمات):",
                "  - ضرب احتمالات الكلمات الستة: `(0.01*0.03*0.04*0.01*0.02*0.01)`.",
                "  - مضروب في احتمالات الاستمرار 6 مرات والتوقف في الآخر: `*(0.8*0.8*0.8*0.8*0.8*0.8*0.2)`.",
                "  - الناتج المكتوب في السلايد حرفياً: `=0.000000000001573`.",
            ],
            keyTerms: [
                {
                    en: "P(STOP|q_1) = 0.2",
                    ar: "احتمال التوقف في الحالة q_1؛ ويقابله 0.8 للاستمرار في المثال المحسوب.",
                },
            ],
            takeawayAr:
                "حساب احتمال تسلسل كلمات في هذا المثال يتم بضرب احتمالات كل كلمة في احتمالات الاستمرار (0.8) والتوقف (0.2) لينتج 0.000000000001573.",
        },
        {
            num: 72,
            image: "slides/lec7/slide_072.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Language Models (LMs)",
            titleAr: "مثال مقارنة نموذجي لغة M1 و M2",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Language Models (LMs)" },
                { kind: "bullet", lvl: 0, text: "Example:" },
                { kind: "paragraph", lvl: 0, text: "P(s|M1)>P(s|M2)" },
            ],
            tables: [
                {
                    headers: ["Model M1 (word)", "Prob", "Model M2 (word)", "Prob"],
                    rows: [
                        ["the", "0.2", "the", "0.15"],
                        ["a", "0.1", "a", "0.12"],
                        ["frog", "0.01", "frog", "0.0002"],
                        ["toad", "0.01", "toad", "0.0001"],
                        ["said", "0.03", "said", "0.03"],
                        ["likes", "0.02", "likes", "0.04"],
                        ["that", "0.04", "that", "0.04"],
                        ["dog", "0.005", "dog", "0.01"],
                        ["cat", "0.003", "cat", "0.015"],
                        ["monkey", "0.001", "monkey", "0.002"],
                        ["...", "...", "...", "..."],
                    ],
                },
                {
                    headers: [
                        "s",
                        "frog",
                        "said",
                        "that",
                        "toad",
                        "likes",
                        "that",
                        "dog",
                    ],
                    rows: [
                        ["M1", "0.01", "0.03", "0.04", "0.01", "0.02", "0.04", "0.005"],
                        ["M2", "0.0002", "0.03", "0.04", "0.0001", "0.04", "0.04", "0.01"],
                    ],
                },
            ],
            math: [
                "P(s \\mid M_1) = 0.00000000000048",
                "P(s \\mid M_2) = 0.000000000000000384",
                "P(s \\mid M_1) > P(s \\mid M_2)",
            ],
            visualTranscriptionEn:
                "Title 'Language Models (LMs)' and bullet 'Example:'. Left table image (Picture 5) lists word probabilities for 'Model M_1' and 'Model M_2': the (0.2 | 0.15), a (0.1 | 0.12), frog (0.01 | 0.0002), toad (0.01 | 0.0001), said (0.03 | 0.03), likes (0.02 | 0.04), that (0.04 | 0.04), dog (0.005 | 0.01), cat (0.003 | 0.015), monkey (0.001 | 0.002), ... (... | ...). Right image (Picture 6) displays sequence s = 'frog said that toad likes that dog' with aligned probabilities for M_1 (0.01, 0.03, 0.04, 0.01, 0.02, 0.04, 0.005) and M_2 (0.0002, 0.03, 0.04, 0.0001, 0.04, 0.04, 0.01), followed by: P(s|M_1) = 0.00000000000048 and P(s|M_2) = 0.000000000000000384. Large slide text below reads: 'P(s|M1)>P(s|M2)'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد فيها مثال (`Example:`) لمقارنة نموذجي لغة `M_1` و `M_2` على الجملة `s = frog said that toad likes that dog`.",
                "الجدول اللي على الشمال بيعرض احتمالات الكلمات في كل نموذج: مثلاً `frog` في `M_1` = `0.01` وفي `M_2` = `0.0002`؛ `toad` في `M_1` = `0.01` وفي `M_2` = `0.0001`؛ `dog` في `M_1` = `0.005` وفي `M_2` = `0.01`؛ وباقي الكلمات موجودة كاملة في الجدول (`the, a, said, likes, that, cat, monkey`).",
                "على اليمين بنضرب احتمالات كلمات الجملة `s` في كل نموذج:",
                "- بالنسبة لـ `M_1`: `0.01 × 0.03 × 0.04 × 0.01 × 0.02 × 0.04 × 0.005` فبيطلع `P(s|M_1) = 0.00000000000048` (12 صفر بعد العلامة ثم 48).",
                "- بالنسبة لـ `M_2`: `0.0002 × 0.03 × 0.04 × 0.0001 × 0.04 × 0.04 × 0.01` فبيطلع `P(s|M_2) = 0.000000000000000384` (15 صفر بعد العلامة ثم 384).",
                "النتيجة النهائية المكتوبة بخط كبير: `P(s|M1)>P(s|M2)` (النموذج الأول `M_1` احتمال توليده للجملة `s` أكبر من `M_2`).",
            ],
            keyTerms: [
                {
                    en: "Model M1 / Model M2",
                    ar: "نموذجا اللغة المقارن بينهما على نفس الجملة s؛ وحقق M1 احتمالاً أعلى.",
                },
            ],
            takeawayAr:
                "بحساب حاصل ضرب احتمالات كلمات الجملة s، يتفوق النموذج M1 (0.00000000000048) على النموذج M2 (0.000000000000000384) أي P(s|M1)>P(s|M2).",
        },
        {
            num: 73,
            image: "slides/lec7/slide_073.webp",
            section: "نماذج Markov ونماذج اللغة (LMs)",
            hidden: false,
            titleEn: "Language Models (LMs)",
            titleAr: "قاعدة السلسلة ونموذجا Unigram و Bigram",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Language Models (LMs)" },
                { kind: "bullet", lvl: 0, text: "Basic LM using chain rule:" },
                { kind: "bullet", lvl: 0, text: "Unigram language model:" },
                {
                    kind: "bullet",
                    lvl: 1,
                    text: "Throws away all conditioning context.",
                },
                { kind: "bullet", lvl: 1, text: "Most used in Information Retrieval." },
                { kind: "bullet", lvl: 0, text: "Bigram language model:" },
                { kind: "bullet", lvl: 1, text: "Condition on the previous term." },
            ],
            tables: [],
            math: [
                "P(t_1 t_2 t_3 t_4) = P(t_1)P(t_2 \\mid t_1)P(t_3 \\mid t_1 t_2)P(t_4 \\mid t_1 t_2 t_3)",
                "P_{\\mathrm{uni}}(t_1 t_2 t_3 t_4) = P(t_1)P(t_2)P(t_3)P(t_4)",
                "P_{\\mathrm{bi}}(t_1 t_2 t_3 t_4) = P(t_1)P(t_2 \\mid t_1)P(t_3 \\mid t_2)P(t_4 \\mid t_3)",
            ],
            visualTranscriptionEn:
                "Title 'Language Models (LMs)' with three bullet sections, each paired with an embedded formula image, and slide number '73' at bottom center: (1) Below 'Basic LM using chain rule:': P(t_1 t_2 t_3 t_4) = P(t_1)P(t_2|t_1)P(t_3|t_1 t_2)P(t_4|t_1 t_2 t_3). (2) Below 'Unigram language model:' sub-bullets: P_uni(t_1 t_2 t_3 t_4) = P(t_1)P(t_2)P(t_3)P(t_4). (3) Below 'Bigram language model:' sub-bullet: P_bi(t_1 t_2 t_3 t_4) = P(t_1)P(t_2|t_1)P(t_3|t_2)P(t_4|t_3).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتقارن 3 صور لحساب احتمال تسلسل من 4 كلمات/عناصر (`t_1 t_2 t_3 t_4`):",
                "1. `Basic LM using chain rule:` (قاعدة السلسلة الأساسية): كل عنصر مشروط بكل اللي قبله:",
                "`P(t_1 t_2 t_3 t_4) = P(t_1) P(t_2|t_1) P(t_3|t_1 t_2) P(t_4|t_1 t_2 t_3)`.",
                "2. `Unigram language model:` بيرمي كل السياق الشرطي (`Throws away all conditioning context`)، وهو الأكثر استخداماً في استرجاع المعلومات (`Most used in Information Retrieval`):",
                "`P_uni(t_1 t_2 t_3 t_4) = P(t_1) P(t_2) P(t_3) P(t_4)`.",
                "3. `Bigram language model:` بيشترط فقط على العنصر السابق مباشرة (`Condition on the previous term`):",
                "`P_bi(t_1 t_2 t_3 t_4) = P(t_1) P(t_2|t_1) P(t_3|t_2) P(t_4|t_3)`.",
            ],
            keyTerms: [
                {
                    en: "chain rule",
                    ar: "حساب احتمال كل عنصر بشرط جميع العناصر السابقة له.",
                },
                {
                    en: "Unigram language model",
                    ar: "نموذج يتجاهل كل السياق الشرطي، وهو الأكثر استخداماً في Information Retrieval.",
                },
                {
                    en: "Bigram language model",
                    ar: "نموذج يشترط على العنصر السابق مباشرة فقط.",
                },
            ],
            takeawayAr:
                "السلايد بتوضح 3 نماذج لاحتمال التسلسل: chain rule (بكل السياق السابق)، و Unigram (بدون سياق)، و Bigram (بالعنصر السابق فقط).",
        },
        {
            num: 74,
            image: "slides/lec7/slide_074.webp",
            section: "افتراض Markov",
            hidden: false,
            titleEn: "Markov Assumption",
            titleAr: "افتراض ماركوف (Markov Assumption)",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Markov Assumption" },
                { kind: "bullet", lvl: 0, text: "Simplifying assumption:" },
                { kind: "bullet", lvl: 0, text: "Or maybe" },
                { kind: "note", lvl: 0, text: "Andrei Markov" },
            ],
            tables: [],
            math: [
                "P(\\text{the} \\mid \\text{its water is so transparent that}) \\approx P(\\text{the} \\mid \\text{that})",
                "P(\\text{the} \\mid \\text{its water is so transparent that}) \\approx P(\\text{the} \\mid \\text{transparent that})",
            ],
            visualTranscriptionEn:
                "Title 'Markov Assumption' at top. Top right shows a black-and-white oval portrait labeled underneath as 'Andrei Markov'. Two bullets contain equations below them (embedded as slide artwork not extracted into XML text): Under 'Simplifying assumption:': P(the | its water is so transparent that) ≈ P(the | that). Under 'Or maybe': P(the | its water is so transparent that) ≈ P(the | transparent that).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Markov Assumption` (افتراض ماركوف)، وعلى اليمين صورة أبيض وأسود للعالم `Andrei Markov`.",
                "الفكرة هي افتراض تبسيطي (`Simplifying assumption`): بدل ما نحسب احتمال كلمة `the` بشرط كل الجملة الطويلة اللي قبلها:",
                "- الاختيار الأول: نقربها لآخر كلمة فقط ← `P(the | its water is so transparent that) ≈ P(the | that)`.",
                "- أو ربما (`Or maybe`): نقربها لآخر كلمتين ← `P(the | its water is so transparent that) ≈ P(the | transparent that)`.",
            ],
            keyTerms: [
                {
                    en: "Markov Assumption",
                    ar: "افتراض تبسيطي يقرب احتمال الكلمة القادمة إلى آخر كلمة أو آخر كلمتين بدلاً من كامل السياق السابق.",
                },
                {
                    en: "Andrei Markov",
                    ar: "العالم الموضح في الصورة الشخصية أعلى يمين السلايد.",
                },
            ],
            takeawayAr:
                "افتراض ماركوف يبسّط حساب الاحتمال الشرطي بتقريبه إلى كلمة سابقة واحدة (that) أو كلمتين سابقتين (transparent that).",
        },
        {
            num: 75,
            image: "slides/lec7/slide_075.webp",
            section: "افتراض Markov",
            hidden: false,
            titleEn: "Markov Assumption",
            titleAr: "الصيغة الرياضية العامة لافتراض ماركوف",
            contentKind: "math",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Markov Assumption" },
                {
                    kind: "bullet",
                    lvl: 0,
                    text: "In other words, we approximate each component in the product",
                },
            ],
            tables: [],
            math: [
                "P(w_1 w_2 \\ldots w_n) \\approx \\prod_{i} P(w_i \\mid w_{i-k} \\ldots w_{i-1})",
                "P(w_i \\mid w_1 w_2 \\ldots w_{i-1}) \\approx P(w_i \\mid w_{i-k} \\ldots w_{i-1})",
            ],
            visualTranscriptionEn:
                "Title 'Markov Assumption' at top. Below it are two large displayed equations not present in XML text extraction, separated by one bullet line: Top equation: P(w_1 w_2 ... w_n) ≈ ∏_i P(w_i | w_{i-k} ... w_{i-1}). Bullet: 'In other words, we approximate each component in the product'. Bottom equation: P(w_i | w_1 w_2 ... w_{i-1}) ≈ P(w_i | w_{i-k} ... w_{i-1}).",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بتعرض الصيغة الرياضية العامة لـ `Markov Assumption`:",
                "المعادلة الأولى: `P(w_1 w_2 ... w_n) ≈ ∏_i P(w_i | w_{i-k} ... w_{i-1})` — يعني احتمال الجملة كلها تقريباً بيساوي حاصل ضرب احتمال كل كلمة `w_i` بشرط آخر `k` كلمات قبلها (`w_{i-k} ... w_{i-1}`).",
                "النص اللي في النص: `In other words, we approximate each component in the product` (بعبارة تانية، إحنا بنقرّب كل جزء في حاصل الضرب ده).",
                "المعادلة التانية: `P(w_i | w_1 w_2 ... w_{i-1}) ≈ P(w_i | w_{i-k} ... w_{i-1})` — يعني بدل ما نشرط على كل التاريخ من `w_1` لـ `w_{i-1}`، بنكتفي بالـ `k` كلمات الأخيرة قبل `w_i`.",
            ],
            keyTerms: [
                {
                    en: "Markov Assumption",
                    ar: "تقريب كل حد P(w_i | w_1 ... w_{i-1}) إلى P(w_i | w_{i-k} ... w_{i-1}).",
                },
            ],
            takeawayAr:
                "الصيغة العامة لافتراض ماركوف تقرّب احتمال كل كلمة بشرط تاريخها الكامل إلى احتمالها بشرط آخر k كلمات فقط.",
        },
        {
            num: 76,
            image: "slides/lec7/slide_076.webp",
            section: "نظريات نماذج اللغة",
            hidden: false,
            titleEn: "Theories of Language Models",
            titleAr: "نظريات ومناهج نماذج اللغة الثلاثة",
            contentKind: "text+visual",
            verbatimEn: [
                { kind: "heading", lvl: 0, text: "Theories of Language Models" },
                {
                    kind: "paragraph",
                    lvl: 0,
                    text: "Three approaches for language modelling",
                },
                { kind: "bullet", lvl: 0, text: "Sentence Correction (Denoising)" },
                { kind: "bullet", lvl: 0, text: "Text Completion" },
                { kind: "bullet", lvl: 0, text: "Text Translation" },
            ],
            tables: [],
            math: [
                "\\hat{x}_i = p(\\hat{x}_i \\mid x_1, x_2, \\ldots, x_n)",
                "\\hat{x}_{n+1} = p(\\hat{x}_{n+1} \\mid x_1, x_2, \\ldots, x_n)",
                "\\hat{x}_{n+1} = p(\\hat{x}_{n+1} \\mid x_1, x_2, \\ldots, x_n, D)",
            ],
            visualTranscriptionEn:
                "Slide with faint pink floral decorative background, title 'Theories of Language Models', subheading 'Three approaches for language modelling', and slide number '76' at bottom right. Three rows pair embedded equation images (left) with labels (right): (1) x̂_i = p(x̂_i | x_1, x_2, ..., x_n)  —  Sentence Correction (Denoising); (2) x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n)  —  Text Completion; (3) x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n, D)  —  Text Translation.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد بعنوان `Theories of Language Models` (رقمها `76`)، وبتعرض تلات مناهج لنمذجة اللغة (`Three approaches for language modelling`):",
                "1. `Sentence Correction (Denoising)`: معادلتها `x̂_i = p(x̂_i | x_1, x_2, ..., x_n)` — بتحسب العنصر `x̂_i` جوه التسلسل بناءً على `x_1, ..., x_n`.",
                "2. `Text Completion`: معادلتها `x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n)` — بتتوقع العنصر التالي `x̂_{n+1}` بناءً على `x_1, ..., x_n`.",
                "3. `Text Translation`: معادلتها `x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n, D)` — بتتوقع العنصر التالي `x̂_{n+1}` بناءً على `x_1, ..., x_n` بالإضافة إلى `D`.",
            ],
            keyTerms: [
                {
                    en: "Sentence Correction (Denoising)",
                    ar: "أول منهج ومعادلته x̂_i = p(x̂_i | x_1, x_2, ..., x_n).",
                },
                {
                    en: "Text Completion",
                    ar: "تاني منهج ومعادلته x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n).",
                },
                {
                    en: "Text Translation",
                    ar: "تالت منهج ومعادلته x̂_{n+1} = p(x̂_{n+1} | x_1, x_2, ..., x_n, D).",
                },
            ],
            takeawayAr:
                "السلايد بتلخص 3 مناهج لنماذج اللغة بمعادلاتها: Sentence Correction (Denoising) و Text Completion و Text Translation.",
        },
        {
            num: 77,
            image: "slides/lec7/slide_077.webp",
            section: "PassLLM وتصنيف مقاطع كلمات المرور",
            hidden: false,
            titleEn: "PassLLM Pipeline Diagram",
            titleAr: "مخطط عمل PassLLM لتوليد مرشحات التخمين",
            contentKind: "visual",
            verbatimEn: [],
            tables: [],
            math: [],
            visualTranscriptionEn:
                "Pure image diagram inside a dashed border depicting the PassLLM workflow: Top-left legend: three stacked colored boxes each labeled 'INFO' (blue, green, pink/red) next to 'Cached auxiliary Information (PII and/or sister passwords)'. Bottom-left legend: 3×3 colored grid ('c_i^1, c_i^2, c_i^3' in blue, green, pink/red rows) next to 'Cached character(s)'. Middle-left input matrix (layered stacks): 6 rows labeled INFO followed by 5 character positions (c_1^1..c_1^5 through c_6^1..c_6^5); rows 1–2 blue, rows 3–4 green, rows 5–6 pink/red (darker highlighted cells include c_2^4, c_3^1, c_4^4, c_5^5, c_6^3). Bottom brace marks 'Depth=5'. Block arrow labeled 'Small batches' points right into a vertical box titled 'PassLLM' containing four small neural-network layer icons: top unlabeled, then 'I', 'II', 'III'. Arrow labeled 'Predict' points right to blue-shaded stacked grids labeled '32,000-token vocabulary' (with '...'). Arrow labeled 'Vocab limit' points right to pink/red-shaded stacked grids labeled '95 ASCII & EOS' (with '...'). A curly brace splits the output into two stacked grids on the right: (1) Top-right grid: 6 rows × 6 positions (c_1^1..c_1^6 through c_6^1..c_6^6) -> arrow left into a table labeled 'Candidate set' showing one example row 'l0veu4  0.0035' and '...' -> arrow left labeled 'Sort & Sample Top K' -> colored matrix grid -> arrow left labeled 'Next depth' curving down back into the top of 'PassLLM'. (2) Bottom-right grid: 6 rows × 5 characters + 'EOS' (c_r^1..c_r^5 EOS) -> block arrow left into a box titled 'Guess candidates' containing three stacks of light-green document icons and caption 'Scenarios#2 ~ #4'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد عبارة عن رسمة كاملة جوه إطار منقط بتوضح آلية عمل نظام `PassLLM`:",
                "مفتاح الرسمة على الشمال:",
                "- فوق: 3 مربعات ملوّنة مكتوب جواها `INFO` (أزرق، أخضر، أحمر/وردي) ومكتوب جنبها `Cached auxiliary Information (PII and/or sister passwords)` (معلومات مساعدة مخزنة مؤقتاً: بيانات شخصية `PII` و/أو كلمات مرور شقيقة).",
                "- تحت: شبكة 3×3 فيها `c_i^1, c_i^2, c_i^3` ومكتوب جنبها `Cached character(s)` (حروف مخزنة مؤقتاً).",
                "المصفوفة الداخلة على الشمال: 6 صفوف (`INFO` + 5 خانات حروف `c_1^1..c_1^5` لحد `c_6^1..c_6^5`)، ومكتوب تحتها قوس `Depth=5`، وبتدخل على شكل دفعات صغيرة (`Small batches`) لبلوك `PassLLM`.",
                "بلوك `PassLLM`: مستطيل رأسي فيه 4 أقسام برسومات شبكات عصبية صغيرة (أول واحد بدون رقم، ثم `I` و `II` و `III`).",
                "بعد `PassLLM`:",
                "- سهم `Predict` ← شبكات زرقاء مكتوب تحتها `32,000-token vocabulary`.",
                "- سهم `Vocab limit` ← شبكات حمراء/وردية مكتوب تحتها `95 ASCII & EOS` (تقييد المفردات لـ 95 حرف `ASCII` + رمز نهاية التسلسل `EOS`).",
                "بعد كده المخرج بيتقسم بقوس كبير لاتجاهين على اليمين:",
                "1. المسار اللي فوق (لسه ماوصلش لـ `EOS`): صفوف بـ 6 خانات (`c_1^1..c_1^6` لحد `c_6^1..c_6^6`) ← سهم رايح لجدول `Candidate set` (وفيه مثال ظاهر: `l0veu4` باحتمال `0.0035` ثم `...`) ← سهم `Sort & Sample Top K` (ترتيب وأخذ أعلى `K`) ← مصفوفة ملونة ← سهم `Next depth` بيرجع يدخل لـ `PassLLM` من فوق للتكرار.",
                "2. المسار اللي تحت (انتهى بـ `EOS`): صفوف فيها 5 حروف ثم `EOS` ← سهم عريض داخل لصندوق `Guess candidates` (وفيه 3 مجموعات ملفات خضراء مكتوب تحتها `Scenarios#2 ~ #4`).",
            ],
            keyTerms: [
                {
                    en: "PassLLM",
                    ar: "الموديل الموضح في الرسمة والذي يضم أقساماً عليها رموز I و II و III.",
                },
                {
                    en: "Cached auxiliary Information (PII and/or sister passwords)",
                    ar: "المعلومات المرموزة بـ INFO بجانب الحروف في الدخل.",
                },
                {
                    en: "32,000-token vocabulary",
                    ar: "حجم المفردات الناتج مباشرة بعد خطوة Predict.",
                },
                { en: "95 ASCII & EOS", ar: "المفردات بعد خطوة Vocab limit." },
                {
                    en: "Candidate set / Sort & Sample Top K",
                    ar: "مجموعة المرشحين (مثال: l0veu4 0.0035) التي تُرتّب وتُنتقى منها Top K للانتقال إلى Next depth.",
                },
                {
                    en: "Guess candidates (Scenarios#2 ~ #4)",
                    ar: "مخرجات المسار المنتهي بـ EOS.",
                },
            ],
            takeawayAr:
                "PassLLM يأخذ دفعات من INFO وحروف مخزنة مؤقتاً (Depth=5)، يتنبأ بمفردات 32,000 ثم يقيّدها بـ 95 ASCII & EOS، فيخرج المسار المنتهي بـ EOS إلى Guess candidates ويدخل غير المنتهي في Candidate set و Sort & Sample Top K للـ Next depth.",
        },
        {
            num: 78,
            image: "slides/lec7/slide_078.webp",
            section: "PassLLM وتصنيف مقاطع كلمات المرور",
            hidden: false,
            titleEn: "Character Type Labels Table",
            titleAr: "جدول تصنيف أنواع ومواضع المقاطع (A, D, S)",
            contentKind: "table",
            verbatimEn: [],
            tables: [
                {
                    headers: ["No.", "Character Type Label", "", "Description"],
                    rows: [
                        [
                            "1",
                            "A (Alphabetic Segment)",
                            "A1",
                            "Standalone Alphabetic segment",
                        ],
                        ["2", "", "A2", "Beginning position alphabetic segment"],
                        ["3", "", "A3", "Middle position alphabetic segment"],
                        ["4", "", "A4", "End position alphabetic segment"],
                        ["5", "D(Digit Segment)", "D1", "Standalone Digit segment"],
                        ["6", "", "D2", "Initial position digit segment"],
                        ["7", "", "D3", "Middle position digit segment"],
                        ["8", "", "D4", "Final position digit segment"],
                        [
                            "9",
                            "S (Special Character Segment)",
                            "S1",
                            "Standalone Special character segment",
                        ],
                        ["10", "", "S2", "Initial position special character segment"],
                        ["11", "", "S3", "Middle position special character segment"],
                        ["12", "", "S4", "Final position special character segment"],
                    ],
                },
            ],
            math: [],
            visualTranscriptionEn:
                "Full-slide light-green table with 4 columns ('No.', 'Character Type Label', blank sub-label column, 'Description') and 12 rows. Cells in column 2 are vertically merged across rows 1–4 ('A (Alphabetic Segment)'), rows 5–8 ('D(Digit Segment)' without space before parenthesis), and rows 9–12 ('S (Special Character Segment)'). Verbatim phrasing differences preserved: A2 uses 'Beginning position' and A4 uses 'End position', whereas D2/S2 use 'Initial position' and D4/S4 use 'Final position'.",
            speakerNotesEn: "",
            speakerNotesAr: "",
            explanationAr: [
                "السلايد الأخيرة عبارة عن جدول أخضر كامل بيصنف مقاطع كلمة المرور (`Character Type Label`) إلى 12 فئة موزعة على 3 أنواع رئيسية × 4 مواضع:",
                "أولاً: `A (Alphabetic Segment)` (مقطع حروف أبجدية):",
                "- 1 | `A1`: `Standalone Alphabetic segment` (مقطع حروف منفرد).",
                "- 2 | `A2`: `Beginning position alphabetic segment` (في موضع البداية).",
                "- 3 | `A3`: `Middle position alphabetic segment` (في موضع الوسط).",
                "- 4 | `A4`: `End position alphabetic segment` (في موضع النهاية).",
                "ثانياً: `D(Digit Segment)` (مقطع أرقام — مكتوب بدون مسافة قبل القوس في الجدول):",
                "- 5 | `D1`: `Standalone Digit segment` (مقطع أرقام منفرد).",
                "- 6 | `D2`: `Initial position digit segment` (في الموضع الابتدائي/الأول).",
                "- 7 | `D3`: `Middle position digit segment` (في موضع الوسط).",
                "- 8 | `D4`: `Final position digit segment` (في الموضع النهائي/الأخير).",
                "ثالثاً: `S (Special Character Segment)` (مقطع رموز خاصة):",
                "- 9 | `S1`: `Standalone Special character segment` (مقطع رموز خاصة منفرد).",
                "- 10 | `S2`: `Initial position special character segment` (في الموضع الابتدائي/الأول).",
                "- 11 | `S3`: `Middle position special character segment` (في موضع الوسط).",
                "- 12 | `S4`: `Final position special character segment` (في الموضع النهائي/الأخير).",
            ],
            keyTerms: [
                {
                    en: "A (Alphabetic Segment)",
                    ar: "المقاطع الأبجدية بأكواد A1 إلى A4 حسب الموضع.",
                },
                {
                    en: "D(Digit Segment)",
                    ar: "المقاطع الرقمية بأكواد D1 إلى D4 حسب الموضع.",
                },
                {
                    en: "S (Special Character Segment)",
                    ar: "مقاطع الرموز الخاصة بأكواد S1 إلى S4 حسب الموضع.",
                },
            ],
            takeawayAr:
                "الجدول يعرّف 12 تسمية لمقاطع كلمات المرور: الحروف (A1–A4) والأرقام (D1–D4) والرموز الخاصة (S1–S4) موزعة بين منفرد وبداية ووسط ونهاية.",
        },
    ],
};
