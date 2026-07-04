<template>
    <main class="three-demo-page">
        <section ref="hostRef" class="three-stage">
            <div class="hud">
                <strong>Three 角色碰撞演示</strong>
                <span>{{ statusText }}</span>
                <span>WASD 移动 / 空格跳跃 / J 攻击</span>
            </div>
        </section>

        <aside class="panel">
            <!-- Scene Demo 1：基于 Three.js 官方 games_fps / Octree collision example 的场景宿主。 -->
            <section class="group">
                <h2>场景</h2>
                <select v-model="selectedSceneId" @change="applyScenePreset">
                    <option v-for="scene in SCENE_PRESETS" :key="scene.id" :value="scene.id">
                        {{ scene.label }}
                    </option>
                </select>
                <div class="meta">
                    <span>Three 负责场景、碰撞、相机和渲染循环</span>
                </div>
            </section>

            <!-- Scene Demo 2：预制资源只是页面配置，加载后交给 createSpicaSceneBridge。 -->
            <section class="group">
                <h2>角色模型</h2>
                <button type="button" @click="openLocalFileDialog" :disabled="loading">导入本地</button>
                <button type="button" @click="fitModelToPlayer" :disabled="!currentInstance">适配大小</button>
                <input ref="fileInputRef" class="file-input" type="file" accept=".bin,.bch,.h3d" multiple
                    @change="handleLocalFileChange">
                <label class="field">
                    <span>缩放</span>
                    <input type="number" min="0.001" step="0.001" v-model.number="modelScale"
                        @change="applyModelTransform">
                </label>
                <label class="check-field">
                    <input type="checkbox" v-model="cameraFollowEnabled">
                    <span>跟随相机</span>
                </label>
                <div class="meta">
                    <span>{{ modelStatus }}</span>
                </div>
            </section>

            <!-- Scene Demo 3：动画状态机，业务页只调用 bridge instance 的 playByIndex。 -->
            <section class="group">
                <h2>动作</h2>
                <div class="meta">
                    <span>状态：{{ characterStateLabel }}</span>
                    <span>移动：{{ moveLabel }}</span>
                </div>
                <label class="field">
                    <span>待机</span>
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
                    <span>行走</span>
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
                    <span>攻击</span>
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
                        :disabled="!currentInstance || characterState === 'attack'">
                        J 攻击
                    </button>
                </div>
            </section>

            <!-- Scene Demo 4：WASD 会真正推动 Spica 角色在 Octree 场景中移动。 -->
            <section class="group">
                <h2>移动</h2>
                <div class="meta">
                    <span>空格：跳跃</span>
                    <span>模式：胶囊碰撞</span>
                </div>
                <div class="pad">
                    <button type="button" @pointerdown="startMove('w', '前进')" @pointerup="stopMove('w')"
                        @pointerleave="stopMove('w')" :disabled="!currentInstance">W</button>
                    <button type="button" @pointerdown="startMove('a', '左移')" @pointerup="stopMove('a')"
                        @pointerleave="stopMove('a')" :disabled="!currentInstance">A</button>
                    <button type="button" @pointerdown="startMove('s', '后退')" @pointerup="stopMove('s')"
                        @pointerleave="stopMove('s')" :disabled="!currentInstance">S</button>
                    <button type="button" @pointerdown="startMove('d', '右移')" @pointerup="stopMove('d')"
                        @pointerleave="stopMove('d')" :disabled="!currentInstance">D</button>
                </div>
            </section>
        </aside>
    </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Octree } from 'three/addons/math/Octree.js';
import { Capsule } from 'three/addons/math/Capsule.js';
import {
    createSpicaSceneBridge,
    type SpicaSceneBridge,
    type SpicaSceneInstance,
} from '@/lib/spica-sdk-minimal/spica-sdk.minimal.js';

type CharacterState = 'idle' | 'walk' | 'attack';
type AnimationInfo = ReturnType<SpicaSceneInstance['getAnimations']>[number];
type DemoAnimationSlot = number | string | readonly string[];
type MoveKey = 'w' | 'a' | 's' | 'd';

