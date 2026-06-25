# Artist Vault

Artist Vault 是面向艺术从业者与 AI 协作者的本地优先创作记忆系统，兼容 Obsidian。

它不为艺术打分。它帮助创作者保存来源，把参照与当前 brief 联系起来，把 AI 的艺术方向保留为可反驳的假设，并把人的回应留在作品过程里。

## 开始使用

```bash
git clone https://github.com/zgleric-collab/artist-vault.git
cd artist-vault
npm test
npm run vault:init -- "$HOME/Documents/My Artist Vault"
npm run vault:lint -- --vault "$HOME/Documents/My Artist Vault"
```

随后用 Obsidian 打开新目录。Markdown 文件是真实来源；Bases 和 Canvas 只是派生视图，不需要云端账户、插件或向量数据库。

## 创作循环

```text
来源 -> 作品 -> 参照 -> 方向 -> 实践 -> 反思
```

- `Source`：来源、版权和原始资料。
- `Artwork`：有出处的作品事实与可见观察。
- `Reference`：某个关系为何值得带进当前项目。
- `Direction`：AI 提出或暂缓提出的创作立场。
- `Practice`：创作者的选择、反驳与下一步。
- `Reflection`：只有实践真正改变了意图时才更新的工作室反思。

## 当前边界

第一版是模板、Skill 和本地结构检查器，不含评分器、云端同步、通用艺术语料库或 Obsidian 插件。它们只有在真实创作循环被证明有用后才值得加入。

## 参与项目

先看 [CONTRIBUTING.md](CONTRIBUTING.md) 和 [ROADMAP.md](ROADMAP.md)。早期最有价值的贡献不是大功能，而是一个更安全的模板、一条更清楚的结构检查规则、一个可公开的来源案例，或一段能帮助创作者真正打开 vault 使用的文档。

维护者可以从 [docs/first-issues.md](docs/first-issues.md) 里挑选首批 GitHub Issues。
