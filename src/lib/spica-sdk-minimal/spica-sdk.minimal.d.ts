import { Box3 } from 'three';
import * as THREE from 'three';

export declare interface AnimInfo {
    index: number;
    name: string;
    frames: number;
}

declare interface AnimInfo_2 {
    index: number;
    name: string;
    frames: number;
}

/**
 * 文件职责：资源实例中立契约入口。
 * 作为资源契约的唯一主定义文件，
 * 对外提供 resource/projection 语义的类型命名。
 */
/** Neutral 3-component vector. THREE.Vector3 / THREE.Euler are structurally compatible. */
declare type AssetVec3 = {
    x: number;
    y: number;
    z: number;
};

export declare interface BackendAnimInfo {
    index: number;
    name: string;
    frames: number;
}

export declare interface BackendModelInfo {
    index: number;
    name: string;
    meshCount: number;
}

declare class BinaryDeserializer extends BinarySerialization {
    Reader: BinaryReader;
    private objects;
    constructor(buffer: ArrayBuffer | Uint8Array, options: SerializationOptions);
    deserialize<T>(type: {
        new (): T;
    }): T;
    Deserialize<T>(type: {
        new (): T;
    }): T;
    private readString;
    private readValue;
}

declare class BinaryReader {
    get BaseStream(): any;
    get baseStream(): any;
    private view;
    private position;
    constructor(buffer: ArrayBuffer | Uint8Array);
    get Position(): number;
    set Position(val: number);
    get Length(): number;
    get Buffer(): ArrayBufferLike;
    seek(offset: number, origin?: number | string): void;
    readByte(): number;
    readSByte(): number;
    readUInt16(): number;
    readInt16(): number;
    readUInt32(): number;
    readUInt64(): bigint;
    readInt32(): number;
    readSingle(): number;
    readBytes(count: number): Uint8Array;
    readNullTerminatedString(): string;
    readPaddedString(length: number): string;
    readByteLengthString(): string;
    readIntLengthString(): string;
    readVector2(): Vector2;
    readVector3(): Vector3;
    readVector4(): Vector4;
    readQuaternion(): Quaternion;
    /**
     * 读取 count 个 float32 并以 Float32Array 返回（小端序）。
     * 对齐时零拷贝 overlay；未对齐时复制到新缓冲区。
     */
    readFloat32Array(count: number): Float32Array;
    /**
     * 读取 count 个 int32 并以 Int32Array 返回（小端序）。
     * 对齐时零拷贝 overlay；未对齐时复制到新缓冲区。
     */
    readInt32Array(count: number): Int32Array;
    align(alignment: number): void;
    readMatrix4x4(): Matrix4x4;
    ReadByte(): number;
    ReadSByte(): number;
    ReadUInt16(): number;
    ReadInt16(): number;
    ReadUInt32(): number;
    ReadInt32(): number;
    ReadSingle(): number;
    ReadBytes(count: number): Uint8Array<ArrayBufferLike>;
    ReadUInt64(): bigint;
    readNullTerminatedStringUtf16(): string;
}

declare class BinarySerialization {
    BaseStream: any;
    Options: SerializationOptions;
    FileVersion: number;
    constructor(BaseStream: any, Options: SerializationOptions);
    protected getFieldsSorted(objectType: any): Generator<string>;
}

declare class BinarySerializer extends BinarySerialization {
    Writer: BinaryWriter;
    Sections: Map<number, RefValue[]>;
    constructor(options: SerializationOptions);
    serialize(obj: any): void;
    AddSectionValue(sectionId: number, value: any): void;
    WriteValue(val: any): void;
}

/**
 * 将原始数据类型写入二进制缓冲区。
 * 模拟带可增长缓冲区的 C# System.IO.BinaryWriter。
 */
declare class BinaryWriter {
    private _buffer;
    private _position;
    private _length;
    constructor(capacity?: number);
    get Position(): number;
    set Position(value: number);
    get Buffer(): Uint8Array;
    private EnsureCapacity;
    private UpdateLength;
    seek(offset: number, origin?: number): void;
    writeByte(value: number): void;
    writeSByte(value: number): void;
    writeInt16(value: number): void;
    writeUInt16(value: number): void;
    writeInt32(value: number): void;
    writeUInt32(value: number): void;
    writeFloat(value: number): void;
    writeNullTerminatedString(value: string): void;
    writeNullTerminatedStringUtf16(value: string): void;
}

/**
 * Data 模块：BoneIndices类。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare class BoneIndices {
    b0: number;
    b1: number;
    b2: number;
    b3: number;
    get(Index: number): number;
    set(Index: number, value: number): void;
}

/** Camera look-at 行为可配置参数（与 BoneLookAtController 同结构）。 */
declare type BoneLookAtCameraConfig = {
    deadzoneRad: number;
    rampEndRad: number;
    zeroRad: number;
    maxRyRad: number;
    speedRadPerSec: number;
};

declare type BoneLookAtMode = 'disabled' | 'camera' | 'mouse' | 'target';

/**
 * Data 模块：BoneWeights类。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare class BoneWeights {
    w0: number;
    w1: number;
    w2: number;
    w3: number;
    get(Index: number): number;
    set(Index: number, value: number): void;
}

/** 文件职责：Spica SDK 公共类型。
 * 这里不暴露 THREE.*，保持 Web SDK 的公共 API 与具体渲染后端解耦。
 */
export declare type BuiltinRenderBackendKind = 'three' | 'babylon' | 'expo-three';

declare type BuiltinRenderBackendKind_2 = 'three' | 'babylon' | 'expo-three';

export declare function createSpicaSceneBridge(scene: THREE.Scene, renderer: THREE.WebGLRenderer, options?: SpicaSceneBridgeOptions): SpicaSceneBridge;

export declare function createSpicaSdkRuntime(options: SpicaSdkRuntimeCreateOptions): SpicaSdkRuntimeApi;

declare function createSpicaThreeSdk(options?: SpicaSdkCreateOptions): Promise<SpicaSdkRuntimeApi>;
export { createSpicaThreeSdk as createSpicaSdk }
export { createSpicaThreeSdk }
export { createSpicaThreeSdk as createSpicaWebSdk }

export declare const createThreeRenderBackendFactory: () => RenderBackendFactory;

export declare const createThreeRenderConsumerFactory: () => SpicaRenderConsumerFactory;

export declare type CustomRenderBackendKind = 'webgl2' | (string & {});

declare type CustomRenderBackendKind_2 = 'webgl2' | (string & {});

/**
 * H3D 顶层对象，承载解析后全部资源字典。
 */
declare class H3D {
    Models: H3DDict<H3DModel>;
    Materials: H3DDict<H3DMaterialParams>;
    Shaders: H3DDict<H3DShader>;
    Textures: H3DDict<H3DTexture>;
    LUTs: H3DDict<H3DLUT>;
    Lights: H3DDict<H3DLight>;
    Cameras: H3DDict<H3DCamera>;
    Fogs: H3DDict<H3DFog>;
    SkeletalAnimations: H3DDict<H3DAnimation>;
    MaterialAnimations: H3DDict<H3DMaterialAnim>;
    VisibilityAnimations: H3DDict<H3DAnimation>;
    LightAnimations: H3DDict<H3DAnimation>;
    CameraAnimations: H3DDict<H3DAnimation>;
    FogAnimations: H3DDict<H3DAnimation>;
    Scenes: H3DDict<H3DScene>;
    BackwardCompatibility: number;
    ForwardCompatibility: number;
    ConverterVersion: number;
    Flags: H3DFlags;
    constructor();
    static Open(data: Uint8Array): H3D;
    Merge(sceneData: H3D): void;
    /**
     * 构建统一重命名映射。
     * 同一原始动画名在多个动画字典中必须映射到同一新名称。
     */
    private buildAnimRenameMap;
    private addUniqueWithMap;
    private addUnique;
}

declare class H3DAmbientLight {
    Color: RGBA;
}

declare class H3DAnimation implements INamed, ICustomSerialization {
    private _Name;
    get Name(): string;
    set Name(value: string);
    AnimationFlags: H3DAnimationFlags;
    AnimationType: H3DAnimationType;
    CurvesCount: number;
    FramesCount: number;
    Elements: H3DAnimationElement[];
    MetaData: H3DMetaData | null;
    constructor();
    deserialize(Deserializer: BinaryDeserializer): void;
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
}

declare class H3DAnimationElement implements INamed {
    private _Name;
    get Name(): string;
    set Name(value: string);
    TargetType: H3DTargetType;
    PrimitiveType: H3DPrimitiveType;
    private _Content;
    get Content(): any;
    set Content(value: any);
    constructor();
}

