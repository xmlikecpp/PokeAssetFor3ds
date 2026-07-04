# Spica Minimal SDK 使用说明

这份文档说明当前项目里 `src/lib/spica-sdk-minimal/spica-sdk.minimal.js` 的两种接入方式：

| 场景 | 页面 | 适合做什么 |
| --- | --- | --- |
| SDK 自己创建查看器 | `/`，`src/views/PackagedMinimalSdkPage.vue` | 最快做一个“导入 .bin 并查看模型”的页面 |
| 外部 Three 场景桥接 | `/Prefab`，`src/views/PackagedPrefabDemoPage.vue` | 把 Spica 模型作为角色放进业务自己的 Three.js 场景 |

当前项目没有页面初始化自动加载默认模型。需要用户手动导入本地 `.bin/.bch/.h3d` 资源后，模型、动画、移动和攻击按钮才会启用。

## 导入路径

业务页面从打包后的最小 SDK 入口导入：

```ts
import {
  createSpicaSdk,
  createSpicaSceneBridge,
  type SpicaSdkRuntimeApi,
  type SpicaSdkUnsubscribe,
  type SpicaSceneBridge,
  type SpicaSceneInstance,
} from "@/lib/spica-sdk-minimal/spica-sdk.minimal.js";
```

常用导出：

| 导出 | 用途 |
| --- | --- |
| `createSpicaSdk` | 创建一个由 SDK 管理 canvas、相机、渲染循环的查看器 |
| `createSpicaSceneBridge` | 把 Spica 资源挂到外部 `THREE.Scene` 和 `THREE.WebGLRenderer` |
| `SpicaSdkRuntimeApi` | `createSpicaSdk()` 返回的 runtime 类型 |
| `SpicaSceneBridge` | 外部 Three 场景桥接实例类型 |
| `SpicaSceneInstance` | 加载到 Three 场景里的单个 Spica 模型实例 |

## 方式一：SDK 查看器

对应页面：`src/views/PackagedMinimalSdkPage.vue`。

这个模式下，页面只提供容器和文件输入框：

- SDK 在容器里创建 canvas
- SDK 自己维护相机、渲染循环、资源加载和动画更新
- 页面通过 runtime API 控制播放、动作、相机和状态机
- 页面卸载时调用 `dispose()`

### 最小 Vue 示例

```vue
<template>
  <main class="sdk-page">
    <section ref="viewerRef" class="viewer">
      <label>
        导入 .bin
        <input ref="fileInputRef" type="file" accept=".bin" multiple />
      </label>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from "vue";
import {
  createSpicaSdk,
  type SpicaSdkRuntimeApi,
  type SpicaSdkUnsubscribe,
} from "@/lib/spica-sdk-minimal/spica-sdk.minimal.js";

const viewerRef = ref<HTMLElement | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
const sdk = shallowRef<SpicaSdkRuntimeApi | null>(null);
const unsubscribes: SpicaSdkUnsubscribe[] = [];

onMounted(async () => {
  if (!viewerRef.value || !fileInputRef.value) return;

  const runtime = await createSpicaSdk({
    container: viewerRef.value,
    autoStart: true,
    preset: "nameMaterStylized",
  });

  sdk.value = runtime;

  unsubscribes.push(
    runtime.bindFileInput(fileInputRef.value, {
      sort: true,
      autoFrame: true,
      autoPlay: true,
      clearInput: true,
    }),
    runtime.on("error", ({ message }) => console.warn(message)),
  );
});

onBeforeUnmount(() => {
  for (const unsubscribe of unsubscribes.splice(0)) unsubscribe();
  sdk.value?.dispose();
  sdk.value = null;
});
</script>
```

### 创建参数

```ts
const runtime = await createSpicaSdk({
  container: viewerRef.value,
  autoStart: true,
  preset: "nameMaterStylized",
});
```

常用参数：