type ScenePreset = {
    id: string;
    label: string;
    fog: number;
    ground: number;
    accent: number;
    skyTop: number;
    skyBottom: number;
};

const SCENE_PRESETS: readonly ScenePreset[] = [
    {
        id: 'hemisphere-meadow',
        label: '半球草地',
        fog: 0xa9c7dc,
        ground: 0x6f8f62,
        accent: 0xffd166,
        skyTop: 0x8ec5ff,
        skyBottom: 0xf5f1dc,
    },
    {
        id: 'night-arena',
        label: '夜间场地',
        fog: 0x172033,
        ground: 0x34495e,
        accent: 0x7dd3fc,
        skyTop: 0x111827,
        skyBottom: 0x263244,
    },
];

const hostRef = ref<HTMLElement | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);
const bridge = shallowRef<SpicaSceneBridge | null>(null);
const currentInstance = shallowRef<SpicaSceneInstance | null>(null);
const animations = ref<AnimationInfo[]>([]);
const selectedSceneId = ref(SCENE_PRESETS[0]?.id ?? '');
const loading = ref(false);
const modelStatus = ref('请导入本地模型');
const modelScale = ref(1);
const cameraFollowEnabled = ref(false);
const characterState = ref<CharacterState>('idle');
const moveLabel = ref('停止');
const idleAnimationIndex = ref(-1);
const walkAnimationIndex = ref(-1);
const attackAnimationIndex = ref(-1);
const attackStartedAt = ref(0);
const movingKeys = new Set<string>();
const keyStates: Record<MoveKey, boolean> = {
    w: false,
    a: false,
    s: false,
    d: false,
};

function resetMovementInput(): void {
    movingKeys.clear();
    keyStates.w = false;
    keyStates.a = false;
    keyStates.s = false;
    keyStates.d = false;
    playerDirection.set(0, 0, 0);
}

function releaseFileInput(input: HTMLInputElement | null): void {
    if (!input) return;
    input.value = '';
    input.blur();
}

function isFormKeyboardTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    if (target.isContentEditable) return true;
    if (target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) return true;
    return target instanceof HTMLInputElement && target.type !== 'file';
}

let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let renderer: THREE.WebGLRenderer | null = null;
let controls: OrbitControls | null = null;
let clock: THREE.Timer | null = null;
let resizeObserver: ResizeObserver | null = null;
let animationFrameId: number | null = null;
let resizeFrameId: number | null = null;
let groundMesh: THREE.Mesh | null = null;
let accentGroup: THREE.Group | null = null;
let skyDome: THREE.Mesh | null = null;
let sunlight: THREE.DirectionalLight | null = null;
let hemiLight: THREE.HemisphereLight | null = null;
let worldGroup: THREE.Group | null = null;
let playerOnFloor = false;
let sceneBuildToken = 0;
let modelFootOffsetY = 0;

const GRAVITY = 38;
const MOVE_SPEED = 26;
const JUMP_SPEED = 15;
const PLAYER_CAPSULE_RADIUS = 0.85;
const PLAYER_CAPSULE_SEGMENT_HEIGHT = 3.45;
const TARGET_CHARACTER_HEIGHT = 3.2;
const MIN_AUTO_MODEL_SCALE = 0.001;
const MAX_AUTO_MODEL_SCALE = 4;
const CHARACTER_FLOOR_SKIN = 0.02;
const PLAYER_START = new THREE.Vector3(0, 0, 18);
const OFFICIAL_THREE_FPS_WORLD_URL = 'https://threejs.org/examples/models/gltf/collision-world.glb';

