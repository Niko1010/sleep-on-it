<p align="center"><img src="assets/nap.png" alt="人类在睡觉，AI 在干活" width="670"></p>

<h1 align="center">AI 时代睡大觉理论 · Sleep on It</h1>

<p align="center"><b>我睡了一觉，AI 变强了。四舍五入，我也变强了。</b></p>
<p align="center"><a href="https://niko1010.github.io/sleep-on-it/"><b>在线试用</b></a> · <a href="docs/theory.md">理论原文</a> · <a href="docs/experiment.md">复现实验</a> · <a href="https://github.com/Niko1010/sleep-on-it/issues/new?template=experiment.md">提交反例</a> · <a href="README.en.md">English</a></p>

> 我说，不如睡大觉，等 AI 来养我。<br>
> AI 说，它暂时还养不起我。<br>
> 我说，那先把今晚还给我。

## 三种睡法

<p align="center"><img src="assets/rewrite.gif" width="560" alt="动图：熬夜组干了一年，进度到 90%。第 365 天新模型发布，进度归零重来，和睡大觉组在第 366 天同时交付。审稿人问，为什么熬夜组不用新模型？作者回复，用了，它建议重写。"></p>
<p align="center"><sub>思想实验，没有数据，也没有审稿人。标题和 p = zzZ 致敬 <a href="https://github.com/seefun/sleep-is-all-you-need">Sleep Is All You Need</a>。</sub></p>

### 第一种，睡大觉

你熬了三个通宵，终于教会 AI 干成一件事。<br>
我睡了三个好觉，模型更新了，一句话就干成了。

**咱俩到底谁的效率更高？**

### 第二种，翻个身

你花了两天优化提示词，研究上下文，调整参数。<br>
我换了个模型，解决了。

**有时候不用睡觉，翻个身就行。**

### 第三种，睡过头了

你决定等下一代模型。三个月后，它终于能解决这个问题了。<br>
客户也找到别人了。

**技术上睡赢了，经济上睡亏了。**

以上是假设，用来讲道理。这个项目想认真算算这笔账：哪些活值得今晚干，哪些可以先睡一觉？

等待要花钱，花的是交付期限和错过的机会。**如果有人在等，或者失败后来不及补救，先交活。**

## 先拿今晚试试

