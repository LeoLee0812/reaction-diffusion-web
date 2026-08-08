# 反应扩散实验室 · reaction-diffusion-web

[![站点](https://img.shields.io/website?url=https%3A%2F%2Frd.leolee0812.site&style=flat-square&label=rd.leolee0812.site)](https://rd.leolee0812.site)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](#许可)

在浏览器里实时跑 **Gray-Scott 反应扩散模型**：拖两个滑块，看同一条公式长出珊瑚纹、迷宫纹、指纹、细胞分裂纹。

线上地址 👉 **<https://rd.leolee0812.site>**

## 这站在解决什么

原项目 [keijiro/RDSystem](https://github.com/keijiro/RDSystem) 是 Unity 工程，**必须装 Unity 编辑器、打开工程、点运行**，才能看到花纹演化。
本站把同一个模型用 WebGL2 重写，点开链接就在动。

## 能干什么

- **首屏就是一块正在自己长花纹的画布**，60fps 实时演化。
- **feed / kill 两个滑块**实时调参，花纹种类当场整个变掉。
- **参数地图**：画出分界曲线 `k = √F/2 − F` 与实测活带，九组预设标在图上，点任意位置直接跳过去。
- **鼠标／手指在画布上涂抹**注入扰动，花纹从涂抹处长出来（按住 Shift 或右键为擦除）。
- **九组预设**，每组都在本站实际跑过并截图确认过形态。
- **保存为图片**，四边环绕相接，存下来能无缝平铺当壁纸。
- 五套配色、演化速度与笔刷大小可调、空格暂停。

## 一个值得记下来的实测结论

理论上「均匀定态存在」的条件是 `k ≤ √F/2 − F`。但**能长出花纹 ≠ 在这条曲线下方**：

| 位置 | 实测结果 |
|---|---|
| 曲线下方较深处（F=0.020, k=0.045） | 糊成均匀一片，没有花纹 |
| 紧贴曲线下侧（−0.004 以内） | 铺满型花纹：迷宫、指纹、蠕虫、珊瑚 |
| 紧贴曲线上侧（+0.006 以内） | 孤子型花纹：斑点阵列、孔洞、U-Skate |
| 曲线上方更远处（F=0.030, k=0.066） | 几秒内归于空白 |

九组预设全部落在 **−0.004 ~ +0.006** 之间——整个花纹世界挤在这条曲线上下不到 0.01 的一条缝里。

另外，网上流传的参数表里「波纹 F=0.014, k=0.045」「移动斑点 F=0.014, k=0.054」在本站这套系数下跑出来是全黑。
**参数表必须配着具体的 `D_A / D_B / Δt / 拉普拉斯算子` 一起给才有意义。**

完整推导与参数手册见站内 [/guide/](https://rd.leolee0812.site/guide/)。

## 技术要点

- **双缓冲浮点纹理**：两张 `RGBA32F`（不支持则退 `RGBA16F`）来回读写，R 存 A 浓度、G 存 B 浓度，一次 draw call = 一步迭代。
- **手写双线性插值**：`RGBA32F` 做 `LINEAR` 采样依赖 `OES_texture_float_linear`，缺了它纹理会变成不完整、采样恒返回 0（整块画布死黑）。所以显示阶段一律 `NEAREST` 取四邻自己插值，与扩展彻底解耦。
- **9 点拉普拉斯算子**：直角 0.2 / 对角 0.05 / 中心 −1，各向异性远小于 5 点算子。
- **网格**长边 512（窄屏 384），短边按画布比例取，保证格子是正方形；纹理 wrap 为 `REPEAT`。
- 零框架依赖：单文件 Astro 页面 + 原生 JS + 内联样式。

## 本地开发

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 产出 dist/
```

部署：push 到 `main` 由 GitHub Actions 自动发到 Cloudflare Workers。

## 署名与出处

- **原项目**：[keijiro/RDSystem](https://github.com/keijiro/RDSystem) —— 作者 Keijiro Takahashi，
  以 **Unlicense**（公共领域）释出。法律上不要求署名，本站首页、海报末页与本文照样署名。
- **A. M. Turing (1952)**, *The Chemical Basis of Morphogenesis*, Phil. Trans. R. Soc. B 237(641), 37–72.
- **P. Gray & S. K. Scott (1983, 1984)**, Chemical Engineering Science —— 本模型的化学原型。
- **J. E. Pearson (1993)**, *Complex Patterns in a Simple System*, Science 261(5118), 189–192 ——
  F–k 参数平面上的图案分类。

Gray-Scott 模型本身是公开的成熟算法，不存在版权归属。

## 许可

本站代码 MIT。

---

「AI 知识开放计划」第 18 期 —— 把必须 clone 才能跑的东西，变成点开就能玩的链接。