const worldOctree = new Octree();
const playerCollider = new Capsule(
    new THREE.Vector3(0, PLAYER_CAPSULE_RADIUS, 0),
    new THREE.Vector3(0, PLAYER_CAPSULE_RADIUS + PLAYER_CAPSULE_SEGMENT_HEIGHT, 0),
    PLAYER_CAPSULE_RADIUS,
);
const playerVelocity = new THREE.Vector3();
const playerDirection = new THREE.Vector3();
const playerCenter = new THREE.Vector3();
const cameraOffset = new THREE.Vector3(0, 14, 28);
const cameraTargetOffset = new THREE.Vector3(0, 2.2, 0);
const worldForward = new THREE.Vector3();
const worldSide = new THREE.Vector3();

const statusText = computed(() => {
    if (loading.value) return '正在载入模型';
    if (currentInstance.value) return `已载入，${animations.value.length} 个动作`;
    return modelStatus.value;
});

const characterStateLabel = computed(() => {
    if (characterState.value === 'walk') return '行走';
    if (characterState.value === 'attack') return '攻击';
    return '待机';
});

function currentScenePreset(): ScenePreset {
    return SCENE_PRESETS.find((item) => item.id === selectedSceneId.value) ?? SCENE_PRESETS[0]!;
}

function createSkyTexture(preset: ScenePreset): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, `#${preset.skyTop.toString(16).padStart(6, '0')}`);
        gradient.addColorStop(1, `#${preset.skyBottom.toString(16).padStart(6, '0')}`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

function createSkyDome(preset: ScenePreset): THREE.Mesh {
    const geometry = new THREE.SphereGeometry(320, 32, 16);
    const material = new THREE.MeshBasicMaterial({
        map: createSkyTexture(preset),
        side: THREE.BackSide,
        depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'DemoSkyDome';
    return mesh;
}

function createGround(preset: ScenePreset): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(180, 2, 180);
    const material = new THREE.MeshStandardMaterial({
        color: preset.ground,
        roughness: 0.84,
        metalness: 0.02,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = -1;
    mesh.receiveShadow = true;
    mesh.name = 'DemoGround';
    return mesh;
}

function createAccentObjects(preset: ScenePreset): THREE.Group {
    const group = new THREE.Group();
    group.name = 'DemoAccentObjects';

    const ringMaterial = new THREE.MeshStandardMaterial({
        color: preset.accent,
        roughness: 0.58,
        metalness: 0.08,
    });
    const stoneMaterial = new THREE.MeshStandardMaterial({
        color: 0x4b5563,
        roughness: 0.9,
        metalness: 0,
    });

    for (let i = 0; i < 18; i += 1) {
        const angle = (i / 18) * Math.PI * 2;
        const radius = i % 3 === 0 ? 30 : 44;
        const geometry = i % 3 === 0
            ? new THREE.CylinderGeometry(0.45, 0.65, 2.2, 8)
            : new THREE.BoxGeometry(1.3, 0.65, 1.3);
        const mesh = new THREE.Mesh(geometry, i % 3 === 0 ? ringMaterial : stoneMaterial);
        mesh.position.set(Math.cos(angle) * radius, i % 3 === 0 ? 1.1 : 0.33, Math.sin(angle) * radius);
        mesh.rotation.y = -angle;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
    }

    const disc = new THREE.Mesh(
        new THREE.RingGeometry(7, 7.4, 80),
        new THREE.MeshBasicMaterial({ color: preset.accent, transparent: true, opacity: 0.48 }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.035;
    group.add(disc);

    return group;
}

function createCollisionWorld(preset: ScenePreset): THREE.Group {
    const group = new THREE.Group();
    group.name = 'ThreeOfficialOctreeInspiredWorld';

    const ground = createGround(preset);
    group.add(ground);

    const platformMaterial = new THREE.MeshStandardMaterial({
        color: 0x7c8b99,
        roughness: 0.76,
        metalness: 0.04,
    });
    const rampMaterial = new THREE.MeshStandardMaterial({
        color: 0x8ea4b7,
        roughness: 0.7,
        metalness: 0.02,
    });
    const pillarMaterial = new THREE.MeshStandardMaterial({
        color: preset.accent,
        roughness: 0.62,
        metalness: 0.08,
    });

    const addBox = (
        size: [number, number, number],
        position: [number, number, number],
        material: THREE.Material,
        rotationY = 0,
    ): THREE.Mesh => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
        mesh.position.set(position[0], position[1], position[2]);
        mesh.rotation.y = rotationY;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        return mesh;
    };

    addBox([28, 2.2, 16], [-20, 1.1, -22], platformMaterial, 0.12);
    addBox([24, 2.2, 18], [24, 1.1, -12], platformMaterial, -0.22);
    addBox([18, 2.2, 20], [14, 3.8, 24], platformMaterial, 0.36);

    const rampA = addBox([26, 1.4, 12], [-2, 1.1, -4], rampMaterial, 0.32);
    rampA.rotation.x = -0.24;
    const rampB = addBox([20, 1.4, 11], [0, 2.3, 16], rampMaterial, -0.2);
    rampB.rotation.x = 0.22;

    for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 42;
        const height = i % 2 === 0 ? 7 : 4.5;
        addBox(
            [2.2, height, 2.2],
            [Math.cos(angle) * radius, height / 2, Math.sin(angle) * radius],
            pillarMaterial,
            angle,
        );
    }

    const ringMaterial = new THREE.MeshBasicMaterial({ color: preset.accent, transparent: true, opacity: 0.55 });
    const marker = new THREE.Mesh(new THREE.RingGeometry(7, 7.45, 80), ringMaterial);
    marker.rotation.x = -Math.PI / 2;
    marker.position.y = 0.04;
    group.add(marker);

    return group;
}

async function createOfficialCollisionWorld(preset: ScenePreset): Promise<THREE.Group> {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(OFFICIAL_THREE_FPS_WORLD_URL);
    const group = new THREE.Group();
    group.name = 'ThreeOfficialGamesFpsCollisionWorld';
    group.add(gltf.scene);

    gltf.scene.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;

        child.castShadow = true;
        child.receiveShadow = true;
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        for (const material of materials) {
            const map = 'map' in material ? material.map : null;
            if (map instanceof THREE.Texture) {
                map.anisotropy = 4;
                map.colorSpace = THREE.SRGBColorSpace;
            }
        }
    });

    const marker = new THREE.Mesh(
        new THREE.RingGeometry(7, 7.45, 80),
        new THREE.MeshBasicMaterial({ color: preset.accent, transparent: true, opacity: 0.55 }),
    );
    marker.rotation.x = -Math.PI / 2;
    marker.position.set(0, 0.04, PLAYER_START.z);
    group.add(marker);

    return group;
}

function disposeObject(object: THREE.Object3D | null): void {
    if (!object) return;
    object.traverse((child) => {
        if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            for (const material of materials) {
                for (const value of Object.values(material)) {
                    if (value instanceof THREE.Texture) value.dispose();
                }
                material.dispose();
            }
        }
    });
    object.parent?.remove(object);
}

async function applyScenePreset(): Promise<void> {
    if (!scene) return;
    const token = sceneBuildToken + 1;
    sceneBuildToken = token;
    const preset = currentScenePreset();
    scene.fog = new THREE.Fog(preset.fog, 42, 150);
    renderer?.setClearColor(preset.fog, 1);

    disposeObject(groundMesh);
    disposeObject(accentGroup);
    disposeObject(worldGroup);
    disposeObject(skyDome);

    skyDome = createSkyDome(preset);
    groundMesh = null;
    accentGroup = createAccentObjects(preset);
    scene.add(skyDome, accentGroup);

    let nextWorldGroup: THREE.Group;
    try {
        nextWorldGroup = await createOfficialCollisionWorld(preset);
    } catch (error) {
        console.warn('官方碰撞场景载入失败，已切换到本地备用场景。', error);
        nextWorldGroup = createCollisionWorld(preset);
    }

    if (token !== sceneBuildToken || !scene) {
        disposeObject(nextWorldGroup);
        return;
    }

    worldGroup = nextWorldGroup;
    scene.add(worldGroup);
    worldOctree.clear();
    worldOctree.fromGraphNode(worldGroup);
    resetPlayer();

    if (sunlight) sunlight.color.set(preset.accent);
    if (hemiLight) {
        hemiLight.color.set(preset.skyTop);
        hemiLight.groundColor.set(preset.ground);
    }
}

function syncAnimations(): void {
    animations.value = currentInstance.value?.getAnimations() ?? [];
}

function matchAnimation(slot: DemoAnimationSlot | undefined, fallback: readonly string[]): number {
    if (typeof slot === 'number') return slot;
    const keywords = typeof slot === 'string' ? [slot] : Array.isArray(slot) ? slot : fallback;
    const found = animations.value.find((animation) => {
        const name = animation.name.toLowerCase();
        return keywords.some((keyword) => name.includes(keyword.toLowerCase()));
    });
    return found?.index ?? -1;
}

function applyModelTransform(): void {
    const instance = currentInstance.value;
    if (!instance) return;

    instance.setScale(modelScale.value);
    refreshModelFootOffset(instance);
    const center = playerCollider.getCenter(playerCenter);
    instance.setPosition(center.x, getPlayerFootY() - modelFootOffsetY, center.z);
    instance.setRotationY(0);
}

function getPlayerFootY(): number {
    return playerCollider.start.y - playerCollider.radius + CHARACTER_FLOOR_SKIN;
}

function refreshModelFootOffset(instance: SpicaSceneInstance): void {
    instance.setPosition(0, 0, 0);
    const box = instance.getMainBodyBox();
    modelFootOffsetY = box && !box.isEmpty() && Number.isFinite(box.min.y) ? box.min.y : 0;
}

function resolveAutoModelScale(instance: SpicaSceneInstance): number | null {
    const box = instance.getMainBodyBox();
    if (!box || box.isEmpty()) return null;

    const size = box.getSize(new THREE.Vector3());
    const height = size.y / Math.max(modelScale.value, MIN_AUTO_MODEL_SCALE);
    if (!Number.isFinite(height) || height <= 0.0001) return null;

    return THREE.MathUtils.clamp(
        TARGET_CHARACTER_HEIGHT / height,
        MIN_AUTO_MODEL_SCALE,
        MAX_AUTO_MODEL_SCALE,
    );
}

function fitModelToPlayer(): void {
    const instance = currentInstance.value;
    if (!instance) return;

    const nextScale = resolveAutoModelScale(instance);
    if (nextScale === null) {
        applyModelTransform();
        return;
    }

    modelScale.value = Number(nextScale.toFixed(4));
    applyModelTransform();
}

function resetPlayer(): void {
    playerCollider.start.copy(PLAYER_START).add(new THREE.Vector3(0, playerCollider.radius, 0));
    playerCollider.end.copy(playerCollider.start).add(new THREE.Vector3(0, PLAYER_CAPSULE_SEGMENT_HEIGHT, 0));
    playerVelocity.set(0, 0, 0);
    playerOnFloor = false;
    updateSpicaCharacterTransform();
    updateFollowCamera(true);
}

function updateSpicaCharacterTransform(): void {
    const instance = currentInstance.value;
    if (!instance) return;

    const center = playerCollider.getCenter(playerCenter);
    instance.setScale(modelScale.value);
    instance.setPosition(center.x, getPlayerFootY() - modelFootOffsetY, center.z);

    if (playerDirection.lengthSq() > 0.0001) {
        instance.setRotationY(Math.atan2(playerDirection.x, playerDirection.z));
    }
}

function updateFollowCamera(immediate = false): void {
    if (!camera || !controls) return;
    if (!immediate && !cameraFollowEnabled.value) return;

    const center = playerCollider.getCenter(playerCenter);
    const target = center.clone().add(cameraTargetOffset);
    const cameraTarget = center.clone().add(cameraOffset);

    if (immediate) {
        camera.position.copy(cameraTarget);
        controls.target.copy(target);
    } else {
        camera.position.lerp(cameraTarget, 0.1);
        controls.target.lerp(target, 0.16);
    }
}

function resetCharacterBinding(): void {
    syncAnimations();
    const first = animations.value[0]?.index ?? -1;
    const second = animations.value[1]?.index ?? first;
    const third = animations.value[2]?.index ?? first;
    idleAnimationIndex.value = matchAnimation(undefined, ['idle', 'wait', 'stand', 'loop']);
    walkAnimationIndex.value = matchAnimation(undefined, ['walk', 'move', 'run']);
    attackAnimationIndex.value = matchAnimation(undefined, ['attack', 'atk', 'hit', 'skill']);
    if (idleAnimationIndex.value < 0) idleAnimationIndex.value = first;
    if (walkAnimationIndex.value < 0) walkAnimationIndex.value = second;
    if (attackAnimationIndex.value < 0) attackAnimationIndex.value = third;
    enterIdle();
}

function openLocalFileDialog(): void {
    fileInputRef.value?.click();
}

async function handleLocalFileChange(event: Event): Promise<void> {
    const spicaBridge = bridge.value;
    const input = event.target instanceof HTMLInputElement ? event.target : null;
    const files = Array.from(input?.files ?? []);
    if (!spicaBridge || files.length === 0) {
        releaseFileInput(input);
        return;
    }

    loading.value = true;
    modelStatus.value = '正在载入本地模型';
    currentInstance.value = null;
    animations.value = [];
    resetMovementInput();

    try {
        spicaBridge.clear();
        modelScale.value = 1;
        resetPlayer();
        const result = await spicaBridge.loadFiles(files, {
            shadingMode: 'lit',
            autoPlayFirstAnimation: false,
        });
        if (!result.ok) throw new Error(result.message || '本地模型载入失败');

        currentInstance.value = result.instances[0] ?? null;
        if (!currentInstance.value) throw new Error('没有生成可用的 Spica 模型实例');

        resetPlayer();
        fitModelToPlayer();
        resetCharacterBinding();
        modelStatus.value = `已导入：${files.map((file) => file.name).join(', ')}`;
    } catch (error) {
        modelStatus.value = error instanceof Error ? error.message : '本地模型载入失败';
        console.warn(error);
    } finally {
        loading.value = false;
        releaseFileInput(input);
    }
}

function playAnimationByIndex(index: number): void {
    if (index < 0) return;
    currentInstance.value?.playByIndex(index);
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

function startMove(key: MoveKey, label: string): void {
    if (!currentInstance.value) return;
    const wasMoving = movingKeys.size > 0;
    movingKeys.add(key);
    keyStates[key] = true;
    moveLabel.value = label;
    if (characterState.value !== 'attack' && !wasMoving) {
        enterWalk(label);
    }
}

function stopMove(key: MoveKey): void {
    movingKeys.delete(key);
    keyStates[key] = false;
    if (characterState.value === 'attack') return;
    if (movingKeys.size === 0) {
        enterIdle();
    }
}

function triggerAttack(): void {
    if (!currentInstance.value || attackAnimationIndex.value < 0 || characterState.value === 'attack') return;
    characterState.value = 'attack';
    moveLabel.value = '攻击';
    attackStartedAt.value = performance.now();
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

function updateStateMachine(): void {
    if (characterState.value !== 'attack') return;
    const attack = animations.value.find((animation) => animation.index === attackAnimationIndex.value);
    const durationMs = Math.max(300, ((attack?.frames ?? 30) / 30) * 1000);
    if (performance.now() - attackStartedAt.value >= durationMs) {
        finishAttack();
    }
}

function getForwardVector(): THREE.Vector3 {
    if (!camera) return worldForward.set(0, 0, -1);
    camera.getWorldDirection(worldForward);
    worldForward.y = 0;
    worldForward.normalize();
    return worldForward;
}

function getSideVector(): THREE.Vector3 {
    const forward = getForwardVector();
    worldSide.crossVectors(forward, camera?.up ?? new THREE.Vector3(0, 1, 0)).normalize();
    return worldSide;
}

function playerCollisions(): void {
    const result = worldOctree.capsuleIntersect(playerCollider);
    playerOnFloor = false;

    if (result) {
        playerOnFloor = result.normal.y > 0;
        if (!playerOnFloor) {
            playerVelocity.addScaledVector(result.normal, -result.normal.dot(playerVelocity));
        }
        playerCollider.translate(result.normal.multiplyScalar(result.depth));
    }
}

function updatePlayer(deltaTime: number): void {
    const delta = Math.min(0.05, deltaTime);
    let damping = Math.exp(-4 * delta) - 1;

    if (!playerOnFloor) {
        playerVelocity.y -= GRAVITY * delta;
        damping *= 0.2;
    }

    playerVelocity.addScaledVector(playerVelocity, damping);

    playerDirection.set(0, 0, 0);
    if (keyStates.w) playerDirection.add(getForwardVector());
    if (keyStates.s) playerDirection.sub(getForwardVector());
    if (keyStates.a) playerDirection.sub(getSideVector());
    if (keyStates.d) playerDirection.add(getSideVector());

    if (playerDirection.lengthSq() > 0) {
        playerDirection.normalize();
        playerVelocity.add(playerDirection.multiplyScalar(MOVE_SPEED * delta));
    }

    const deltaPosition = playerVelocity.clone().multiplyScalar(delta);
    playerCollider.translate(deltaPosition);
    playerCollisions();

    if (playerCollider.end.y < -30) {
        resetPlayer();
    }

    updateSpicaCharacterTransform();
    updateFollowCamera();
}

function updateRendererSize(): void {
    if (!hostRef.value || !renderer || !camera) return;
    const rect = hostRef.value.getBoundingClientRect();
    const width = Math.floor(rect.width);
    const height = Math.floor(rect.height);
    if (width <= 0 || height <= 0) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
}

function scheduleRendererResize(): void {
    if (resizeFrameId !== null) return;
    resizeFrameId = window.requestAnimationFrame(() => {
        resizeFrameId = null;
        updateRendererSize();
    });
}

function createScene(): void {
    if (!hostRef.value) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50, 1, 0.1, 500);
    camera.position.set(26, 22, 42);

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    hostRef.value.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 2.2, 18);
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 14;
    controls.maxDistance = 120;

    hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x6f8f62, 1.85);
    sunlight = new THREE.DirectionalLight(0xffd166, 2.35);
    sunlight.position.set(26, 42, 18);
    sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(2048, 2048);
    sunlight.shadow.camera.left = -70;
    sunlight.shadow.camera.right = 70;
    sunlight.shadow.camera.top = 70;
    sunlight.shadow.camera.bottom = -70;
    sunlight.shadow.camera.near = 1;
    sunlight.shadow.camera.far = 130;

    const fill = new THREE.DirectionalLight(0x9ad5ff, 0.72);
    fill.position.set(-30, 18, -26);
    scene.add(hemiLight, sunlight, fill);

    applyScenePreset();
    updateRendererSize();

    bridge.value = createSpicaSceneBridge(scene, renderer, {
        nameMater: true,
        defaultShadingMode: 'lit',
        autoPlayFirstAnimation: false,
        collisionEnabled: false,
        collisionVisible: false,
        secondaryMotionEnabled: false,
    });

    clock = new THREE.Timer();
}

