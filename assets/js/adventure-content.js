window.FILM_CONTENT={
  "cases": [
    {
      "id": 1,
      "title": "旋钮一转，套餐上桌",
      "src": "case-review/media/01-switch-meal.mp4",
      "poster": "case-review/stills/01-poster.jpg",
      "duration": 9.467,
      "width": 1080,
      "height": 1920,
      "goal": "探索有辨识度的短创意，展示套餐组合与营业时间",
      "lesson": "先固定动作、素材位置和出现时序，再测试替换效果；一次生成理想效果是迭代目标，不是已验证成功率",
      "humanRole": "确定用“开关触发套餐出现”突出创意与营业信息，搜集并核对商家素材。测试制作耗时与替换复用，排查不同工具与产品图适配造成的模糊，替换图片、反复调整立体效果，并按食物轮廓与细节验收；结合反馈判断下一版改哪里。",
      "aiVisual": "辅助整理套餐与营业信息、归类菜品素材，起草视频脚本和制作版本；依据选定方向生成开关触发、套餐出现与食物立体变化的画面，辅助核对字幕和商品信息。",
      "evidence": {
        "kind": "image",
        "title": "输入素材测试与效果校验",
        "src": "case-review/evidence/01-source-comparison.jpg",
        "observation": "制作过程中，发现不同制作工具下产品图与视频呈现存在差异，食物细节不够清楚。",
        "action": "排查工具与输入素材的适配问题，更换产品图进行对照测试，检查生成结果中的食物纹理与轮廓。",
        "outcome": "经本人对照检查，替换产品图后的食物细节呈现得到改善，并保留前后截图作为效果验收依据。",
        "caption": "左：调整前；右：调整后（本人已确认）。更换了菜品图片，颜色与纹理也有差异；本对照用于展示细节呈现变化，不据此计算清晰度提升比例。"
      },
      "keyDecision": "用开关触发套餐出现制造期待，再核对不同产品图的生成细节。"
    },
    {
      "id": 2,
      "title": "环境与菜品，双重展示",
      "src": "case-review/media/02-shwoo-atmosphere.mp4",
      "poster": "case-review/stills/02-poster.jpg",
      "duration": 13.2,
      "width": 1080,
      "height": 1920,
      "goal": "同时呈现环境和菜品，用审美吸引年轻客群",
      "lesson": "背景交代在哪里吃，前景说明吃什么；两层信息各司其职",
      "humanRole": "确定“环境作背景、菜品作前景”的表达方向，筛选能对应真实门店与餐品的素材。安排菜品切换顺序、少量白字与结尾到店邀请，调整画面和节奏，并检查菜品是否突出、整体审美是否适合年轻客群；测试模板复用的制作流程与耗时。",
      "aiVisual": "辅助按环境、菜品归类素材，起草字幕与剪辑版本；依据选定结构辅助完成菜品突出、动态切换等画面呈现，并辅助对照文字与商品信息。",
      "evidence": {
        "kind": "video",
        "title": "从逐项剪辑，到复用视频模板",
        "beforeSrc": "case-review/evidence/02-original-v2.mp4",
        "beforeDuration": 13.62,
        "observation": "原始宣传片段以咖啡制作、门店入口、室内环境和菜品近景等实拍画面的切换为主；商家还要逐项完成选音乐、卡点、变速、调色与动画等操作。",
        "action": "围绕环境与菜品双重展示组织模板表达，让门店素材进入固定的呈现结构，减少每次从头组织剪辑的步骤。",
        "outcome": "据本人项目实践描述：原流程制作一条不足30秒的视频耗时20分钟以上；复用模板后，提供素材到成片约3–5分钟。",
        "metric": "20分钟以上 → 3–5分钟",
        "calculation": "按20分钟基准折算，耗时减少约75%–85%：（20−5）÷20=75%；（20−3）÷20=85%。",
        "caption": "原始片段约13.62秒，模板成片13.20秒，分别播放，不作逐帧对应。耗时来自本人项目实践描述，非多样本平均值；素材准备、生成等待与返工的计时边界尚待统一。",
        "beforeWidth": 1062,
        "beforeHeight": 1888,
        "beforeSourceBytes": 28478787,
        "beforeSourceSha256": "602374fed9b9d6e98043525b4a7402ef3b0d5c25520499a8c42c457ab49091af"
      },
      "keyDecision": "环境交代在哪里吃，菜品突出吃什么，两层信息各司其职。"
    },
    {
      "id": 3,
      "title": "把静态菜单变成动态展示",
      "src": "case-review/media/03-dessert-menu.mp4",
      "poster": "case-review/stills/03-poster.jpg",
      "duration": 9.517,
      "width": 1080,
      "height": 1920,
      "goal": "让纸面菜单有新意，并沉淀菜图、文字和价格可替换的视频模板",
      "lesson": "固定版式、运镜与信息层级，开放菜品图片、名称和价格作为变量",
      "humanRole": "选择分层立体运镜方向，把静态菜单转为可复用的视频结构。确定菜图、名称与价格的替换要求，反复测试立体效果，核对图文对应、文字清晰度和遮挡；涉及价格、份量与活动规则，由商家确认并保留修改意见。",
      "aiVisual": "辅助整理菜单信息、起草展示脚本，并生成分层立体与运镜版本；辅助对照菜名、价格等文字信息，供本人核验和商家确认。",
      "keyDecision": "固定运镜与信息层级，把菜图、名称和价格作为可替换内容。"
    },
    {
      "id": 4,
      "title": "火锅新店预热",
      "src": "case-review/media/04-hotpot-opening.mp4",
      "poster": "case-review/stills/04-poster.jpg",
      "duration": 27.784,
      "width": 1072,
      "height": 1914,
      "goal": "新店预热，组织环境、热闹氛围和聚餐体验",
      "lesson": "素材承担开胃、识店、聚餐等不同任务，长片需要有主次与节奏",
      "humanRole": "围绕新店预热，确定环境、热闹氛围与聚餐体验的内容主次。分类筛选图片和视频，剔除失真或不对应的素材，核查质量与缺项；确定角色定位、设计部分镜头脚本，调整镜头衔接和节奏，检查较长视频能否完整传达开业信息。",
      "aiVisual": "辅助按门头、环境、菜品等归类素材，起草镜头脚本、字幕和剪辑版本；依据筛选后的素材与镜头要求，辅助生成动态画面与运镜呈现。",
      "keyDecision": "按识店、菜品与聚餐体验组织素材，让较长视频有清楚主次。"
    },
    {
      "id": 5,
      "title": "一个人的午后套餐",
      "src": "case-review/media/05-afternoon-solo.mp4",
      "poster": "case-review/stills/05-poster.jpg",
      "duration": 9.4,
      "width": 1080,
      "height": 1920,
      "goal": "缩短逐款讲套餐的冗长表达，一次展示单人套餐组合",
      "lesson": "用第一视角带入午后用餐场景，让顾客直观看到一个人能吃到什么，再用套餐海报集中呈现信息。",
      "humanRole": "提出用第一视角一次带出单人套餐的创意，搜集宣传素材并制作套餐海报。筛选与实际套餐相符的素材，核对菜品组合和画面质量，调整视频速度与清晰度；涉及套餐价格、份量和使用规则，提交商家确认。",
      "aiVisual": "辅助整理套餐信息与素材，起草文案和制作版本；依据创意方向辅助生成手势带入、套餐出现与组合展示画面，并辅助核对文字和商品信息。",
      "keyDecision": "用第一视角一次展示单人套餐，减少逐款讲解的冗长表达。"
    },
    {
      "id": 6,
      "title": "把制作流程讲清楚",
      "src": "case-review/media/06-cooking-process.mp4",
      "poster": "case-review/stills/06-poster.jpg",
      "duration": 14.171,
      "width": 1206,
      "height": 674,
      "goal": "从大量工序素材中组织让食客看得懂的制作顺序",
      "lesson": "用原料、下锅、翻炒与成品的顺序帮助理解，不把每条素材都塞进视频",
      "humanRole": "从大量工序素材中选择食客需要看懂的关键步骤，梳理制作顺序，剔除重复、失真或与工序不对应的镜头。调整细节展示角度、时长与节奏强弱，核实前后流程，让食客看得懂，也为商家复用同类表达提供参照。",
      "aiVisual": "辅助归类制作过程素材、起草工序脚本与字幕，并生成剪辑版本和动态画面；辅助检查文字与步骤的对应关系，最终顺序与画面准确性由本人核验。",
      "keyDecision": "只保留食客需要看懂的关键工序，用顺序与节奏串起制作流程。"
    }
  ],
  "reportUrl": "reports/merchant-ai-marketing-research-v4.pdf",
  "primaryCases": [
    0,
    2
  ],
  "branchCase": 4,
  "mainDuration": 165.2,
  "totalDuration": 207.8,
  "decisionTimes": [
    42,
    92.6
  ],
  "reportTitle": "2026年中小餐饮商家 AI 营销需求与模板库调研报告",
  "reportPages": 8,
  "reportPageImages": [
    "reports/report-pages/page-1.webp",
    "reports/report-pages/page-2.webp",
    "reports/report-pages/page-3.webp",
    "reports/report-pages/page-4.webp",
    "reports/report-pages/page-5.webp",
    "reports/report-pages/page-6.webp",
    "reports/report-pages/page-7.webp",
    "reports/report-pages/page-8.webp"
  ]
};

