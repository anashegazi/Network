# Computer Networks — Knowledge Hub (`CCE4126`)

مرجع معرفي وتوثيقي تفاعلي مترابط لمادة **شبكات الحاسب (Computer Networks)** مبني بالكامل على الشباتر الرسمية الأربعة (**283 سلايد** — د. تهاني علام، جامعة طنطا).

> هذا المشروع **مكمّل** لموقع بنك الأسئلة والامتحانات (`../index.html`) وليس بديلاً عنه — صُمم ليربط المفاهيم في ذهنك من الصفر ويشرح *ما هو المفهوم، لماذا نحتاجه، كيف يعمل، وكيف يتصل ببقية المادة*.

## الأقسام والمميزات

- **A. Learning Roadmap:** خريطة تعلّم مرتّبة منطقياً (4 شباتر ← 13 موضوعاً) بالمتطلبات السابقة ومخرجات التعلّم ونسبة الإتقان.
- **B. Concept Library:** 39 صفحة مفهوم متكاملة ومحقّقة (`Content Verified ✓`) تغطي **100%** من السلايدات الرسمية (283 سلايد) بقالب موحّد من 15 معياراً تعليمياً (تعريف، شرح مصري، المشكلة التي يحلها، تشبيه يومي، خطوات ومفاهيم فرعية مستقلة، معادلات، مثال تقني، رسم تفاعلي، علاقات وفروق، أخطاء شائعة، وأهم نقاط الامتحان).
- **H. Chapter Coverage Tracker & Slide Matrix:** جرد كامل للـ 9 فئات (A–I) ومصفوفة ربط لكل سلايد أصلية بصفحتها، مع تتبع مستقل لحالة `Content Verified` عن حالات المذاكرة الأربع (`Not Started / Studying / Understood / Needs Review`).
- **C. Protocol Encyclopedia:** 14 صفحة بروتوكول بـ 13 خانة قياسية + 6 مقارنات عميقة تشرح سبب الاختلاف (`TCP vs UDP`, `RIP/OSPF/EIGRP/IS-IS`, `Intra vs Inter`, `eBGP vs iBGP`, `DV vs LS vs PV`, `Forwarding vs Routing`).
- **D. Knowledge Graph & Concept Connections:** خريطة معرفة تفاعلية (25 عقدة، 28 رابطاً) + الشجرة الهرمية للمفاهيم + قسم *How Concepts Connect*.
- **E. Visual Learning:** 10 رسومات SVG تفاعلية قابلة للنقر تشمل محاكياً حياً لخوارزمية **Dijkstra** خطوة بخطوة.
- **F. Bilingual Glossary:** قاموس ثنائي اللغة (45 مصطلحاً) ببحث فوري عربي وإنجليزي وأمثلة عملية.
- **G. Revision Center:** 7 أدوات مراجعة (Quick Revision, Active Recall, Flashcards, Compare Concepts, Explain It Yourself, Weak Concepts, Spaced Repetition SM-2) مع حفظ محلي (`LocalStorage`) وتصدير/استيراد `JSON`.

## البنية البرمجية (Zero-Build ES Modules — جاهز لـ GitHub Pages)

```text
knowledge-hub/
├── index.html
├── styles/      (tokens.css, layout.css, components.css)
├── data/        (curriculum.js, concepts*.js, protocols.js, glossary.js, graph.js, revision.js)
├── diagrams/    (routingDiagrams.js, coreDiagrams.js, registry.js)
├── utils/       (bidi.js, storage.js, search.js)
├── components/  (sidebar.js, topbar.js, knowledgeGraphWidget.js)
├── pages/       (dashboard, roadmap, conceptLibrary, protocolEncyclopedia, conceptConnections, visualLearning, glossaryPage, revisionCenter)
└── js/          (router.js, app.js)
```