| 参数 | 说明 |
| --- | --- |
| `container` | 容器元素。SDK 会在里面创建 canvas |
| `canvas` | 自己提供 canvas 时使用。通常和 `container` 二选一 |
| `width` / `height` | 初始化尺寸。没传时优先取容器尺寸 |
| `autoStart` | 是否启动 SDK 内部渲染循环。查看器页面通常传 `true` |
| `preset` | 快捷选择材质路线和着色模式 |
| `profile` | 手动指定材质路线：`master` 或 `nameMater` |
| `shading` | 手动指定着色：`unlit`、`lit`、`stylized` |
| `materialDebug` | 材质排查用，普通页面不用传 |

### Preset

| preset | 实际含义 |
| --- | --- |
| `master` | 默认材质路线，`unlit` |
| `nameMaterUnlit` | 项目材质路线，`unlit` |
| `nameMaterLit` | 项目材质路线，`lit` |
| `nameMaterStylized` | 项目材质路线，`stylized`，当前查看器推荐默认值 |

运行时切换 preset 时，页面应显式调用 `setProfile()` 和 `setShading()`：

```ts
async function applyPreset(runtime: SpicaSdkRuntimeApi) {
  await runtime.setProfile("nameMater");
  runtime.setShading("stylized");
}
```

### 加载文件

最简单方式是绑定 `<input type="file">`：

```ts
const unbind = runtime.bindFileInput(fileInput, {
  sort: true,
  autoFrame: true,
  autoPlay: true,
  clearInput: true,
});
```

也可以手动加载：

```ts
const result = await runtime.load(fileInput.files);

if (result.ok) {
  runtime.frameModelsToView();
  runtime.play();
} else {
  console.warn(result.message);
}
```

如果数据已经是二进制：

```ts
await runtime.load([
  {
    name: "model.bin",
    data: new Uint8Array(buffer),
  },
]);
```

### 播放和相机

```ts
runtime.play();
runtime.pause();
runtime.togglePause();
runtime.setAnimationSpeed(1.2);

runtime.getAnimations();
runtime.selectAnimation(0);
runtime.selectAnimationByName("idle");

runtime.frameModelsToView();
runtime.orbitCameraByPixels(80, 0, width, height);
runtime.zoomCameraByScale(0.86);
```

### 读取状态

```ts
const state = runtime.getState();
const animations = runtime.getAnimations();

console.log(state.loaded);
console.log(state.profile, state.shading);
console.log(state.currentAnimationIndex);
console.log(state.currentFrame, state.totalFrames);
console.table(animations);
```

`PackagedMinimalSdkPage.vue` 用 `getState()` 刷新面板，用 `getAnimations()` 填充动作下拉框。

### 事件

```ts
const offLoaded = runtime.on("loaded", () => {
  console.log("资源已加载");
});

const offFrame = runtime.on("frame", () => {
  const state = runtime.getState();
  console.log(state.currentFrame, state.totalFrames);
});

const offError = runtime.on("error", ({ message }) => {
  console.warn(message);
});

// 页面卸载
offLoaded();
offFrame();
offError();
```

## 方式二：外部 Three 场景桥接

对应页面：`src/views/PackagedPrefabDemoPage.vue`。

这个模式下，Three.js 场景属于业务页面：

- 页面创建 `Scene`、`WebGLRenderer`、`PerspectiveCamera`、`OrbitControls`
- 页面创建地形、灯光、Octree、Capsule 玩家碰撞体
- Spica SDK 只负责解析资源，并把模型挂进传入的 `scene`
- 主循环由页面自己驱动，必须每帧调用 `bridge.update(delta)`

当前 `/Prefab` 页面不会自动加载默认模型。打开页面后只创建 Three 场景；用户点击“导入本地”选择文件后，才会调用 `bridge.loadFiles()`。

### 创建 Bridge

```ts
const bridge = createSpicaSceneBridge(scene, renderer, {
  nameMater: true,
  defaultShadingMode: "lit",
  autoPlayFirstAnimation: false,
  collisionEnabled: false,
  collisionVisible: false,
  secondaryMotionEnabled: false,
});
```

参数说明：