/**
 * CtrH3D 核心结构 模块：H3DAnimationFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DAnimationFlags {
    IsLooping = 1,
    IsConstant = 2
}

/**
 * CtrH3D 核心结构 模块：H3DAnimationType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DAnimationType {
    Skeletal = 0,
    Material = 1,
    Visibility = 2,
    Light = 3,
    Camera = 4,
    Fog = 5
}

/**
 * CtrH3D 核心结构 模块：H3DBillboardMode枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DBillboardMode {
    Off = 0,
    World = 2,
    WorldViewpoint = 3,
    Screen = 4,
    ScreenViewpoint = 5,
    YAxial = 6,
    YAxialViewpoint = 7
}

declare class H3DBone implements INamed {
    private _Flags;
    get Flags(): H3DBoneFlags;
    set Flags(value: H3DBoneFlags);
    get BillboardMode(): H3DBillboardMode;
    set BillboardMode(value: H3DBillboardMode);
    ParentIndex: number;
    Scale: Vector3;
    Rotation: Vector3;
    Translation: Vector3;
    InverseTransform: Matrix3x4;
    private _Name;
    get Name(): string;
    set Name(value: string);
    MetaData: H3DMetaData | null;
    get Transform(): Matrix4x4;
    constructor();
    GetWorldTransform(Skeleton: H3DDict<H3DBone>): Matrix4x4;
    CalculateTransform(Skeleton: H3DDict<H3DBone>): void;
}

/**
 * CtrH3D 核心结构 模块：H3DBoneFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DBoneFlags {
    IsMatrixDirty = 2,
    IsWorldMatrixUpdated = 4,
    IsCallBackEnabled = 16,
    IsSegmentScaleCompensate = 4194304,
    IsScaleUniform = 8388608,
    IsScaleVolumeOne = 33554432,
    IsRotationZero = 67108864,
    IsTranslationZero = 134217728,
    IsHiScaleUniform = 268435456,
    IsHiScaleVolumeOne = 536870912,
    IsHiRotationZero = 1073741824,
    IsHiTranslationZero = -2147483648
}

/**
 * CtrH3D 核心结构 模块：H3DBoneScaling枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DBoneScaling {
    Standard = 0,
    Maya = 1,
    SoftImage = 2
}

/**
 * CtrH3D 核心结构 模块：H3DBumpMode枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DBumpMode {
    NotUsed = 0,
    AsBump = 1,
    AsTangent = 2
}

declare class H3DCamera implements INamed {
    private _Name;
    get Name(): string;
    set Name(value: string);
    TransformScale: Vector3;
    TransformRotation: Vector3;
    TransformTranslation: Vector3;
    ViewType: H3DCameraViewType;
    ProjectionType: H3DCameraProjectionType;
    Flags: H3DCameraFlags;
    WScale: number;
    View: H3DCameraViewAim | H3DCameraViewLookAt | H3DCameraViewRotation | null;
    Projection: H3DCameraProjectionPerspective | H3DCameraProjectionOrthogonal | null;
    MetaData: H3DMetaData | null;
    constructor();
}

/**
 * CtrH3D 核心结构 模块：H3DCameraFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DCameraFlags {
    IsInheritingTargetRotation = 1,
    IsInheritingTargetTranslation = 2,
    IsInheritingUpRotation = 4
}

/**
 * CtrH3D 核心结构 模块：H3DCameraProjectionOrthogonal类。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare class H3DCameraProjectionOrthogonal {
    ZNear: number;
    ZFar: number;
    AspectRatio: number;
    Height: number;
}

/**
 * CtrH3D 核心结构 模块：H3DCameraProjectionPerspective类。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare class H3DCameraProjectionPerspective {
    ZNear: number;
    ZFar: number;
    AspectRatio: number;
    FOVY: number;
}

/**
 * CtrH3D 核心结构 模块：H3DCameraProjectionType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DCameraProjectionType {
    Perspective = 0,
    Orthogonal = 1
}

declare class H3DCameraViewAim {
    Target: Vector3;
    Twist: number;
}

declare class H3DCameraViewLookAt {
    Target: Vector3;
    UpVector: Vector3;
}

declare class H3DCameraViewRotation {
    Rotation: Vector3;
}

/**
 * CtrH3D 核心结构 模块：H3DCameraViewType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DCameraViewType {
    Aim = 0,
    LookAt = 1,
    Rotate = 2
}

/**
 * H3D 字典实现。
 * 使用 Patricia 树进行名称索引查找，并保持元素顺序访问能力。
 */
declare class H3DDict<T extends INamed> implements IPatriciaDict<T>, ICustomSerialization {
    Values: T[];
    NameTree: H3DPatriciaTree;
    itemType: any;
    constructor(itemType?: any);
    add(item: T): void;
    push(item: T): void;
    Deserialize(d: BinaryDeserializer): void;
    Serialize(s: BinarySerializer): boolean;
    get Count(): number;
    get IsReadOnly(): boolean;
    get(key: number | string): T | undefined;
    set(key: number | string, value: T): void;
    getItem(key: string): T;
    setItem(key: string, value: T): void;
    ContainsName(Name: string): boolean;
    Find(Name: string): number;
    Contains(item: T | string): boolean;
    Add(Value: T): void;
    Insert(Index: number, Value: T): void;
    Remove(Value: T): boolean;
    Clear(): void;
    CopyTo(array: T[], arrayIndex: number): void;
    [Symbol.iterator](): Iterator<T>;
    [index: number]: T;
}

/**
 * CtrH3D 核心结构 模块：H3DFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DFlags {
    IsFromNewConverter = 1,
    IsInitialized = 2,
    IsUnInitDisabled = 4
}

declare class H3DFog implements INamed {
    get Name(): string;
    set Name(value: string);
}

/**
 * CtrH3D 核心结构 模块：H3DFragmentFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DFragmentFlags {
    IsBumpRenormalizeEnabled = 1,
    IsClampHighLightEnabled = 2,
    IsLUTDist0Enabled = 4,
    IsLUTDist1Enabled = 8,
    IsLUTReflectionEnabled = 16,
    IsLUTGeoFactor0Enabled = 32,
    IsLUTGeoFactor1Enabled = 64,
    IsLUTGeoFactorEnabled = 96
}

declare class H3DFragmentLight {
    AmbientColor: RGBA;
    DiffuseColor: RGBA;
    Specular0Color: RGBA;
    Specular1Color: RGBA;
    Direction: Vector3;
    private DistanceSamplerPtr;
    private AngleSamplerPtr;
    AttenuationStart: number;
    AttenuationEnd: number;
    DistanceLUTTableName: string;
    DistanceLUTSamplerName: string;
    AngleLUTTableName: string;
    AngleLUTSamplerName: string;
}

/**
 * CtrH3D 核心结构 模块：H3DFresnelSelector枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DFresnelSelector {
    No = 0,
    Pri = 1,
    Sec = 2,
    PriSec = 3
}

declare class H3DHemisphereLight {
    GroundColor: Vector4;
    SkyColor: Vector4;
    Direction: Vector3;
    LerpFactor: number;
}

declare class H3DLight implements INamed {
    private _Name;
    get Name(): string;
    set Name(value: string);
    TransformScale: Vector3;
    TransformRotation: Vector3;
    TransformTranslation: Vector3;
    Type: H3DLightType;
    private Enabled;
    get IsEnabled(): boolean;
    set IsEnabled(value: boolean);
    Flags: H3DLightFlags;
    private LUTConfig;
    get LUTInput(): PICALUTInput;
    set LUTInput(value: PICALUTInput);
    get LUTScale(): PICALUTScale;
    set LUTScale(value: PICALUTScale);
    MetaData: H3DMetaData | null;
    Content: H3DHemisphereLight | H3DAmbientLight | H3DVertexLight | H3DFragmentLight | null;
    constructor();
}

/**
 * CtrH3D 核心结构 模块：H3DLightFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DLightFlags {
    IsTwoSidedDiffuse = 1,
    HasDistanceAttenuation = 2
}

/**
 * CtrH3D 核心结构 模块：H3DLightType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DLightType {
    Hemisphere = 1,
    Ambient = 2,
    Vertex = 4,
    Fragment = 8,
    VertexDir = 5,
    VertexPoint = 6,
    VertexSpot = 7,
    FragmentDir = 9,
    FragmentPoint = 10,
    FragmentSpot = 11
}

declare class H3DLUT implements INamed {
    Samplers: H3DLUTSampler[];
    private _Name;
    get Name(): string;
    set Name(value: string);
    constructor();
}

/**
 * CtrH3D 核心结构 模块：H3DLUTFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DLUTFlags {
    IsAbsolute = 1
}

declare class H3DLUTSampler implements ICustomSerialization, INamed {
    Flags: H3DLUTFlags;
    private Commands;
    private _Name;
    get Name(): string;
    set Name(value: string);
    private _Table;
    get Table(): Float32Array;
    set Table(value: Float32Array);
    constructor();
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
}

declare class H3DMaterial implements ICustomSerialization, INamed {
    MaterialParams: H3DMaterialParams;
    Texture0: H3DTexture | null;
    Texture1: H3DTexture | null;
    Texture2: H3DTexture | null;
    private TextureCommands;
    TextureMappers: H3DTextureMapper[];
    RenderLayer: number;
    RenderPriority: number;
    private TextureMappersCompat;
    Texture0Name: string;
    Texture1Name: string;
    Texture2Name: string;
    private _Name;
    get Name(): string;
    set Name(value: string);
    EnabledTextures: boolean[];
    constructor();
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
}

declare class H3DMaterialAnim extends H3DAnimation {
    TextureNames: string[];
    constructor(Anim?: H3DAnimation);
}

/**
 * CtrH3D 核心结构 模块：H3DMaterialFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DMaterialFlags {
    IsFragmentLightingEnabled = 1,
    IsVertexLightingEnabled = 2,
    IsHemiSphereLightingEnabled = 4,
    IsHemiSphereOcclusionEnabled = 8,
    IsFogEnabled = 16,
    IsPolygonOffsetEnabled = 32,
    IsParamCommandSourceAccessible = 64,
    IsFragmentLightingCommandCacheUpdated = 128,
    IsFragmentLightingPolygonOffsetDirty = 256,
    IsLightColorMutable = 512,
    IsCombinerConstantMutable = 1024,
    IsBlendColorMutable = 2048,
    IsTextureCoord0Mutable = 4096,
    IsTextureCoord1Mutable = 8192,
    IsTextureCoord2Mutable = 16384,
    IsTextureBorderColorMutable = 32768
}

declare class H3DMaterialParams implements ICustomSerialization, INamed {
    private UniqueId;
    Flags: H3DMaterialFlags;
    FragmentFlags: H3DFragmentFlags;
    private FrameAccessOffset;
    MaterialShader: H3DMaterialShader;
    TextureCoords: H3DTextureCoord[];
    LightSetIndex: number;
    FogIndex: number;
    EmissionColor: RGBA;
    AmbientColor: RGBA;
    DiffuseColor: RGBA;
    Specular0Color: RGBA;
    Specular1Color: RGBA;
    Constant0Color: RGBA;
    Constant1Color: RGBA;
    Constant2Color: RGBA;
    Constant3Color: RGBA;
    Constant4Color: RGBA;
    Constant5Color: RGBA;
    BlendColor: RGBA;
    ColorScale: number;
    private Dist0SamplerPtr;
    private Dist1SamplerPtr;
    private FresnelSamplerPtr;
    private ReflecRSamplerPtr;
    private ReflecGSamplerPtr;
    private ReflecBSamplerPtr;
    private LayerConfig;
    get TranslucencyKind(): H3DTranslucencyKind;
    set TranslucencyKind(value: H3DTranslucencyKind);
    get TexCoordConfig(): H3DTexCoordConfig;
    set TexCoordConfig(value: H3DTexCoordConfig);
    FresnelSelector: H3DFresnelSelector;
    BumpMode: H3DBumpMode;
    BumpTexture: number;
    private LUTConfigCommands;
    private ConstantColors;
    get Constant0Assignment(): number;
    set Constant0Assignment(v: number);
    get Constant1Assignment(): number;
    set Constant1Assignment(v: number);
    get Constant2Assignment(): number;
    set Constant2Assignment(v: number);
    get Constant3Assignment(): number;
    set Constant3Assignment(v: number);
    get Constant4Assignment(): number;
    set Constant4Assignment(v: number);
    get Constant5Assignment(): number;
    set Constant5Assignment(v: number);
    PolygonOffsetUnit: number;
    private FragmentShaderCommands;
    LUTDist0TableName: string;
    LUTDist1TableName: string;
    LUTFresnelTableName: string;
    LUTReflecRTableName: string;
    LUTReflecGTableName: string;
    LUTReflecBTableName: string;
    LUTDist0SamplerName: string;
    LUTDist1SamplerName: string;
    LUTFresnelSamplerName: string;
    LUTReflecRSamplerName: string;
    LUTReflecGSamplerName: string;
    LUTReflecBSamplerName: string;
    ShaderReference: string;
    ModelReference: string;
    MetaData: H3DMetaData | null;
    LUTInputAbsolute: PICALUTInAbs;
    LUTInputSelection: PICALUTInSel;
    LUTInputScale: PICALUTInScale;
    TexEnvStages: PICATexEnvStage[];
    TexEnvBufferColor: RGBA;
    ColorOperation: PICAColorOperation;
    BlendFunction: PICABlendFunction;
    LogicalOperation: PICALogicalOp;
    AlphaTest: PICAAlphaTest;
    StencilTest: PICAStencilTest;
    StencilOperation: PICAStencilOperation;
    DepthColorMask: PICADepthColorMask;
    FaceCulling: PICAFaceCulling;
    ColorBufferRead: boolean;
    ColorBufferWrite: boolean;
    StencilBufferRead: boolean;
    StencilBufferWrite: boolean;
    DepthBufferRead: boolean;
    DepthBufferWrite: boolean;
    TextureSources: number[];
    get Name(): string;
    set Name(value: string);
    VtxShaderUniforms: Map<number, Vector4>;
    GeoShaderUniforms: Map<number, Vector4>;
    constructor();
    private GenerateUniqueId;
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
}

declare class H3DMaterialShader implements ICustomSerialization {
    constructor();
    Deserialize(Deserializer: BinaryDeserializer): boolean;
    Serialize(Serializer: BinarySerializer): boolean;
}

declare class H3DMesh implements ICustomSerialization, ICustomSerializeCmd {
    MaterialIndex: number;
    private Flags;
    NodeIndex: number;
    private Key;
    get Type(): H3DMeshType;
    set Type(value: H3DMeshType);
    get Skinning(): H3DMeshSkinning;
    set Skinning(value: H3DMeshSkinning);
    get Priority(): number;
    set Priority(value: number);
    get Layer(): number;
    set Layer(value: number);
    private EnableCommands;
    SubMeshes: H3DSubMesh[];
    private DisableCommands;
    MeshCenter: Vector3;
    Parent: H3DModel | null;
    private UserDefinedAddress;
    MetaData: H3DMetaData | null;
    RawBuffer: Uint8Array;
    VertexStride: number;
    Attributes: PICAAttribute[];
    FixedAttributes: PICAFixedAttribute[];
    PositionOffset: Vector4;
    constructor();
    UpdateBoolUniforms(Material: H3DMaterial): void;
    GetVertices(): PICAVertex[];
    Serialize(Serializer: BinarySerializer): boolean;
    Deserialize(Deserializer: BinaryDeserializer): void;
    SerializeCmd(Serializer: BinarySerializer, Value: any): void;
}

/**
 * CtrH3D 核心结构 模块：H3DMeshSkinning枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DMeshSkinning {
    Mixed = 0,
    Rigid = 1,
    Smooth = 2
}

/**
 * CtrH3D 核心结构 模块：H3DMeshType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DMeshType {
    Normal = 0,
    Silhouette = 1
}

declare class H3DMetaData implements IPatriciaDict<H3DMetaDataValue> {
    private Values;
    constructor();
    get Count(): number;
    get IsReadOnly(): boolean;
    get(key: number | string): H3DMetaDataValue | undefined;
    set(key: number | string, value: H3DMetaDataValue): void;
    /** IPatriciaDict 接口代理到内部 H3DDict。 */
    getItem(key: string): H3DMetaDataValue;
    setItem(key: string, value: H3DMetaDataValue): void;
    ContainsName(Name: string): boolean;
    Insert(Index: number, Value: H3DMetaDataValue): void;
    Find(Name: string): number;
    /** 基础集合操作。 */
    Add(item: H3DMetaDataValue): void;
    Clear(): void;
    Contains(item: H3DMetaDataValue): boolean;
    CopyTo(array: H3DMetaDataValue[], arrayIndex: number): void;
    Remove(item: H3DMetaDataValue): boolean;
    [Symbol.iterator](): Iterator<H3DMetaDataValue>;
    /** 数字索引签名，保持与接口定义一致。 */
    [index: number]: H3DMetaDataValue;
}

