# 快速开始

欢迎使用 Jellyfin 插件镜像服务！本指南将帮助您快速在 Jellyfin 中配置插件仓库，享受更快的插件下载体验。

## 仓库列表

以下是可用的插件仓库镜像，您可以根据需要添加到 Jellyfin 中：

<RepoItem
  name="Jellyfin"
  originalUrl="https://repo.jellyfin.org/files/plugin/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/Jellyfin/manifest.json"
  timestamp="2026-12-17T10:48:32.695Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="Jellyfin Unstable"
  originalUrl="https://repo.jellyfin.org/files/plugin-unstable/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/Jellyfin_Unstable/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="Ani-Sync Repo"
  originalUrl="https://raw.githubusercontent.com/vosmiic/jellyfin-ani-sync/master/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/AniSync_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="dkanada's Repo"
  originalUrl="https://raw.githubusercontent.com/dkanada/jellyfin-plugin-intros/master/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/dkanadas_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="ShokoAnime's Repo"
  originalUrl="https://raw.githubusercontent.com/ShokoAnime/Shokofin/metadata/stable/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/ShokoAnimes_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="TubeArchivist's Repo"
  originalUrl="https://raw.githubusercontent.com/tubearchivist/tubearchivist-jf-plugin/master/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/TubeArchivists_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="IntroSkipper's Repo"
  originalUrl="https://manifest.intro-skipper.org/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-12.0.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{&quot;12.0&quot;:{&quot;translated&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-12.0.json&quot;,&quot;original&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-original-12.0.json&quot;,&quot;title&quot;:&quot;Jellyfin 12.x（默认）&quot;,&quot;description&quot;:&quot;12.x 系列共用此地址，Jellyfin 会根据服务器版本选择兼容的插件。&quot;,&quot;userAgentVersion&quot;:&quot;12.0.0&quot;},&quot;10.11&quot;:{&quot;translated&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-10.11.json&quot;,&quot;original&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-original-10.11.json&quot;,&quot;title&quot;:&quot;Jellyfin 10.11.x&quot;,&quot;description&quot;:&quot;适用于仍在使用 Jellyfin 10.11.x 的服务器。&quot;,&quot;userAgentVersion&quot;:&quot;10.11.0&quot;},&quot;10.10.7&quot;:{&quot;translated&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-10.10.7.json&quot;,&quot;original&quot;:&quot;https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/IntroSkippers_Repo/manifest-original-10.10.7.json&quot;,&quot;title&quot;:&quot;Jellyfin 10.10.7&quot;,&quot;description&quot;:&quot;适用于仍在使用 Jellyfin 10.10.7 的服务器。&quot;,&quot;userAgentVersion&quot;:&quot;10.10.7&quot;}}"
/>
<RepoItem
  name="9p4's Single-Sign-On (SSO) Repo"
  originalUrl="https://raw.githubusercontent.com/9p4/jellyfin-plugin-sso/manifest-release/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/9p4s_SingleSignOn_SSO_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="danieladov's Repo"
  originalUrl="https://raw.githubusercontent.com/danieladov/JellyfinPluginManifest/master/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/danieladovs_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="LinFor's Repo"
  originalUrl="https://raw.githubusercontent.com/LinFor/jellyfin-plugin-kinopoisk/master/dist/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/LinFors_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>
<RepoItem
  name="LizardByte's Repo"
  originalUrl="https://app.lizardbyte.dev/jellyfin-plugin-repo/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/LizardBytes_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.697Z"
  status="success"
  :successRate="88"
  versionUrls="{}"
/>
<RepoItem
  name="Metashark' Repo"
  originalUrl="https://github.com/cxfksword/jellyfin-plugin-metashark/releases/download/manifest/manifest_cn.json"
  repositoryUrl="https://github.com/cxfksword/jellyfin-plugin-metashark/releases/download/manifest/manifest_cn.json"
  timestamp="2026-12-17T10:48:32.698Z"
  status="error"
  :successRate="88"
  versionUrls="{}"
/>
<RepoItem
  name="AudioMuse-AI's Repo"
  originalUrl="https://raw.githubusercontent.com/neptunehub/audiomuse-ai-plugin/master/manifest.json"
  repositoryUrl="https://jellyfin-mirror.oss-cn-wuhan-lr.aliyuncs.com/plugins/AudioMuseAIs_Repo/manifest.json"
  timestamp="2026-12-17T10:48:32.698Z"
  status="success"
  :successRate="100"
  versionUrls="{}"
/>

<script setup>
import RepoItem from './.vitepress/components/RepoItem.vue'
</script>


## 配置步骤

### 步骤 1：进入插件管理

1. 使用管理员账户登录 Jellyfin Web 界面
2. 在左侧导航栏点击 **控制台**
3. 在控制台菜单中选择 **插件**

### 步骤 2：管理插件仓库

1. 在插件页面，点击顶部的 **存储库** 选项卡
2. 点击页面右上角的 **+** 按钮（添加存储库）

### 步骤 3：添加镜像仓库

在弹出的添加存储库对话框中：

1. **存储库名称**：输入一个易于识别的名称（如：Jellyfin官方镜像）
2. **存储库 URL**：粘贴从上方列表复制的镜像地址
3. 点击 **确定** 保存配置

### 步骤 4：验证和使用

1. 添加成功后，新的存储库将出现在列表中
2. 返回 **目录** 选项卡，等待插件列表刷新
3. 现在您可以浏览和安装插件了

## 推荐配置

### 基础用户
建议添加以下仓库：
- **Jellyfin 官方稳定版**：包含所有官方认证的稳定插件
- **Metashark**：提供优秀的中文元数据支持

### 高级用户
除基础仓库外，可以添加：
- **Jellyfin 官方开发版**：获取最新功能（可能不稳定）
- **社区第三方仓库**：更多特色功能插件

## 注意事项

- ✅ **建议**：优先使用官方稳定版仓库
- ⚠️ **警告**：开发版插件可能包含未修复的 Bug
- 🔄 **更新**：仓库地址可能会变更，请关注项目更新
- 🌐 **网络**：确保 Jellyfin 服务器可以访问互联网

## 常见问题

### 添加仓库后看不到插件？
- 等待 1-2 分钟让 Jellyfin 获取插件列表
- 检查服务器网络连接
- 尝试刷新浏览器页面

### 插件下载失败？
- 检查存储库状态（参考状态页面）
- 尝试使用备用镜像地址
- 确认 Jellyfin 有足够的磁盘空间

### 如何移除仓库？
1. 进入 **插件** → **存储库**
2. 在要删除的仓库右侧点击 **删除** 按钮
3. 确认删除操作

## 获取帮助

遇到问题？您可以：
- 📊 查看 [仓库状态页面](https://jellyfin-cn.eeymoo.com/status.html) 了解实时状态
- 🐛 在 [GitHub Issues](https://github.com/Eeymoo/sync-jellyfin-plugins/issues) 提交问题
- 📖 阅读 [Jellyfin 官方文档](https://jellyfin.org/docs/)