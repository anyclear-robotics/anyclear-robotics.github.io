/* ============================================================================
   AnyClear — Editorial Bilingual Engine (EN <-> 精心润色中文)
   Apple CN Keynote Cadence × Science Robotics Authoritative Terminology
   ============================================================================ */
(function () {
  "use strict";

  const STORAGE_KEY = "anyclear_lang";

  // 1. Static DOM Copy (all HTML keys cached automatically in EN on boot)
  const ZH_STATIC = {
    page_title: "AnyClear — 面向跨本体三维净空导航的共享可微身体图式网络",

    // Navbar & Explore dropdown
    nav_explore: "导览",
    nav_sota: "基线对比",
    nav_theory: "理论推导",
    nav_paper: "论文 PDF",
    nav_try: "在线体验",
    menu_01: '核心亮点 <span>01</span>',
    menu_02: '15 款构型巡演 <span>02</span>',
    menu_03: '统一理论框架 <span>03</span>',
    menu_04: '训练效率与算力 <span>04</span>',
    menu_05: '三维共享隐流形 <span>05</span>',
    menu_06: '在线交互仿真 <span>06</span>',
    menu_07: '系统架构与闭环 <span>07</span>',
    menu_theory: '理论推导与证明 <span>08</span>',
    menu_08: '机制细节解析 <span>09</span>',
    menu_09: '全构型基准评测 <span>10</span>',
    menu_sota: 'SOTA 规划器对比 <span>11</span>',
    menu_p1: '零特权机载 ESDF <span>12</span>',
    menu_10: '第一性原理验证 <span>13</span>',
    menu_11: '方法全景对比 <span>14</span>',
    menu_12: '常见问题解答 <span>15</span>',
    menu_13: '理论文档与引用 <span>16</span>',

    // Hero
    hero_eyebrow: "AnyClear",
    hero_hx: "形态不再是通行的壁垒",
    hero_authors: '<strong style="color:#111827;font-weight:600;">Guowei Ni</strong> &nbsp;&middot;&nbsp; <strong style="color:#111827;font-weight:600;">Jinhui Zhang<sup>*</sup></strong> &nbsp;&mdash;&nbsp; 北京理工大学自动化学院',
    hero_sub: "跨本体三维净空导航，直接读取原始 URDF，全程无教师端到端涌现。",
    hero_buy: '单一 639K 统一权重 · 跨 4.17×10⁹&nbsp;倍尺度与 5–14&nbsp;DoF 均达 100.0%<span>12 训练构型通行 97.5%（汇总 98.1%）vs. 修复后 BoT-PPO 46.0% · C++17：Pi 10.4&nbsp;µs / Unified 252&nbsp;µs</span>',
    hero_cta: "论文 PDF",

    hs_k1: "Buckingham-Π 极端尺度外推",
    hs_v1: "4.17×10⁹ 倍",
    hs_s1: "0.1× 缩尺 0.72\u00A0g 微型穿越机 → 10× 扩尺 3,000\u00A0t 叉车 · 统一模型 100.0%（Pi 99.4%）↗",
    hs_k2: "未见全新拓扑 (★)",
    hs_v2: "100.0%",
    hs_s2: "3\u00A0吨叉车、六足、蛇形、5–14\u00A0自由度与三重零样本（单一统一权重）",
    hs_k3: "单核 C++17 推理耗时",
    hs_v3: "10.4 µs",
    hs_s3: "363K Pi（103\u00A0kHz · 16.4\u00A0µs 全链路）· 639K 统一：173–536\u00A0µs ARM64（1.9–5.8\u00A0kHz）",
    hs_k4: "统一模型 vs. 修复版 3M BoT-PPO",
    hs_v4: "+52.1 pp",
    hs_s4: "统一模型 98.1%（T0–T2 通行 97.5%）对比修复后 BoT-PPO 46.0%（旧 MLP-PPO：16.1% vs. 92.7%）",

    // Section 01: Highlights
    hl_head: "精彩一览",
    hl_watch: '观看完整短片 <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="8"/><path d="M8.4 6.8l5 3.2-5 3.2V6.8z" fill="currentColor" stroke="none"/></svg>',
    hl_c1: '<span class="nw">六款陆地与足式平台，</span><span class="nw">纵横三级高差阶梯与净空回环</span><span><span class="nw">Scout Mini</span> · <span class="nw">Unitree Go2</span> · <span class="nw">Unitree Go2W</span> · <span class="nw">LimX TRON 1</span> · <span class="nw">Unitree G1</span> · <span class="nw">RealMan AIDA-L</span></span>',
    hl_c2: '<span class="nw">六款空、海、潜平台，</span><span class="nw">切入倾转窄门与水下狭缝</span><span><span class="nw">5 寸穿越机</span> · <span class="nw">QuadX2H 折叠机</span> · <span class="nw">两栖倾转旋翼</span> · <span class="nw">BlueBoat 120</span> · <span class="nw">WAM-V 16</span> · <span class="nw">BlueROV2 Heavy</span></span>',
    hl_c3: '<span class="nw">三款训练期未见新构型，</span><span class="nw">100.0% 零样本无碰通关</span><span><span class="nw">3 吨平衡重叉车 ★</span> · <span class="nw">九连杆六足机器人 ★</span> · <span class="nw">三节蛇形履带车 ★</span></span>',
    hl_c4: '<span class="nw">四档仿生扑翼梯度（259 mg → 421 g），</span><span class="nw">95.0% 零样本飞跃三维 ∞ 立体回环</span><span><span class="nw">哈佛 RoboBee（259 mg）</span> · <span class="nw">普渡蜂鸟（12.45 g）</span> · <span class="nw">Bird-3 扑翼鸟（421 g · 15.3 m 立体 ∞ 赛道）</span></span>',
    hl_c5: '<span class="nw">原版机械参数仿生蝙蝠 Bat Bot B2，</span><span class="nw">2,000 Hz 真实扑翼气动三维 ∞ 自由飞行</span><span><span class="nw">93.0 g · 46.9 cm</span> · <span class="nw">172 件高精 CAD 与 5 舵机闭链</span> · <span class="nw">324 三角面片 BEMT 气动零样本 97.5%（平飞 0.0%）</span></span>',

    // Section 02: 15-URDF Fleet
    f15_eye: "15 款异构标准 URDF",
    f15_head: "千姿百态，一策通控",
    f15_lede: '全平台运行于 <strong>200&nbsp;Hz RK4 MuJoCo 真实物理引擎</strong>，精准呈现足端锁地<span class="nw">（打滑&nbsp;&lt;&nbsp;0.01&nbsp;mm）、</span><br class="zh-br" />差速滚轮、阿克曼转向、多节铰接过弯，以及 SE(3) 与 Fossen 流体动力学。',
    f15_all: "全部 15 款",
    f15_ground: "陆地与足式",
    f15_aerial: "空中平台",
    f15_marine: "水面与水下",
    f15_novel: "未见新构型 ★",

    // Section 03: Grand Unification
    unif_eye: "统一物理理论",
    unif_scale_cap: '<strong>真实 1× 参照物同框对比：</strong>左为 0.1× 缩尺微型穿越机（<strong>0.72&nbsp;g · 3.6&nbsp;cm</strong>，与 1× 5&nbsp;寸机及 23.25&nbsp;mm 1&nbsp;欧元硬币同框）；右为 10× 扩尺巨型叉车（<strong>3,000&nbsp;t · 33.7&nbsp;m</strong>，与 1× 3&nbsp;吨叉车及 G1 人形同框）—— 同一组冻结权重，零样本通过率 99.4%。',
    unif_flap_cap: '<strong>四档仿生扑翼三维 ∞ 立体回环（259&nbsp;mg → 12.45&nbsp;g → 93&nbsp;g → 421&nbsp;g · 同一组冻结权重零重训）：</strong>左栏为 <strong>259&nbsp;mg 哈佛 RoboBee X-Wing</strong>（90.0%，配 23.25&nbsp;mm 1&nbsp;欧元硬币）；中栏为 <strong>12.45&nbsp;g 普渡蜂鸟 FWMAV</strong>（92.5%，配 1&nbsp;欧元硬币）；右栏为 <strong>421&nbsp;g Bird-3 扑翼鸟</strong>（1.14&nbsp;m · 39 万面 CAD · 97.5%）；另含 <strong>93.0&nbsp;g 原版参数 Bat Bot B2 仿生蝙蝠</strong>（172 件 CAD · 2,000&nbsp;Hz 真实扑翼气动零样本 <strong>97.5%</strong> vs. 去 Π 75.0% vs. 平飞 0.0%，六自由度折叠构型 <strong>100.0%</strong>）。四档 160&nbsp;局零样本汇总通过率 <strong>95.0%</strong>，较去 Π 消融（63.1%）提升 <strong>+31.9&nbsp;pp</strong>（相对 3,000&nbsp;t 叉车跨度达 <strong>1.16×10<sup>10</sup>&nbsp;倍</strong>）。',
    unif_try_micro: "交互试驾 0.72 g 微型穿越机 (0.1×) ↓",
    unif_try_mega: "交互试驾 3,000 t 巨型叉车 (10×) ↓",
    unif_head: "四大物理支柱，合而为一",
    unif_lede: '定理&nbsp;5–9 逐一攻克跨本体导航的四道核心壁垒——<strong>尺度失效、双协同局限、</strong><br class="zh-br" /><strong>非凸场景与真实重力约束</strong>，并于 200&nbsp;Hz RK4 MuJoCo 完成端到端闭环验证。',
    ptab1: '<span class="ptab-tag">定理 5 · 推论 5.1</span><span class="ptab-name">Buckingham-Π 尺度不变</span><span class="ptab-stat">统一模型 100.0% · 4.17×10⁹×</span>',
    ptab2: '<span class="ptab-tag">命题 3 · 定理 8 · Z₂ 对称</span><span class="ptab-name">单权重 N<sub>q</sub> 统一运动树</span><span class="ptab-stat">100.0% · 639K（3×↓）· 14-DoF</span>',
    ptab3: '<span class="ptab-tag">定理 6 &amp; 7</span><span class="ptab-name">3D ESDF 与莫尔斯逃逸</span><span class="ptab-stat">100.0% · 4/4 非凸场景</span>',
    ptab4: '<span class="ptab-tag">定理 9 · 推论 9.1–9.3</span><span class="ptab-name">真实重力力矩安全滤器</span><span class="ptab-stat">90.7% · 0% 倾覆</span>',
    v4_tbl_title: "统一 (<i>G</i><sub>scale</sub> × <i>S</i><sub><i>K</i></sub> × <i>Z</i><sub>2</sub>)-等变架构对照表",
    v4_tbl_sub: '<strong>AnyClear-Unified</strong> 将两套模块化权重（363K Π-MLP + 1.54M 运动树 = 1.90M）收敛为<strong>单一 639,175 参数冻结模型（体积缩小 3.0×）</strong>，兼具浮点零误差 <i>Z</i><sub>2</sub> 镜像对称、净空雅可比敏感度加权协同投影与纯 NumPy 3D ESDF 梯度拉回，已完成全套 <strong>6,244 局 200–2,000&nbsp;Hz MuJoCo 闭环验证</strong>（12 级楼梯特权/ESDF 双 100.0%，4,000 局噪声×延迟矩阵达 96.7%）。',
    v4_h1: "评测套件 / 结构指标",
    v4_h2: "模块化双权重栈（1.90M）",
    v4_h3: "AnyClear-Unified（639.2K · 单权重）",
    v4_h4: "净提升 / 验证说明",
    expand_fig: "全屏放大查看 ↗",
    unif_to_theory: "查看完整数学推导 ↓",

    // Section 08: Formal Theoretical Derivations
    th_eye: "理论推导与证明",
    th_head: "九条定理，严格证明",
    th_lede: '从严格单调的 15&nbsp;轴净空算子出发，逐条给出尺度相似性、等变运动树、<br class="zh-br" />非凸 3D&nbsp;ESDF 对偶、莫尔斯同伦逃逸及真实重力力矩控制屏障的完整数学推导。',
    th_expand_all: "展开全部证明",
    th_pdf: "完整论文与证明 PDF ↗",
    th_ledger_title: "主要理论结论与实验验证汇总（9 条定理、3 条命题与 7 条推论）",
    th_ledger_hint: "点击任意条目，即可展开对应的定理与完整证明",
    th_lh1: "理论条目",
    th_lh2: "核心数学机制",
    th_lh3: "数值与理论边界验证",
    th_lh4: "闭环物理效果",

    // Section 04: BPTT vs PPO
    sc_eye: "样本效率与实时算力",
    sc_head: '<span class="nw">可微物理 BPTT 对比</span><span class="nw">修复后 300 万步 PPO</span>',
    sc_lede: '在完全相同的 Phase-1 269K 固定描述子网络上，可微物理 BPTT 达到 <strong>92.7%</strong>，而修复截断 bug 后的 300 万步 MLP-PPO 为 <strong>16.1%</strong>（4/12 构型归零）；在统一协议下，<strong>AnyClear-Unified（98.1%）</strong>领先修复版 3M <strong>BoT-PPO（46.0%）</strong> +52.1&nbsp;pp。零堆分配 C++17 固定预算基准下，轻量 <strong>AnyClear-Pi（363K）</strong>单核前向 <strong>10.4&nbsp;µs</strong>（x86-64 特权更新 17.5&nbsp;µs），主模型 <strong>AnyClear-Unified（639K）</strong>在 ARM64 上为 <strong>173–536&nbsp;µs</strong>（Go2 252&nbsp;µs，不含 20.4&nbsp;ms 建图）。<sup class="fn"><a href="#fn1">1</a></sup>',
    sc_tab_ppo: "BPTT 对比 PPO",
    sc_tab_em: "同伦涌现轨迹",
    sc_tab_par: "CPU 延迟帕累托",
    sc_k1: "Phase-1 BPTT vs. 修复版 MLP-PPO",
    sc_v1: "92.7% 对比 16.1%",
    sc_k2: "修复后 MLP-PPO 归零构型",
    sc_v2: "4 / 12 构型归零",
    sc_k3: "C++17 Pi (x86) / Unified (Go2)",
    sc_v3: "10.4 µs / 252 µs",
    sc_k4: "未见全新 URDF",
    sc_v4: "100.0% 零样本通过",

    // Section 05: 3D Shared Latent Manifold
    mf_eye: "三维共享隐流形",
    mf_head: '<span class="nw">同一片隐空间，</span><span class="nw">按物理规律自组织</span>',
    mf_lede: '主文 Fig.&nbsp;3 中，零护盾 <strong>AnyClear-Unified（N = 2,166）</strong>在 PC1 上主要分离通行与遮挡响应（四档 η² = 30.4%，其中 T3 二分占 28.8%），仅保留通行任务（T0–T2，N = 1,944）时同形态跨档更近（0/12 反转）。下方三维交互视图展示<strong>补充材料 S9 归档的旧版固定描述子数据（2,993 组激活）</strong>。',
    mf_tab_split: "三维双视图",
    mf_tab_schema: "三维自动编码 Φ<sub>ω</sub>",
    mf_tab_morph: "三维色彩渐变",
    mf_iso: "等轴三维",
    mf_top: "俯视 (PC1–PC2)",
    mf_side: "侧视 (PC1–PC3)",
    mf_pane_a: "(a) 按机器人本体着色（12 款）",
    mf_pane_am: "三维 PC1–PC3 · 解释 62.7% 方差",
    mf_pane_b: "(b) 按物理约束层级（T0–T3）",
    mf_pane_bm: "三维协方差包络",
    mf_flbl_tier: "约束层级",
    mf_flbl_emb: "机器人本体",
    mf_morph_btn: "色彩切换：本体 ↔ 约束层级",

    // Section 06: Interactive Demo & Neural X-Ray
    demo_eye: "在线交互仿真",
    demo_head: "在浏览器里，亲手一试",
    demo_lede: '任选 <strong>15&nbsp;款标准 URDF</strong> 并实时调节孔径松紧，在浏览器内原位运行 <strong>AnyClear</strong>，<br class="zh-br" />实时观摩 <strong>36.3&nbsp;万参数网络</strong>的 960&nbsp;个隐层神经元与 7&nbsp;维动作同频脉动。',
    demo_pol_v2: "AnyClear",
    demo_pol_ab: "去同伦消融",
    demo_pol_rg: "刚体朴素基线",
    demo_t0: "T0 低矮门楣",
    demo_t1: "T1 窄道 / 狭缝",
    demo_t2: "T2 复合障碍",
    demo_t3: "T3 感知致盲",
    demo_sc_01: "0.1× · 10⁻³M",
    demo_sc_1: "1× 原尺",
    demo_sc_10: "10× · 10³M",
    demo_k_clr: "实时最小净空",
    demo_k_stat: "安全状态",
    demo_k_sr: "200 Hz MuJoCo 成功率",
    demo_k_q: "关节形变状态",
    demo_slider: "孔径收紧系数",
    demo_obbf: "基于精确递归 URDF 正运动学计算扫掠包络。",
    demo_reset: "重播",
    nn_title: "实时策略神经网络透视 · AnyClear（3×320 FiLM-MLP）",
    nn_badge: "浏览器真实权重前向推理",
    nn_leg_exc: '<i class="nn-swatch" style="background:#0071e3"></i>兴奋性通量 (a·W &gt; 0)',
    nn_leg_inh: '<i class="nn-swatch" style="background:#d93025"></i>抑制性通量 (a·W &lt; 0)',
    nn_leg_act: '<i class="nn-swatch" style="background:#1d8348"></i>激活 FiLM / 控制输出',
    nn_note: "悬停任意神经元或底部光谱条，实时查看激活值与 FiLM 增益",

    // Section 07: How it works
    loop_eye: "工作原理",
    loop_head: "一份 URDF，一条可微闭环",
    loop_lede: '<span class="nw">Buckingham&#8209;Π</span> URDF 自编码器&nbsp;Φ<sub>ω</sub> 与共享 FiLM / 等变树策略&nbsp;π<sub>θ</sub>，<br class="zh-br" />经解析多连杆物理梯度联合训练——<strong>零手工教师，零离散机器人编号</strong>。',
    lp_top_a: "联合更新的（",
    lp_top_b: "）同步展开于每批 256 款异构 URDF",
    lp_c1_t: "编码 (",
    lp_c1_s1: "直接解析标准 ROS XML（.urdf）",
    lp_c1_s2: "14 组 Buckingham‑Π 无量纲扫掠",
    lp_c1_m: "开机 0.078 ms → z",
    lp_c2_t: "决策 (",
    lp_c2_s1: "FiLM‑MLP 与 (",
    lp_c2_s1b: ") 树策略",
    lp_c2_s2: "定理 9 真实重力力矩安全滤器",
    lp_c2_m: "9.7 + 0.14 µs C++17（17.5 µs 全链路）",
    lp_c3_t: "微分反传",
    lp_c3_s1: "递归多连杆 FK + 3D ESDF + Fossen",
    lp_bot: "← 解析多连杆 Smooth‑SAT、3D ESDF 与莫尔斯同伦梯度反传（全程零手工教师）",
    arch_fig2: "系统总架构（Fig. 2）",
    arch_fig1: "15 构型全景（Fig. 1）",
    arch_fig10: "真实重力与扑翼图板（Fig. 6）",
    arch_pdf: "矢量 PDF ↗",

    // Section 08: Take a closer look
    closer_head: "深入细节",
    chip1_t: "下蹲外展与回正",
    chip1_tag: "零样本",
    chip1_b: "<b>在未见九连杆六足机器人上，</b>压低躯干会使六条旋转腿由 0.44&nbsp;m 外展至 0.67&nbsp;m；AnyClear 先伏身钻过低矮门楣，随即在进入窄道前迅速起身收窄体宽。",
    chip2_t: "双协同升降与收臂",
    chip2_tag: "+50 pp",
    chip2_b: "<b>在 110&nbsp;kg RealMan 双臂移动平台上，</b>退火几何同伦同时唤醒立柱垂直升降（<i>q</i><sub>1</sub>）与双臂内收（<i>q</i><sub>2</sub>），复合门洞通过率由 50.0%&nbsp;跃升至 100.0%。",
    chip3_t: "推论 1.1 圆弧外鼓预形变",
    chip3_tag: "99.4%",
    chip3_b: "<b>两栖倾转旋翼机折叠圆弧机臂时，</b>体宽在收窄前会短暂外鼓 +2.48&nbsp;cm。AnyClear 自主学会在开阔区提前完成折叠，再平滑切入窄口。",
    chip4_t: "3 吨叉车致盲急停",
    chip4_tag: "100.0%",
    chip4_b: "<b>当未见 3,000&nbsp;kg 工业叉车的感知不确定度越过临界阈值&nbsp;σ<sub>crit</sub>，</b>基于定理&nbsp;4 动能势场的纯反向传播自动触发全力倒车制动，严格刹停于不可逆临界点之前。",
    tick_end: "终帧",

    // Section 09: Benchmark & Table 1
    cmp_eye: "1,800 回合 200 Hz MuJoCo 基准评测",
    cmp_head: "18.5% → 84.8% → 98.1%",
    cmp_lede: '在 12&nbsp;款真实跨域 URDF 上，无教师可微物理策略将通关率从 18.5%&nbsp;推升至 <strong>97.7%（363K Π-MLP）/ 98.1%（639K 单权重统一模型）</strong>，<br class="zh-br" />更在 <strong>3&nbsp;款训练期未见新构型上实现 100.0%&nbsp;零碰撞通过</strong>。<sup class="fn"><a href="#fn2">2</a></sup>',
    cmp_b0: "3 吨叉车 ★",
    cmp_b1: "六足机器人 ★",
    cmp_b2: "RealMan 双臂",
    cmp_b3: "宇树 G1 人形",
    cmp_b4: "BlueROV2 潜器",
    t1_title: "表 1. 15 款标准 URDF 成对同源随机数基准评测（200 Hz RK4 MuJoCo，无运行时安全护盾）",
    t1_h1: "URDF 机器人本体",
    t1_h2: "连杆数",
    t1_h3: "质量",
    t1_h4: "刚体基线",
    t1_h5: "去同伦 SAT",
    t1_h6: "AnyClear 无教师",
    t1_h7: "T0 / T1 / T2 / T3 (%)",

    // Section 10b: Published 14-Method SOTA Benchmark
    sota_eye: "12 控制器统一协议基线对比 · 11,520 局成对 MuJoCo 实测",
    sota_head: "直面 SUPER、SCAN、PCT、GCOPTER、iLQR、BIT*、ABS 与 Body Transformer",
    sota_lede: '在统一 200&nbsp;Hz RK4 多连杆 MuJoCo 引擎与同源随机种子下，全面对比<strong>覆盖刚体空间规划、未知空间双轨迹安全备份、全身梯度 MPC、构型空间全局搜索、足式安全 RL 与跨本体图注意力 Transformer 的 12 种统一协议控制器</strong>。全部 11 种实测方法在宽门 12&nbsp;级楼梯上均达 <strong>100.0%</strong>；离线 <strong>C-Space BIT*</strong> 在低悬垂 S3/S4 给出 <strong>100.0%</strong> 几何上界（耗时 97.1&nbsp;ms）；<strong>SUPER</strong>（<em>Science Robotics</em> 2025）在致盲急停上达 100.0%（12 构型 52.3%）；<strong>AnyClear</strong> 则以 <strong>0.136&nbsp;ms</strong> 单核耗时全面领跑：楼梯 <strong>100.0%</strong>、12 真实构型 <strong>97.7%</strong>、未见 3 构型 <strong>100.0%</strong>、4.17×10⁹ 倍尺度 <strong>99.4%</strong>。',
    sota_tab_stairs: "12 级楼梯门框（主场对比）",
    sota_tab_master: "14 方法全景（15 构型 · 尺度 · 耗时）",
    sota_tab_robots: "15 构型逐一对比矩阵",
    sota_tab_fig: "顶刊三联对比图",
    sota_fig_expand: "高清放大查看 ↗",
    sota_fig_pdf: "矢量 PDF ↗",
    sota_tk1_k: "12 级楼梯与低悬垂门框",
    sota_tk1_s: "以 714 倍速度追平离线 C-Space BIT*（100.0%，97.1 ms），全面拉开刚体规划器与 ABS（S3/S4 均为 0%）。",
    sota_tk2_k: "12 款真实跨域构型",
    sota_tk2_v: '98.1% <span>统一模型（Pi 97.7% vs. BoT 56.0%）</span>',
    sota_tk2_s: "单权重统一模型 98.1%（Pi 97.7%），较 Body Transformer BPTT 高 +42.1 pp、较 SUPER（Sci.Rob. '25）高 +45.8 pp、较全身梯度 iLQR 高 +47.3 pp。",
    sota_tk3_k: "未见 3 构型与 4.17×10⁹ 倍尺度",
    sota_tk3_v: "100.0% / 100.0%",
    sota_tk3_s: "单权重统一模型在未见 3 构型与 4.17×10⁹ 倍尺度双达 100.0%（Pi 99.4%），较无 Π 的 BoT-BPTT（45.6%）领先 +54.4 pp。",
    sota_tk4_k: "同核同编译器 C++17 实时引擎",
    sota_tk4_v: '10.4 µs / 252 µs <span>（363K / 639K 统一）</span>',
    sota_tk4_s: "363K 零堆分配 C++17（10.4 µs 策略 / 17.5 µs 全链路）较同核 C++17 MPPI 策略快 60.8×（全链路汇总快 36.3×）；639K 统一模型 ARM64 单核 173–536 µs（Go2 252 µs）。",

    // Section 10c: Sensor-Agnostic Onboard 3D Sensing -> Online 3D ESDF
    p1_eye: "传感器模态无关仿真机载三维感知 · 成对 MuJoCo 实测",
    p1_head: '<span class="nw">零特权几何，</span><span class="nw">任意机载三维感知&nbsp;→&nbsp;实时三维&nbsp;ESDF</span>',
    p1_lede: '将障碍物 OBB、门框尺寸与倾角替换为含噪模拟三维测距（116°×84° 视场、<strong>σ = 1.5&nbsp;cm</strong>、3% 丢点、1% 噪点、<strong>60&nbsp;ms FIFO 延迟</strong>）与增量局部 3D ESDF（20.4&nbsp;ms 中位建图），自状态、目标、扰动及标准 T3 遮挡信号仍由仿真器提供；在独立标定的<strong>合成遮挡纯深度触发测试</strong>中，误报 0/225、漏报 0/75，但连续 8 拍低速退出率仅 20/75（Unified）与 43/75（Pi）。结合 <strong>2.72&nbsp;ms 纯 NumPy 解析梯度拉回</strong>，<strong>AnyClear-Unified（639K）</strong>在 12 训练构型 T0–T2 通行达 <strong>87.2%（157/180，Scout Mini T2 为 0/5）</strong>+ 60/60 T3（汇总 90.4%，vs. 363K Pi 通行 78.1%）、未见 3 构型 <strong>98.3%（59/60）</strong>、给定高度楼梯 <strong>100.0%（200/200）</strong>、4 类非凸环境 <strong>100.0%（80/80 vs. 闭环 Nominal 3/80）</strong>、7/14&nbsp;自由度 <strong>100.0%（32/32 vs. Nominal 16/32）</strong>，4,000 局噪声×延迟压力矩阵达 <strong>96.7%（3,866/4,000，最低格 92.0%）</strong>。',
    p1_tab_vid: "机载闭环实况演示",
    p1_tab_mat: "噪声 × 延迟 20 格压力矩阵（4,000 局）",
    p1_tab_fig: "顶刊三联实测图",
    p1_tk1_k: "零特权 Real-12 / Novel-3（统一模型）",
    p1_tk1_v: '90.4% / 98.3% <span>（较 363K Pi +6.9 pp）</span>',
    p1_tk1_s: "纯 NumPy ESDF 解析拉回（2.72 ms）使 WAM-V 从 37.5% 跃升至 95.0%，叉车/六足保持 100.0%（蛇形 95.0%），领先特权 BoT-BPTT +34.4 pp。",
    p1_tk2_k: "12 级楼梯与 7/14-DoF 机载 ESDF",
    p1_tk2_v: '100.0% / 100.0% <span>统一模型楼梯 / 7–14 DoF</span>',
    p1_tk2_s: "零特权统一模型在 12 级楼梯 S1–S4 达 100.0%（200/200，较 363K +2.5 pp，较特权 SCAN/SUPER +50 pp），并实现未见 7/14 自由度 100.0%（32/32）。",
    p1_tk3_k: "4 类非凸三维受限环境",
    p1_tk3_v: '100.0% <span>统一模型（Pi 99.4% · 保守率 99.3%）</span>',
    p1_tk3_s: "统一模型在抛物拱门、L 型隧道、点云废墟与钟乳溶洞全部达到 100.0%（80/80，Pi 99.4%），全在线带噪射线步进建图与定理 6 保守包络。",
    p1_tk4_k: "噪声 × 延迟压力矩阵（4,000 局）",
    p1_tk4_v: '96.7% <span>统一模型（5 cm / 180 ms 达 94.0%）</span>',
    p1_tk4_s: "统一模型 4,000 局汇总较 363K Pi（3,683/4,000，92.1%）提升 +4.6 pp（3,866/4,000），3.5–5 cm 强噪区提升 +7.5 至 +12.5 pp（极端工况 94.0% vs. 86.5%）。",

    // Section 10: Why it works
    why_head: "为何行之有效",
    why1_k: "无槽位 URDF 自编码器 Φ<sub>ω</sub>",
    why1_d: "<strong>由前两主成分解释的 32&nbsp;维隐空间方差占比。</strong>未见全新 URDF（★）无需编号与手工槽位，自动聚拢于物理同源构型近旁。",
    why2_k: "精确递归多连杆可微正运动学",
    why2_d: "<strong>PyTorch 与 NumPy 批处理运动学误差。</strong>15&nbsp;款异构连杆树全部通过 Smooth&#8209;SAT 自动微分与中心有限差分核验（最大误差&nbsp;4.6×10⁻⁴）。",
    why3_k: "Newton–Fossen 科氏力跨引擎一致性",
    why3_d: "<strong>转向车与 5&nbsp;米横流无人艇 15&nbsp;步开环误差。</strong>与 200&nbsp;Hz MuJoCo 高度一致，跨越 0.72&nbsp;kg 至 3,000&nbsp;kg 消除跨引擎超调。",
    why3_r1: "AgileX Scout Mini（延迟 d=0）",
    why3_v1: "0.90 cm · 0.42° 偏航",
    why3_r2: "OSRF WAM-V 16（5 m，d=2）",
    why3_v2: "1.52 cm · 0.00° 偏航",
    why3_r3: "BlueBoat 120（横流，d=1）",
    why3_v3: "1.61 cm · 0.16° 偏航",

    // Section 11: Side by side
    side_eye: "全景对比",
    side_head: "传统方案对比 AnyClear",
    side_col_base: "传统基线方案",
    side_col_ours: "AnyClear",
    side_r1_h: "形态与自由度可扩展性",
    side_r1_bv: "固定 CAD / 双协同",
    side_r1_bs: "非对称单侧障碍 0/4 失败",
    side_r1_ov: "单权重 639K 统一树",
    side_r1_os: "严格 (G<sub>scale</sub>×S<sub>K</sub>×Z<sub>2</sub>) → 5–14 DoF 与未见新构型 100%",
    side_r2_h: "训练监督信号",
    side_r2_bv: "300 万步 RL / 规则",
    side_r2_bs: "修复版 3M BoT-PPO：46.0%（旧 MLP-PPO：16.1%）",
    side_r2_ov: "100% 无教师涌现",
    side_r2_os: "莫尔斯同伦 Smooth-SAT 与 3D ESDF 反向传播",
    side_r3_h: "跨尺度零样本外推",
    side_r3_bv: "45.6%",
    side_r3_bs: "去 Π 有量纲消融在 0.1× / 10× 尺度失效",
    side_r3_ov: "100.0%（+54.4 pp）",
    side_r3_os: "639K 单权重统一（Pi 99.4%）跨越 4.17×10⁹ 倍质量",
    side_r4_h: "12 构型 MuJoCo 安全通关率",
    side_r4_bv: "11.7%–24.8% / 51.7%",
    side_r4_bs: "PCT / SCAN / GCOPTER · 在线 MPPI",
    side_r4_ov: "98.1% / 100.0%",
    side_r4_os: "统一模型 12 真实 URDF · 12 级楼梯与未见新构型",
    side_r5_h: "真实重力（−9.81 m/s²）三介质生存率",
    side_r5_bv: "37.1% / 16.7%",
    side_r5_bs: "纯几何控制（地面 100% 倾覆）",
    side_r5_ov: "通行 71/85 · T3 55/55",
    side_r5_os: "Unified 126/140 (90.0%) & Froude 33/36（Pi 127/140 & 34/36；WAM-V 降 25/15 pp）",
    side_r6_h: "单核 CPU 在线耗时（同核同语言 C++17）",
    side_r6_bv: "433–634 µs（C++17）",
    side_r6_bs: "同核 C++17 iLQR（433 µs）· MPPI（634 µs）· BIT*（632 µs）",
    side_r6_ov: "10.4 µs / 252 µs C++17",
    side_r6_os: "363K Pi（96 kHz · 17.5 µs 全链路）· 639K 统一 Go2 252 µs（3.97 kHz · ARM64）",
    side_cta: '查看完整中文理论推导与证明（PDF） <span>›</span>',

    // Section 12: FAQ
    faq_head: "常见问题",
    faq_q1: 'AnyClear 是否真正做到无教师监督？ <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a1: "<strong>完全是的。</strong>AnyClear 全程不包含任何手工编写的速度、转向、绕行、蟹行加速、预备形变或致盲急停示范教师。自编码器&nbsp;Φ<sub>ω</sub> 与策略网络&nbsp;π<sub>θ</sub> 均从随机权重出发，仅靠反向传播四项普适物理势场（目标推进、通道居中、多连杆 LogSumExp Smooth-SAT / 3D&nbsp;ESDF 净空与定理&nbsp;4 致盲动能）端到端涌现。即便静态几何莫尔斯同伦项在训练最后 8%&nbsp;也严格退火至 <i>w<sub>h</sub></i>&nbsp;=&nbsp;0；从第一步即置 <i>w<sub>h</sub></i>&nbsp;≡&nbsp;0 的消融实验同样在 12&nbsp;款真实 URDF 上达到 <strong>84.8%</strong>，在 3&nbsp;款未见新构型上达到 <strong>100.0%</strong>。",
    faq_q2: '无需手工形态槽位，AnyClear 如何读懂任意未见 URDF？ <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a2: "启动瞬间（仅 0.078&nbsp;ms），系统将标准 ROS XML 中的 <code>&lt;link&gt;</code> 与 <code>&lt;joint&gt;</code> 拓扑树解析为父子层级，在 14&nbsp;组构型无关的规范姿态下执行精确递归正运动学，并将经 Buckingham-Π 尺度归一化后的三维包络曲线与无量纲惯量/阻力标量送入 Φ<sub>ω</sub>&nbsp;→&nbsp;<i>z</i><sub>auto</sub>&nbsp;∈&nbsp;ℝ<sup>32</sup>。下蹲外展、圆弧外鼓、桅杆折叠与膝部后突等复杂物理特性均由 URDF 几何自身直接浮现。",
    faq_q3: '3 吨叉车、六足和蛇形履带在训练中真的从未见过吗？ <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a3: "<strong>100%&nbsp;未见过。</strong>它们的 <code>.urdf</code> 文件从未出现在训练集。训练阶段仅使用 12&nbsp;款真实 URDF（0.72&nbsp;kg 至 310&nbsp;kg）以及一个 7&nbsp;原型程序化合成运动树生成器，使 Φ<sub>ω</sub> 真正学会连续的铰接运动学表征，而非死记 12&nbsp;个模板。部署时冻结全部权重，在三款全新拓扑上实现 <strong>100.0%（120/120&nbsp;MuJoCo 回合，0.0%&nbsp;碰撞）</strong>。",
    faq_q4: 'AnyClear 如何处理真实 −9.81 m/s² 重力、倾覆与 Fossen 附加质量？ <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a4: "定理&nbsp;9 将陆地二维 ZMP 与库仑摩擦倾覆锥（实时耦合递归正运动学质心高度）、空中刀锋侧飞弹道预抬升以及水面六自由度 Fossen 各向异性附加质量（γ<sub>A</sub>&nbsp;=&nbsp;2.2）蒙克失稳力矩抵消，统一纳入同一 Froude 不变三域解析闭式力矩滤器（<i>H</i><sub>uni</sub>）。独立滤器 C++17 单核仅需 <strong>0.14&nbsp;µs（Python 版 0.137&nbsp;ms）</strong>，将地面倾覆率从 100.0%&nbsp;降至 <strong>0.0%</strong>，三介质真实重力生存率由 45.7%&nbsp;提升至 <strong>90.7%</strong>（+45.0&nbsp;pp；WAM-V 受扫掠宽度约束降 15.0&nbsp;pp），跨 4.17×10<sup>9</sup>&nbsp;倍 Froude 尺度生存率由 11.1%&nbsp;提升至 <strong>94.4%</strong>（34/36，+83.3&nbsp;pp；统一模型 33/36 = 91.7%）。",
    faq_q5: '<span>能否用单一冻结策略同时通控 15 款跨域平台与任意 <i>N</i><sub>q</sub> 自由度机器人？</span> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a5: "<strong>完全可以。</strong>命题&nbsp;3 证明双协同压缩在非对称单侧障碍下 0/4 失效；推论&nbsp;8.2 进一步将两套模块化权重（1.90M）合并为<strong>单一 639,175 参数 AnyClear-Unified 模型（压缩 3.0×）</strong>，兼具严格 (<i>G</i><sub>scale</sub> × <i>S<sub>K</sub></i> × <i>Z</i><sub>2</sub>) 群等变（纯 <i>Z</i><sub>2</sub> 误差严格 0.0，三重漂移 ≤ 2.38×10<sup>−7</sup>）与净空雅可比敏感度加权协同投影。在五大 200&nbsp;Hz MuJoCo 基准合计取得 <strong>1,007/1,016（99.1%）</strong>：Real-12 <strong>98.1%</strong>、未见 3 构型 <strong>100.0%</strong>、4.17×10<sup>9</sup> 倍尺度 <strong>100.0%</strong>、未见 5–14 自由度 <strong>100.0%</strong>、三重零样本 <strong>100.0%</strong>；并在纯 NumPy 机载 3D&nbsp;ESDF 下取得 <strong>90.4% / 98.3% / 100.0% / 100.0%</strong>。",
    faq_q6: '部署到实体机器人机载 CPU 上的推理速度有多快？ <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>',
    faq_a6: "在零依赖 C++17 硬实时引擎（与 PyTorch 误差 &lt;6×10<sup>−7</sup>，C++ <i>Z</i><sub>2</sub> 误差严格 0.0）中：轻量 363K Π-MLP 单核策略仅 <strong>10.4&nbsp;µs</strong>、独立定理&nbsp;9 力矩滤器仅 <strong>0.14&nbsp;µs</strong>、完整特权闭环仅 <strong>17.5&nbsp;µs</strong>（x86-64 较同核 C++17 MPPI 策略快 60.8×、全链路汇总快 36.3×）；单权重 639.2K <strong>AnyClear-Unified</strong> 运动树策略在 ARM64 单核仅 <strong>173–536&nbsp;µs</strong>（FPV 173&nbsp;µs / Go2 252&nbsp;µs / 六足 320&nbsp;µs / 14-DoF 536&nbsp;µs）。",

    // Footnotes, Paper & Footer
    fn1: "所有可微物理训练均在单张 NVIDIA RTX 5090 GPU 上完成（1,500–1,600&nbsp;次 SHAC 截断反向传播更新 × 256&nbsp;个异构 URDF × 28&nbsp;步）。单核 CPU 延迟基于 <code>torch.set_num_threads(1)</code> 连续 500&nbsp;次前向测得。",
    fn2: "全部评测均运行于真实 200&nbsp;Hz RK4 多连杆 MuJoCo（实时读取全部 <i>K</i> 个铰接连杆的精确位姿与包围半径，耦合真实 FIFO 指令延迟、非线性 Fossen 流体阻力与 ±12%&nbsp;物理域随机化），并采用成对同源随机数（CRN）确保公平对照。",
    fn3: "固定描述子基线消融（采用 20&nbsp;维连续国际单位制 <i>z</i><sub>morph</sub>、共享三层 FiLM 残差世界模型及定理&nbsp;1–4 运行时安全护盾）在 12&nbsp;款构型上实现 92.7%&nbsp;纯网络 / 92.9%&nbsp;带护盾通过率、86.7%&nbsp;严格留一零样本泛化以及 83.3%–94.2%&nbsp;在线形态/故障自适应；完整消融对照表详见主论文。",

    cite_eye: "AnyClear · 研究项目",
    cite_authors: "Guowei Ni, Jinhui Zhang*",
    cite_affil: "北京理工大学自动化学院 · 完整代码与预训练权重即将开源",
    cite_paper: "主论文（19 页 PDF）",
    cite_supp: "补充材料（10 页 PDF）",
    cite_theory_pdf: "完整论文 PDF",
    cite_video: "观看完整补充视频 Video 1",
    bib_copy: "复制",
    footer: "AnyClear · 跨本体三维净空导航研究 · 15 款标准 URDF · 200 Hz RK4 MuJoCo",
    film_title: "AnyClear — 完整补充视频 Supplementary Video 1",
  };

  // 2. Dynamic JS Copy Dictionaries
  const ZH_FLEET = {
    forklift_3t:  { label: "3 吨叉车 ★",         title: "平衡重工业叉车（3 吨 · 3,000 kg）★",       desc: "未见零样本 URDF · 360° 六门薄板回环 · 临近低矮门楣时自主降落液压门架与托盘（100.0%）。" },
    hexapod_6leg: { label: "六足机器人 ★",       title: "九连杆工业六足机器人 ★",                    desc: "未见零样本 URDF · 三级高差 12 级橡木阶梯（0.70 m）+ 8 门长程回环 · 零打滑三角步态登梯，桥顶下蹲钻门后即刻起身穿窄口（100.0%）。" },
    snake_3seg:   { label: "三节蛇形车 ★",       title: "三节铰接履带蛇形机器人 ★",                  desc: "未见零样本 URDF · 360° 六门薄板回环 · 通过狭缝前将两侧传感器舱贴身收折（100.0%）。" },
    scout_mini:   { label: "AgileX Scout Mini",  title: "AgileX Scout Mini（四轮差速 · 23 kg）",     desc: "360° 六门薄板回环 · 连续窄口与低门下的高精度中心线跟踪与自适应调速（100.0%）。" },
    go2:          { label: "Unitree Go2",    title: "宇树 Go2（12 自由度四足 · 15.2 kg）",   desc: "三级高差 12 级橡木阶梯（1.26 m）+ 8 门建筑回环 · 零打滑对角小跑登梯、梯中矮门下蹲外展，顺畅跨越夹层与 12.5° 橡木斜坡（100.0%）。" },
    go2w:         { label: "Unitree Go2W",       title: "宇树 Go2W（16 自由度轮足 · 18.0 kg）",      desc: "三级高差 12 级橡木阶梯（1.26 m）+ 8 门建筑回环 · 梯级段轮足交替踏步、桥面与橡木斜坡无缝切换四轮主动调平滚行。" },
    tron1:        { label: "LimX TRON 1",        title: "逐际动力 TRON 1（双轮足 · 20.5 kg）",       desc: "三级高差 12 级橡木阶梯（1.26 m）+ 8 门建筑回环 · 双轮足交替踏步攀登 12 级阶梯，并于高架桥与夹层矮门无缝深度屈膝滑行（100.0%）。" },
    g1:           { label: "宇树 G1 人形",       title: "宇树 G1 人形机器人（29 自由度 · 35.0 kg）", desc: "三级高差 12 级橡木阶梯（1.74 m）+ 8 门建筑回环 · 零打滑 6 自由度双足登梯，于 1.74 m 桥顶涌现 45° 弯腰低头步态并稳健走下 13.5° 长坡。" },
    realman:      { label: "RealMan 双臂",       title: "睿尔曼 RMC-AIDA-L（16 自由度双臂 · 110 kg）",desc: "360° 六门薄板回环 · 同步驱动立柱升降（q₁）与双臂内收（q₂），一举穿透复合高宽窄门（100.0%）。" },
    quad5_fpv:    { label: "5 寸穿越机",         title: "5 寸 TBS Source One 穿越机（0.72 kg）",     desc: "360° 六门空中倾转赛道 · 高速 SE(3) ±40° 侧滚切入狭长斜窗，附深度遮挡三维轨迹带（100.0%）。" },
    quadx2h:      { label: "QuadX2H 折叠机",     title: "QuadX2H 折叠变形四旋翼（1.45 kg）",         desc: "360° 六门空中倾转赛道 · 飞行中将四根碳纤维机臂由 X 型（0.44 m）折成 H 型（0.26 m）切过 ±36° 狭缝（100.0%）。" },
    amphibious:   { label: "两栖轮翼无人机",     title: "两栖倾转旋翼轮翼无人机（2.15 kg）",         desc: "360° 陆空两栖六门回环 · 四轮零滑移贴地行驶穿过地面窄门，于开阔地面提前完成 0°→90° 倾转规避推论 1.1 圆弧外鼓，以水平四旋翼起飞侧倾切过 ±36° 空中斜门后平稳降落复归轮式行驶（97.5%）。" },
    blueboat:     { label: "BlueBoat 120 无人艇",title: "BlueRobotics BlueBoat 120 无人艇（22.0 kg）",desc: "360° 六门水面回环 · Fossen 二次流体阻力建模，遇低桥自动 74° 放倒电动传感器桅杆（100.0%）。" },
    wamv16:       { label: "OSRF WAM-V 16",      title: "OSRF WAM-V 16 大型双体无人艇（310.0 kg）",  desc: "360° 六门水面回环 · 强横流剪切下自发涌现 Fossen「蟹行加速」策略，压缩漂角穿过宽门（100.0%）。" },
    bluerov2:     { label: "BlueROV2 潜器",      title: "BlueROV2 Heavy 六自由度水下潜器（13.5 kg）",desc: "360° 六门水下回环 · 交替执行 ±45° 对角滚转与 ±86° 刀锋竖切，全程 0.0 N 零接触（100.0%）。" },
  };

  const ZH_PILLARS = {
    p1: {
      tag: "定理 5 与推论 5.1 · 精确 BUCKINGHAM-Π 尺度动力学相似律",
      title: "横跨 4.17×10⁹ 倍质量尺度（0.72 g 至 3,000 吨）实现 100.0% 统一模型（Pi 99.4%）零样本通过",
      kpis: ["10¹² 倍尺度漂移 ≤ 2.4×10⁻⁷", "Real-12：98.1% 统一（97.7% Pi）", "较去 Π 消融 +54.4 pp"],
      desc: "以特征长度&nbsp;S<sub>L</sub> 与对流时间&nbsp;T<sub>c</sub>&nbsp;=&nbsp;S<sub>L</sub>/v<sub>max</sub> 对全部几何、运动学及 Fossen 水动力物理量做无量纲化，在 12&nbsp;个数量级质量跨度上实现机器精度 G<sub>scale</sub> 严格不变性——将极端跨尺度 4.17×10⁹ 倍零样本生存率由去 Π 的 45.6% 跃升至 <strong>99.4%（363K Π-MLP）</strong> 与 <strong>100.0%（160/160，639.2K 单权重统一模型）</strong>，同时将 12 款真实 URDF 推升至 <strong>98.1%</strong>（WAM&#8209;V 16 92.5%，BlueBoat 97.5%）。",
      vidCap: '<strong>真实 1× 参照物同框对比：</strong>左为 0.1× 缩尺微型穿越机（<strong>0.72&nbsp;g · 3.6&nbsp;cm</strong>，与 1× 5&nbsp;寸机及 23.25&nbsp;mm 1&nbsp;欧元硬币同框）；右为 10× 扩尺巨型叉车（<strong>3,000&nbsp;t · 33.7&nbsp;m</strong>，与 1× 3&nbsp;吨叉车及 G1 人形同框）—— 同一组冻结权重，零样本通过率 100.0%（统一模型）/ 99.4%（Pi）。',
      vidCapAlt: '<strong>四档仿生扑翼三维 ∞ 立体回环（259&nbsp;mg → 12.45&nbsp;g → 93&nbsp;g → 421&nbsp;g · 同一组冻结权重零重训）：</strong>左栏为 <strong>259&nbsp;mg 哈佛 RoboBee X-Wing</strong>（90.0%，配 23.25&nbsp;mm 1&nbsp;欧元硬币）；中栏为 <strong>12.45&nbsp;g 普渡蜂鸟 FWMAV</strong>（92.5%，配 1&nbsp;欧元硬币）；右栏为 <strong>421&nbsp;g Bird-3 扑翼鸟</strong>（1.14&nbsp;m · 39 万面 CAD · 97.5%）；另含 <strong>93.0&nbsp;g 原版参数 Bat Bot B2 仿生蝙蝠</strong>（172 件 CAD · 2,000&nbsp;Hz 真实扑翼气动零样本 <strong>97.5%</strong> vs. 去 Π 75.0% vs. 平飞 0.0%，六自由度折叠构型 <strong>100.0%</strong>）。四档 160&nbsp;局零样本汇总通过率 <strong>95.0%</strong>，较去 Π 消融（63.1%）提升 <strong>+31.9&nbsp;pp</strong>（相对 3,000&nbsp;t 叉车跨度达 <strong>1.16×10<sup>10</sup>&nbsp;倍</strong>）。',
    },
    p2: {
      tag: "命题 3、定理 8 与推论 8.1–8.2 · 单权重 (G<sub>scale</sub> × S<sub>K</sub> × Z<sub>2</sub>)-等变统一运动树",
      title: "单一 639.2K 权重（体积缩小 3×）→ 未见 3 构型、5–14 DoF、4.17×10⁹× 与三重零样本全达 100.0%",
      kpis: ["纯 Z₂ = 0.0 · 三重 ≤ 2.4×10⁻⁷", "639.2K 参数（压缩 3.0×）", "五大基准汇总：99.1% (1,007/1,016)"],
      desc: "在深度分层 (S<sub>K</sub> × G<sub>scale</sub>)-等变运动树骨干上叠加浮点零误差 Reynolds 镜像对称（Z<sub>2</sub> = 0.0）与净空雅可比敏感度加权协同投影，将两套 1.90M 模块化模型合并为<strong>单一 639,175 参数冻结权重</strong>。五大 200&nbsp;Hz MuJoCo 基准合计取得 <strong>1,007/1,016（99.1%）</strong>：Real-12 <strong>98.1%</strong>、Novel-3 <strong>100.0%</strong>、4.17×10⁹× 尺度 <strong>100.0%</strong>、5–14 DoF <strong>100.0%（160/160）</strong> 与三重零样本 <strong>100.0%（96/96）</strong>，C++17 ARM64 单核仅 <strong>173–536&nbsp;µs</strong>。",
      vidCap: '<strong>200 Hz RK4 MuJoCo 实录对比（14 自由度双臂，仅在 N<sub>q</sub> ≤ 6 上训练）：</strong>左为耦合双协同基线，左右臂被迫同向折叠并在单侧障碍发生碰撞；右为 <strong>AnyClear-Tree 零样本</strong>，独立反向驱动蓝/橙双臂（单侧选择性 2,654 倍），零碰撞穿过非对称通道。',
      vidCapAlt: '<strong>原版机械参数仿生蝙蝠 Bat Bot B2 与 2,000&nbsp;Hz 真实扑翼气动自由飞行（93.0&nbsp;g · 46.9&nbsp;cm · 172&nbsp;件多材质 CAD）：</strong>严格保留 Ramezani 等（<em>Science Robotics</em> 2017）<code>B2.xml</code> 全部真实机构参数（10&nbsp;Hz / ±27.5° 主扑翼、38–53&nbsp;mm 独立丝杠滑块、±30° 后肢及全部 6&nbsp;处闭链销钉），零人工推进器，完全由第一性原理 324&nbsp;三角面片非定常 BEMT 气动力与 56&nbsp;µm 气弹鼓胀硅胶翼膜在 −9.81&nbsp;m/s² 真实重力下自驱动完成三维 ∞ 立体过门飞行（1.00&nbsp;g 升力，212&nbsp;翼膜顶点实测净空 +6.9 至 +7.2&nbsp;cm）。40&nbsp;局 ±10% 质量与气动域随机化配对零样本评测：<strong>AnyClear 97.5%（39/40）</strong> 优于去 Π 消融 75.0%（三维爬升/俯冲侧滚门达 <strong>95.0% vs. 60.0%</strong>）与平飞基线 <strong>0.0%</strong>（滚转误差 2.5°，平均实测净空 +3.78&nbsp;cm）。',
    },
    p3: {
      tag: "定理 6 与定理 7 · 非凸 3D ESDF 对偶与莫尔斯同伦鞍点逃逸",
      title: "100.0% 保守 3D ESDF 净空对偶 + 莫尔斯临界增益 λ<sub>crit</sub> 解析相变律",
      kpis: ["ESDF 保守性：100.0%", "非凸复杂场景：4/4 安全", "精确 λ<sub>crit</sub> 相变解析律"],
      desc: "在三线性 3D&nbsp;ESDF 体素场上进行外接包围球 Softmin 查询，将 Smooth-SAT 无缝推广至弯曲拱洞、非对称 L&nbsp;型隧洞、钟乳溶洞与含噪激光点云废墟（4/4&nbsp;零碰撞，3.8×10⁻⁹&nbsp;尺度等变误差）。定理&nbsp;7 进一步给出保证逃离势场鞍点且在 λ→0 时零偏收敛的莫尔斯临界增益&nbsp;λ<sub>crit</sub> 闭式解析解。",
    },
    p4: {
      tag: "定理 9 与推论 9.1–9.3 · 统一真实重力 Froude 不变力矩安全滤器",
      title: "真实 −9.81 m/s² 重力三介质生存率跃升 45.7% → 90.7%（Froude 11.1% → 94.4%）",
      kpis: ["Froude 尺度漂移 ≤ 3.5×10⁻⁸", "地面倾覆率：100% → 0%", "C++17 单核 0.14 µs（7.1 MHz）"],
      desc: "单一无量纲 Froude 不变障碍泛函 H<sub>uni</sub>(s,&nbsp;u)&nbsp;≥&nbsp;0 同步耦合陆地二维 ZMP + 屈膝降质心制动、空中 90°&nbsp;竖缝弹道预抬升（下坠量减少 4.3–4.6&nbsp;倍，5 寸机与折翼机双达 100%）以及水面六自由度 Fossen 附加质量（γ<sub>A</sub>&nbsp;=&nbsp;2.2）蒙克失稳力矩抵消与逆流超前锁航过门律——将陆、空、水 7&nbsp;项真实重力平均生存率推升至 <strong>90.7%（+45.0&nbsp;pp）</strong>，跨 4.17×10⁹&nbsp;倍 Froude 真实重力生存率高达 <strong>94.4%（34/36，+83.3&nbsp;pp）</strong>。",
      vidCap: '<strong>真实重力（−9.81 m/s²）三幕实录对比（同一冻结权重，无 vs. 有定理 9 Wrench-CBF）：</strong>第一幕 3 吨叉车 ZMP 防倾覆急停（倾覆 100% → 0%）；第二幕 5 寸穿越机 90° 竖缝弹道预抬升（下坠减少 4.7 倍）；第三幕 BlueBoat 120 强横流蒙克失稳力矩抵消与逆流超前锁航过门（25% → 80%）。',
    },
  };

  const ZH_ARCH = {
    fig2: {
      title: "Fig. 2 · Unified AnyClear 系统总架构与无教师可微物理训练闭环",
      cap: "<strong>Fig.&nbsp;2 · Unified AnyClear 系统总架构与无教师可微物理训练闭环。</strong>（a）在线零样本控制：开机 0.078&nbsp;ms 内由 URDF 自编码器&nbsp;Φ<sub>ω</sub> 扫掠 14&nbsp;组 Buckingham-Π 姿态并缓存 <i>z</i><sub>auto</sub>&nbsp;∈&nbsp;ℝ<sup>32</sup>；运行时（639.2K 单权重统一策略在 Go2 上仅 252&nbsp;µs / ARM64 173–536&nbsp;µs，轻量 363K Π-MLP 快路径 10.4&nbsp;µs）将 4&nbsp;层 FiLM 调制、双层 Tree-GNN + 4&nbsp;头自注意力、精确 Reynolds <i>Z</i><sub>2</sub> 镜像对称 ½(<i>f</i>+<i>Sf</i>∘<i>R</i>)（0.0 误差）与净空雅可比加权协同投影 <i>w</i><sub>k</sub> 融为一体，实现任意自由度精确 (<i>G</i><sub>scale</sub>×<i>S</i><sub>K</sub>×<i>Z</i><sub>2</sub>)-等变控制，并经 0.14&nbsp;µs C++17 真实重力 Froude 力矩安全滤器送入 200&nbsp;Hz RK4 闭环执行。（b）每批 256&nbsp;款异构 URDF 的无教师可微物理训练：经精确递归多连杆 Diff-FK 与 Newton–Fossen 展开，联合 3D&nbsp;ESDF&nbsp;↔&nbsp;Smooth-SAT 净空、莫尔斯同伦鞍点逃逸与致盲急停，解析 BPTT 梯度联合更新（Φ<sub>ω</sub>,&nbsp;π<sub>θ</sub>）。",
    },
    fig1: {
      title: "Fig. 1 · AnyClear 15 款异构 URDF 跨域全景与 1.16×10¹⁰ 倍尺度不变总览",
      cap: "<strong>Fig.&nbsp;1 · 一套可微身体图式策略通控 15&nbsp;款异构 URDF 与 1.16×10<sup>10</sup>&nbsp;倍质量尺度。</strong>（a）12&nbsp;款真实陆、空、海、潜平台及 3&nbsp;款训练期完全未见的零样本新构型（六足、蛇形履带、3&nbsp;吨叉车；100.0%&nbsp;通过、0.0%&nbsp;碰撞），基于精确 Buckingham-Π 相似律覆盖 259&nbsp;mg 哈佛 RoboBee、93&nbsp;g 仿生蝙蝠 Bat Bot&nbsp;B2 至 3,000&nbsp;t 巨型叉车（等比 4.17×10<sup>9</sup>× 99.4% · 四档扑翼 95.0%）。（b）200&nbsp;Hz RK4 下无需教师自发涌现的四介质全身三维净空行为。",
    },
    fig10: {
      title: "Fig. 6 · 真实重力三介质力矩安全与 2,000 Hz 非定常仿生扑翼三层实证图板",
      cap: "<strong>Fig.&nbsp;6 · 真实重力三介质力矩安全与 2,000&nbsp;Hz 非定常仿生扑翼自由飞行三层实证图板。</strong>（a–d）高保真光追实拍及配对纯几何失效 / 三维&nbsp;∞ 闭环小图，覆盖陆地 Forklift&nbsp;3t 降质心 ZMP 稳停（42° 倾覆 → 0°）、空中 5-in FPV 90° 竖缝抛物线预爬升（下坠降 4.3×）、水面 BlueBoat&nbsp;120 消除 Munk 力矩与逆流提前量过闸（T0 100%）、以及 Bat Bot&nbsp;B2 2,000&nbsp;Hz 非定常叶素气动 −53° 侧滚穿门（+7.2&nbsp;cm 212 顶点净空）。（e–f）跨 1,625× 质量四档扑翼零样本均值（95.0% vs. 去 Π 63.1%，+31.9&nbsp;pp）、40&nbsp;幕 ±10% 随机化 BEMT 评测（97.5%；三维爬升/俯冲 95.0% vs. 60.0%；刚性平翼 0.0%）与实时三维&nbsp;∞ 滚转跟踪及精确 212 顶点过门净空（+6.9 至 +7.2&nbsp;cm）。",
    },
  };

  const ZH_CLOSER = [
    "六足机器人（未见零样本）· 12 级阶梯攀登 + 桥顶矮门下蹲回正",
    "RealMan RMC-AIDA-L（110 kg）· 立柱升降 q₁ 与双臂内收 q₂ 双协同",
    "两栖倾转旋翼无人机 · 推论 1.1 圆弧外鼓开阔区提前预形变",
    "3 吨平衡重叉车（3,000 kg，未见）· 定理 4 感知致盲临界点前急停",
  ];

  const ZH_CMP = [
    {
      baseLbl: "<strong>刚体朴素基线</strong> · 固定 2.90 m 高门架正面撞击",
      oursLbl: "<strong>AnyClear 零样本</strong> · 主动降下 0.90 m 门架无碰通过（100.0%）",
      caption: '<strong>3,000&nbsp;kg 工业叉车<span class="nw">（未见 URDF，质量为训练集 10&nbsp;倍）</span>。</strong>刚体基线在低矮门洞 100%&nbsp;碰撞，AnyClear <span class="nw">100.0%&nbsp;零样本通关</span>。',
    },
    {
      baseLbl: "<strong>刚体朴素基线</strong> · 登顶 12 级阶梯后撞击桥顶低矮门楣",
      oursLbl: "<strong>AnyClear 零样本</strong> · 登梯后下蹲钻门并即刻起身穿窄口（100.0%）",
      caption: '<strong>九连杆六足机器人<span class="nw">（全新未见拓扑）</span>。</strong>零打滑攀登 12&nbsp;级橡木阶梯，桥顶下蹲穿门后迅速起身消除外展足宽<span class="nw">（100.0%&nbsp;通关）</span>。',
    },
    {
      baseLbl: "<strong>刚体朴素基线</strong> · 展臂高躯干卡阻于复合门框",
      oursLbl: "<strong>AnyClear</strong> · 立柱下降与双臂内收同步协同（100.0%）",
      caption: '<strong>110&nbsp;kg RealMan 双臂移动平台。</strong>无教师莫尔斯同伦同步激发两项独立形变自由度，成功率由 50.0%&nbsp;跃升至 <span class="nw">100.0%</span>。',
    },
    {
      baseLbl: "<strong>固定包络基线</strong> · 登顶 1.74 m 高架桥直立撞击顶门",
      oursLbl: "<strong>AnyClear</strong> · 登顶 12 级阶梯并 45° 弯腰稳健穿行（100.0%）",
      caption: '<strong>29&nbsp;自由度宇树 G1 人形机器人。</strong>零打滑登顶 1.74&nbsp;m 高架桥，以 45°&nbsp;弯腰低头步态稳健穿过桥顶低矮横梁<span class="nw">（100.0%）</span>。',
    },
    {
      baseLbl: "<strong>刚体朴素基线</strong> · 水平宽机身受阻于水下竖直狭缝",
      oursLbl: "<strong>AnyClear</strong> · ±86° 刀锋侧滚零接触切过狭缝（100.0%）",
      caption: '<strong>BlueROV2 Heavy 六自由度水下潜器。</strong>无教师自发翻越 28.3°&nbsp;对角宽化势垒，水下竖直狭缝 <span class="nw">0.0&nbsp;N 零接触通过</span>。',
    },
  ];

  const ZH_UI = {
    scale_ppo_t: "可微 BPTT 对比无模型 PPO（300 万步）",
    scale_ppo_s: "完全相同 26.9 万参数 FiLM-MLP · 悬停或拖动时间轴，查看 BPTT 涌现与 PPO 逐构型坍缩",
    scale_em_t: "无教师莫尔斯同伦退火涌现轨迹（1,500 步）",
    scale_em_s: "仅依赖多连杆 Smooth-SAT 与物理势场梯度，零示范教师端到端涌现全身避障策略",
    scale_par_t: "12 构型通关率与单核 CPU 延迟帕累托",
    scale_par_s: "同框架 Python 下 AnyClear（0.113 ms）快于 MPPI 198×；同核 C++17 下单步仅 10.4 µs 策略 / 17.5 µs 全链路（较 C++17 MPPI 策略快 62–150×）",

    mf_split_t: "第三层共享身体图式三维流形（PC1 × PC2 × PC3 · 解释 62.7% 方差）",
    mf_split_s: "拖拽任意三维视窗即可双图同步旋转；点击任意机器人或约束层级即可高亮对应三维体积",
    mf_schema_t: "32 维无槽位 URDF 自动编码三维流形 Φω（前 3 主成分解释 84.4% 方差）",
    mf_schema_s: "未见全新构型（★）自动聚拢至物理同源训练平台近旁——悬停或点击球体查看最近同源体",
    mf_morph_t: "三维实时色彩渐变：本体身份 ↔ 物理约束层级",
    mf_morph_s: "同一团三维激活点云在「按本体着色」与「按约束层级着色」间平滑切换，直观呈现跨本体统一流形",
    mf_shells_on: "三维包络：开",
    mf_shells_off: "三维包络：关",
    mf_orbit_on: "自动环绕",
    mf_orbit_off: "环绕暂停",
    mf_drag_prefix: "↔ 拖拽旋转三维视角 · ",
    mf_morph_tier: '当前着色方式：<strong style="color:var(--blue);">物理约束层级（T0–T3）</strong>',
    mf_morph_emb: '当前着色方式：<strong style="color:var(--blue);">机器人本体构型（12 款）</strong>',
    mf_schema_tip: "悬停或点击任意三维 URDF 球体，查看其 32 维自动编码与最近物理同源体。",

    faq_expand: "全部展开",
    faq_collapse: "全部收起",
    th_expand: "展开全部证明",
    th_collapse: "收起全部证明",
    th_proof_lbl: "证明（展开完整推导）",
    th_proof_open: "证明",
    th_verify_lbl: "实验与数值验证：",
    copy: "复制",
    copied: "已复制 ✓",
    nn_top: "突触通量：显著",
    nn_dense: "突触通量：全量",
    nn_pause: "暂停运动",
    nn_resume: "继续运动",
    nn_fwd: "前向耗时：",
    stat_clear: "安全通过",
    stat_halt: "临界急停",
    stat_col: "发生碰撞",
    t1_mean_real: "12 款真实 URDF 均值（无教师）",
    t1_mean_novel: "3 款未见新构型严格零样本均值",
    t1_zs: "零样本",
  };

  // Cache original English strings automatically on boot
  const EN_CACHE = new Map();
  let initialized = false;
  let currentLang = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") currentLang = saved;
  } catch (_) {}

  window.ANYCLEAR_LANG = currentLang;
  window.ANYCLEAR_I18N = {
    ZH_STATIC,
    ZH_FLEET,
    ZH_PILLARS,
    ZH_ARCH,
    ZH_CLOSER,
    ZH_CMP,
    ZH_UI,
    isZh: () => window.ANYCLEAR_LANG === "zh",
    t: (zhStr, enStr) => (window.ANYCLEAR_LANG === "zh" ? zhStr : enStr),
  };

  function captureEnglishDefaults() {
    if (initialized) return;
    initialized = true;
    EN_CACHE.set("__title__", document.title);
    document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      if (!key || EN_CACHE.has(key)) return;
      EN_CACHE.set(key, el.hasAttribute("data-i18n-html") ? el.innerHTML : el.textContent);
    });
  }

  function applyLanguage(lang) {
    captureEnglishDefaults();
    currentLang = lang === "zh" ? "zh" : "en";
    window.ANYCLEAR_LANG = currentLang;
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = currentLang === "zh" ? ZH_STATIC.page_title : (EN_CACHE.get("__title__") || document.title);

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}

    const btn = document.getElementById("langToggleBtn");
    if (btn) {
      btn.textContent = currentLang === "zh" ? "EN" : "中文";
      btn.setAttribute("aria-label", currentLang === "zh" ? "Switch to English" : "切换为中文界面");
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (currentLang === "zh" && ZH_STATIC[key] !== undefined) {
        el.textContent = ZH_STATIC[key];
      } else if (EN_CACHE.has(key)) {
        el.textContent = EN_CACHE.get(key);
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (currentLang === "zh" && ZH_STATIC[key] !== undefined) {
        el.innerHTML = ZH_STATIC[key];
      } else if (EN_CACHE.has(key)) {
        el.innerHTML = EN_CACHE.get(key);
      }
    });

    window.dispatchEvent(new CustomEvent("anyclear:langchange", { detail: { lang: currentLang } }));
  }

  window.applyAnyClearLang = applyLanguage;

  document.addEventListener("DOMContentLoaded", () => {
    captureEnglishDefaults();
    const btn = document.getElementById("langToggleBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }
    if (currentLang === "zh") {
      // Wait one microtask so site.js listeners register first
      setTimeout(() => applyLanguage("zh"), 0);
    }
  });
})();
