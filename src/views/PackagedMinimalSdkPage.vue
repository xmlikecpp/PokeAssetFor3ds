<template>
    <main class="sdk-example-page">
        <!-- Example 1：SDK 挂载容器，createSpicaSdk 会在这里自动创建 canvas。 -->
        <section class="viewer" ref="viewerRef">
            <label class="loader">
                导入 .bin
                <input ref="fileInputRef" type="file" accept=".bin" multiple>
            </label>
        </section>

        <aside class="panel">
            <!-- Example 2：四个预制件 preset，运行时通过 setProfile + setShading 切换。 -->
            <section class="group">
                <h2>Preset</h2>
                <select v-model="selectedPreset" @change="applySelectedPreset">
                    <option v-for="item in PRESETS" :key="item.value" :value="item.value">
                        {{ item.label }}
                    </option>
                </select>
                <div class="meta">
                    <span>profile: {{ state?.profile ?? '-' }}</span>
                    <span>shading: {{ state?.shading ?? '-' }}</span>
                </div>
            </section>

            <!-- Example 3：播放控制，演示 play / pause / togglePause / setAnimationSpeed。 -->
            <section class="group">
                <h2>Playback</h2>
                <div class="toolbar">
                    <button type="button" @click="play" :disabled="!state?.loaded">播放</button>
                    <button type="button" @click="pause" :disabled="!state?.loaded">暂停</button>
                    <button type="button" @click="togglePause" :disabled="!state?.loaded">切换</button>
                </div>
                <label class="field">
                    <span>速度</span>
                    <input type="number" min="0" step="0.1" v-model.number="animationSpeed"
                        @change="applyAnimationSpeed">
                </label>
            </section>

            <!-- Example 4：动作切换，演示 getAnimations + selectAnimation。 -->
            <section class="group">
                <h2>动作</h2>
                <select v-model.number="selectedAnimationIndex" @change="selectAnimation"
                    :disabled="animations.length === 0">
                    <option v-for="animation in animations" :key="animation.index" :value="animation.index">
                        {{ animation.index }} - {{ animation.name }} ({{ animation.frames }})
                    </option>
                </select>
            </section>

            <!-- Example 5：相机控制，演示 frameModelsToView / orbit / zoom。 -->
            <section class="group">
                <h2>Camera</h2>
                <div class="toolbar">
                    <button type="button" @click="frameModels" :disabled="!state?.loaded">归位</button>
                    <button type="button" @click="orbitLeft" :disabled="!state?.loaded">左转</button>
                    <button type="button" @click="orbitRight" :disabled="!state?.loaded">右转</button>
                    <button type="button" @click="zoomIn" :disabled="!state?.loaded">放大</button>
                    <button type="button" @click="zoomOut" :disabled="!state?.loaded">缩小</button>
                </div>
            </section>

            <!-- Example 6：角色状态机，把预制件当成 idle / walk / attack 角色来驱动。 -->
            <section class="group">
                <h2>状态机 Demo</h2>
                <div class="meta">
                    <span>state: {{ characterState }}</span>
                    <span>move: {{ moveLabel }}</span>
                </div>
                <label class="field">
                    <span>Idle</span>
                    <select v-model.number="idleAnimationIndex" @change="applyCurrentStateAnimation"
                        :disabled="animations.length === 0">
                        <option :value="-1">未绑定</option>
                        <option v-for="animation in animations" :key="`idle-${animation.index}`"
                            :value="animation.index">
                            {{ animation.index }} - {{ animation.name }}
                        </option>
                    </select>
                </label>
                <label class="field">
                    <span>Walk</span>
                    <select v-model.number="walkAnimationIndex" @change="applyCurrentStateAnimation"
                        :disabled="animations.length === 0">
                        <option :value="-1">未绑定</option>
                        <option v-for="animation in animations" :key="`walk-${animation.index}`"
                            :value="animation.index">
                            {{ animation.index }} - {{ animation.name }}
                        </option>
                    </select>
                </label>
                <label class="field">
                    <span>Attack</span>
                    <select v-model.number="attackAnimationIndex" :disabled="animations.length === 0">
                        <option :value="-1">未绑定</option>
                        <option v-for="animation in animations" :key="`attack-${animation.index}`"
                            :value="animation.index">
                            {{ animation.index }} - {{ animation.name }}
                        </option>
                    </select>
                </label>
                <div class="toolbar">
                    <button type="button" @click="triggerAttack"
                        :disabled="!state?.loaded || characterState === 'attack'">J 攻击</button>
                </div>
                <label class="toggle">
                    <input type="checkbox" v-model="keyboardEnabled">
                    <span>启用键盘状态机</span>
                </label>
            </section>
        </aside>
    </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import {
    createSpicaSdk,
    type AnimInfo,
    type SpicaSdkFrameEvent,
    type SpicaSdkPreset,
    type SpicaSdkProfile,
    type SpicaSdkRuntimeApi,
    type SpicaSdkShading,
    type SpicaSdkState,
    type SpicaSdkUnsubscribe,
} from '@/lib/spica-sdk-minimal/spica-sdk.minimal.js';