/**
 * CtrH3D 核心结构 模块：H3DMetaDataType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DMetaDataType {
    Integer = 0,
    Single = 1,
    ASCIIString = 2,
    UnicodeString = 3,
    BoundingBox = 4,
    VertexData = 5
}

declare class H3DMetaDataValue implements INamed {
    private _Name;
    get Name(): string;
    set Name(value: string);
    Type: H3DMetaDataType;
    private _Values;
    get Values(): any;
    set Values(val: any);
    constructor(Name?: string, Value?: any);
}

declare class H3DModel implements INamed {
    Flags: H3DModelFlags;
    BoneScaling: H3DBoneScaling;
    SilhouetteMaterialsCount: number;
    WorldTransform: Matrix3x4;
    Materials: H3DDict<H3DMaterial>;
    Meshes: H3DMesh[];
    MeshesLayer0: H3DMesh[];
    MeshesLayer1: H3DMesh[];
    MeshesLayer2: H3DMesh[];
    MeshesLayer3: H3DMesh[];
    SubMeshCullings: H3DSubMeshCulling[];
    Skeleton: H3DDict<H3DBone>;
    MeshNodesVisibility: boolean[];
    private _Name;
    get Name(): string;
    set Name(value: string);
    MeshNodesCount: number;
    MeshNodesTree: H3DPatriciaTree;
    private UserDefinedAddress;
    MetaData: H3DMetaData | null;
    constructor();
    AddMesh(Mesh: H3DMesh): void;
}

/**
 * CtrH3D 核心结构 模块：H3DModelFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DModelFlags {
    IsDrawingEnabled = 1,
    HasSkeleton = 2,
    HasSubMeshCulling = 4,
    HasSilhouette = 8
}

/**
 * H3D 名称树实现。
 * 用于名称到索引的快速查找，并支持序列化与重建。
 */
declare class H3DPatriciaTree implements ICustomSerialization, Iterable<string>, INameIndexed {
    private Nodes;
    private Names;
    private TreeNeedsRebuild;
    get Count(): number;
    /** 按索引获取名称。 */
    GetName(index: number): string | undefined;
    /** 获取全部名称的只读视图。 */
    GetNames(): readonly string[];
    private static readonly DuplicateKeysEx;
    constructor();
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
    [Symbol.iterator](): Iterator<string>;
    Contains(Name: string): boolean;
    Find(Name: string | number): any;
    Add(Name: string): void;
    Insert(Index: number, Name: string): void;
    Remove(Name: string): void;
    Clear(): void;
    private RebuildTree;
}

/**
 * CtrH3D 核心结构 模块：H3DPrimitiveType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DPrimitiveType {
    Float = 0,
    Integer = 1,
    Vector2D = 2,
    Vector3D = 3,
    Transform = 4,
    RGBA = 5,
    Texture = 6,
    QuatTransform = 7,
    Boolean = 8,
    MtxTransform = 9
}

declare class H3DScene implements INamed {
    get Name(): string;
    set Name(value: string);
}

declare class H3DShader implements INamed {
    Program: Uint8Array;
    private ShaderAllCommands;
    private ShaderProgramCommands;
    private ShaderSetupCommands;
    VtxShaderIndex: number;
    GeoShaderIndex: number;
    private BindingAddress;
    private _Name;
    get Name(): string;
    set Name(value: string);
    private UserDefinedAddress;
}

export declare interface H3DStats {
    models: number;
    textures: number;
    shaders: number;
    animations: number;
}

declare class H3DSubMesh implements ICustomSerialization, ICustomSerializeCmd {
    Skinning: H3DSubMeshSkinning;
    BoneIndicesCount: number;
    private _BoneIndices;
    get BoneIndices(): Uint16Array;
    set BoneIndices(value: Uint16Array);
    private Commands;
    get MaxIndex(): number;
    BoolUniforms: number;
    Indices: Uint16Array;
    PrimitiveMode: PICAPrimitiveMode;
    constructor(Indices?: Uint16Array);
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
    SerializeCmd(Serializer: BinarySerializer, Value: any): void;
}

/**
 * CtrH3D 核心结构 模块：H3DSubMeshCulling类。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare class H3DSubMeshCulling {
}

/**
 * CtrH3D 核心结构 模块：H3DSubMeshSkinning枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DSubMeshSkinning {
    None = 0,
    Smooth = 1,
    Rigid = 2
}

/**
 * CtrH3D 核心结构 模块：H3DTargetType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTargetType {
    Bone = 0,
    MaterialConstant0 = 1,
    MaterialConstant1 = 2,
    MaterialConstant2 = 3,
    MaterialConstant3 = 4,
    MaterialConstant4 = 5,
    MaterialConstant5 = 6,
    MaterialEmission = 7,
    MaterialAmbient = 8,
    MaterialDiffuse = 9,
    MaterialSpecular0 = 10,
    MaterialSpecular1 = 11,
    MaterialMapper0BorderCol = 12,
    MaterialMapper0Texture = 13,
    MaterialMapper1BorderCol = 14,
    MaterialMapper1Texture = 15,
    MaterialMapper2BorderCol = 16,
    MaterialMapper2Texture = 17,
    MaterialBlendColor = 18,
    MaterialTexCoord0Scale = 19,
    MaterialTexCoord0Rot = 20,
    MaterialTexCoord0Trans = 21,
    MaterialTexCoord1Scale = 22,
    MaterialTexCoord1Rot = 23,
    MaterialTexCoord1Trans = 24,
    MaterialTexCoord2Scale = 25,
    MaterialTexCoord2Rot = 26,
    MaterialTexCoord2Trans = 27,
    LightTransform = 28,
    LightAmbient = 29,
    LightDiffuse = 30,
    LightSpecular0 = 31,
    LightSpecular1 = 32,
    LightGround = 33,
    LightSky = 34,
    LightDirection = 35,
    LightAttenuationStart = 36,
    LightAttenuationEnd = 37,
    LightInterpolationFactor = 38,
    LightEnabled = 39,
    CameraTransform = 40,
    CameraTargetPos = 41,
    CameraTwist = 42,
    CameraUpVector = 43,
    CameraViewRotation = 44,
    CameraZNear = 45,
    CameraZFar = 46,
    CameraAspectRatio = 47,
    CameraHeight = 48,
    MeshNodeVisibility = 49,
    ModelVisibility = 50,
    FogColor = 51
}

/**
 * CtrH3D 核心结构 模块：H3DTexCoordConfig枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTexCoordConfig {
    Config0120 = 0,
    Config0110 = 1,
    Config0111 = 2,
    Config0112 = 3,
    Config0121 = 4,
    Config0122 = 5
}

declare class H3DTexture implements ICustomSerialization, ICustomSerializeCmd, INamed {
    private Texture0Commands;
    private Texture1Commands;
    private Texture2Commands;
    private _Format;
    get Format(): PICATextureFormat;
    set Format(value: PICATextureFormat);
    MipmapSize: number;
    private _Name;
    get Name(): string;
    set Name(value: string);
    get IsCubeTexture(): boolean;
    get RawBuffer(): Uint8Array;
    set RawBuffer(value: Uint8Array);
    RawBufferXPos: Uint8Array;
    RawBufferXNeg: Uint8Array;
    RawBufferYPos: Uint8Array;
    RawBufferYNeg: Uint8Array;
    RawBufferZPos: Uint8Array;
    RawBufferZNeg: Uint8Array;
    Width: number;
    Height: number;
    constructor();
    /**
     * 将纹理数据转换为 RGBA 像素格式。
     */
    ToRGBA(Face?: number): Uint8Array;
    private BufferFromFace;
    private CalculateLength;
    Deserialize(Deserializer: BinaryDeserializer): void;
    Serialize(Serializer: BinarySerializer): boolean;
    SerializeCmd(Serializer: BinarySerializer, Value: any): void;
}

