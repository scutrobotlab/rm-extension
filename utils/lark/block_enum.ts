// 块的排版方式
export enum Align {
  LEFT = 1, // 居左排版
  CENTER = 2, // 居中排版
  RIGHT = 3, // 居右排版
}

// 块的类型
export enum BlockType {
  Page = 1, // 页面 Block
  Text = 2, // 文本 Block
  Heading1 = 3, // 标题 1 Block
  Heading2 = 4, // 标题 2 Block
  Heading3 = 5, // 标题 3 Block
  Heading4 = 6, // 标题 4 Block
  Heading5 = 7, // 标题 5 Block
  Heading6 = 8, // 标题 6 Block
  Heading7 = 9, // 标题 7 Block
  Heading8 = 10, // 标题 8 Block
  Heading9 = 11, // 标题 9 Block
  Bullet = 12, // 无序列表 Block
  Ordered = 13, // 有序列表 Block
  Code = 14, // 代码块 Block
  Quote = 15, // 引用 Block
  Todo = 17, // 待办事项 Block
  Bitable = 18, // 多维表格 Block
  Callout = 19, // 高亮块 Block
  ChatCard = 20, // 会话卡片 Block
  Diagram = 21, // 流程图 & UML Block
  Divider = 22, // 分割线 Block
  File = 23, // 文件 Block
  Grid = 24, // 分栏 Block
  GridColumn = 25, // 分栏列 Block
  Iframe = 26, // 内嵌 Block Block
  Image = 27, // 图片 Block
  Isv = 28, // 开放平台小组件 Block
  Mindnote = 29, // 思维笔记 Block
  Sheet = 30, // 云表格 Block
  Table = 31, // 表格 Block
  TableCell = 32, // 表格单元格 Block
  View = 33, // View Block
  QuoteContainer = 34, // 引用容器 Block
  Task = 35, // Task Block
  Okr = 36, // OKR Block
  OkrObjective = 37, // OKR Objective Block
  OkrKeyResult = 38, // OKR Key Result Block
  OkrProgress = 39, // OKR Progress Block
  AddOns = 40, // 新版文档小组件 Block
  JiraIssue = 41, // Jira 问题 Block
  WikiCatalog = 42, // Wiki 子页面列表 Block（旧版）
  Board = 43, // 画板 Block
  Agenda = 44, // 议程 Block
  AgendaItem = 45, // 议程项 Block
  AgendaItemTitle = 46, // 议程项标题 Block
  AgendaItemContent = 47, // 议程项内容 Block
  LinkPreview = 48, // 链接预览 Block
  SourceSynced = 49, // 源同步块
  ReferenceSynced = 50, // 引用同步块
  SubPageList = 51, // Wiki 子页面列表 Block（新版）
  AITemplate = 52, // AI 模板 Block
  Undefined = 999, // 未支持 Block
}

// 高亮块的背景色
export enum CalloutBackgroundColor {
  LightRedBackground = 1, // 浅红色
  LightOrangeBackground = 2, // 浅橙色
  LightYellowBackground = 3, // 浅黄色
  LightGreenBackground = 4, // 浅绿色
  LightBlueBackground = 5, // 浅蓝色
  LightPurpleBackground = 6, // 浅紫色
  PaleGrayBackground = 7, // 中灰色
  MediumRedBackground = 8, // 中红色
  MediumOrangeBackground = 9, // 中橙色
  MediumYellowBackground = 10, // 中黄色
  MediumGreenBackground = 11, // 中绿色
  MediumBlueBackground = 12, // 中蓝色
  MediumPurpleBackground = 13, // 中紫色
  GrayBackground = 14, // 灰色
  LightGrayBackground = 15, // 浅灰色
}

// 高亮块的边框色（色系与高亮块背景色色系一致）
export enum CalloutBorderColor {
  RedBorder = 1, // 红色
  OrangeBorder = 2, // 橙色
  YellowBorder = 3, // 黄色
  GreenBorder = 4, // 绿色
  BlueBorder = 5, // 蓝色
  PurpleBorder = 6, // 紫色
  GrayBorder = 7, // 灰色
}