type CharacterState = 'idle' | 'walk' | 'attack';

// Example：把 preset 的名字映射到 SDK 实际需要的 profile / shading。
type PresetOption = {
    value: SpicaSdkPreset;
    label: string;
    profile: SpicaSdkProfile;
    shading: SpicaSdkShading;
};

const PRESETS: readonly PresetOption[] = [
    { value: 'master', label: 'master', profile: 'master', shading: 'unlit' },
    { value: 'nameMaterUnlit', label: 'nameMater unlit', profile: 'nameMater', shading: 'unlit' },
    { value: 'nameMaterLit', label: 'nameMater lit', profile: 'nameMater', shading: 'lit' },
    { value: 'nameMaterStylized', label: 'nameMater stylized', profile: 'nameMater', shading: 'stylized' },
];

// Example：页面持有 SDK 实例。业务代码通常只需要保存这个实例并调用它的方法。
const viewerRef = ref<HTMLElement | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
const sdk = shallowRef<SpicaSdkRuntimeApi | null>(null);
const state = ref<SpicaSdkState | null>(null);
const animations = ref<AnimInfo[]>([]);
const selectedPreset = ref<SpicaSdkPreset>('nameMaterStylized');
const selectedAnimationIndex = ref(-1);
const animationSpeed = ref(1);
const keyboardEnabled = ref(true);
const characterState = ref<CharacterState>('idle');
const moveLabel = ref('停止');
const idleAnimationIndex = ref(-1);
const walkAnimationIndex = ref(-1);
const attackAnimationIndex = ref(-1);
const attackPreviousFrame = ref(0);
const unsubscribes: SpicaSdkUnsubscribe[] = [];
const movingKeys = new Set<string>();

function resolvePresetOption(preset: SpicaSdkPreset): PresetOption {
    return PRESETS.find((item) => item.value === preset) ?? PRESETS[0]!;
}

// Example：同步 example 面板状态，不需要访问内部 renderer。
function syncExampleState(options: { includeAnimations?: boolean } = {}): void {
    const runtime = sdk.value;
    if (!runtime) return;

    state.value = runtime.getState();

    if (options.includeAnimations) {
        animations.value = runtime.getAnimations();
    }
    selectedAnimationIndex.value = state.value.currentAnimationIndex;
}

// Example：加载动作后自动猜测 idle / walk / attack，真实项目也可以直接指定这三个索引。
function findAnimationIndex(keywords: readonly string[], fallback = -1): number {
    const found = animations.value.find((animation) => {
        const name = animation.name.toLowerCase();
        return keywords.some((keyword) => name.includes(keyword));
    });
    return found?.index ?? fallback;
}

function autoBindStateAnimations(): void {
    const first = animations.value[0]?.index ?? -1;
    const second = animations.value[1]?.index ?? first;
    const third = animations.value[2]?.index ?? first;
    idleAnimationIndex.value = findAnimationIndex(['idle', 'wait', 'stand', 'loop'], first);
    walkAnimationIndex.value = findAnimationIndex(['walk', 'move', 'run'], second);
    attackAnimationIndex.value = findAnimationIndex(['attack', 'atk', 'hit', 'skill'], third);
}

// Example：运行时切换预制件。preset 本质就是 profile + shading 的快捷组合。
async function applySelectedPreset(): Promise<void> {
    const runtime = sdk.value;
    if (!runtime) return;

    const preset = resolvePresetOption(selectedPreset.value);
    await runtime.setProfile(preset.profile);
    runtime.setShading(preset.shading);
    syncExampleState();
}

