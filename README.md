## 项目做什么

- 将spica项目移植到web端，web端也可以渲染3ds平台的宝可梦模型
- 在浏览器里查看模型、贴图、材质和骨骼动画
- 演示 `nameMater` / `master` 等材质路线 (`nameMater`路线修复原有的一些bug)
- 演示播放、暂停、切换动画、调速、相机归位、旋转和缩放
- 将其封装成预制件，可以对模型进行二次开发

## 致谢名单

| 来源                            | 链接                                                                                                                                       | 本项目参考点                                                                |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| gdkchan/SPICA                   | [https://github.com/gdkchan/SPICA](https://github.com/gdkchan/SPICA)                                                                       | 开源 H3D/BCH 工具，本项目参考其 Spica 模型查看和资源处理思路并重写到 Web 端 |
| Three.js Octree collisions demo | [https://threejs.org/examples/games_fps.html](https://threejs.org/examples/games_fps.html)                                                 | `/Prefab` 页面的 Three.js 场景、Octree 碰撞、Capsule 玩家控制参考来源       |
| Three.js demo 源码              | [https://github.com/mrdoob/three.js/blob/dev/examples/games_fps.html](https://github.com/mrdoob/three.js/blob/dev/examples/games_fps.html) | 查看官方示例的实现细节                                                      |

## 页面说明

| 路由      | 页面文件                               | 说明                                                                         |
| --------- | -------------------------------------- | ---------------------------------------------------------------------------- |
| `/`       | `src/views/PackagedMinimalSdkPage.vue` | SDK 查看器示例。SDK 自己创建 canvas 和渲染循环，适合快速做模型查看器         |
| `/Prefab` | `src/views/PackagedPrefabDemoPage.vue` | Three.js 场景桥接示例。业务页面拥有完整 Three 场景，Spica 模型作为角色挂进去 |

### `/`：SDK 查看器

这个页面展示最小 SDK 接入方式：

- 页面准备容器和文件选择框
- `createSpicaSdk()` 创建查看器
- `bindFileInput()` 绑定 `.bin` 文件导入
- 页面通过 SDK API 控制 preset、播放、动作、相机和状态机
- 页面卸载时释放 SDK runtime

适合用作最基础的模型查看器、动作预览器、材质路线验证页。

### `/Prefab`：Three.js 角色演示

这个页面展示 Spica 与外部 Three.js 场景的桥接方式，Three.js 场景参考官方 [games_fps / misc - octree collisions](https://threejs.org/examples/games_fps.html) 示例：

- 页面自己创建 `THREE.Scene`、`WebGLRenderer`、相机、灯光和控制器
- 页面使用 Octree + Capsule 处理玩家移动、跳跃和碰撞
- `createSpicaSceneBridge(scene, renderer)` 把 Spica 模型挂进已有 Three 场景
- 导入模型后，模型会跟随玩家胶囊体移动
- `W/A/S/D` 移动，`Space` 跳跃，`J` 攻击

这个页面默认不会自动加载模型，需要点击“导入本地”选择资源后才会启用模型、动作和移动按钮。

## SDK 使用文档

更具体的接入说明、API 示例和注意事项在这里：

[查看 Spica Minimal SDK 使用说明](./SDK_MINIMAL_USAGE.md)

## 项目结构

```txt
src/
  views/
    PackagedMinimalSdkPage.vue   SDK 自管查看器示例
    PackagedPrefabDemoPage.vue   Three.js 场景桥接示例
  lib/
    spica-sdk-minimal/           当前项目使用的最小 SDK 产物
  router/
    index.ts                     页面路由

SDK_MINIMAL_USAGE.md             SDK 接入说明
README.md                        项目说明
```

## 本地开发

安装依赖：

```sh
npm install
```

启动开发服务：

```sh
npm run dev
```

类型检查：

```sh
npm run type-check
```

构建：

```sh
npm run build
```

## 注意

- 当前项目不自动内置或加载默认模型，资源需要手动导入，public里面有演示的模型文件。
- lib开发并不完善，渲染管线，材质处理还有很多问题。如无法计算渲染火焰鸟模型等。