// 代码块语言
export enum CodeLanguage {
  PlainText = 1,
  ABAP = 2,
  Ada = 3,
  Apache = 4,
  Apex = 5,
  Assembly = 6,
  Bash = 7,
  CSharp = 8,
  CPlusPlus = 9,
  C = 10,
  COBOL = 11,
  CSS = 12,
  CoffeeScript = 13,
  D = 14,
  Dart = 15,
  Delphi = 16,
  Django = 17,
  Dockerfile = 18,
  Erlang = 19,
  Fortran = 20,
  FoxPro = 21,
  Go = 22,
  Groovy = 23,
  HTML = 24,
  HTMLBars = 25,
  HTTP = 26,
  Haskell = 27,
  JSON = 28,
  Java = 29,
  JavaScript = 30,
  Julia = 31,
  Kotlin = 32,
  LateX = 33,
  Lisp = 34,
  Logo = 35,
  Lua = 36,
  MATLAB = 37,
  Makefile = 38,
  Markdown = 39,
  Nginx = 40,
  Objective = 41,
  OpenEdgeABL = 42,
  PHP = 43,
  Perl = 44,
  PostScript = 45,
  PowerShell = 46,
  Prolog = 47,
  ProtoBuf = 48,
  Python = 49,
  R = 50,
  RPG = 51,
  Ruby = 52,
  Rust = 53,
  SAS = 54,
  SCSS = 55,
  SQL = 56,
  Scala = 57,
  Scheme = 58,
  Scratch = 59,
  Shell = 60,
  Swift = 61,
  Thrift = 62,
  TypeScript = 63,
  VBScript = 64,
  Visual = 65,
  XML = 66,
  YAML = 67,
  CMake = 68,
  Diff = 69,
  Gherkin = 70,
  GraphQL = 71,
  OpenGLShadingLanguage = 72,
  Properties = 73,
  Solidity = 74,
  TOML = 75,
}

export const CodeLanguageValue = {
  [CodeLanguage.PlainText]: '',
  [CodeLanguage.ABAP]: 'language-abap',
  [CodeLanguage.Ada]: 'language-ada',
  [CodeLanguage.Apache]: 'language-apacheconf',
  [CodeLanguage.Apex]: 'language-apex',
  [CodeLanguage.Assembly]: 'language-asm6502',
  [CodeLanguage.Bash]: 'language-bash',
  [CodeLanguage.CSharp]: 'language-csharp',
  [CodeLanguage.CPlusPlus]: 'language-cpp',
  [CodeLanguage.C]: 'language-c',
  [CodeLanguage.COBOL]: 'language-cobol',
  [CodeLanguage.CSS]: 'language-css',
  [CodeLanguage.CoffeeScript]: 'language-coffeescript',
  [CodeLanguage.D]: 'language-d',
  [CodeLanguage.Dart]: 'language-dart',
  [CodeLanguage.Delphi]: 'language-pascal',
  [CodeLanguage.Django]: 'language-django',
  [CodeLanguage.Dockerfile]: 'language-dockerfile',
  [CodeLanguage.Erlang]: 'language-erlang',
  [CodeLanguage.Fortran]: 'language-fortran',
  [CodeLanguage.FoxPro]: 'language-foxpro',
  [CodeLanguage.Go]: 'language-go',
  [CodeLanguage.Groovy]: 'language-groovy',
  [CodeLanguage.HTML]: 'language-html',
  [CodeLanguage.HTMLBars]: 'language-handlebars',
  [CodeLanguage.HTTP]: 'language-http',
  [CodeLanguage.Haskell]: 'language-haskell',
  [CodeLanguage.JSON]: 'language-json',
  [CodeLanguage.Java]: 'language-java',
  [CodeLanguage.JavaScript]: 'language-javascript',
  [CodeLanguage.Julia]: 'language-julia',
  [CodeLanguage.Kotlin]: 'language-kotlin',
  [CodeLanguage.LateX]: 'language-latex',
  [CodeLanguage.Lisp]: 'language-lisp',
  [CodeLanguage.Logo]: 'language-logo',
  [CodeLanguage.Lua]: 'language-lua',
  [CodeLanguage.MATLAB]: 'language-matlab',
  [CodeLanguage.Makefile]: 'language-makefile',
  [CodeLanguage.Markdown]: 'language-markdown',
  [CodeLanguage.Nginx]: 'language-nginx',
  [CodeLanguage.Objective]: 'language-objectivec',
  [CodeLanguage.OpenEdgeABL]: 'language-abl',
  [CodeLanguage.PHP]: 'language-php',
  [CodeLanguage.Perl]: 'language-perl',
  [CodeLanguage.PostScript]: 'language-postscript',
  [CodeLanguage.PowerShell]: 'language-powershell',
  [CodeLanguage.Prolog]: 'language-prolog',
  [CodeLanguage.ProtoBuf]: 'language-protobuf',
  [CodeLanguage.Python]: 'language-python',
  [CodeLanguage.R]: 'language-r',
  [CodeLanguage.RPG]: 'language-rpg',
  [CodeLanguage.Ruby]: 'language-ruby',
  [CodeLanguage.Rust]: 'language-rust',
  [CodeLanguage.SAS]: 'language-sas',
  [CodeLanguage.SCSS]: 'language-scss',
  [CodeLanguage.SQL]: 'language-sql',
  [CodeLanguage.Scala]: 'language-scala',
  [CodeLanguage.Scheme]: 'language-scheme',
  [CodeLanguage.Scratch]: 'language-scratch',
  [CodeLanguage.Shell]: 'language-shell-session',
  [CodeLanguage.Swift]: 'language-swift',
  [CodeLanguage.Thrift]: 'language-thrift',
  [CodeLanguage.TypeScript]: 'language-typescript',
  [CodeLanguage.VBScript]: 'language-vbscript',
  [CodeLanguage.Visual]: 'language-visual-basic',
  [CodeLanguage.XML]: 'language-markup',
  [CodeLanguage.YAML]: 'language-yaml',
  [CodeLanguage.CMake]: 'language-cmake',
  [CodeLanguage.Diff]: 'language-diff',
  [CodeLanguage.Gherkin]: 'language-gherkin',
  [CodeLanguage.GraphQL]: 'language-graphql',
  [CodeLanguage.OpenGLShadingLanguage]: 'language-glsl',
  [CodeLanguage.Properties]: 'language-properties',
  [CodeLanguage.Solidity]: 'language-solidity',
  [CodeLanguage.TOML]: 'language-toml',
}