declare class H3DTextureCoord {
    Flags: H3DTextureCoordFlags;
    TransformType: H3DTextureTransformType;
    MappingType: H3DTextureMappingType;
    ReferenceCameraIndex: number;
    Scale: Vector2;
    Rotation: number;
    Translation: Vector2;
    GetTransform(): Matrix3x4;
}

/**
 * CtrH3D 核心结构 模块：H3DTextureCoordFlags枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTextureCoordFlags {
    IsDirty = 1
}

/**
 * CtrH3D 核心结构 模块：H3DTextureMagFilter枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTextureMagFilter {
    Nearest = 0,
    Linear = 1
}

declare class H3DTextureMapper {
    SamplerType: number;
    private _WrapU;
    private _WrapV;
    get WrapU(): PICATextureWrap;
    set WrapU(value: PICATextureWrap);
    get WrapV(): PICATextureWrap;
    set WrapV(value: PICATextureWrap);
    MagFilter: H3DTextureMagFilter;
    MinFilter: H3DTextureMinFilter;
    MinLOD: number;
    LODBias: number;
    BorderColor: RGBA;
}

/**
 * CtrH3D 核心结构 模块：H3DTextureMappingType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTextureMappingType {
    UvCoordinateMap = 0,
    CameraCubeEnvMap = 1,
    CameraSphereEnvMap = 2,
    ProjectionMap = 3,
    Shadow = 4,
    ShadowBox = 5
}

/**
 * CtrH3D 核心结构 模块：H3DTextureMinFilter枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTextureMinFilter {
    Nearest = 0,
    NearestMipmapNearest = 1,
    NearestMipmapLinear = 2,
    Linear = 3,
    LinearMipmapNearest = 4,
    LinearMipmapLinear = 5
}

/**
 * CtrH3D 核心结构 模块：H3DTextureTransformType枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTextureTransformType {
    DccMaya = 0,
    DccSoftImage = 1,
    Dcc3dsMax = 2
}

/**
 * CtrH3D 核心结构 模块：H3DTranslucencyKind枚举。
 * 用于该模块数据在二进制流中的解析、表达与序列化。
 */
declare enum H3DTranslucencyKind {
    LayerConfig0 = 0,
    LayerConfig1 = 1,
    LayerConfig2 = 2,
    LayerConfig3 = 3,
    LayerConfig4 = 4,
    LayerConfig5 = 5,
    LayerConfig6 = 6,
    LayerConfig7 = 7
}

declare class H3DVertexLight {
    AmbientColor: Vector4;
    DiffuseColor: Vector4;
    Direction: Vector3;
    AttenuationConstant: number;
    AttenuationLinear: number;
    AttenuationQuadratic: number;
    SpotExponent: number;
    SpotCutOffAngle: number;
}

/** Platform-neutral animation state snapshot */
declare interface IAssetAnimationState {
    currentIndex: number;
    speed: number;
    paused: boolean;
    frame: number;
    totalFrames: number;
    name: string;
}

declare interface IAssetMeshInfo {
    id: string;
    modelIndex: number;
    meshIndex: number;
    materialName: string;
    visible: boolean;
}

/** Platform-neutral serializable resource snapshot (pure JSON, no Three.js types). */
declare interface IAssetSnapshotDTO {
    shading: 'unlit' | 'lit';
    outline: {
        enabled: boolean;
        width: number;
        color: string;
    };
    lighting: {
        shadowBrightness: number;
        mainLightDirection: [number, number, number];
        mainLightColor: string;
        mainLightIntensity: number;
        ambientIntensity: number;
    };
    transform: {
        position: [number, number, number];
        rotation: [number, number, number];
        scale: [number, number, number];
    };
    animation: {
        index: number;
        speed: number;
    };
    visibility: Record<string, boolean>;
}

declare interface ICustomSerialization {
    Deserialize(deserializer: BinaryDeserializer): void;
    Serialize(serializer: BinarySerializer): boolean;
}

declare interface ICustomSerializeCmd {
    SerializeCmd(serializer: BinarySerializer, value: any): void;
}

/** 标记接口，表示对象具有字符串类型的 Name 属性。 */
declare interface INamed {
    Name: string;
}

/** 支持按名称查找索引的集合接口。 */
declare interface INameIndexed {
    Find(Name: string): number;
}

declare interface IPatriciaDict<T> extends INameIndexed, Iterable<T> {
    [index: number]: T;
    readonly Count: number;
    IsReadOnly: boolean;
    Add(item: T): void;
    Clear(): void;
    Contains(item: T): boolean;
    CopyTo(array: T[], arrayIndex: number): void;
    Remove(item: T): boolean;
    ContainsName(Name: string): boolean;
    Insert(Index: number, Value: T): void;
    getItem(key: string): T;
    setItem(key: string, value: T): void;
}

export declare interface IRenderBackend {
    readonly kind: RenderBackendKind;
    init(canvas: unknown, width?: number, height?: number): void;
    resize(width: number, height: number): void;
    dispose(): void;
    getStats(): RenderStats;
    getNativeRenderer(): unknown;
    applyTextureOverrides(h3d: unknown): number;
    getSceneHandle(): unknown;
    getCameraHandle(): {
        threeCamera: unknown;
        controls: unknown;
    } | null;
    getRendererModels(): unknown[];
    getRendererModelCount(): number;
    getRendererTextureCount(): number;
    getRendererTextureEntries(): Array<{
        name: string;
        texture: unknown;
    }>;
    getRendererModel(index: number): unknown | null;
    getRendererMesh(modelIndex: number, meshIndex: number): unknown | null;
    replaceTexture(modelIndex: number, meshIndex: number, slot: 0 | 1 | 2, file: File): Promise<void>;
    extractTextureDataURL(modelIndex: number, meshIndex: number, slot: 0 | 1 | 2): string | null;
    printCameraParams(): void;
    update(dt: number): void;
    appendH3DToScene(h3d: unknown): number;
    buildAssetFromModelRange(modelStart: number, modelEnd: number): unknown | null;
    clear(): void;
    setCurrentAnimationAsset(asset: unknown | null): void;
    beginAssetBatchLoad(): void;
    endAssetBatchLoad(): void;
    getModelList(): BackendModelInfo[];
    getCurrentModelIndex(): number;
    selectModel(index: number): void;
    removeModel(index: number): boolean;
    getAnimationList(): BackendAnimInfo[];
    getCurrentSkeletalAnimIndex(): number;
    setAnimationSpeed(speed: number): void;
    setAnimationIndex(index: number): void;
    pauseAnimations(): void;
    playAnimations(): void;
    isAnimationPaused(): boolean;
    getCurrentFrame(): number;
    getTotalFrames(): number;
    seekToFrame(frame: number): void;
    setShadingMode(mode: string): void;
    setStylizedUnlitEnabled(enabled: boolean): void;
    setScreenOutline?(settings: ScreenOutlineSettings): void;
    setUVAnimMode(mode: string): void;
    setMaterialDebugOptions?(options: SpicaMaterialDebugOptions): void;
    getMaterialRouteSnapshots?(): SpicaMaterialRouteSnapshot[];
    getMaterialRouteSnapshot?(modelIndex: number, meshIndex: number): SpicaMaterialRouteSnapshot | null;
    setNameMater(enabled: boolean): void;
    setCollisionEnabled(enabled: boolean): void;
    setCollisionVisible(visible: boolean): void;
    getCollisionFloorMinY?(): number | null;
    setSecondaryMotionEnabled(enabled: boolean): void;
    setSecondaryMotionStrength(strength: number): void;
    orbitCamera(dTheta: number, dPhi: number): void;
    orbitCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    zoomCamera(factor: number): void;
    zoomCameraByScale(scale: number): void;
    panCamera(dx: number, dy: number): void;
    panCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    frameModelsToView(): void;
    skipNextFrameToView?(count?: number): void;
    setPreRenderCallback?(fn: (() => void) | null): void;
    getRuntimeFrameOutput(): unknown | null;
}

