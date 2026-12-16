# TsukuyomiUI · Style.css 使用文档

> 原子化纯 CSS 工具类库。无需构建工具，引入即用，类名短小、语义清晰，适合快速搭建界面原型与轻量页面。

---

## 目录

- [快速开始](#快速开始)
- [主题系统 theme](#主题系统-theme)
- [设计令牌（CSS 变量）](#设计令牌css-变量)
- [基础 Reset](#基础-reset)
- [组件类](#组件类)
- [布局工具](#布局工具)
- [工具类总览](#工具类总览)
- [颜色工具类](#颜色工具类)
- [质感与效果](#质感与效果)
- [响应式设计](#响应式设计)
- [无障碍](#无障碍)
- [完整类名速查表](#完整类名速查表)
- [使用示例](#使用示例)

---

## 快速开始

在 HTML 中引入样式文件：

```html
<link rel="stylesheet" href="Style.css" />
```

随后通过组合工具类构建界面：

```html
<button class="btn bg-luv sd-luv">按钮</button>
```

---

## 主题系统 theme

TsukuyomiUI 使用 HTML 属性 `theme="xxx"` 驱动整页主题，无需修改任何类名。只需在 `<body>` 或任意容器上加 `theme` 属性，该容器及其子元素的背景色、文字色、以及裸类 `.bg` / `.bd` / `.sd` 会自动跟随主题变化。

### 主题命名规则

每个色名有三档变体：

| 前缀 | 含义 | 示例 |
|------|------|------|
| 无（裸色名） | 主色背景，高对比文字 | `theme="luv"` → 红底白字 |
| `l`（light） | 浅色变体，深色文字 | `theme="lluv"` → 浅红底深红字 |
| `d`（dark） | 深色变体，浅色文字 | `theme="dluv"` → 深红底浅红字 |

### 8 色 × 3 档 = 24 种主题

| 色名 | 主色（裸） | 浅色（l） | 深色（d） | 色值参考 |
|------|-----------|----------|----------|---------|
| `ycy` | `ycy` | `lycy` | `dycy` | 灰色 gray |
| `def` | `def` | `ldef` | `ddef` | 黑色 black |
| `luv` | `luv` | `lluv` | `dluv` | 红色 #ff4444 |
| `kgy` | `kgy` | `lkgy` | `dkgy` | 金色 gold |
| `irh` | `irh` | `lirh` | `dirh` | 天蓝 deepskyblue |
| `skr` | `skr` | `lskr` | `dskr` | 樱花粉 #ff8ba7 |
| `stn` | `stn` | `lstn` | `dstn` | 深绿 darkgreen |
| `byz` | `byz` | `lbyz` | `dbyz` | 紫色 #8a4fff |

### 使用方式

```html
<!-- 整页红底白字 -->
<body theme="luv">
  <div class="pan bg sd">这个 .bg 会跟随主题渲染成主色</div>
</body>

<!-- 容器级别浅色主题 -->
<div theme="lskr">
  <div class="card bg bd">卡片背景自动为浅粉</div>
</div>
```

### 裸类跟随主题

在 `theme` 容器内，以下裸类会自动渲染为当前主题的对应色：

| 裸类 | 作用 | 颜色来源 |
|------|------|---------|
| `.bg` | 背景色 | `--bg`（主/浅/深本色） |
| `.bd` | 边框 | `--fg` 色 3px 实线 |
| `.sd` | 阴影 | `rgba(0,0,0,0.35)` 通用阴影 |

> 如果需要固定颜色，使用带色名的类如 `.bg-luv`、`.bd-irh` 等，这些不受主题影响。

---

## 设计令牌（CSS 变量）

所有颜色与尺寸都通过 `:root` 中的 CSS 变量定义，可在自定义样式里覆盖以实现品牌定制。

### 语义化主色（三档）

**基础色：**

| 变量 | 色值 | 含义 |
|------|------|------|
| `--ycy` | `gray` | 灰 |
| `--def` | `black` | 黑/默认 |
| `--luv` | `#ff4444` | 红/主色 |
| `--kgy` | `gold` | 金/警告 |
| `--irh` | `deepskyblue` | 天蓝/信息 |
| `--skr` | `#ff8ba7` | 樱花粉 |
| `--stn` | `darkgreen` | 绿/成功 |
| `--byz` | `#8a4fff` | 紫 |

**浅色（l）：**

| 变量 | 色值 |
|------|------|
| `--lycy` | `#d3d3d3` |
| `--ldef` | `#5a5a5a` |
| `--lluv` | `#ff8a8a` |
| `--lkgy` | `#ffe680` |
| `--lirh` | `#87cefa` |
| `--lskr` | `#ffe4ec` |
| `--lstn` | `#66b27a` |
| `--lbyz` | `#b892ff` |

**深色（d）：**

| 变量 | 色值 |
|------|------|
| `--dycy` | `#3a3a3a` |
| `--ddef` | `#000000` |
| `--dluv` | `#8b1a1a` |
| `--dkgy` | `#b8860b` |
| `--dirh` | `#1e5a80` |
| `--dskr` | `#6b2f47` |
| `--dstn` | `#1f5c3d` |
| `--dbyz` | `#4b2a8a` |

**樱花粉三档：**

| 变量 | 色值 | 用途 |
|------|------|------|
| `--skr-1` | `#ffe4ec` | 最浅（背景） |
| `--skr-2` | `#ff8ba7` | 中（默认主色） |
| `--skr-3` | `#d63384` | 最深（强调） |

### 硬色

| 变量 | 色值 |
|------|------|
| `--white` | `#ffffff` |
| `--black` | `#000000` |

### 半透明 / 毛玻璃

| 变量 | 默认值 | 用途 |
|------|--------|------|
| `--glass` | `rgba(255,255,255,0.8)` | 高不透明度白 |
| `--fg-bg` | `rgba(255,255,255,0.2)` | 毛玻璃背景 |
| `--tp-bg` | `rgba(255,255,255,0.5)` | 半透明背景 |
| `--angle` | `white` | 高亮阴影/边框色 |

### 尺寸 / 圆角 / 过渡

| 变量 | 默认值 | 用途 |
|------|--------|------|
| `--radius` | `20px` | 通用圆角 |
| `--radius-pill` | `90px` | 胶囊形圆角 |
| `--border-width` | `3px` | 统一边框宽度 |
| `--shadow-blur` | `8px` | 阴影/毛玻璃模糊半径 |
| `--transition` | `0.2s ease` | 统一过渡时长 |
| `--pad` | `12px` | 通用内边距 |
| `--gap` | `12px` | 通用间距 |

### 主题内部变量（由 `theme` 属性自动设置）

| 变量 | 含义 |
|------|------|
| `--bg` | 当前主题背景色（裸类 `.bg` 使用） |
| `--fg` | 当前主题前景/文字色（裸类 `.bd`/`.sd`/文字使用） |

### 局部变量（可通过内联 `style` 覆盖）

组件支持通过 CSS 变量在元素级别自定义尺寸和间距：

| 变量 | 适用组件 | 默认值 | 用途 |
|------|---------|--------|------|
| `--w` | `.btn` `.btnc` `.inp` `.card` `.pan` `.nav-fix` `.nav-side` | 组件各自默认 | 宽度 |
| `--h` | 同上 | 组件各自默认 | 高度 |
| `--pad` | `.btn` `.inp` `.card` `.pan` `.nav-fix` `.nav-side` | `12~20px` | 内边距 |
| `--min-h` | `.pan` | `120px` | 最小高度 |
| `--mt`/`--mr`/`--mb`/`--ml` | `.pan` | `0` | 流式外边距 |
| `--top`/`--right`/`--bottom`/`--left` | `.pan-fix` `.pan-abs` `.nav-fix` `.nav-side` | `auto` | 定位偏移 |
| `--max-w` | `.nav-fix` | `calc(100% - 32px)` | 最大宽度 |
| `--min` | `.g-cauto` | `200px` | 自适应网格最小列宽 |

> **自定义示例**
>
> ```css
> :root {
>   --luv: #2f88ff;     /* 把主色改成蓝色 */
>   --radius: 12px;     /* 减小圆角 */
>   --shadow-blur: 16px; /* 更强的阴影 */
> }
> ```

---

## 基础 Reset

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background-color: var(--bg); color: var(--fg); }
button, input, select, textarea { border: 0; background: transparent; color: inherit; font: inherit; outline: none; }
button { cursor: pointer; }
```

- 全局 `border-box`，padding/border 不撑破尺寸。
- 移除 body 默认外边距，表单元素继承字体/颜色。
- 铺满视口辅助类：`.full { min-height: 100vh; }`

---

## 组件类

### `.btn` 按钮

| 特性 | 值 |
|------|-----|
| 默认尺寸 | `min-height: 40px`，`min-width: 120px`，`padding: 0 18px` |
| 圆角 | `var(--radius)` (20px) |
| 不透明度 | 0.85（hover→1，disabled→0.4） |

交互态：
- `:hover` → 完全不透明
- `:active` → `scale(0.96)` 按压反馈
- `:focus-visible` → 2px `--irh` 蓝色描边 + `outline-offset: 2px`
- `:disabled` → `opacity: 0.4`、`not-allowed` 光标、无缩放

尺寸变体：

| 类 | 高度 | 最小宽度 | 内边距 |
|----|------|---------|--------|
| `.btn-sm` | 32px | 88px | 0 12px |
| `.btn-lg` | 48px | 160px | 0 24px |

自定义单个按钮尺寸：

```html
<button class="btn bg-luv" style="--w:200px;--h:50px;">宽按钮</button>
```

### `.btnc` 圆形按钮

- 默认 `40px × 40px`，`border-radius: 50%`
- hover → opacity 1，active → scale(0.94)
- 支持 `--w`/`--h` 自定义尺寸

```html
<button class="btnc bg-irh t-white">+</button>
```

### `.inp` 输入框

- 默认 `min-height: 40px`，`min-width: 200px`，`padding: 0 14px`
- `3px solid currentColor` 边框，圆角 `--radius`
- `:focus` → 2px `--irh` 蓝色发光阴影

尺寸变体：

| 类 | 高度 | 最小宽度 | 内边距 |
|----|------|---------|--------|
| `.inp-sm` | 32px | 88px | 0 12px |
| `.inp-lg` | 48px | — | 0 24px |

### `.card` 卡片

- 圆角 `--radius`，内边距 `--pad`（默认 16px）
- 背景色跟随 `--bg`（主题），文字色跟随 `--fg`
- 支持 `--w`/`--h` 自定义尺寸

```html
<div class="card bg sd" style="--w:320px;">卡片内容</div>
```

### `.pan` 面板（通用块级容器）

面板是比 `.card` 更通用的容器，支持流式和定位两种模式。

**流式布局（默认）：** 占满父容器宽度，支持 CSS 变量控制外边距。

```html
<div class="pan bg bd"></div>
<div class="pan bg" style="--mt:20px;--ml:30px;">上边距20px 左边距30px</div>
```

**固定定位 `.pan-fix`：** 相对视口悬浮。

```html
<div class="pan pan-fix bg tp" style="--top:20px;--right:20px;--w:240px;">
  右上角悬浮面板
</div>
```

**绝对定位 `.pan-abs`：** 相对最近的定位祖先定位。

```html
<div class="p-rel">
  <div class="pan pan-abs bg" style="--top:0;--left:0;--w:200px;">
    左上角定位面板
  </div>
</div>
```

可覆盖变量：

| 分类 | 变量 |
|------|------|
| 尺寸 | `--w` `--h` `--min-h` `--pad` `--radius` |
| 外边距（流式） | `--mt` `--mr` `--mb` `--ml` |
| 定位（pan-fix/pan-abs） | `--top` `--right` `--bottom` `--left` |

### `.nav-fix` 悬浮导航栏

流体云风格，默认居中悬浮在顶部。

| 特性 | 默认值 |
|------|--------|
| 定位 | `position: fixed`，水平居中 |
| 距顶 | `top: 16px` |
| 高度 | `56px` |
| 内边距 | `0 20px` |
| 圆角 | `var(--radius-pill)` (90px) |
| 最大宽度 | `calc(100% - 32px)` |
| z-index | 100 |

变体：

| 类 | 效果 |
|----|------|
| `.nav-fix.nav-top` | 满宽顶部贴边（无圆角，左对齐） |
| `.nav-fix.nav-bottom` | 底部悬浮胶囊 |

> 注意：`.nav-fix` 本身不设背景/阴影，需配合 `.bg`/`.fg`/`.tp`/`.sd` 等工具类使用。

```html
<!-- 顶部悬浮胶囊 -->
<nav class="nav-fix bg fg sd">导航内容</nav>

<!-- 满宽顶栏 -->
<nav class="nav-fix nav-top bg-def t-white">满宽顶栏</nav>

<!-- 底部悬浮 -->
<nav class="nav-fix nav-bottom bg fg sd">底部导航</nav>
```

### `.nav-side` 侧边导航

左侧垂直居中的悬浮胶囊，竖向排列。

| 特性 | 默认值 |
|------|--------|
| 定位 | `position: fixed`，垂直居中 |
| 距左 | `left: 16px` |
| 宽度 | `60px` |
| 内边距 | `12px` |
| 圆角 | `var(--radius-pill)` |
| z-index | 100 |

变体：

| 类 | 效果 |
|----|------|
| `.nav-side.nav-right` | 右侧悬浮 |
| `.nav-side.nav-full` | 贴边全高（无圆角，占满视口高度） |

```html
<!-- 左侧悬浮 -->
<aside class="nav-side bg fg sd">
  <button class="btnc bg-luv t-white">🏠</button>
  <button class="btnc bg-irh t-white">⚙</button>
</aside>

<!-- 右侧悬浮 -->
<aside class="nav-side nav-right bg fg sd">...</aside>
```

---

## 布局工具

### 显示模式

| 类 | 效果 |
|----|------|
| `.d-none` | `display: none` |
| `.d-block` | `display: block` |
| `.d-inline` | `display: inline` |
| `.d-ib` | `display: inline-block` |
| `.d-flex` / `.f` | `display: flex` |
| `.d-if` | `display: inline-flex` |
| `.d-grid` / `.g` | `display: grid` |
| `.d-ig` | `display: inline-grid` |

### Flex 工具

**方向：**

| 类 | 效果 |
|----|------|
| `.f-row` | `flex-direction: row`（默认） |
| `.f-col` | `flex-direction: column` |
| `.f-rr` | `flex-direction: row-reverse` |
| `.f-cr` | `flex-direction: column-reverse` |
| `.f-wrap` | `flex-wrap: wrap` |
| `.f-nowrap` | `flex-wrap: nowrap` |

**主轴对齐（justify-content）：**

| 类 | 效果 |
|----|------|
| `.f-js` | `flex-start` |
| `.f-jc` | `center` |
| `.f-je` | `flex-end` |
| `.f-jb` | `space-between` |
| `.f-ja` | `space-around` |
| `.f-jv` | `space-evenly` |

**交叉轴对齐（align-items）：**

| 类 | 效果 |
|----|------|
| `.f-as` | `flex-start` |
| `.f-ac` | `center` |
| `.f-ae` | `flex-end` |
| `.f-astr` | `stretch` |
| `.f-ab` | `baseline` |

**快捷组合：**

| 类 | 效果 |
|----|------|
| `.f-tc` | 水平+垂直居中（`justify-content: center; align-items: center`） |

**Flex 子项：**

| 类 | 效果 |
|----|------|
| `.f-1` | `flex: 1 1 0`（等分剩余空间） |
| `.f-auto` | `flex: 1 1 auto` |
| `.f-none` | `flex: none` |
| `.f-grow` | `flex-grow: 1` |
| `.f-shrink` | `flex-shrink: 1` |
| `.f-noshrink` | `flex-shrink: 0` |

**间距 gap：**

| 类 | 值 |
|----|-----|
| `.f-g0` | 0 |
| `.f-g4` | 4px |
| `.f-g8` | 8px |
| `.f-g12` | 12px |
| `.f-g16` | 16px |
| `.f-g20` | 20px |
| `.f-g24` | 24px |
| `.f-g32` | 32px |
| `.f-g48` | 48px |

### Grid 工具

**列数模板：**

| 类 | 效果 |
|----|------|
| `.g-c2` | `repeat(2, 1fr)` |
| `.g-c3` | `repeat(3, 1fr)` |
| `.g-c4` | `repeat(4, 1fr)` |
| `.g-c5` | `repeat(5, 1fr)` |
| `.g-c6` | `repeat(6, 1fr)` |
| `.g-cauto` | `repeat(auto-fill, minmax(var(--min, 200px), 1fr))` 自适应列 |

**行数模板：**

| 类 | 效果 |
|----|------|
| `.g-r2` | `repeat(2, 1fr)` |
| `.g-r3` | `repeat(3, 1fr)` |
| `.g-r4` | `repeat(4, 1fr)` |

**对齐：**

| 类 | 效果 |
|----|------|
| `.g-tc` | `place-items: center` |
| `.g-jc` | `justify-items: center` |
| `.g-ac` | `align-items: center` |

### 定位 Position

| 类 | 效果 |
|----|------|
| `.p-rel` | `position: relative` |
| `.p-abs` | `position: absolute` |
| `.p-fix` | `position: fixed` |
| `.p-stk` | `position: sticky; top: 0` |
| `.p-stc` | `position: static` |
| `.p-0` | `top:0;left:0;right:0;bottom:0` |
| `.p-t0` / `.p-l0` / `.p-r0` / `.p-b0` | 对应边归零 |
| `.p-center` | 绝对定位居中（`top:50%;left:50%;translate(-50%,-50%)`） |

**z-index：**

| 类 | 值 |
|----|-----|
| `.z-1` | 1 |
| `.z-10` | 10 |
| `.z-50` | 50 |
| `.z-99` | 99 |
| `.z-100` | 100 |
| `.z-max` | 9999 |

---

## 工具类总览

### 尺寸 Sizing

| 类 | 效果 |
|----|------|
| `.w-full` | `width: 100%` |
| `.w-half` | `width: 50%` |
| `.w-auto` | `width: auto` |
| `.w-fit` | `width: fit-content` |
| `.w-screen` | `width: 100vw` |
| `.h-full` | `height: 100%` |
| `.h-half` | `height: 50%` |
| `.h-auto` | `height: auto` |
| `.h-fit` | `height: fit-content` |
| `.h-screen` | `height: 100vh` |
| `.min-h-screen` | `min-height: 100vh` |
| `.max-w-sm` | `max-width: 480px` |
| `.max-w-md` | `max-width: 720px` |
| `.max-w-lg` | `max-width: 1024px` |
| `.max-w-xl` | `max-width: 1280px` |

### 间距 Spacing

**margin：**

| 类 | 值 |
|----|-----|
| `.m-0` / `.m-4` / `.m-8` / `.m-12` / `.m-16` / `.m-24` / `.m-32` | 对应 px |
| `.m-auto` | `margin: auto` |
| `.mx-auto` | 水平居中 |
| `.my-auto` | 垂直 auto |
| `.mt-0` / `.mt-8` / `.mt-16` / `.mt-24` | margin-top |
| `.mb-0` / `.mb-8` / `.mb-16` / `.mb-24` | margin-bottom |
| `.ml-0` / `.ml-8` / `.ml-16` / `.ml-auto` | margin-left |
| `.mr-0` / `.mr-8` / `.mr-16` / `.mr-auto` | margin-right |

**padding：**

| 类 | 值 |
|----|-----|
| `.p-p0` / `.p-p4` / `.p-p8` / `.p-p12` / `.p-p16` / `.p-p24` / `.p-p32` | 对应 px |
| `.pt-8` / `.pt-16` | padding-top |
| `.pb-8` / `.pb-16` | padding-bottom |
| `.pl-8` / `.pl-16` | padding-left |
| `.pr-8` / `.pr-16` | padding-right |

**父子间距（写在父元素上，作用于直接子元素）：**

| 类 | 效果 |
|----|------|
| `.cp-0` ~ `.cp-32` | 给所有直接子元素加 padding（4/8/12/16/24/32px） |
| `.cpt-8`/`.cpt-16` | 子元素 padding-top |
| `.cpb-8`/`.cpb-16` | 子元素 padding-bottom |
| `.cpl-8`/`.cpl-16` | 子元素 padding-left |
| `.cpr-8`/`.cpr-16` | 子元素 padding-right |
| `.cm-0` ~ `.cm-16` | 给所有直接子元素加 margin（0/4/8/12/16px） |

### 文本 Text

| 类 | 效果 |
|----|------|
| `.tx-l` / `.tx-c` / `.tx-r` / `.tx-j` | 对齐：左/中/右/两端 |
| `.tx-up` / `.tx-low` / `.tx-cap` | 大小写：大写/小写/首字母大写 |
| `.tx-b` / `.tx-n` / `.tx-i` | 粗体/正常/斜体 |
| `.tx-u` / `.tx-s` / `.tx-none` | 下划线/删除线/无装饰 |
| `.tx-nowrap` / `.tx-pre` | 不换行/保留空白 |
| `.tx-brk` | 强制换行（word-break + overflow-wrap） |
| `.tx-ell` | 溢出省略号（需配合宽度限制） |
| `.fs-xs` 12px / `.fs-sm` 14px / `.fs-md` 16px / `.fs-lg` 20px / `.fs-xl` 24px / `.fs-2xl` 32px / `.fs-3xl` 48px | 字号 |

### 圆角 Radius

| 类 | 值 |
|----|-----|
| `.r-0` | 0 |
| `.r-sm` | 8px |
| `.r-md` | `var(--radius)` 20px |
| `.r-lg` | 28px |
| `.r-pill` | `var(--radius-pill)` 90px |
| `.r-full` | 9999px |
| `.r-circle` | 50% |

### 溢出 Overflow

| 类 | 效果 |
|----|------|
| `.ov-h` | `overflow: hidden` |
| `.ov-a` | `overflow: auto` |
| `.ov-s` | `overflow: scroll` |
| `.ov-v` | `overflow: visible` |
| `.ov-x-a` / `.ov-y-a` | 单方向 auto |
| `.ov-x-h` / `.ov-y-h` | 单方向 hidden |

### 交互 Cursor / Pointer Events

| 类 | 效果 |
|----|------|
| `.cur-p` | `cursor: pointer` |
| `.cur-d` | `cursor: default` |
| `.cur-na` | `cursor: not-allowed` |
| `.cur-m` | `cursor: move` |
| `.cur-t` | `cursor: text` |
| `.no-select` | 禁止文字选中 |
| `.pe-none` | `pointer-events: none` |
| `.pe-auto` | `pointer-events: auto` |

### 可见性与透明度

| 类 | 效果 |
|----|------|
| `.hidden` | `visibility: hidden` |
| `.visible` | `visibility: visible` |
| `.op-0` / `.op-25` / `.op-50` / `.op-75` / `.op-100` | opacity 对应值 |

### 变换 Transform

| 类 | 效果 |
|----|------|
| `.rotate-45` / `.rotate-90` / `.rotate-180` | 旋转 |
| `.flip-x` / `.flip-y` | 水平/垂直翻转 |
| `.scale-90` / `.scale-110` | 缩放 |

### 毛玻璃模糊

| 类 | blur 值 |
|----|---------|
| `.blur-sm` | 4px |
| `.blur` | 10px |
| `.blur-lg` | 20px |

---

## 颜色工具类

命名规则：`前缀-色名`。前缀决定 CSS 属性，色名对应设计令牌变量。

### 前缀说明

| 前缀 | CSS 属性 |
|------|---------|
| `t-` | `color`（文字色） |
| `bg-` | `background-color`（背景色） |
| `bd-` | `border: var(--border-width) solid <color>`（边框） |
| `sd-` | `box-shadow: 0 0 var(--shadow-blur) <color>`（发光阴影） |

### 色名一览（8色×3档 + 特殊色）

| 档位 | ycy(灰) | def(黑) | luv(红) | kgy(金) | irh(蓝) | skr(粉) | stn(绿) | byz(紫) |
|------|---------|---------|---------|---------|---------|---------|---------|---------|
| 主色 | ycy | def | luv | kgy | irh | skr | stn | byz |
| 浅 l | lycy | ldef | lluv | lkgy | lirh | lskr | lstn | lbyz |
| 深 d | dycy | ddef | dluv | dkgy | dirh | dskr | dstn | dbyz |

使用示例：
- `.t-luv` — 红色文字
- `.bg-irh` — 天蓝背景
- `.bd-stn` — 绿色边框
- `.sd-kgy` — 金色发光阴影
- `.bg-lskr` — 浅樱花粉背景
- `.t-dirh` — 深蓝色文字

### 特殊色

| 类 | 效果 |
|----|------|
| `.bg-white` / `.t-white` / `.bd-white` / `.sd-white` | 白色 |
| `.bg-black` / `.t-black` / `.bd-black` / `.sd-black` | 黑色 |
| `.bg-glass` / `.bd-glass` / `.sd-glass` | `--glass` 半透明白 |
| `.bg-fg` | `--fg-bg` 毛玻璃背景 |
| `.bg-tp` | `--tp-bg` 半透明背景 |
| `.bd-angle` / `.sd-angle` | `--angle` 高亮边框/阴影 |

---

## 质感与效果

| 类 | 效果 |
|----|------|
| `.fg` | 毛玻璃质感：`backdrop-filter: blur(8px)` + 白色渐变高光 + 1px 半透明白边 + 深色投影 |
| `.tp` | 半透明：`backdrop-filter: blur(8px)` + `background-color: var(--tp-bg)` |
| `.blur` / `.blur-sm` / `.blur-lg` | 毛玻璃背景模糊（4px/10px/20px） |

> 所有 backdrop-filter 均包含 `-webkit-` 前缀，兼容 Safari。

---

## 响应式设计

TsukuyomiUI 采用**移动优先（mobile-first）**的响应式策略。无前缀的类在所有尺寸生效（作为移动端基线）；带断点前缀的类仅在屏幕宽度达到对应断点及以上时生效，在更小屏幕上自动失效。

### 断点一览

| 前缀 | 媒体查询 | 典型设备 |
|------|---------|---------|
| （无前缀） | 所有尺寸（≥0px） | 手机竖屏（基线） |
| `sm:` | `@media (min-width: 576px)` | 手机横屏 / 小平板 |
| `md:` | `@media (min-width: 768px)` | 平板 |
| `lg:` | `@media (min-width: 992px)` | 笔记本 |
| `xl:` | `@media (min-width: 1200px)` | 桌面 |
| `2xl:` | `@media (min-width: 1400px)` | 大屏显示器 |

> **语法注意**：在 HTML 类名中直接使用冒号（如 `md:d-flex`），CSS 中冒号被转义为 `\:`，浏览器会自动处理，无需额外配置。

### 每个断点覆盖的工具类

| 工具类类别 | sm (≥576) | md (≥768) | lg (≥992) | xl (≥1200) | 2xl (≥1400) |
|-----------|-----------|-----------|-----------|------------|-------------|
| 显示模式 (d-*) | ✅ d-none/block/inline/ib/flex/if/grid | ✅ 同左 | ✅ d-none/block/flex/grid | ✅ d-none/block/flex/grid | ✅ d-none/block/flex/grid |
| Flex 方向/对齐 | ✅ f-col/row/wrap/tc/jb | ✅ f-col/row/wrap/tc/jb/jc/ac | ✅ f-col/row/tc/jb/jc | — | — |
| Grid 列数 | ✅ g-c2/c3/c4 | ✅ g-c2/c3/c4/c5 | ✅ g-c2/c3/c4/c5/c6 | ✅ g-c3/c4/c5/c6 | ✅ g-c4/c5/c6 |
| 宽度 (w-*) | ✅ w-full/half/auto | ✅ w-full/half/auto/fit | ✅ w-full/half/auto | — | — |
| 最大宽度 (max-w-*) | — | ✅ max-w-sm/md/lg | ✅ max-w-md/lg/xl | ✅ max-w-lg/xl | ✅ max-w-xl |
| 文本对齐 (tx-*) | ✅ tx-l/c/r | ✅ tx-l/c/r | — | — | — |
| 字号 (fs-*) | ✅ fs-sm/md/lg/xl | ✅ fs-sm/md/lg/xl/2xl | ✅ fs-lg/xl/2xl/3xl | ✅ fs-2xl/3xl | ✅ fs-3xl |
| margin/padding | — | ✅ mx-auto/m-16/m-24/p-p16/p-p24 | ✅ p-p24/p-p32 | — | — |

### 使用方法

响应式类的核心思路是：**先写移动端样式（无前缀），再用断点前缀逐层加样式**。

#### 示例 1：响应式布局切换

移动端纵向堆叠，平板以上横向排列：

```html
<div class="f f-col md:f-row f-g12">
  <div class="card bg">A</div>
  <div class="card bg">B</div>
  <div class="card bg">C</div>
</div>
```

#### 示例 2：响应式网格列数

手机 1 列 → 小屏 2 列 → 平板 3 列 → 笔记本 4 列 → 桌面 6 列：

```html
<div class="g sm:g-c2 md:g-c3 lg:g-c4 xl:g-c6 f-g16">
  <div class="card bg">1</div>
  <div class="card bg">2</div>
  <div class="card bg">3</div>
  <div class="card bg">4</div>
  <div class="card bg">5</div>
  <div class="card bg">6</div>
</div>
```

#### 示例 3：响应式导航

移动端隐藏文字、桌面显示：

```html
<!-- 手机上是底部胶囊，平板以上恢复顶部悬浮胶囊 -->
<nav class="nav-fix nav-bottom md:nav-fix bg fg sd">
  <button class="btnc bg-luv">🏠</button>
  <span class="hide-mobile md:d-block">首页</span>
  <button class="btnc bg-irh">⚙</button>
  <span class="hide-mobile md:d-block">设置</span>
</nav>
```

#### 示例 4：响应式显示/隐藏

| 需求 | 实现 |
|------|------|
| 移动端隐藏，平板以上显示 | `class="d-none md:d-block"` |
| 移动端显示，平板以上隐藏 | `class="hide-desktop"` 或 `class="md:d-none"` |
| 仅移动端显示 | `class="hide-desktop"` |
| 仅桌面显示 | `class="hide-mobile"` |

#### 示例 5：响应式字号

手机上小字，大屏上大字：

```html
<h1 class="fs-lg md:fs-2xl lg:fs-3xl">响应式标题</h1>
<p class="fs-sm md:fs-md">正文内容</p>
```

#### 示例 6：响应式宽度与居中

手机满宽，平板居中限宽：

```html
<div class="w-full md:w-half md:mx-auto md:max-w-md">
  居中内容
</div>
```

### 移动端自动微调（无需额外类名）

在屏幕宽度小于 768px 时，以下组件会自动收紧尺寸，无需手动加响应式类：

| 组件 | 移动端调整 |
|------|-----------|
| `.nav-fix` | 距顶 8px（默认16px），高度 48px（默认56px），内边距收紧，gap 减小到 8px |
| `.nav-side` | 距边 8px（默认16px），宽度 48px（默认60px），padding/gap 收紧到 8px |
| `.pan` | 内边距收紧到 12px |
| `.btn` | 最小宽度 88px（默认120px），内边距收紧 |
| `.inp` | 最小宽度 140px（默认200px），内边距收紧 |

### 大屏专用辅助类

| 类 | 效果 |
|----|------|
| `.hide-mobile` | 仅在 < 768px 时 `display: none`（移动端隐藏） |
| `.hide-desktop` | 仅在 ≥ 768px 时 `display: none`（桌面隐藏） |
| `.hide-print` | 打印时隐藏 |

### 打印样式

`@media print` 下自动处理：
- `.nav-fix`、`.nav-side`、`.hide-print` 隐藏
- body 背景变白、文字变黑
- `.bg`、`.fg`、`.tp` 背景透明、去除阴影

### 响应式设计小结

1. **移动优先**：无前缀类是手机样式，带前缀类向上叠加。
2. **渐进增强**：每个断点增加更多布局可能性（更多列、更大字号、更宽间距）。
3. **自动微调**：导航、面板、按钮、输入框在小屏下自动收紧，无需手写媒体查询。
4. **显隐控制**：`.hide-mobile` / `.hide-desktop` 快速控制元素在不同设备的可见性。
5. **组合使用**：可以在同一个元素上叠加多个断点前缀，实现精确的断点控制。

---

## 无障碍

### prefers-reduced-motion

系统开启"减少动画"偏好时，所有过渡和动画自动禁用：

```css
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        transition: none !important;
        animation: none !important;
    }
}
```

### 焦点可见

- `.btn:focus-visible` 使用 2px 天蓝描边 + 2px 偏移，键盘导航时清晰可见。
- `.inp:focus` 使用 2px 天蓝发光阴影，输入焦点明确。

### 禁用态

- `.btn:disabled` 和 `.btn[disabled]` 自动降透明度到 0.4、禁用光标、取消按压缩放。

### 建议

- 始终为 `<button>` 元素使用 `class="btn"`（而非 `<div>` 模拟按钮），以获得原生键盘/屏幕阅读器支持。
- 使用 `.tx-ell` 截断文本时，建议搭配 `title` 属性提供完整文本。
- 导航区域建议使用语义标签 `<nav>`、`<aside>`、`<header>`、`<main>`、`<footer>`。

---

## 完整类名速查表

### 组件

| 类别 | 类名 |
|------|------|
| 基础 | `.full` |
| 按钮 | `.btn` `.btn-sm` `.btn-lg` `.btnc` |
| 输入 | `.inp` `.inp-sm` `.inp-lg` |
| 卡片/面板 | `.card` `.pan` `.pan-fix` `.pan-abs` |
| 导航 | `.nav-fix` `.nav-fix.nav-top` `.nav-fix.nav-bottom` `.nav-side` `.nav-side.nav-right` `.nav-side.nav-full` |
| 跟随主题 | `.bg` `.bd` `.sd` |

### 布局

| 类别 | 类名 |
|------|------|
| 显示 | `.d-none` `.d-block` `.d-inline` `.d-ib` `.d-flex` `.d-if` `.d-grid` `.d-ig` |
| Flex | `.f` `.f-col` `.f-row` `.f-rr` `.f-cr` `.f-wrap` `.f-nowrap` `.f-tc` `.f-jc` `.f-js` `.f-je` `.f-jb` `.f-ja` `.f-jv` `.f-ac` `.f-as` `.f-ae` `.f-astr` `.f-ab` `.f-1` `.f-auto` `.f-none` `.f-grow` `.f-shrink` `.f-noshrink` `.f-g0` `.f-g4` `.f-g8` `.f-g12` `.f-g16` `.f-g20` `.f-g24` `.f-g32` `.f-g48` |
| Grid | `.g` `.g-c2` `.g-c3` `.g-c4` `.g-c5` `.g-c6` `.g-cauto` `.g-r2` `.g-r3` `.g-r4` `.g-tc` `.g-jc` `.g-ac` |
| 定位 | `.p-rel` `.p-abs` `.p-fix` `.p-stk` `.p-stc` `.p-0` `.p-t0` `.p-l0` `.p-r0` `.p-b0` `.p-center` `.z-1` `.z-10` `.z-50` `.z-99` `.z-100` `.z-max` |
| 尺寸 | `.w-full` `.w-half` `.w-auto` `.w-fit` `.w-screen` `.h-full` `.h-half` `.h-auto` `.h-fit` `.h-screen` `.min-h-screen` `.max-w-sm` `.max-w-md` `.max-w-lg` `.max-w-xl` |

### 间距

| 类别 | 类名 |
|------|------|
| margin | `.m-0/4/8/12/16/24/32` `.m-auto` `.mx-auto` `.my-auto` `.mt-0/8/16/24` `.mb-0/8/16/24` `.ml-0/8/16/auto` `.mr-0/8/16/auto` |
| padding | `.p-p0/4/8/12/16/24/32` `.pt-8/16` `.pb-8/16` `.pl-8/16` `.pr-8/16` |
| 子元素间距 | `.cp-0/4/8/12/16/24/32` `.cpt-8/16` `.cpb-8/16` `.cpl-8/16` `.cpr-8/16` `.cm-0/4/8/12/16` |

### 文本

| 类别 | 类名 |
|------|------|
| 对齐 | `.tx-l` `.tx-c` `.tx-r` `.tx-j` |
| 装饰 | `.tx-up` `.tx-low` `.tx-cap` `.tx-b` `.tx-n` `.tx-i` `.tx-u` `.tx-s` `.tx-none` |
| 换行 | `.tx-nowrap` `.tx-pre` `.tx-brk` `.tx-ell` |
| 字号 | `.fs-xs` `.fs-sm` `.fs-md` `.fs-lg` `.fs-xl` `.fs-2xl` `.fs-3xl` |

### 颜色

| 类别 | 类名 |
|------|------|
| 文字色 t-* | `.t-ycy/def/luv/kgy/irh/skr/stn/byz` `.t-lycy/ldef/lluv/lkgy/lirh/lskr/lstn/lbyz` `.t-dycy/ddef/dluv/dkgy/dirh/dskr/dstn/dbyz` `.t-white` `.t-black` |
| 背景色 bg-* | 同上三色档 + `.bg-white` `.bg-black` `.bg-glass` `.bg-fg` `.bg-tp` |
| 边框 bd-* | 同上三色档 + `.bd-white` `.bd-black` `.bd-glass` `.bd-angle` |
| 阴影 sd-* | 同上三色档 + `.sd-white` `.sd-black` `.sd-glass` `.sd-angle` |

### 视觉效果

| 类别 | 类名 |
|------|------|
| 圆角 | `.r-0` `.r-sm` `.r-md` `.r-lg` `.r-pill` `.r-full` `.r-circle` |
| 溢出 | `.ov-h` `.ov-a` `.ov-s` `.ov-v` `.ov-x-a` `.ov-y-a` `.ov-x-h` `.ov-y-h` |
| 交互 | `.cur-p` `.cur-d` `.cur-na` `.cur-m` `.cur-t` `.no-select` `.pe-none` `.pe-auto` |
| 可见性 | `.hidden` `.visible` `.op-0/25/50/75/100` |
| 变换 | `.rotate-45/90/180` `.flip-x` `.flip-y` `.scale-90` `.scale-110` |
| 质感 | `.fg` `.tp` `.blur` `.blur-sm` `.blur-lg` |

### 响应式（各断点前缀）

| 前缀 | 可用类 |
|------|--------|
| `sm:` (≥576px) | `d-none/block/inline/ib/flex/if/grid` `f-col/row/wrap/tc/jb` `g-c2/c3/c4` `w-full/half/auto` `tx-l/c/r` `fs-sm/md/lg/xl` |
| `md:` (≥768px) | 以上 + `d-*` 全套 + `f-jc/ac` `g-c5` `w-fit` `max-w-sm/md/lg` `fs-2xl` `mx-auto` `m-16/24` `p-p16/24` |
| `lg:` (≥992px) | `d-none/block/flex/grid` `f-col/row/tc/jb/jc` `g-c2~c6` `w-full/half/auto` `max-w-md/lg/xl` `fs-lg/xl/2xl/3xl` `p-p24/32` |
| `xl:` (≥1200px) | `d-none/block/flex/grid` `g-c3~c6` `max-w-lg/xl` `fs-2xl/3xl` |
| `2xl:` (≥1400px) | `d-none/block/flex/grid` `g-c4~c6` `max-w-xl` `fs-3xl` |

### 响应式辅助

| 类 | 效果 |
|----|------|
| `.hide-mobile` | < 768px 隐藏 |
| `.hide-desktop` | ≥ 768px 隐藏 |
| `.hide-print` | 打印时隐藏 |

---

## 使用示例

### 整页主题 + 顶部悬浮导航

```html
<body theme="skr">
  <nav class="nav-fix fg sd f f-tc f-g12">
    <span class="fs-lg tx-b">TsukuyomiUI</span>
    <button class="btnc bg-white t-skr">🏠</button>
    <button class="btnc bg-white t-skr">⚙</button>
  </nav>
  <main class="full f f-tc f-col f-g24" style="padding-top:96px;">
    <h1 class="fs-2xl md:fs-3xl">欢迎使用</h1>
    <button class="btn btn-lg bg sd">开始</button>
  </main>
</body>
```

### 响应式卡片网格

手机1列 → 平板2列 → 桌面3列 → 大屏4列：

```html
<div class="g sm:g-c2 md:g-c3 lg:g-c4 f-g16 p-p16 md:p-p24">
  <div class="card bg fg sd f f-col f-g8">
    <h3 class="fs-lg tx-b">标题 1</h3>
    <p>卡片描述文字</p>
    <button class="btn bg-luv t-white">操作</button>
  </div>
  <div class="card bg fg sd f f-col f-g8">
    <h3 class="fs-lg tx-b">标题 2</h3>
    <p>卡片描述文字</p>
    <button class="btn bg-stn t-white">操作</button>
  </div>
  <div class="card bg fg sd f f-col f-g8">
    <h3 class="fs-lg tx-b">标题 3</h3>
    <p>卡片描述文字</p>
    <button class="btn bg-irh t-white">操作</button>
  </div>
  <div class="card bg fg sd f f-col f-g8">
    <h3 class="fs-lg tx-b">标题 4</h3>
    <p>卡片描述文字</p>
    <button class="btn bg-kgy t-black">操作</button>
  </div>
</div>
```

### 登录表单（居中面板）

```html
<div class="full f f-tc p-p16" theme="def">
  <div class="card fg sd" style="--w:360px;--pad:32px;">
    <h2 class="fs-xl tx-c tx-b mb-16">登录</h2>
    <div class="f f-col f-g12">
      <input class="inp" placeholder="用户名" />
      <input class="inp" type="password" placeholder="密码" />
      <button class="btn btn-lg bg-luv t-white sd-luv w-full">登录</button>
    </div>
  </div>
</div>
```

### 底部导航栏（移动端友好）

```html
<nav class="nav-fix nav-bottom md:nav-fix fg sd f f-tc f-g12">
  <button class="btnc bg-luv t-white">🏠</button>
  <span class="hide-mobile md:d-none">首页</span>
  <button class="btnc bg-irh t-white">🔍</button>
  <button class="btnc bg-stn t-white">👤</button>
</nav>
```

### 固定定位浮动操作按钮

```html
<button class="btnc pan-fix bg-luv t-white sd-luv"
        style="--bottom:24px;--right:24px;--w:56px;--h:56px;">
  <span class="fs-2xl">+</span>
</button>
```

### 自适应网格（自动填充列）

```html
<div class="g g-cauto f-g16" style="--min:180px;">
  <div class="card bg-lskr t-dskr">A</div>
  <div class="card bg-lskr t-dskr">B</div>
  <div class="card bg-lskr t-dskr">C</div>
  <div class="card bg-lskr t-dskr">D</div>
  <!-- 自动根据容器宽度排列 -->
</div>
```

### 状态提示文字

```html
<p class="t-luv fs-md">操作失败，请重试</p>
<p class="t-stn fs-md">保存成功</p>
<p class="t-kgy fs-md">请注意输入格式</p>
<p class="t-irh fs-md">这是一条提示信息</p>
<p class="t-byz fs-md">紫色主题提示</p>
```

---

## 设计说明

- **短类名 + 语义变量**：类名保持 2–5 字符以便快速书写，语义信息集中在 CSS 变量（如 `--luv`/`--irh`）上，改主题只需覆盖变量。
- **组合优先**：组件类只处理形状/尺寸/交互，颜色、阴影、边框全部由独立工具类叠加，方便自由搭配。
- **属性驱动主题**：`theme="xxx"` HTML 属性一键切换整页/容器主题，裸类 `.bg`/`.bd`/`.sd` 自动跟随。
- **移动优先响应式**：无前缀类为移动端基线，带断点前缀类（`sm:`/`md:`/`lg:`/`xl:`/`2xl:`）向上叠加增强，核心组件在小屏下自动收紧。
- **可局部覆写**：组件尺寸（`--w`/`--h`/`--pad`）、间距、定位均支持通过内联 `style` 单独调节，无需新增类。
- **无障碍友好**：内置 `prefers-reduced-motion` 支持、键盘焦点样式、禁用态反馈，遵循 WAI-ARIA 最佳实践。