**[点这里直接玩](https://niko1010.github.io/sleep-on-it/)**，不用安装、注册，也不用 API 密钥。

想离线用，就点 **Code → Download ZIP**，解压后双击 [index.html](index.html)。

只用回答一个问题：**这事最晚什么时候要？**

| 你点 | 它说 |
| --- | --- |
| 明天就要 | 别睡了，干活 |
| 一个月内 | 先睡两周。到时候还不行，就自己干 |
| 不急 | 先睡三个月。中间出了新模型，就起来试一次 |

日期会自动填好。想让日历到时候叫你，就点“记下这次实验”。两周和三个月都是经验值，别当真。

要是睡亏了，欢迎[提交反例](https://github.com/Niko1010/sleep-on-it/issues/new?template=experiment.md)，点开就有模板，照着填就行。

<details>
<summary>数据存在哪？</summary>

页面不连接模型，也不上传你的输入。记录只存在当前浏览器里。直接打开本地文件时，浏览器可能会限制存储。换设备、清理浏览数据或移动文件前，先到“实验记录”里点“导出 Markdown”。

网页不会自动提醒你。保存实验后，在“实验记录”里点“下载日历”，再把文件导入自己的日历。日历文件里没有任务详情。

如果装了 Python 3，也可以在项目目录里运行这条命令，然后用浏览器打开 `http://127.0.0.1:8000`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

</details>

## 一场可能睡亏的觉

嫌上面太糙？点“我想细算”，可以自己估时间和把握。

假设你今晚要整理一批访谈录音，按老办法得花 120 分钟。看了眼日历，离交稿还早。要不，过几天再让 AI 试一次？

你估摸着，它有 75% 的把握能做成。成了，你花 20 分钟检查和修改就能收工。没成，白忙 20 分钟，还得从头做。

过几天再打开文件，光是想起上次弄到哪儿了，就得花 10 分钟。成不成，这笔都得算。

| 结局 | 总成本（等值分钟） | 相对现在做 |
| --- | ---: | ---: |
| 成了 | 20 + 10 = 30 | 省 90 分钟 |
| 没成 | 20 + 120 + 10 = 150 | 多花 30 分钟 |
| 按上述概率加权 | 60 | 预期省 60 分钟 |

平均下来能省 60 分钟，但每四次大约有一次会睡亏。把握超过 25%，才值得等。

把滑块从 25% 挪到 26%，就能看到建议翻过来。25% 正好打平，26% 才开始省时间。至于那 75%，是你估的，AI 没答应下周就升级。

想知道哪些事不该等？点网页上的“理论原文”就能读。

## 睡觉榜：这件事，睡了多久才等到？

| 任务 | 状态 | 睡了多久 | 叫醒它的模型 |
| --- | --- | --- | --- |
| ARC-AGI 图形推理 | 睡醒了 | 5 年 1 个月 | o3 |
| MATH 数学竞赛题 | 睡醒了 | 3 年 6 个月 | o1 |
| HumanEval 编程题 | 睡醒了 | 2 年 10 个月 | GPT-4o |
| MMLU 综合知识 | 睡醒了 | 2 年 6 个月 | GPT-4 |
| BIG-Bench-Hard | 睡醒了 | 1 年 8 个月 | Claude 3.5 Sonnet |
| 本项目的会议纪要题 | 待复测 | — | — |

前五条的时间来自 [Killed by LLM](https://r0bk.github.io/killedbyllm/)，从题目发布算到它难不住最强模型为止。考题被攻克，不等于你的活也能交给 AI。

## 睡大觉理论的民间实践

以下均为朋友口述，匿名收录，没做对照实验。毕竟大家都在睡觉。

### 躺平派：大部分问题，等着等着就没了

> **“技术层面，睡大觉是真解决技术问题。”**
>
> “我遇到的大部分问题，都被新的模型解决了🥹”
>
> —— 一位睡醒的开源开发者

### 等版本：22G 睡成了 3G

向量数据库内存占用巨大，后来用 6.3 astra 解决了，**内存从 22G 降到 3G**。更早还有个 CPU 占用过高的问题，之前一直没找到原因，最后是 6.1 找出来的。

> “都有可能是因为模型性能提升才各自解决的。”

**判定：疑似睡赢。**

### 翻个身：换个模型就好了

写论文时，想让 GPT 根据整理好的数据谱图，写出能直接放进文章的句子，怎么调整都达不到想要的效果。后来换了 Gemini 3.0。

> “写文章太丝滑了。”

**判定：睡赢，但主要靠翻身。**

### 睡亏的：虚位以待

目前三战三胜，非常可疑。最想收到一个让理论失效的案例，比如你等了两个月，模型没更新，自己还忘了半个项目。[来推翻我们](https://github.com/Niko1010/sleep-on-it/issues/new?template=experiment.md)，不用写真实姓名和公司。

## 给 AI 出一道题

这道[复测题](lab/meeting.js)里，一项任务换了负责人，一项取消了，还有一项在等预算审批。再看一眼截止日期，已经跨年了。

打开“模型复测”，点“试一份错答”，就能看到网页怎么核对 JSON 格式、顺序、负责人和日期。判题全在本机完成。

想考考自己的模型？点“复制完整题目”，把题发给它，再把回答原样贴回来，点“检查回答”。换模型时开个新会话，别把上次的答案带过去。

你也可以[出一道有明确答案的新题](CONTRIBUTING.md)。

## 创业之前，先睡一觉？

假设你花了六个月，投了一百万，做出一款 AI 产品。上线那天，大模型也更新了。你的产品成了它的免费功能。

动手之前，先问自己三个问题：

1. 明天模型强十倍，我的产品还值钱吗？
2. 模型便宜九成，客户还需要我吗？
3. 我的优势，有多少只是因为模型暂时还不够聪明？

模型变强，会吃掉一部分技术优势，也会让你交付得更便宜。它送不来的，是你手里的数据、真实场景、客户关系和渠道。这些得趁醒着的时候攒，睡觉的时候用户可能就被别人接走了。

这是思想实验，不是投资建议。

**有些人睡一觉，省了一个通宵。有些人睡一觉，省了一家公司。**

## 参考文献及其他睡眠研究机构

研究睡觉的不止我们。以下项目与本项目没有合作关系，两篇稿件没看到同行评审的说明。

| 项目 | 研究什么 | 怎么研究 |
| --- | --- | --- |
| [Sleep Is All You Need](https://github.com/seefun/sleep-is-all-you-need) | 最晚几点起床才不亏 | 数学证明 |
| [Sleep Is All You Need?](https://www.alphaxiv.org/abs/2612.sleep-is-all-you-need) | 努力还有没有用。结论是判断力可能还得自己练 | 整理已有研究和数据 |
| [Sleep is all you need: the option value of rest](https://www.alphaxiv.org/abs/2612.sleep-is-all-you-need-option-value) | 等多久最划算 | 模拟，没有真人数据 |
| [Killed by LLM](https://r0bk.github.io/killedbyllm/) | 哪些考题已经难不住大模型 | 整理公开成绩 |
| [SatBench](https://github.com/emollick/satbench) | AI 考题多久会被刷满 | 统计 173 个基准测试 |
| [Can AI Do My Job](https://guglielmo.io/can-ai) | AI 能不能做办公室的活 | 实测，材料是虚构的 |
| [Try That LLM](https://trythatllm.com/) | 出了新模型，自动重跑你的提示词 | 在线工具 |
| [model-bench-kit](https://github.com/danyuchn/model-bench-kit) | 用你自己的工作记录给新模型出考卷 | 本机工具 |

## 想用命令行？

装好 Node.js 18 或更高版本就能跑，不用装别的依赖。

```sh
node nap.js demo
node nap.js decide lab/plan.json
node nap.js review lab/plan.json 140 10
node nap.js prompt
node nap.js check lab/pass.json
node --test
```

`lab/pass.json` 和 `lab/fail.json` 是手写的对错样本，用来检查判题器。给模型出题时，只发 `node nap.js prompt` 打印的题目。

要检查模型的原始回答，先建一个 `private` 目录，把回答存为 `private/answer.json`，再运行 `node nap.js check private/answer.json`。也可以用管道传入回答，把文件名换成 `-`。

## Star 折线图

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Niko1010/sleep-on-it/star-chart/stars-dark.svg">
    <img src="https://raw.githubusercontent.com/Niko1010/sleep-on-it/star-chart/stars-light.svg" width="640" alt="Star 数量随时间变化的折线图">
  </picture>
</p>

[MIT 许可](LICENSE) · 代码、文字和配图都在项目里。封面由 AI 绘制。

**本项目没有连续打卡。漏掉一天，我们倾向于认为你用对了。**