declare interface IRenderProjectionHandle {
    readonly id: string;
    name: string;
    shadingMode: 'unlit' | 'lit';
    position: AssetVec3;
    rotation: AssetVec3;
    scale: AssetVec3;
    getAnimations(): {
        index: number;
        name: string;
        frames: number;
    }[];
    readonly animationState: IAssetAnimationState;
    playAnimation(index: number): void;
    playAnimationByName(name: string): void;
    togglePause(): boolean;
    pause(): void;
    resume(): void;
    stop(): void;
    seekToFrame(frame: number): void;
    animationSpeed: number;
    setForceSkeletalInterpolation?(enabled: boolean): void;
    getMeshVisibilityById(): Record<string, boolean>;
    setMeshVisibilityById(id: string, visible: boolean): boolean;
    getMeshesInfo(): IAssetMeshInfo[];
    resetMeshVisibility(): void;
    toJSON(): string;
    fromJSON(json: string): void;
    toSnapshotDTO(): IAssetSnapshotDTO;
    fromSnapshotDTO(dto: IAssetSnapshotDTO): void;
    setBoneLookAtMode(mode: BoneLookAtMode): void;
    setBoneLookAtBoneName(name: string): void;
    setBoneLookAtTargetPosition(target: AssetVec3 | null): void;
    setBoneLookAtMouseNdc(x: number, y: number): void;
    clearBoneLookAtMouseNdc(): void;
    clearBoneLookAt(): void;
    setBoneLookAtCameraConfig(config: Partial<BoneLookAtCameraConfig>): void;
    setBoneEulerOverride(boneName: string, rx: number, ry: number, rz: number): void;
    clearBoneEulerOverride(): void;
    readonly meshCount: number;
    readonly boneCount: number;
    createClone(): IRenderProjectionHandle;
    getBoundingBox(): THREE.Box3;
}

/**
 * 定义列表/数组的长度相对于指针存储的位置。
 */
declare enum LengthPos {
    BeforePtr = 0,
    AfterPtr = 1
}

export declare type LoadResult = {
    ok: true;
    stats: H3DStats;
} | {
    ok: false;
    message: string;
};

export declare interface LoadToSceneOptions {
    shadingMode?: ShadingMode_2;
    autoPlayFirstAnimation?: boolean;
}

declare class Matrix3x4 {
    private m;
    static get Identity(): Matrix3x4;
    get M11(): number;
    set M11(v: number);
    get M12(): number;
    set M12(v: number);
    get M13(): number;
    set M13(v: number);
    get M21(): number;
    set M21(v: number);
    get M22(): number;
    set M22(v: number);
    get M23(): number;
    set M23(v: number);
    get M31(): number;
    set M31(v: number);
    get M32(): number;
    set M32(v: number);
    get M33(): number;
    set M33(v: number);
    get M41(): number;
    set M41(v: number);
    get M42(): number;
    set M42(v: number);
    get M43(): number;
    set M43(v: number);
    constructor(mOrM11?: Matrix4x4 | number | null, m12?: number, m13?: number, m21?: number, m22?: number, m23?: number, m31?: number, m32?: number, m33?: number, m41?: number, m42?: number, m43?: number);
    toMatrix4x4(): Matrix4x4;
}

declare class Matrix4x4 {
    M11: number;
    M12: number;
    M13: number;
    M14: number;
    M21: number;
    M22: number;
    M23: number;
    M24: number;
    M31: number;
    M32: number;
    M33: number;
    M34: number;
    M41: number;
    M42: number;
    M43: number;
    M44: number;
    constructor(m11?: number, m12?: number, m13?: number, m14?: number, m21?: number, m22?: number, m23?: number, m24?: number, m31?: number, m32?: number, m33?: number, m34?: number, m41?: number, m42?: number, m43?: number, m44?: number);
    static get Identity(): Matrix4x4;
    static CreateScale(scale: any): Matrix4x4;
    static CreateRotationX(angle: number): Matrix4x4;
    static CreateRotationY(angle: number): Matrix4x4;
    static CreateRotationZ(angle: number): Matrix4x4;
    static CreateTranslation(trans: any): Matrix4x4;
    static Invert(mat: Matrix4x4): Matrix4x4;
    static Multiply(lhs: Matrix4x4, rhs: Matrix4x4): Matrix4x4;
}

export declare interface ModelInfo {
    index: number;
    name: string;
    meshCount: number;
}

declare interface ModelInfo_2 {
    index: number;
    name: string;
    meshCount: number;
}

declare class PICAAlphaTest {
    Enabled: boolean;
    Function: PICATestFunc;
    Reference: number;
    constructor(Param: number);
    ToUInt32(): number;
}

declare class PICAAttribute {
    Name: PICAAttributeName;
    Format: PICAAttributeFormat;
    Elements: number;
    Scale: number;
    constructor(Name?: PICAAttributeName, Format?: PICAAttributeFormat, Elements?: number, Scale?: number);
    static GetAttributes(...Names: PICAAttributeName[]): PICAAttribute[];
}

/**
 * Data 模块：PICAAttributeFormat枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAAttributeFormat {
    Byte = 0,
    Ubyte = 1,
    Short = 2,
    Float = 3
}

/**
 * Data 模块：PICAAttributeName枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAAttributeName {
    Position = 0,
    Normal = 1,
    Tangent = 2,
    Color = 3,
    TexCoord0 = 4,
    TexCoord1 = 5,
    TexCoord2 = 6,
    BoneIndex = 7,
    BoneWeight = 8,
    UserAttribute0 = 9,
    UserAttribute1 = 10,
    UserAttribute2 = 11,
    UserAttribute3 = 12,
    UserAttribute4 = 13,
    UserAttribute5 = 14,
    UserAttribute6 = 15,
    UserAttribute7 = 16,
    UserAttribute8 = 17,
    UserAttribute9 = 18,
    UserAttribute10 = 19,
    UserAttribute11 = 20,
    Interleave = 21
}

/**
 * Data 模块：PICABlendEquation枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICABlendEquation {
    FuncAdd = 0,
    FuncSubtract = 1,
    FuncReverseSubtract = 2,
    Min = 3,
    Max = 4
}

/**
 * Data 模块：PICABlendFunc枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICABlendFunc {
    Zero = 0,
    One = 1,
    SourceColor = 2,
    OneMinusSourceColor = 3,
    DestinationColor = 4,
    OneMinusDestinationColor = 5,
    SourceAlpha = 6,
    OneMinusSourceAlpha = 7,
    DestinationAlpha = 8,
    OneMinusDestinationAlpha = 9,
    ConstantColor = 10,
    OneMinusConstantColor = 11,
    ConstantAlpha = 12,
    OneMinusConstantAlpha = 13,
    SourceAlphaSaturate = 14
}

declare class PICABlendFunction {
    ColorEquation: PICABlendEquation;
    AlphaEquation: PICABlendEquation;
    ColorSrcFunc: PICABlendFunc;
    ColorDstFunc: PICABlendFunc;
    AlphaSrcFunc: PICABlendFunc;
    AlphaDstFunc: PICABlendFunc;
    constructor(Param: number);
    ToUInt32(): number;
}

/**
 * Data 模块：PICABlendMode枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICABlendMode {
    LogicalOp = 0,
    Blend = 1
}

declare class PICAColorOperation {
    FragOpMode: PICAFragOpMode;
    BlendMode: PICABlendMode;
    constructor(Param: number);
    ToUInt32(): number;
}

declare class PICADepthColorMask {
    Enabled: boolean;
    DepthFunc: PICATestFunc;
    RedWrite: boolean;
    GreenWrite: boolean;
    BlueWrite: boolean;
    AlphaWrite: boolean;
    DepthWrite: boolean;
    constructor(Param: number);
    ToUInt32(): number;
}

/**
 * Data 模块：PICAFaceCulling枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAFaceCulling {
    Never = 0,
    FrontFace = 1,
    BackFace = 2
}

declare class PICAFixedAttribute {
    Name: PICAAttributeName;
    Value: PICAVectorFloat24;
    constructor();
}

/**
 * Data 模块：PICAFragOpMode枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAFragOpMode {
    Default = 0,
    Gas = 1,
    Shadow = 3
}

/**
 * Data 模块：PICALogicalOp枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICALogicalOp {
    Clear = 0,
    And = 1,
    AndReverse = 2,
    Copy = 3,
    Set = 4,
    CopyInverted = 5,
    Noop = 6,
    Invert = 7,
    Nand = 8,
    Or = 9,
    Nor = 10,
    Xor = 11,
    Equiv = 12,
    AndInverted = 13,
    OrReverse = 14,
    OrInverted = 15
}

/**
 * Data 模块：PICALUTInAbs类。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare class PICALUTInAbs {
    Dist0: boolean;
    Dist1: boolean;
    Specular: boolean;
    Fresnel: boolean;
    ReflecR: boolean;
    ReflecG: boolean;
    ReflecB: boolean;
    constructor(Param: number);
    ToUInt32(): number;
}

/**
 * Data 模块：PICALUTInput枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICALUTInput {
    CosNormalHalf = 0,
    CosViewHalf = 1,
    CosNormalView = 2,
    CosLightNormal = 3,
    CosLightSpot = 4,
    CosPhi = 5
}

declare class PICALUTInScale {
    Dist0: PICALUTScale;
    Dist1: PICALUTScale;
    Specular: PICALUTScale;
    Fresnel: PICALUTScale;
    ReflecR: PICALUTScale;
    ReflecG: PICALUTScale;
    ReflecB: PICALUTScale;
    constructor(Param: number);
    ToUInt32(): number;
}

declare class PICALUTInSel {
    Dist0: PICALUTInput;
    Dist1: PICALUTInput;
    Specular: PICALUTInput;
    Fresnel: PICALUTInput;
    ReflecR: PICALUTInput;
    ReflecG: PICALUTInput;
    ReflecB: PICALUTInput;
    constructor(Param: number);
    ToUInt32(): number;
}

/**
 * Data 模块：PICALUTScale枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICALUTScale {
    One = 0,
    Two = 1,
    Four = 2,
    Eight = 3,
    Quarter = 6,
    Half = 7
}

/**
 * Data 模块：PICAPrimitiveMode枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAPrimitiveMode {
    Triangles = 0,
    TriangleStrip = 1,
    TriangleFan = 2,
    GeometryPrimitive = 3
}

/**
 * Data 模块：PICAStencilOp枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICAStencilOp {
    Keep = 0,
    Zero = 1,
    Replace = 2,
    Increment = 3,
    Decrement = 4,
    Invert = 5,
    IncrementWrap = 6,
    DecrementWrap = 7
}

declare class PICAStencilOperation {
    FailOp: PICAStencilOp;
    ZFailOp: PICAStencilOp;
    ZPassOp: PICAStencilOp;
    constructor(Param: number);
    ToUInt32(): number;
}

declare class PICAStencilTest {
    Enabled: boolean;
    Function: PICATestFunc;
    BufferMask: number;
    Reference: number;
    Mask: number;
    constructor(Param: number);
    ToUInt32(): number;
}

/**
 * Data 模块：PICATestFunc枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATestFunc {
    Never = 0,
    Always = 1,
    Equal = 2,
    Notequal = 3,
    Less = 4,
    Lequal = 5,
    Greater = 6,
    Gequal = 7
}

declare class PICATexEnvCombiner {
    Color: PICATextureCombinerMode;
    Alpha: PICATextureCombinerMode;
    constructor(Param?: number);
    ToUInt32(): number;
}

declare class PICATexEnvOperand {
    Color: PICATextureCombinerColorOp[];
    Alpha: PICATextureCombinerAlphaOp[];
    constructor(Param?: number);
    ToUInt32(): number;
}

declare class PICATexEnvScale {
    Color: PICATextureCombinerScale;
    Alpha: PICATextureCombinerScale;
    constructor(Param?: number);
    ToUInt32(): number;
}

declare class PICATexEnvSource {
    Color: PICATextureCombinerSource[];
    Alpha: PICATextureCombinerSource[];
    constructor(Param?: number);
    ToUInt32(): number;
}

declare class PICATexEnvStage {
    Source: PICATexEnvSource;
    Operand: PICATexEnvOperand;
    Combiner: PICATexEnvCombiner;
    Color: RGBA;
    Scale: PICATexEnvScale;
    UpdateColorBuffer: boolean;
    UpdateAlphaBuffer: boolean;
    constructor();
    get IsColorPassThrough(): boolean;
    get IsAlphaPassThrough(): boolean;
    static get Texture0(): PICATexEnvStage;
    static get PassThrough(): PICATexEnvStage;
    static SetUpdateBuffer(TexEnvStages: PICATexEnvStage[], Param: number): void;
    static GetUpdateBuffer(TexEnvStages: PICATexEnvStage[]): number;
}

/**
 * Data 模块：PICATextureCombinerAlphaOp枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureCombinerAlphaOp {
    Alpha = 0,
    OneMinusAlpha = 1,
    Red = 2,
    OneMinusRed = 3,
    Green = 4,
    OneMinusGreen = 5,
    Blue = 6,
    OneMinusBlue = 7
}

/**
 * Data 模块：PICATextureCombinerColorOp枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureCombinerColorOp {
    Color = 0,
    OneMinusColor = 1,
    Alpha = 2,
    OneMinusAlpha = 3,
    Red = 4,
    OneMinusRed = 5,
    Green = 8,
    OneMinusGreen = 9,
    Blue = 12,
    OneMinusBlue = 13
}

/**
 * Data 模块：PICATextureCombinerMode枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureCombinerMode {
    Replace = 0,
    Modulate = 1,
    Add = 2,
    AddSigned = 3,
    Interpolate = 4,
    Subtract = 5,
    DotProduct3Rgb = 6,
    DotProduct3Rgba = 7,
    MultAdd = 8,
    AddMult = 9
}

/**
 * Data 模块：PICATextureCombinerScale枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureCombinerScale {
    One = 0,
    Two = 1,
    Four = 2
}

/**
 * Data 模块：PICATextureCombinerSource枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureCombinerSource {
    PrimaryColor = 0,
    FragmentPrimaryColor = 1,
    FragmentSecondaryColor = 2,
    Texture0 = 3,
    Texture1 = 4,
    Texture2 = 5,
    Texture3 = 6,
    PreviousBuffer = 13,
    Constant = 14,
    Previous = 15
}

/**
 * Data 模块：PICATextureFormat枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureFormat {
    RGBA8 = 0,
    RGB8 = 1,
    RGBA5551 = 2,
    RGB565 = 3,
    RGBA4 = 4,
    LA8 = 5,
    HiLo8 = 6,
    L8 = 7,
    A8 = 8,
    LA4 = 9,
    L4 = 10,
    A4 = 11,
    ETC1 = 12,
    ETC1A4 = 13
}

/**
 * Data 模块：PICATextureWrap枚举。
 * 用于数据解析流程中的字段表达与读写转换。
 */