function startLoop(): void {
    if (animationFrameId !== null) return;

    const tick = (timestamp?: number) => {
        if (!renderer || !scene || !camera || !clock) return;
        animationFrameId = window.requestAnimationFrame(tick);

        clock.update(timestamp);
        const delta = clock.getDelta();
        updatePlayer(delta);
        controls?.update();
        bridge.value?.update(delta);
        updateStateMachine();
        if (accentGroup) accentGroup.rotation.y += delta * 0.08;
        renderer.render(scene, camera);
    };

    tick();
}

function stopLoop(): void {
    if (animationFrameId === null) return;
    window.cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
}

function handleKeyDown(event: KeyboardEvent): void {
    if (isFormKeyboardTarget(event.target)) return;
    const key = event.key.toLowerCase();
    if (event.repeat && ['w', 'a', 's', 'd'].includes(key)) return;
    if (key === 'w') startMove('w', '前进');
    else if (key === 'a') startMove('a', '左移');
    else if (key === 's') startMove('s', '后退');
    else if (key === 'd') startMove('d', '右移');
    else if (key === ' ' && playerOnFloor) playerVelocity.y = JUMP_SPEED;
    else if (key === 'j') triggerAttack();
    else return;
    event.preventDefault();
}

function handleKeyUp(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();
    if (!['w', 'a', 's', 'd'].includes(key)) return;
    stopMove(key as MoveKey);
    event.preventDefault();
}