// Example：播放 API。
function play(): void {
    sdk.value?.play();
    syncExampleState();
}

function pause(): void {
    sdk.value?.pause();
    syncExampleState();
}

function togglePause(): void {
    sdk.value?.togglePause();
    syncExampleState();
}

function applyAnimationSpeed(): void {
    sdk.value?.setAnimationSpeed(animationSpeed.value);
    syncExampleState();
}

// Example：动作 API。
function selectAnimation(): void {
    if (selectedAnimationIndex.value < 0) return;
    sdk.value?.selectAnimation(selectedAnimationIndex.value);
    syncExampleState();
}

// Example：状态机核心。移动是 idle -> walk -> idle，攻击是 idle/walk -> attack -> idle/walk。
function playAnimationByIndex(index: number): void {
    if (index < 0) return;
    sdk.value?.selectAnimation(index);
    sdk.value?.play();
    syncExampleState();
}

function enterIdle(): void {
    characterState.value = 'idle';
    moveLabel.value = '停止';
    playAnimationByIndex(idleAnimationIndex.value);
}

function enterWalk(label = moveLabel.value): void {
    characterState.value = 'walk';
    moveLabel.value = label;
    playAnimationByIndex(walkAnimationIndex.value);
}

function startMove(key: string, label: string): void {
    if (!state.value?.loaded) return;
    const wasMoving = movingKeys.size > 0;
    movingKeys.add(key);
    moveLabel.value = label;
    if (characterState.value !== 'attack' && !wasMoving) {
        enterWalk(label);
    }
}

function stopMove(key: string): void {
    movingKeys.delete(key);
    if (characterState.value === 'attack') return;
    if (movingKeys.size === 0) {
        enterIdle();
    }
}

function triggerAttack(): void {
    if (!state.value?.loaded || attackAnimationIndex.value < 0 || characterState.value === 'attack') return;
    characterState.value = 'attack';
    moveLabel.value = '攻击';
    attackPreviousFrame.value = 0;
    playAnimationByIndex(attackAnimationIndex.value);
}

function finishAttack(): void {
    if (movingKeys.size > 0) {
        enterWalk(moveLabel.value === '攻击' ? '移动中' : moveLabel.value);
        return;
    }
    enterIdle();
}

function applyCurrentStateAnimation(): void {
    if (characterState.value === 'walk') enterWalk();
    else if (characterState.value === 'idle') enterIdle();
}

function updateStateMachineFrame(current: Pick<SpicaSdkFrameEvent, 'frame' | 'totalFrames'>): void {
    if (characterState.value !== 'attack') return;
    if (current.totalFrames <= 0) return;
    const frame = current.frame;
    const finished = frame >= current.totalFrames - 1 || frame < attackPreviousFrame.value;
    attackPreviousFrame.value = frame;
    if (finished) {
        finishAttack();
    }
}

// Example：相机 API。
function frameModels(): void {
    sdk.value?.frameModelsToView();
}

function orbitLeft(): void {
    sdk.value?.orbitCameraByPixels(-80, 0, viewerRef.value?.clientWidth ?? 800, viewerRef.value?.clientHeight ?? 600);
}

function orbitRight(): void {
    sdk.value?.orbitCameraByPixels(80, 0, viewerRef.value?.clientWidth ?? 800, viewerRef.value?.clientHeight ?? 600);
}

function zoomIn(): void {
    sdk.value?.zoomCameraByScale(0.86);
}

function zoomOut(): void {
    sdk.value?.zoomCameraByScale(1.16);
}

function handleKeyDown(event: KeyboardEvent): void {
    if (!keyboardEnabled.value || !state.value?.loaded) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;

    const key = event.key.toLowerCase();
    if (event.repeat && ['w', 'a', 's', 'd'].includes(key)) return;
    if (key === 'w') startMove('w', '前进');
    else if (key === 'a') startMove('a', '左移');
    else if (key === 's') startMove('s', '后退');
    else if (key === 'd') startMove('d', '右移');
    else if (key === 'j') triggerAttack();
    else {
        return;
    }
    event.preventDefault();
}