| 参数 | 说明 |
| --- | --- |
| `scene` | 外部 Three 场景，Spica 模型会挂到这里 |
| `renderer` | 外部 Three renderer，Spica 会复用它创建 Three 资源 |
| `nameMater` | 是否使用项目材质路线 |
| `defaultShadingMode` | 默认着色模式，常用 `lit` |
| `autoPlayFirstAnimation` | 是否自动播放第一个动画。角色状态机页面通常关掉 |
| `collisionEnabled` / `collisionVisible` | Spica 自身碰撞辅助。当前页面关闭，碰撞交给 Three Capsule |
| `secondaryMotionEnabled` | 二级运动开关，按项目需求决定 |

### 导入本地模型

```ts
async function importLocalFiles(input: HTMLInputElement) {
  const files = Array.from(input.files ?? []);
  if (files.length === 0) return;

  bridge.clear();

  const result = await bridge.loadFiles(files, {
    shadingMode: "lit",
    autoPlayFirstAnimation: false,
  });

  if (!result.ok) {
    console.warn(result.message);
    input.value = "";
    input.blur();
    return;
  }

  const instance = result.instances[0] ?? null;
  if (!instance) {
    console.warn("没有生成可用的 Spica 模型实例");
    input.value = "";
    input.blur();
    return;
  }

  fitModelToPlayer(instance);
  bindCharacterAnimations(instance);

  input.value = "";
  input.blur();
}
```

注意两点：

- 导入后清空并 `blur()` 文件输入框，避免键盘事件继续落在隐藏的 file input 上。
- 不要在页面初始化时加载不存在的默认模型，否则会出现“没有生成可用实例”的错误。

### `SpicaSceneInstance`

`bridge.loadFiles()` 和 `bridge.loadRawFiles()` 成功后会返回模型实例：

```ts
const instance = result.instances[0];

instance.setScale(1);
instance.setPosition(0, 0, 0);
instance.setRotationY(Math.PI);
instance.setShadingMode("lit");

const animations = instance.getAnimations();
instance.playByIndex(animations[0].index);
```

常用方法：

| 方法 | 说明 |
| --- | --- |
| `getAnimations()` | 返回当前资源的骨骼动画列表 |
| `getMainBodyBox()` | 返回主模型包围盒，用于自动适配尺寸 |
| `playByIndex(index)` | 按索引播放动画 |
| `playByName(name)` | 按名称播放动画 |
| `setScale(multiplier)` | 设置模型缩放倍率 |
| `setPosition(x, y, z)` | 设置模型位置 |
| `setRotationY(rad)` | 设置模型 Y 轴朝向 |
| `setShadingMode(mode)` | 设置模型着色模式 |

### 自动适配尺寸

Spica 模型的原始单位不一定适合当前 Three 场景。`/Prefab` 页面通过包围盒把角色高度适配到玩家胶囊附近：

```ts
function fitModelToPlayer(instance: SpicaSceneInstance) {
  const box = instance.getMainBodyBox();
  if (!box || box.isEmpty()) return;

  const size = box.getSize(new THREE.Vector3());
  const targetHeight = 3.2;
  const scale = THREE.MathUtils.clamp(targetHeight / size.y, 0.001, 4);

  instance.setScale(scale);
}
```

脚底也要对齐。页面会记录一次 `box.min.y`，再把模型脚底放到胶囊底部：

```ts
function refreshModelFootOffset(instance: SpicaSceneInstance) {
  instance.setPosition(0, 0, 0);
  const box = instance.getMainBodyBox();
  modelFootOffsetY = box && !box.isEmpty() ? box.min.y : 0;
}

function getPlayerFootY() {
  return playerCollider.start.y - playerCollider.radius + 0.02;
}

instance.setPosition(center.x, getPlayerFootY() - modelFootOffsetY, center.z);
```

### 主循环

外部 Three 场景不会被 SDK 接管，页面要自己维护循环：

```ts
const clock = new THREE.Timer();

function tick(timestamp?: number) {
  requestAnimationFrame(tick);

  clock.update(timestamp);
  const delta = clock.getDelta();

  updatePlayer(delta);
  controls.update();
  bridge.update(delta);
  renderer.render(scene, camera);
}

tick();
```

如果使用 `THREE.Timer`，必须先 `clock.update(timestamp)` 再 `clock.getDelta()`。否则 `delta` 不会推进，WASD 状态即使改变，角色也不会移动。

