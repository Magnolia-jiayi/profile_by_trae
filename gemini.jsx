import React, { useState, useEffect, useRef } from 'react';
import { 
  Cpu, 
  TrendingUp, 
  Zap, 
  ExternalLink, 
  Mail, 
  Github, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  Code,
  Layout, 
  BarChart3,
  Instagram,
  ChevronRight,
  ChevronDown,
  ArrowUpRight, Plus, Sparkles,
  MessageCircle,
  Phone,
  Calendar,
  MapPin,
  Target,
  Award,
  CheckCircle2,
  Clock,
  Database,
  Box,
  Layers,
  School
} from 'lucide-react';

/**
 * 通用组件：SectionTitle (板块标题)
 */
const SectionTitle = ({ number, title, subtitle }) => (
  <div className="mb-12 md:mb-16 reveal px-4 md:px-0">
    <div className="flex items-center gap-4 mb-4">
      <span className="text-amber-700 font-mono text-sm tracking-widest">{number}</span>
      <div className="h-[1px] w-12 bg-amber-700/30"></div>
    </div>
    <h2 className="text-5xl md:text-5xl font-serif font-black tracking-tighter text-[#1A1A1A] leading-none mb-4">
      {title}
    </h2>
    {subtitle && (
      <p className="text-stone-500 max-w-xl text-sm uppercase tracking-[0.2em] leading-relaxed italic">
        {subtitle}
      </p>
    )}
  </div>
);

/**
 * 导航组件：Header (顶部导航)
 */
const Header = () => (
  <nav className="fixed top-0 w-full z-[60] flex justify-between items-center px-8 md:px-16 py-8 md:py-10 backdrop-blur-lg bg-[#F9F6F2]/70 border-b border-stone-200/50">
    <div className="flex flex-col">
      <div className="text-xl font-serif font-black text-[#1A1A1A] tracking-tight leading-none">
        Magnolia_Profile
      </div>
      <span className="text-[10px] font-bold tracking-[0.4em] text-stone-400 mt-1 uppercase">Edition_2026</span>
    </div>
    <div className="hidden md:flex gap-12 text-sm font-bold tracking-[0.2em] text-stone-700 uppercase">
      <a href="#hero" className="hover:text-amber-800 transition-colors pointer-events-auto font-serif" style={{ fontFamily: 'Times New Roman, Times, serif' }}>首页</a>
      <a href="#education" className="hover:text-amber-800 transition-colors pointer-events-auto font-serif" style={{ fontFamily: 'Times New Roman, Times, serif' }}>教育</a>
      <a href="#internship" className="hover:text-amber-800 transition-colors pointer-events-auto font-serif" style={{ fontFamily: 'Times New Roman, Times, serif' }}>实习</a>
      <a href="#projects" className="hover:text-amber-800 transition-colors pointer-events-auto font-serif" style={{ fontFamily: 'Times New Roman, Times, serif' }}>项目</a>
      <a href="#skills" className="hover:text-amber-800 transition-colors pointer-events-auto font-serif" style={{ fontFamily: 'Times New Roman, Times, serif' }}>技能</a>
    </div>
  </nav>
);

/**
 * 导航组件：RightNav (右侧圆点线条导航)
 */
const RightNav = ({ activeSection, sections }) => (
  <div className="fixed right-4 md:right-8 lg:right-12 top-0 bottom-0 z-50 flex flex-col items-center justify-center pointer-events-none">
    <div className="relative flex flex-col items-center py-20 pointer-events-auto">
      <div className="absolute top-0 bottom-0 w-[1px] bg-stone-300"></div>
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group relative flex items-center py-6 cursor-pointer"
        >
          <span className={`absolute right-10 whitespace-nowrap font-serif italic text-sm transition-all duration-500 ${
            activeSection === section.id 
            ? 'text-amber-900 opacity-100 translate-x-0' 
            : 'text-stone-300 opacity-0 translate-x-4'
          }`}>
            {section.short}
          </span>
          <div className={`relative w-2 h-2 rounded-full transition-all duration-500 z-10 border ${
            activeSection === section.id 
            ? 'bg-amber-700 border-amber-700 scale-150 shadow-[0_0_15px_rgba(180,83,9,0.3)]' 
            : 'bg-transparent border-stone-300 group-hover:border-stone-500'
          }`}>
          </div>
        </a>
      ))}
    </div>
  </div>
);