onMounted(() => {
    createScene();
    resizeObserver = new ResizeObserver(scheduleRendererResize);
    if (hostRef.value) resizeObserver.observe(hostRef.value);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', resetMovementInput);
    startLoop();
});

onBeforeUnmount(() => {
    stopLoop();
    if (resizeFrameId !== null) {
        window.cancelAnimationFrame(resizeFrameId);
        resizeFrameId = null;
    }
    resizeObserver?.disconnect();
    resizeObserver = null;
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('blur', resetMovementInput);

    bridge.value?.dispose();
    bridge.value = null;
    controls?.dispose();
    controls = null;

    disposeObject(groundMesh);
    disposeObject(accentGroup);
    disposeObject(worldGroup);
    disposeObject(skyDome);
    scene?.clear();
    renderer?.dispose();
    renderer?.domElement.remove();

    currentInstance.value = null;
    scene = null;
    camera = null;
    renderer = null;
    clock = null;
    worldGroup = null;
});
</script>

<style scoped>
.three-demo-page {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 340px;
    width: 100%;
    min-height: calc(100dvh - 60px);
    background: #101820;
    color: #eef2f7;
    overflow: hidden;
}

.three-stage {
    position: relative;
    width: 100%;
    height: clamp(520px, calc(100dvh - 60px), 900px);
    min-height: 0;
    overflow: hidden;
    background: #a9c7dc;
    contain: layout size paint;
}