也可以使用旧的 `THREE.Clock`：

```ts
const clock = new THREE.Clock();

function tick() {
  requestAnimationFrame(tick);
  const delta = clock.getDelta();
  bridge.update(delta);
  renderer.render(scene, camera);
}
```

### 移动逻辑

`/Prefab` 页面的移动不是 Spica 自己算的。实际移动的是 Three 的 `Capsule` 玩家碰撞体，Spica 模型只是每帧跟随它。

```ts
const playerVelocity = new THREE.Vector3();
const playerDirection = new THREE.Vector3();

function updatePlayer(delta: number) {
  playerDirection.set(0, 0, 0);

  if (keyStates.w) playerDirection.add(getForwardVector());
  if (keyStates.s) playerDirection.sub(getForwardVector());
  if (keyStates.a) playerDirection.sub(getSideVector());
  if (keyStates.d) playerDirection.add(getSideVector());

  if (playerDirection.lengthSq() > 0) {
    playerDirection.normalize();
    playerVelocity.add(playerDirection.multiplyScalar(MOVE_SPEED * delta));
  }

  playerCollider.translate(playerVelocity.clone().multiplyScalar(delta));
  playerCollisions();
  updateSpicaCharacterTransform();
}
```

键盘事件只负责修改 `keyStates`：

```ts
function startMove(key: "w" | "a" | "s" | "d") {
  keyStates[key] = true;
}

function stopMove(key: "w" | "a" | "s" | "d") {
  keyStates[key] = false;
}
```

导入文件弹窗会让页面失焦，可能丢掉 `keyup`。因此页面需要在 `window.blur` 时清空移动状态：

```ts
window.addEventListener("blur", resetMovementInput);
```

### 动作状态机

加载成功后，从模型动画名里自动猜测待机、行走、攻击：

```ts
const animations = instance.getAnimations();

const idle = animations.find((anim) => /idle|wait|stand|loop/i.test(anim.name));
const walk = animations.find((anim) => /walk|move|run/i.test(anim.name));
const attack = animations.find((anim) => /attack|atk|hit|skill/i.test(anim.name));
```

状态切换：

```txt
W/A/S/D 按下       idle -> walk
W/A/S/D 全部松开   walk -> idle
J                 idle/walk -> attack
attack 结束        回到 idle 或 walk
```

播放动画只调用当前 `SpicaSceneInstance`：

```ts
function enterWalk() {
  if (walk) instance.playByIndex(walk.index);
}

function triggerAttack() {
  if (attack) instance.playByIndex(attack.index);
}
```

## 生命周期

SDK 查看器页面：

```ts
onBeforeUnmount(() => {
  for (const unsubscribe of unsubscribes.splice(0)) {
    unsubscribe();
  }
  sdk.value?.dispose();
  sdk.value = null;
});
```

外部 Three 场景页面：

```ts
onBeforeUnmount(() => {
  stopLoop();
  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("keyup", handleKeyUp);
  window.removeEventListener("blur", resetMovementInput);

  bridge.value?.dispose();
  controls?.dispose();
  renderer?.dispose();
  renderer?.domElement.remove();
});
```

原则：

- `createSpicaSdk()` 创建的 runtime 必须 `dispose()`
- `createSpicaSceneBridge()` 创建的 bridge 必须 `dispose()`
- 手动注册的 DOM/window 事件要手动移除
- 文件输入框导入后最好清空并 `blur()`
- 外部 Three 场景模式下，主循环、相机和 renderer 都属于业务页面

## 选择哪种方式

| 需求 | 推荐方式 |
| --- | --- |
| 只想导入模型、查看、播放动画、切换动作 | `createSpicaSdk()` |
| 已经有自己的 Three 场景、角色移动、碰撞和相机 | `createSpicaSceneBridge()` |
| 要把 Spica 当成游戏角色、NPC、皮肤预览模型 | `createSpicaSceneBridge()` |
| 不想管理 Three 主循环 | `createSpicaSdk()` |

简单说：只做查看器，用 `createSpicaSdk()`；要把模型放进你自己的 Three 世界里，用 `createSpicaSceneBridge()`。