const App = () => {
  const [activeSection, setActiveSection] = useState('hero');

  const sections = [
    { id: 'hero', label: 'Home', short: 'Intro' },
    { id: 'education', label: 'Education', short: 'Edu' },
    { id: 'internship', label: 'Internship', short: 'Exp' },
    { id: 'projects', label: 'Projects', short: 'Prj' },
    { id: 'skills', label: 'Skills', short: 'Skl' },
    { id: 'blogs', label: 'Blogs', short: 'Blog' },
    { id: 'portfolio', label: 'Social', short: 'Xhs' }
  ];

  useEffect(() => {
    const observerOptions = { threshold: 0.2, rootMargin: "-10% 0px -40% 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, observerOptions);

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#F9F6F2] text-[#33302C] min-h-screen font-sans selection:bg-amber-100 selection:text-amber-900 overflow-x-hidden">
      {/* 视觉背景层 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.4] z-0" 
           style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/natural-paper.png')` }}></div>
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-amber-200/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <Header />
      <RightNav activeSection={activeSection} sections={sections} />

      <main className="max-w-5xl lg:max-w-6xl mx-auto px-6 md:px-16 relative z-10">
        
        {/* -------------------- 00. Hero -------------------- */}
        <section id="hero" className="min-h-screen flex flex-col justify-center border-b border-stone-200/50 mb-32 pt-24 md:pt-32">
          <div className="reveal">
            <div className="mb-6 md:mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-700/5 border border-amber-700/10 text-amber-800 text-[10px] md:text-xs font-mono mb-6 w-fit uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-amber-600" />
                2027届研究生-校招进行时
              </div>
              <h2 className="text-xl md:text-2xl font-serif italic text-stone-400 mb-2 tracking-tight">你好，我是</h2>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-black text-[#1A1A1A]">
                [张佳怡 / Magnolia]
              </h1>
            </div>

            <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 pt-4">
              <div className="relative flex-shrink-0 mx-auto md:mx-0">
                <div className="absolute inset-0 bg-amber-100/40 rounded-full blur-2xl -z-10 animate-pulse"></div>
                <div className="w-32 h-32 md:w-44 md:h-44 border border-stone-200 rounded-full bg-white/80 shadow-sm flex items-center justify-center p-5">
                  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#1A1A1A] opacity-80">
                    <path d="M60 70C60 40 140 40 140 70C140 130 110 160 100 160C90 160 60 130 60 70Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M65 55C80 40 120 40 135 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="85" cy="85" r="1.5" fill="currentColor"/>
                    <circle cx="115" cy="85" r="1.5" fill="currentColor"/>
                    <path d="M100 90V105L105 108" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
                    <path d="M88 125C92 128 108 128 112 125" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M75 85H95M105 85H125M95 85C95 85 100 80 105 85" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <div className="flex-1 space-y-8 text-center md:text-left">
                <p className="text-base md:text-lg text-stone-500 leading-relaxed font-serif max-w-lg" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
                  上海大学研二在读，求职产品/运营，base 上海，欢迎私戳~
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                  <div className="flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-200 rounded-full text-xs md:text-sm font-medium">
                    <Mail size={16} className="text-amber-700" />
                    <span>zjyedushu@163.com</span>
                  </div>
                  <a href="https://github.com/Magnolia-jiayi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-200 rounded-full text-xs md:text-sm font-medium hover:border-black transition-all text-stone-800">
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a href="https://www.xiaohongshu.com/user/profile/5f094972000000000101daf3" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white border border-stone-200 rounded-full text-xs md:text-sm font-medium hover:border-red-500/30 transition-all text-red-500">
                    <img src="/小红书.svg" alt="小红书" width="16" height="16" />
                    <span>小红书</span>
                  </a>  
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 md:mt-16 flex items-center gap-4 text-stone-300">
            <div className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center animate-bounce"><ChevronDown className="w-3 h-3" /></div>
            <span className="text-[9px] font-bold tracking-[0.4em] uppercase">Scroll Down</span>
          </div>
        </section>

        {/* -------------------- 01. Education (教育背景 - 修改为时间轴模式) -------------------- */}
        <section id="education" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="01" title="Education" subtitle="专业No.1保研本校，婉拒上财硕博连读offer" />
          
          <div className="relative pl-8 md:pl-10 border-l border-stone-200 space-y-16">
            {/* 后端集成建议：这里的数组包含学术详情、绩点或奖项 */}
            {[{
              school: "上海大学（211）", 
              degree: "硕士研究生", 
              major: "管理科学与工程", 
              period: "2024.09 - 2027.03", 
              location: "上海",
              details: [
                "主修方向：大数据与商务人工智能、用户行为研究",
                "曾获荣誉：学业奖学金一等奖（2次，1/26）",
                "比赛获奖：大英赛A类三等奖"
              ]
            },
            {
              school: "上海大学（211）", 
              degree: "本科", 
              major: "信息管理与信息系统", 
              period: "2020.09 - 2024.07", 
              location: "上海",
              details: [
                "核心课程：运筹学、统计学、高级Python程序设计与算法、网页设计与Web编程、数据挖掘与商务智能",
                "曾获荣誉：上海市优秀毕业生、校优秀学生（3次）、校优秀班委、学业奖学金",
                "比赛获奖：美国大学生数学建模竞赛ICM-H奖、三创赛市级三等奖/校级一等奖"
              ]
            }
            ].map((item, i) => (
              <div key={i} className="relative group pt-2">
                {/* 时间轴小圆点 */}
                <div className="absolute -left-[37px] md:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#F9F6F2] border-2 border-stone-300 group-hover:border-amber-700 group-hover:bg-amber-700 transition-all duration-300 shadow-sm"></div>
                
                {/* 教育卡片容器 */}
                <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-[0_15px_40px_rgba(180,83,9,0.06)] transition-all duration-500">
                  <div className="p-8">
                    {/* 卡片头部：学校名 + 日期地点气泡 */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                      <h4 className="text-2xl md:text-3xl font-serif font-black text-[#1A1A1A] tracking-tight flex items-center gap-3">
                        <School className="w-6 h-6 text-stone-300 group-hover:text-amber-700 transition-colors" />
                        {item.school}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-50 border border-stone-100 rounded-full text-[10px] md:text-xs text-stone-500 font-medium">
                          <Calendar size={12} className="text-amber-700" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-50 border border-stone-100 rounded-full text-[10px] md:text-xs text-stone-500 font-medium">
                          <MapPin size={12} className="text-amber-700" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* 学位与专业：斜体加粗展现高级感 */}
                    <p className="text-amber-700 font-serif italic text-lg mb-6">
                      {item.degree} · {item.major}
                    </p>

                    {/* 详情列表 */}
                    <ul className="space-y-3">
                      {item.details.map((detail, idx) => {
                        const parts = detail.split('：');
                        const title = parts[0] + '：';
                        const content = parts.slice(1).join('：');
                        return (
                          <li key={idx} className="flex items-start gap-3 text-stone-500 text-sm md:text-base font-normal leading-relaxed" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
                            <div className="w-1 h-1 rounded-full bg-amber-700/40 mt-2.5 flex-shrink-0"></div>
                            <span>
                              <span className="font-semibold text-stone-700">{title}</span>
                              <span>{content}</span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- 02. Experience (实习) -------------------- */}
        <section id="internship" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="02" title="Experience" subtitle="实习经历" />
          <div className="relative pl-8 md:pl-10 border-l border-stone-200 space-y-16">
            {[
              {
                company: "好买财富Howbuy", role: "高端互联网产品运营部 - 产品实习生", period: "2025.07 - 2025.10", location: "上海",
                responsibilities: ["0-1产品规划：负责课程互动小程序，独立输出8个核心页面原型及涵盖埋点统计的完整PRD，并协同研发对齐方案；实现学员群渗透率58%，支撑课程期间1100万投资转化。", "应用AI提效：主动调研Coze，撰写Prompt建立AIGC生产SOP，单图制作耗时由4小时压缩至1小时。", "设计BI报表：负责客户资产配置统计需求落表，设计ETL数据处理逻辑，明确统计口径与核心字段计算规则，实现报表自动化更新，数据获取延迟由3天降至实时。","重构产品基线：逆向梳理4大核心模块并整合17+份文档，输出268页标准化基线库，降低团队沟通成本。"]
              },
              {
                company: "达必威数据信息有限公司", role: "咨询部-商业分析实习生", period: "2023.12 - 2024.02", location: "上海",
                responsibilities: ["市场量化分析：负责2个地产咨询项目的市场量化分析，利用Excel清洗并分析RCEP成员国10年期粮油贸易数据", "数据可视化：使用ThinkCell制作可视化图表", "报告撰写：独立撰写产业园招商策略报告核心章节"]
              }
            ].map((item, i) => (
              <div key={i} className="relative group pt-2">
                <div className="absolute -left-[37px] md:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#F9F6F2] border-2 border-stone-300 group-hover:border-amber-700 group-hover:bg-amber-700 transition-all duration-300 shadow-sm"></div>
                <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-500">
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                      <h4 className="text-2xl md:text-3xl font-serif font-black text-[#1A1A1A] tracking-tight">{item.company}</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-50 border border-stone-100 rounded-full text-[10px] md:text-xs text-stone-500"><Calendar size={12} className="text-amber-700" />{item.period}</span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-stone-50 border border-stone-100 rounded-full text-[10px] md:text-xs text-stone-500"><MapPin size={12} className="text-amber-700" />{item.location}</span>
                      </div>
                    </div>
                    <p className="text-amber-700 font-serif italic text-lg mb-8">{item.role}</p>
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-4 text-stone-800 font-bold text-sm uppercase tracking-wider"><Target size={16} className="text-amber-600" />核心职责</div>
                      <ul className="space-y-3 list-disc pl-5 marker:text-amber-600">{item.responsibilities.map((res, idx) => {
                        const colonIndex = res.indexOf('：');
                        const highlightNumbers = (text) => {
                          return text.replace(/(\d+\.?\d*)(万|%|天|小时|人|页|个)?/g, (match, num, unit) => {
                            if (num) {
                              return `<span class="text-amber-700 underline decoration-amber-700/50 font-medium">${match}</span>`;
                            }
                            return match;
                          });
                        };
                        if (colonIndex > 0) {
                          const title = res.substring(0, colonIndex + 1);
                          const content = highlightNumbers(res.substring(colonIndex + 1));
                          return (
                            <li key={idx} className="text-stone-500 text-sm md:text-base font-normal leading-relaxed" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
                              <span className="text-stone-700 font-semibold">{title}</span><span dangerouslySetInnerHTML={{ __html: content }} />
                            </li>
                          );
                        }
                        return (
                          <li key={idx} className="text-stone-500 text-sm md:text-base font-normal leading-relaxed" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
                            <span dangerouslySetInnerHTML={{ __html: highlightNumbers(res) }} />
                          </li>
                        );
                      })}</ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- 03. Projects (项目) -------------------- */}
        <section id="projects" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="03" title="Projects" subtitle="项目经历" />
          <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
            {
              [
                {
                  title: "自动化内容采集与提醒workflow", role: "产品经理", period: "2026.01 - 2026.02",
                  desc: "AI Prompt工程与自动化工作流开发项目。",
                  tags: ["workflow", "Coze","飞书"],
                  details: ["构建自动化内容收集与定时阅读系统，解决'收藏≠再看'的问题，实现内容的二次触达","设计采集→去重→状态管理→定时提醒闭环，基于 Coze + 飞书多维表 完成多工作流编排"]
                },
                {
                  title: "基于NLP的VR产品用户需求挖掘", role: "数据分析师", period: "2024.01 - 2024.05",
                  desc: "利用NLP技术分析VR产品用户评论数据，识别产品痛点并输出迭代方向建议。",
                  tags: ["NLP", "数据分析", "用户研究"],
                  details: ["爬取8700+条电商评论，通过Python完成数据清洗", "应用LDA主题模型聚类出7大核心维度", "结合Word2vec、TF-IDF和SO-PMI算法自建1300+词条的情感词典", "引入联合分析法与三维Kano模型排序功能优先级"]
                },
                {
                  title: "网站开发", role: "全栈开发", period: "2023.03 - 2026.02",
                  desc: "个人Profile网页和学生论坛网站开发项目。",
                  tags: ["Web开发", "前端", "后端"],
                  details: ["腾讯未来产品经理创造营：实现从创意到上线仅耗时2小时", "信管专业学生论坛：使用HTML、CSS、PHP和Bootstrap，编写约800行代码"]
                },
                {
                  title: "小红书个人账号运营", role: "内容运营", period: "2023.01 至今",
                  desc: "聚焦校园赛道的个人内容创作与账号运营。",
                  tags: ["内容运营", "社交媒体", "个人品牌"],
                  details: ["累计发布65篇原创内容", "实现粉丝量从0到850+的增长", "累计获赞与收藏2万", "最高单篇曝光达4万+，最高单篇获赞与收藏总数达4500+"]
                }
              ].map((proj, i) => (
                <div key={i} className="group bg-white border border-stone-200 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500 p-6 md:p-8 h-auto md:h-auto">
                  <div className="flex flex-col flex-1">
                    <div className="flex-1 overflow-auto">
                      <h4 className="text-xl md:text-2xl font-serif font-black text-[#1A1A1A] mb-2">{proj.title}</h4>
                      <p className="text-amber-700 font-serif mb-2 h-6 flex items-center">{proj.role}</p>
                      <div className="flex items-center gap-2 text-stone-400 font-mono text-[10px] h-5 mb-3 uppercase tracking-wider"><Clock size={12} className="text-amber-700/60" />{proj.period}</div>
                      <div className="flex flex-wrap gap-2 mb-3 h-8">{proj.tags.map(t => <span key={t} className="text-[10px] font-mono border border-amber-200 bg-amber-50 px-3 py-1 rounded-full text-amber-700 uppercase tracking-widest font-bold flex items-center h-6">{t}</span>)}</div>
                      <ul className="space-y-2 mb-3">{proj.details.map((d, idx) => <li key={idx} className="flex items-start gap-2 text-stone-600 text-sm font-light" style={{ fontFamily: 'Times New Roman, Times, serif' }}><CheckCircle2 size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />{d}</li>)}</ul>
                    </div>
                    <div className="pt-3 border-t border-stone-100">
                      <a href="#" className="flex items-center gap-2 text-amber-700 text-sm font-bold uppercase tracking-[0.2em] hover:text-amber-900 transition-colors group/link">查看详情<ArrowUpRight size={12} className="group-hover/link:translate-x-1 transition-transform" /></a>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        </section>

        {/* -------------------- 04. Skills -------------------- */}
        <section id="skills" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="04" title="Skills" subtitle="构建跨领域的知识图谱：从底层数据到顶层产品。" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Database className="w-5 h-5 text-amber-600" />,
                label: "数据",
                items: ["Python (基础)", "SQL (基础)", "Excel 高级函数", "数据可视化"]
              },
              {
                icon: <Cpu className="w-5 h-5 text-amber-600" />,
                label: "AI技术",
                items: ["Prompt Engineering", "AI工具应用", "大语言模型基础", "RAG 技术理解"]
              },
              {
                icon: <Layers className="w-5 h-5 text-amber-600" />,
                label: "产品",
                items: ["产品需求分析", "用户研究", "运营策略制定", "项目管理基础"]
              }
            ].map((skill, i) => (
              <div key={i} className="p-8 md:p-10 bg-white border border-stone-200 rounded-[2.5rem] hover:shadow-lg transition-all duration-500 group">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3.5 bg-amber-50 rounded-2xl">{skill.icon}</div>
                  <h4 className="text-xl md:text-2xl font-serif font-black text-[#1A1A1A] tracking-tight">{skill.label}</h4>
                </div>
                <ul className="space-y-4">{skill.items.map((item, idx) => <li key={idx} className="flex items-center gap-3 text-stone-500 text-sm md:text-base font-light italic leading-relaxed"><span className="w-1.5 h-1.5 rounded-full bg-amber-500/40"></span>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- 05. Thinking -------------------- */}
        <section id="blogs" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="05" title="Thinking" />
          <div className="space-y-4">
            {["AI 时代的产品设计思考", "如何利用 AI 提升产品运营效率"].map((blog, i) => (
              <div key={i} className="group flex justify-between items-center p-6 md:p-8 bg-white border border-stone-200 rounded-2xl hover:border-amber-700/20 transition-all cursor-pointer">
                <div className="flex items-center gap-6"><span className="text-stone-300 font-mono text-sm group-hover:text-amber-700 transition-colors">LOG_0{i+1}</span><h5 className="text-xl md:text-3xl font-serif font-black text-stone-700 group-hover:text-[#1A1A1A] transition-all italic tracking-tight">{blog}</h5></div>
                <ArrowUpRight className="text-stone-200 group-hover:text-amber-800 w-6 h-6 md:w-8 md:h-8 transition-all" />
              </div>
            ))}
          </div>
        </section>

        {/* -------------------- 06. Social -------------------- */}
        <section id="portfolio" className="mb-40 md:mb-48 scroll-mt-32">
          <SectionTitle number="06" title="Social" />
          <div className="group relative p-8 md:p-12 bg-white border border-stone-200 rounded-[3rem] hover:border-amber-700/20 transition-all duration-500 shadow-sm">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col lg:flex-row items-center gap-4 mb-6"><div className="p-3 bg-amber-50 rounded-2xl"><Instagram className="w-6 h-6 md:w-8 md:h-8 text-amber-600" /></div><div><h4 className="text-2xl md:text-3xl font-serif font-black text-[#1A1A1A] tracking-tight">小红书</h4><p className="text-stone-400 font-mono text-[9px] md:text-[10px] tracking-widest uppercase">内容创作与分享</p></div></div>
                <p className="text-base md:text-lg text-stone-500 italic leading-relaxed max-w-2xl">"分享产品和AI相关的内容，记录学习和成长的过程。"</p>
              </div>
              <div className="grid grid-cols-3 gap-4 md:gap-8 flex-shrink-0 w-full lg:w-auto pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-stone-100 lg:pl-12">
                <div className="text-center"><div className="text-3xl md:text-4xl font-serif font-black text-amber-700 tracking-tighter">1K+</div><div className="text-[9px] uppercase font-bold tracking-widest text-stone-400 mt-1">Fans</div></div>
                <div className="text-center"><div className="text-3xl md:text-4xl font-serif font-black text-[#1A1A1A] tracking-tighter">10+</div><div className="text-[9px] uppercase font-bold tracking-widest text-stone-400 mt-1">Posts</div></div>
                <div className="text-center"><div className="text-3xl md:text-4xl font-serif font-black text-[#1A1A1A] tracking-tighter">5+</div><div className="text-[9px] uppercase font-bold tracking-widest text-stone-400 mt-1">Collab</div></div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="py-32 md:py-40 border-t border-stone-200 bg-[#FDFBF9] px-8 md:px-16">
        <div className="max-w-5xl md:max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
          <div className="text-center md:text-left"><h3 className="text-4xl md:text-6xl font-serif font-black leading-none tracking-tighter text-[#1A1A1A] mb-10 uppercase">HELLO.</h3><div className="flex justify-center md:justify-start gap-4"><a href="#" className="p-4 rounded-full border border-stone-200 hover:border-amber-700/50 hover:text-amber-800 transition-all bg-white text-stone-500 shadow-sm"><Mail size={20} /></a><a href="#" className="p-4 rounded-full border border-stone-200 hover:border-amber-700/50 hover:text-amber-800 transition-all bg-white text-stone-500 shadow-sm"><Github size={20} /></a></div></div>
          <div className="space-y-8 text-center md:text-left"><p className="text-xl md:text-2xl font-serif italic text-stone-500 leading-relaxed max-w-md mx-auto md:mx-0">寻找 2025 届 AI 产品/运营方向的机会。<br />让我们一起留下一些温暖且有质感的事物。</p><div className="pt-12 md:pt-20"><span className="text-[9px] md:text-[10px] font-bold tracking-[0.5em] text-stone-300 uppercase">AESTHETIC_LOGIC · 2025 · ALL RIGHTS RESERVED</span></div></div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        html { scroll-behavior: smooth; }
        .reveal { animation: reveal-warm 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes reveal-warm { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #F9F6F2; }
        ::-webkit-scrollbar-thumb { background: #E5E1DA; border-radius: 10px; }
      `}} />
    </div>
  );
};

export default App;