declare enum PICATextureWrap {
    ClampToEdge = 0,
    ClampToBorder = 1,
    Repeat = 2,
    Mirror = 3
}

declare class PICAVectorFloat24 {
    Word0: number;
    Word1: number;
    Word2: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
    get X(): number;
    set X(value: number);
    get Y(): number;
    set Y(value: number);
    get Z(): number;
    set Z(value: number);
    get W(): number;
    set W(value: number);
    private CalculateWords;
    static GetFloat24(Value: number): number;
    static GetWord24(Value: number): number;
    ToVector4(): Vector4;
    toString(): string;
}

declare class PICAVertex {
    Position: Vector4;
    Normal: Vector4;
    Tangent: Vector4;
    Color: Vector4;
    TexCoord0: Vector4;
    TexCoord1: Vector4;
    TexCoord2: Vector4;
    Indices: BoneIndices;
    Weights: BoneWeights;
    constructor();
}

/**
 * 定义指针在二进制文件中的编码方式。
 * 绝对（完整地址）或自相对（距当前位置的偏移量）。
 */
declare enum PointerType {
    Absolute = 0,
    SelfRelative = 1
}

declare class Quaternion {
    X: number;
    Y: number;
    Z: number;
    W: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
}

export declare interface RawAssetFile {
    name: string;
    data: Uint8Array;
}

/**
 * 序列化器使用的内部类。
 * 表示对需要写入的值（或值列表）的引用。
 * 有助于计算指针大小和偏移量。
 */
declare class RefValue {
    Childs: RefValue[];
    Info: string | null;
    Parent: any;
    Value: any;
    Position: number;
    HasLength: boolean;
    HasTwoPtr: boolean;
    PointerOffset: number;
    constructor(ValueOrParent?: any, Value?: any, Position?: number, PointerOffset?: number);
}

export declare type RenderBackendFactory = (kind: RenderBackendKind) => Promise<IRenderBackend>;

export declare type RenderBackendKind = BuiltinRenderBackendKind | CustomRenderBackendKind;

declare type RenderBackendKind_2 = BuiltinRenderBackendKind_2 | CustomRenderBackendKind_2;

export declare interface RenderStats {
    drawCalls?: number;
    triangles?: number;
    textures?: number;
    geometries?: number;
}

declare class RGBA {
    R: number;
    G: number;
    B: number;
    A: number;
    static get Black(): RGBA;
    static get White(): RGBA;
    static fromPacked(val: number): RGBA;
    constructor(RorParamOrReader?: number | BinaryReader, G?: number, B?: number, A?: number);
    toString(): string;
    toUInt32(): number;
}

export declare interface ScreenOutlineSettings {
    enabled?: boolean;
    width?: number;
    color?: string | number;
    opacity?: number;
}

declare class SerializationOptions {
    Version: number;
    LenPos: LengthPos;
    PtrType: PointerType;
    constructor(LenPos: LengthPos, PtrType: PointerType);
}

export declare type ShadingMode = 'unlit' | 'lit';

declare type ShadingMode_2 = 'unlit' | 'lit';

declare class SpicaLoadedAsset {
    private runtimeHandle;
    private snapshot;
    private boneLookAtMode;
    private boneLookAtBoneName;
    private boneLookAtTargetPosition;
    private boneLookAtMouseNdc;
    private readonly idValue;
    private nameValue;
    private readonly animations;
    private readonly meshesInfo;
    private readonly modelNames;
    private readonly textureBindings;
    private animationStateValue;
    private readonly meshCountValue;
    private readonly boneCountValue;
    readonly sourceH3D: H3D | null;
    readonly resourceIndex: number;
    readonly modelStart: number;
    readonly modelEnd: number;
    constructor(options: SpicaLoadedAssetOptions);
    private getSourceModels;
    private buildAnimations;
    private buildMeshesInfo;
    private buildTextureBindings;
    private createDefaultSnapshot;
    private createDefaultAnimationState;
    private cloneSnapshot;
    private cloneAnimationState;
    private getMeshId;
    attachProjection(runtimeHandle: IRenderProjectionHandle | null): void;
    detachProjection(): void;
    getRuntimeHandle(): IRenderProjectionHandle | null;
    syncFromProjection(): void;
    applyToProjection(): void;
    getSnapshotDTO(): IAssetSnapshotDTO;
    get id(): string;
    get name(): string;
    set name(value: string);
    get modelNamesList(): string[];
    get textureBindingsList(): Array<{
        modelIndex: number;
        materialIndex: number;
        materialName: string;
        textures: [string, string, string];
    }>;
    get shadingMode(): 'unlit' | 'lit';
    set shadingMode(mode: 'unlit' | 'lit');
    get position(): AssetVec3;
    set position(value: AssetVec3);
    get rotation(): AssetVec3;
    set rotation(value: AssetVec3);
    get scale(): AssetVec3;
    set scale(value: AssetVec3);
    getAnimations(): {
        index: number;
        name: string;
        frames: number;
    }[];
    get animationState(): IAssetAnimationState;
    playAnimation(index: number): void;
    playAnimationByName(name: string): void;
    togglePause(): boolean;
    pause(): void;
    resume(): void;
    stop(): void;
    seekToFrame(frame: number): void;
    get animationSpeed(): number;
    set animationSpeed(speed: number);
    getMeshVisibilityById(): Record<string, boolean>;
    setMeshVisibilityById(id: string, visible: boolean): boolean;
    getMeshesInfo(): IAssetMeshInfo[];
    resetMeshVisibility(): void;
    toJSON(): string;
    fromJSON(json: string): void;
    toSnapshotDTO(): IAssetSnapshotDTO;
    fromSnapshotDTO(dto: IAssetSnapshotDTO): void;
    setBoneLookAtMode(mode: BoneLookAtMode): void;
    setBoneLookAtBoneName(name: string): void;
    setBoneLookAtTargetPosition(target: AssetVec3 | null): void;
    setBoneLookAtMouseNdc(x: number, y: number): void;
    clearBoneLookAtMouseNdc(): void;
    clearBoneLookAt(): void;
    setBoneLookAtCameraConfig(config: Partial<BoneLookAtCameraConfig>): void;
    setBoneEulerOverride(boneName: string, rx: number, ry: number, rz: number): void;
    clearBoneEulerOverride(): void;
    get meshCount(): number;
    get boneCount(): number;
    /**
     * 基于当前投影创建一个独立克隆投影句柄（保留独立动画/变换状态）。
     * 仅在已附着 projection 时有效；无投影时返回 null。
     */
    createClone(): IRenderProjectionHandle | null;
    /**
     * 获取当前投影的世界空间包围盒。
     * 仅在已附着 projection 时有效；无投影时返回 null。
     */
    getBoundingBox(): Box3 | null;
    private applyBoneLookAtToProjection;
}