.three-stage :deep(canvas) {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
}

.hud {
    position: absolute;
    left: 18px;
    top: 18px;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-width: min(360px, calc(100% - 36px));
    padding: 10px 12px;
    border: 1px solid rgba(15, 23, 42, 0.16);
    border-radius: 8px;
    background: rgba(248, 250, 252, 0.78);
    color: #172033;
    backdrop-filter: blur(10px);
}

.hud strong {
    font-size: 13px;
}

.hud span {
    font-size: 12px;
    overflow-wrap: anywhere;
}

.panel {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: clamp(520px, calc(100dvh - 60px), 900px);
    min-height: 0;
    padding: 16px;
    overflow: auto;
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

.file-input {
    display: none;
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
    flex-wrap: wrap;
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

.check-field {
    display: flex;
    gap: 8px;
    align-items: center;
    color: #cbd5e1;
    font-size: 13px;
}

.check-field input {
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
    overflow-wrap: anywhere;
}

.pad {
    display: grid;
    grid-template-columns: repeat(3, 42px);
    grid-template-areas:
        ". w ."
        "a s d";
    gap: 8px;
}

.pad button {
    width: 42px;
    height: 38px;
    padding: 0;
}

.pad button:nth-child(1) {
    grid-area: w;
}

.pad button:nth-child(2) {
    grid-area: a;
}

.pad button:nth-child(3) {
    grid-area: s;
}

.pad button:nth-child(4) {
    grid-area: d;
}

@media (max-width: 900px) {
    .three-demo-page {
        grid-template-columns: 1fr;
        min-height: 100dvh;
        overflow: auto;
    }

    .three-stage {
        height: clamp(360px, 64dvh, 620px);
        min-height: 0;
    }

    .panel {
        height: auto;
        min-height: 0;
    }

    .panel {
        border-left: 0;
        border-top: 1px solid rgba(148, 163, 184, 0.2);
    }
}
</style>