function handleKeyUp(event: KeyboardEvent): void {
    if (!keyboardEnabled.value) return;
    const key = event.key.toLowerCase();
    if (!['w', 'a', 's', 'd'].includes(key)) return;
    stopMove(key);
    event.preventDefault();
}

// Example：初始化 SDK、绑定 input、订阅事件。
onMounted(async () => {
    if (!viewerRef.value || !fileInputRef.value) return;

    const runtime = await createSpicaSdk({
        container: viewerRef.value,
        autoStart: true,
        preset: selectedPreset.value,
    });

    sdk.value = runtime;
    syncExampleState({ includeAnimations: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    unsubscribes.push(
        runtime.bindFileInput(fileInputRef.value, {
            sort: true,
            autoFrame: true,
            autoPlay: true,
            clearInput: true,
        }),
        runtime.on('loaded', () => {
            syncExampleState({ includeAnimations: true });
            autoBindStateAnimations();
            enterIdle();
        }),
        runtime.on('error', ({ message }) => console.warn(message)),
        runtime.on('frame', (event) => {
            updateStateMachineFrame(event);
        }),
        runtime.on('animationChanged', ({ currentIndex }) => {
            selectedAnimationIndex.value = currentIndex;
            syncExampleState();
        }),
        runtime.on('cleared', () => {
            syncExampleState({ includeAnimations: true });
        }),
    );
});

// Example：销毁 SDK，避免 canvas、事件监听、贴图资源残留。
onBeforeUnmount(() => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    for (const unsubscribe of unsubscribes.splice(0)) {
        unsubscribe();
    }
    sdk.value?.dispose();
    sdk.value = null;
});
</script>

<style scoped>
.sdk-example-page {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 360px;
    width: 100%;
    min-height: calc(100vh - 60px);
    background: #101820;
    color: #eef2f7;
}

.viewer {
    position: relative;
    width: 100%;
    height: calc(100vh - 60px);
    min-height: 560px;
    overflow: hidden;
    background: #111827;
}

.loader {
    position: absolute;
    z-index: 10;
    left: 18px;
    top: 18px;
    display: inline-flex;
    align-items: center;
    min-height: 38px;
    max-width: min(420px, calc(100vw - 36px));
    padding: 0 14px;
    border: 1px solid rgba(148, 163, 184, 0.45);
    border-radius: 8px;
    background: rgba(15, 23, 42, 0.76);
    color: #f8fafc;
    font-size: 14px;
    cursor: pointer;
    backdrop-filter: blur(10px);
}

.loader input {
    display: none;
}


.panel {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: calc(100vh - 60px);
    min-height: 560px;
    padding: 16px;
    overflow: hidden;
    border-left: 1px solid rgba(148, 163, 184, 0.2);
    background: #17212b;
}

.group {
    display: grid;
    gap: 10px;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.18);
}

.group h2 {
    margin: 0;
    color: #f8fafc;
    font-size: 13px;
    font-weight: 700;
}

select,
input,
button {
    min-height: 34px;
    border: 1px solid rgba(148, 163, 184, 0.35);
    border-radius: 6px;
    background: #0f172a;
    color: #f8fafc;
    font-size: 13px;
}

select,
input {
    width: 100%;
    padding: 0 10px;
}

button {
    padding: 0 10px;
    cursor: pointer;
}

button:disabled,
select:disabled {
    cursor: not-allowed;
    opacity: 0.45;
}

.toolbar {
    display: flex;
    gap: 8px;
}


.field {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
    gap: 8px;
    align-items: center;
    color: #cbd5e1;
    font-size: 13px;
}

.toggle {
    display: grid;
    grid-template-columns: 18px minmax(0, 1fr);
    gap: 8px;
    align-items: start;
    color: #cbd5e1;
    font-size: 12px;
    line-height: 1.45;
}

.toggle input {
    width: 16px;
    min-height: 16px;
    padding: 0;
}

.meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.meta span {
    max-width: 100%;
    padding: 4px 7px;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.72);
    color: #cbd5e1;
    font-size: 12px;
}

@media (max-width: 900px) {
    .sdk-example-page {
        grid-template-columns: 1fr;
    }

    .viewer,
    .panel {
        height: auto;
        min-height: 420px;
    }

    .panel {
        border-left: 0;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
    }
}
</style>