declare interface SpicaLoadedAssetOptions {
    runtimeHandle?: IRenderProjectionHandle | null;
    sourceH3D: H3D | null;
    resourceIndex: number;
    modelStart: number;
    modelEnd: number;
}

export declare type SpicaMaterialDebugOptions = {
    forceAllBase?: boolean;
    texEnvDebugStage?: number;
};

export declare type SpicaMaterialDebugState = Required<SpicaMaterialDebugOptions>;

export declare type SpicaMaterialResolvedRoute = 'masterTexEnv' | 'masterBasic' | 'nameMaterFireStencil' | 'nameMaterFireCore' | 'nameMaterEffPokabu' | 'nameMaterIris' | 'nameMaterTexEnv' | 'nameMaterBasic';

declare type SpicaMaterialResolvedRoute_2 = 'masterTexEnv' | 'masterBasic' | 'nameMaterFireStencil' | 'nameMaterFireCore' | 'nameMaterEffPokabu' | 'nameMaterIris' | 'nameMaterTexEnv' | 'nameMaterBasic';

export declare type SpicaMaterialRoute = 'master' | 'nameMater';

export declare type SpicaMaterialRouteSnapshot = {
    modelIndex: number;
    modelName: string;
    meshIndex: number;
    nodeIndex: number;
    nodeName: string;
    materialIndex: number;
    materialName: string;
    profile: {
        id: string;
        label: string;
        useMasterRoutes: boolean;
        enableNameMaterSpecialRoutes: boolean;
        enableConditionalTexEnv: boolean;
        useMasterLitMaterial: boolean;
    };
    debug: {
        forceAllBase: boolean;
        texEnvDebugStage: number;
    };
    route: {
        resolved: SpicaMaterialResolvedRoute;
        family: 'master' | 'nameMater';
        kind: 'texenv' | 'fire' | 'iris' | 'basic' | 'effect';
        reason: string;
        routeTexEnv: boolean;
        matchedTexEnvKeyword: string | null;
        matchedTexEnvSource: 'Texture0Name' | null;
        checks: Record<string, boolean | number | string | null>;
    };
    material: {
        renderLayer: number;
        renderPriority: number;
        meshLayer: number;
        meshPriority: number;
        edgeType: number;
        vertexShaderType: number | null;
        bakeTexture0: number | null;
        hasSpecialEyeSemantics: boolean;
        hasBlinkIrisSemantics: boolean;
        metadata: Array<{
            name: string;
            type: string;
            values: string;
        }>;
    };
    textures: SpicaMaterialRouteTextureSnapshot[];
    picaState: Record<string, unknown>;
    runtimeMaterial: Record<string, unknown>;
};

declare type SpicaMaterialRouteSnapshot_2 = {
    modelIndex: number;
    modelName: string;
    meshIndex: number;
    nodeIndex: number;
    nodeName: string;
    materialIndex: number;
    materialName: string;
    profile: {
        id: string;
        label: string;
        useMasterRoutes: boolean;
        enableNameMaterSpecialRoutes: boolean;
        enableConditionalTexEnv: boolean;
        useMasterLitMaterial: boolean;
    };
    debug: {
        forceAllBase: boolean;
        texEnvDebugStage: number;
    };
    route: {
        resolved: SpicaMaterialResolvedRoute_2;
        family: 'master' | 'nameMater';
        kind: 'texenv' | 'fire' | 'iris' | 'basic' | 'effect';
        reason: string;
        routeTexEnv: boolean;
        matchedTexEnvKeyword: string | null;
        matchedTexEnvSource: 'Texture0Name' | null;
        checks: Record<string, boolean | number | string | null>;
    };
    material: {
        renderLayer: number;
        renderPriority: number;
        meshLayer: number;
        meshPriority: number;
        edgeType: number;
        vertexShaderType: number | null;
        bakeTexture0: number | null;
        hasSpecialEyeSemantics: boolean;
        hasBlinkIrisSemantics: boolean;
        metadata: Array<{
            name: string;
            type: string;
            values: string;
        }>;
    };
    textures: SpicaMaterialRouteTextureSnapshot_2[];
    picaState: Record<string, unknown>;
    runtimeMaterial: Record<string, unknown>;
};

export declare type SpicaMaterialRouteTextureSnapshot = {
    slot: 0 | 1 | 2;
    sourceName: string | null;
    runtimeName: string | null;
    activeName: string | null;
    sourceTexturePresent: boolean;
    runtimeTexturePresent: boolean;
    usedByTexEnvStage: boolean;
    textureSource: number | null;
    texCoord: Record<string, unknown> | null;
    mapper: Record<string, unknown> | null;
    sourceTexture: Record<string, unknown> | null;
    runtimeTexture: Record<string, unknown> | null;
};

declare type SpicaMaterialRouteTextureSnapshot_2 = {
    slot: 0 | 1 | 2;
    sourceName: string | null;
    runtimeName: string | null;
    activeName: string | null;
    sourceTexturePresent: boolean;
    runtimeTexturePresent: boolean;
    usedByTexEnvStage: boolean;
    textureSource: number | null;
    texCoord: Record<string, unknown> | null;
    mapper: Record<string, unknown> | null;
    sourceTexture: Record<string, unknown> | null;
    runtimeTexture: Record<string, unknown> | null;
};

export declare interface SpicaRenderConsumer {
    applyTextureOverrides(h3d: unknown): number;
}

export declare interface SpicaRenderConsumerDeps {
    getRenderer(): IRenderBackend | null;
}

export declare type SpicaRenderConsumerFactory = (deps: SpicaRenderConsumerDeps) => SpicaRenderConsumer;

declare type SpicaResource = SpicaLoadedAsset;

declare type SpicaRuntimeProfile = {
    readonly id: SpicaRuntimeProfileId;
    readonly label: string;
    /** 是否由 Spica 调用 renderer.setSize。外部引擎通常应关闭。 */
    readonly configureRendererSize: boolean;
    /** 是否由 Spica 写入 outputColorSpace / toneMapping / shadowMap 等 renderer 全局状态。 */
    readonly configureRendererState: boolean;
    /** 是否创建 OrbitControls 并绑定 renderer.domElement。 */
    readonly createOrbitControls: boolean;
    /** 加载/切换模型时是否自动重定位 Spica 内部相机。 */
    readonly autoFrameCamera: boolean;
};

/** 文件职责：Spica 运行时 Profile 定义。
 * 负责：描述 Spica 与宿主环境的所有权边界，避免 SDK/插件模式下污染宿主 renderer、
 * camera controls、主循环或自动相机行为。
 */
declare type SpicaRuntimeProfileId = 'managed' | 'hostSafe';

declare type SpicaRuntimeProfileInput = SpicaRuntimeProfileId | SpicaRuntimeProfile | undefined;

export declare interface SpicaSceneBridge {
    loadFiles(files: FileList | File[], options?: LoadToSceneOptions): Promise<SpicaSceneLoadResult>;
    loadRawFiles(files: RawAssetFile[], options?: LoadToSceneOptions): Promise<SpicaSceneLoadResult>;
    getInstances(): SpicaSceneInstance[];
    getInstance(assetIndex: number): SpicaSceneInstance | null;
    getMaterialRouteSnapshots(): SpicaMaterialRouteSnapshot_2[];
    getMaterialRouteSnapshot(modelIndex: number, meshIndex: number): SpicaMaterialRouteSnapshot_2 | null;
    update(deltaTime: number): void;
    clear(): void;
    dispose(): void;
}

/**
 * 文件职责：外部场景桥接 Facade。
 * 负责将 Spica 资源实例化并挂载到调用方 scene/renderer，
 * 由调用方主循环驱动 update(deltaTime) 完成渲染更新。
 */
export declare interface SpicaSceneBridgeOptions {
    backend?: RenderBackendKind_2;
    isShiny?: boolean;
    nameMater?: boolean;
    defaultShadingMode?: ShadingMode_2;
    autoPlayFirstAnimation?: boolean;
    collisionEnabled?: boolean;
    collisionVisible?: boolean;
    secondaryMotionEnabled?: boolean;
    secondaryMotionStrength?: number;
    /** 外部 scene/renderer 桥接默认 hostSafe，避免污染宿主 renderer/camera。 */
    runtimeProfile?: SpicaRuntimeProfileInput;
}

export declare interface SpicaSceneInstance {
    readonly assetIndex: number;
    readonly asset: SpicaResource;
    readonly name: string;
    getAnimations(): {
        index: number;
        name: string;
        frames: number;
    }[];
    getMainBodyBox(): THREE.Box3 | null;
    playByIndex(index: number): boolean;
    playByName(name: string): boolean;
    setScale(multiplier: number): void;
    setPosition(x: number, y: number, z: number): void;
    setRotationY(rad: number): void;
    setShadingMode(mode: ShadingMode_2): void;
}