// 绘图类型
export enum DiagramType {
  FlowChart = 1, // 流程图
  UML = 2, // UML 图
}

// 字体背景色
export enum FontBackgroundColor {
  LightRed = 1, // 浅红色
  LightOrange = 2, // 浅橙色
  LightYellow = 3, // 浅黄色
  LightGreen = 4, // 浅绿色
  LightBlue = 5, // 浅蓝色
  LightPurple = 6, // 浅紫色
  PaleGray = 7, // 中灰色
  Red = 8, // 红色
  Orange = 9, // 橙色
  Yellow = 10, // 黄色
  Green = 11, // 绿色
  Blue = 12, // 蓝色
  Purple = 13, // 紫色
  Gray = 14, // 灰色
  LightGray = 15, // 浅灰色
}

// 字体背景色对应的十六进制颜色值
export const FontBackgroundColorHex = {
  [FontBackgroundColor.LightRed]: 'rgb(251, 191, 189)',
  [FontBackgroundColor.LightOrange]: 'rgb(255, 221, 182)',
  [FontBackgroundColor.LightYellow]: 'rgb(255, 248, 151)',
  [FontBackgroundColor.LightGreen]: 'rgb(198, 240, 193)',
  [FontBackgroundColor.LightBlue]: 'rgb(206, 220, 254)',
  [FontBackgroundColor.LightPurple]: 'rgb(220, 201, 252)',
  [FontBackgroundColor.PaleGray]: 'rgb(225, 225, 225)',
  [FontBackgroundColor.Red]: 'rgb(239, 68, 68)',
  [FontBackgroundColor.Orange]: 'rgb(249, 115, 22)',
  [FontBackgroundColor.Yellow]: 'rgb(234, 179, 8)',
  [FontBackgroundColor.Green]: 'rgb(34, 197, 94)',
  [FontBackgroundColor.Blue]: 'rgb(59, 130, 246)',
  [FontBackgroundColor.Purple]: 'rgb(168, 85, 247)',
  [FontBackgroundColor.Gray]: 'rgb(107, 114, 128)',
  [FontBackgroundColor.LightGray]: 'rgb(209, 213, 219)',
}

// 字体色
export enum FontColor {
  Red = 1, // 红色
  Orange = 2, // 橙色
  Yellow = 3, // 黄色
  Green = 4, // 绿色
  Blue = 5, // 蓝色
  Purple = 6, // 紫色
  Gray = 7, // 灰色
}

// 字体色对应的十六进制颜色值
export const FontColorHex = {
  [FontColor.Red]: 'rgb(239, 68, 68)',
  [FontColor.Orange]: 'rgb(249, 115, 22)',
  [FontColor.Yellow]: 'rgb(234, 179, 8)',
  [FontColor.Green]: 'rgb(34, 197, 94)',
  [FontColor.Blue]: 'rgb(59, 130, 246)',
  [FontColor.Purple]: 'rgb(168, 85, 247)',
  [FontColor.Gray]: 'rgb(107, 114, 128)',
}

// 内嵌 Block 支持的类型
export enum IframeComponentType {
  Bilibili = 1, // 哔哩哔哩
  XiguaVideo = 2, // 西瓜视频
  Youku = 3, // 优酷
  Airtable = 4, // Airtable
  BaiduMap = 5, // 百度地图
  Amap = 6, // 高德地图
  Undefined1 = 7, // Undefined
  Figma = 8, // Figma
  MockingBot = 9, // 墨刀
  Canva = 10, // Canva
  CodePen = 11, // CodePen
  FeishuForm = 12, // 飞书问卷
  Jinshuju = 13, // 金数据
  Undefined2 = 14, // Undefined
  Undefined3 = 15, // Undefined
}

// Mention 云文档类型
export enum MentionObjType {
  Doc = 1, // 云文档
  Sheet = 3, // 云表格
  Bitable = 8, // 多维表格
  MindNote = 11, // 思维笔记
  File = 12, // 文件
  Slide = 15, // 幻灯片
  Wiki = 16, // 知识库
  Docx = 22, // 文档X
}

// View Block 的视图类型
export enum ViewType {
  CardView = 1, // 卡片视图，独占一行的一种视图，在 Card 上可有一些简单交互
  PreviewView = 2, // 预览视图，在当前页面直接预览插入的 Block 内容，而不需要打开新的页面
  InlineView = 3, // 内联视图
}