export declare interface SpicaSceneLoadResult {
    ok: boolean;
    message: string;
    instances: SpicaSceneInstance[];
}

export declare interface SpicaSdkAnimationChangedEvent {
    previousIndex: number;
    currentIndex: number;
    animation: AnimInfo | null;
}

export declare type SpicaSdkBackend = RenderBackendKind;

export declare interface SpicaSdkCreateOptions extends SpicaSdkMountOptions {
    /** 默认 three；也可以传入自定义 backendKind + backendFactory。 */
    backend?: SpicaSdkBackend;
    backendFactory?: RenderBackendFactory;
    renderConsumerFactory?: SpicaRenderConsumerFactory;
    canvas?: HTMLCanvasElement;
    container?: HTMLElement | string;
    autoStart?: boolean;
    isShiny?: boolean;
    /** 推荐用 preset 快速选择 shader/material 渲染路线；显式传入 profile/shading/materialDebug 时优先级更高。 */
    preset?: SpicaSdkPreset;
    profile?: SpicaSdkProfile;
    shading?: SpicaSdkShading;
    materialDebug?: SpicaMaterialDebugOptions;
}

export declare interface SpicaSdkDiagnostics {
    materialRoutes: SpicaMaterialRouteSnapshot[];
    materialDebug: SpicaMaterialDebugState;
    models: ModelInfo[];
    animations: AnimInfo[];
}

export declare interface SpicaSdkErrorEvent {
    message: string;
    error?: unknown;
}

export declare type SpicaSdkEventHandler<K extends keyof SpicaSdkEventMap> = (event: SpicaSdkEventMap[K]) => void;

export declare interface SpicaSdkEventMap {
    ready: SpicaSdkState;
    loaded: SpicaSdkLoadedEvent;
    error: SpicaSdkErrorEvent;
    frame: SpicaSdkFrameEvent;
    modelChanged: SpicaSdkModelChangedEvent;
    animationChanged: SpicaSdkAnimationChangedEvent;
    cleared: SpicaSdkState;
}

export declare interface SpicaSdkFileInputOptions {
    /** 按文件名自然排序，适合批量 .bin 资源。默认 true。 */
    sort?: boolean;
    /** 加载成功后自动框选模型。默认 true。 */
    autoFrame?: boolean;
    /** 加载成功后自动播放动画。默认 true。 */
    autoPlay?: boolean;
    /** change 处理后清空 input.value，方便重复选择同一批文件。默认 true。 */
    clearInput?: boolean;
}

export declare interface SpicaSdkFrameEvent {
    deltaTime: number;
    frame: number;
    totalFrames: number;
    paused: boolean;
    runtimeFrame: unknown | null;
    runtimeScene: unknown | null;
}

export declare interface SpicaSdkLoadedEvent {
    result: Extract<LoadResult, {
        ok: true;
    }>;
    state: SpicaSdkState;
}

export declare type SpicaSdkLoadInput = FileList | readonly File[] | readonly SpicaSdkRawFile[];

export declare interface SpicaSdkModelChangedEvent {
    previousIndex: number;
    currentIndex: number;
    model: ModelInfo | null;
}

export declare interface SpicaSdkMountOptions {
    width?: number;
    height?: number;
}

export declare type SpicaSdkPreset = 'master' | 'nameMaterUnlit' | 'nameMaterLit' | 'nameMaterStylized';

export declare type SpicaSdkProfile = SpicaMaterialRoute;

export declare interface SpicaSdkRawFile {
    name: string;
    data: Uint8Array | ArrayBuffer | ArrayBufferView;
}

export declare class SpicaSdkRuntime implements SpicaSdkRuntimeApi {
    readonly unsafe: SpicaSdkUnsafeHandles;
    private readonly service;
    private readonly backend;
    private readonly eventHandlers;
    private readonly serviceUnsubscribes;
    private mounted;
    private disposed;
    constructor(options: SpicaSdkCreateOptions);
    private bindServiceEvents;
    private emit;
    on<K extends keyof SpicaSdkEventMap>(event: K, handler: SpicaSdkEventHandler<K>): SpicaSdkUnsubscribe;
    off<K extends keyof SpicaSdkEventMap>(event: K, handler: SpicaSdkEventHandler<K>): void;
    bindFileInput(input: HTMLInputElement, options?: SpicaSdkFileInputOptions): SpicaSdkUnsubscribe;
    private ensureAlive;
    private ensureNotMounted;
    private ensureMounted;
    mount(canvas: HTMLCanvasElement, options?: SpicaSdkMountOptions): Promise<void>;
    mountToContainer(container: HTMLElement | string, options?: SpicaSdkMountOptions): Promise<HTMLCanvasElement>;
    start(): void;
    stop(): void;
    update(deltaTime: number): void;
    resize(width: number, height: number): void;
    clear(): void;
    dispose(): void;
    load(files: SpicaSdkLoadInput): Promise<LoadResult>;
    loadFiles(files: FileList | readonly File[]): Promise<LoadResult>;
    loadRawFiles(files: readonly SpicaSdkRawFile[]): Promise<LoadResult>;
    private handleLoadResult;
    private handleError;
    setProfile(profile: SpicaSdkProfile): Promise<boolean>;
    getProfile(): SpicaSdkProfile;
    setShading(shading: SpicaSdkShading): void;
    getShading(): SpicaSdkShading;
    setScreenOutline(settings: ScreenOutlineSettings): void;
    setMaterialDebug(options: SpicaMaterialDebugOptions): void;
    orbitCamera(dTheta: number, dPhi: number): void;
    orbitCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    zoomCamera(scale: number): void;
    zoomCameraByScale(scale: number): void;
    panCamera(dx: number, dy: number): void;
    panCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    frameModelsToView(): void;
    getState(): SpicaSdkState;
    getDiagnostics(): SpicaSdkDiagnostics;
    getModels(): ModelInfo_2[];
    getAnimations(): AnimInfo_2[];
    selectModel(index: number): void;
    selectModelByName(name: string): boolean;
    selectAnimation(index: number): void;
    selectAnimationByName(name: string): boolean;
    setAnimationSpeed(speed: number): void;
    seek(frame: number): void;
    play(): void;
    pause(): void;
    isPaused(): boolean;
    togglePause(): boolean;
}

export declare interface SpicaSdkRuntimeApi {
    readonly unsafe: SpicaSdkUnsafeHandles;
    on<K extends keyof SpicaSdkEventMap>(event: K, handler: SpicaSdkEventHandler<K>): SpicaSdkUnsubscribe;
    off<K extends keyof SpicaSdkEventMap>(event: K, handler: SpicaSdkEventHandler<K>): void;
    bindFileInput(input: HTMLInputElement, options?: SpicaSdkFileInputOptions): SpicaSdkUnsubscribe;
    mount(canvas: HTMLCanvasElement, options?: SpicaSdkMountOptions): Promise<void>;
    mountToContainer(container: HTMLElement | string, options?: SpicaSdkMountOptions): Promise<HTMLCanvasElement>;
    start(): void;
    stop(): void;
    update(deltaTime: number): void;
    resize(width: number, height: number): void;
    clear(): void;
    dispose(): void;
    load(files: SpicaSdkLoadInput): Promise<LoadResult>;
    loadFiles(files: FileList | readonly File[]): Promise<LoadResult>;
    loadRawFiles(files: readonly SpicaSdkRawFile[]): Promise<LoadResult>;
    setProfile(profile: SpicaSdkProfile): Promise<boolean>;
    getProfile(): SpicaSdkProfile;
    setShading(shading: SpicaSdkShading): void;
    getShading(): SpicaSdkShading;
    setScreenOutline(settings: ScreenOutlineSettings): void;
    setMaterialDebug(options: SpicaMaterialDebugOptions): void;
    orbitCamera(dTheta: number, dPhi: number): void;
    orbitCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    zoomCamera(scale: number): void;
    zoomCameraByScale(scale: number): void;
    panCamera(dx: number, dy: number): void;
    panCameraByPixels(dx: number, dy: number, viewportWidth: number, viewportHeight: number): void;
    frameModelsToView(): void;
    getState(): SpicaSdkState;
    getDiagnostics(): SpicaSdkDiagnostics;
    getModels(): ModelInfo[];
    getAnimations(): AnimInfo[];
    selectModel(index: number): void;
    selectModelByName(name: string): boolean;
    selectAnimation(index: number): void;
    selectAnimationByName(name: string): boolean;
    setAnimationSpeed(speed: number): void;
    seek(frame: number): void;
    play(): void;
    pause(): void;
    isPaused(): boolean;
    togglePause(): boolean;
}

export declare type SpicaSdkRuntimeCreateOptions = SpicaSdkCreateOptions & Required<Pick<SpicaSdkCreateOptions, 'backendFactory' | 'renderConsumerFactory'>>;

export declare type SpicaSdkShading = SpicaShadingMode;

export declare interface SpicaSdkState {
    ready: boolean;
    mounted: boolean;
    disposed: boolean;
    loaded: boolean;
    backend: SpicaSdkBackend;
    profile: SpicaSdkProfile;
    shading: SpicaSdkShading;
    currentModelIndex: number;
    currentAnimationIndex: number;
    currentFrame: number;
    totalFrames: number;
    paused: boolean;
    resourceCount: number;
}

export declare interface SpicaSdkUnsafeHandles {
    /** 高级逃生口。普通 SDK 用户不应依赖这里的具体实现。 */
    service: unknown;
}

export declare type SpicaSdkUnsubscribe = () => void;

export declare type SpicaShadingMode = ShadingMode | 'stylized';

/**
 * 文件职责：Vector 模块。
 * 实现 2D/3D/4D 向量与四元数，与 C# SPICA 中同名结构对齐：
 * - Vector2/3/4：分量读写、四则运算、常用向量操作
 * - Quaternion：表示骨骼旋转，支持二进制序列化
 * - 无外部依赖，可在服务层与数据层共用
 */
declare class Vector2 {
    X: number;
    Y: number;
    constructor(X?: number, Y?: number);
}

declare class Vector3 {
    X: number;
    Y: number;
    Z: number;
    constructor(X?: number, Y?: number, Z?: number);
}

declare class Vector4 {
    X: number;
    Y: number;
    Z: number;
    W: number;
    constructor(X?: number, Y?: number, Z?: number, W?: number);
}

export { }
