import request from '../request'
import apiRoute from '../router'

/** 套餐列表 */
export function getCommonCoinsList(params?: any) {
  return request.get<any>(apiRoute.commonCoinsList, params)
}

/** 套餐新增 */
export function addCommonCoins(data: any) {
  return request.post<any>(apiRoute.commonCoinsAdd, data)
}

/** 套餐修改 */
export function updateCommonCoins(data: any) {
  return request.post<any>(apiRoute.commonCoinsEdit, data)
}

/** 套餐删除 */
export function removeCommonCoins(data: any) {
  return request.post<any>(apiRoute.commonCoinsRemove, data)
}

/** VIP套餐列表 */
export function getCommonVipList(params?: any) {
  return request.get<any>(apiRoute.commonVipList, params)
}

/** VIP套餐新增 */
export function addCommonVip(data: any) {
  return request.post<any>(apiRoute.commonVipAdd, data)
}

/** VIP套餐修改 */
export function updateCommonVip(data: any) {
  return request.post<any>(apiRoute.commonVipEdit, data)
}

/** 标签列表 */
export function getCommonTagList(params?: any) {
  return request.get<any>(apiRoute.commonTagList, params)
}

/** 标签新增 */
export function addCommonTag(data: any) {
  return request.post<any>(apiRoute.commonTagAdd, data)
}

/** 标签修改 */
export function updateCommonTag(data: any) {
  return request.post<any>(apiRoute.commonTagEdit, data)
}

/** 标签删除 */
export function removeCommonTag(data: any) {
  return request.post<any>(apiRoute.commonTagRemove, data)
}

/** 图片列表 */
export function getImageList(params?: any) {
  return request.get<any>(apiRoute.imageList, params)
}

/** 图片新增 */
export function addImage(data: any) {
  return request.post<any>(apiRoute.imageSave, data)
}

/** 图片删除 */
export function removeImage(data: any) {
  return request.post<any>(apiRoute.imageRemove, data)
}

/** 模型列表 */
export function getCommonModelList(params?: any) {
  return request.get<any>(apiRoute.commonModelList, params)
}

/** 后台生图（文生图 / 图生图） */
export function adminImageGenerate(data: FormData) {
  return request.post<any>(apiRoute.imageGenerate, data, {
    headers: { 'content-type': 'multipart/form-data' },
    silent: true
  })
}

/** 模型新增 */
export function addCommonModel(data: any) {
  return request.post<any>(apiRoute.commonModelAdd, data)
}

/**  模型修改 */
export function updateCommonModel(data: any) {
  return request.post<any>(apiRoute.commonModelEdit, data)
}

/** 模型测试 */
export function testCommonModel(params: any) {
  return request.get<any>(apiRoute.commonModelTest, params)
}

/** 模型消费统计列表 */
export function getCommonModelConsumeStatisticsList(params?: any) {
  return request.get<any>(apiRoute.commonModelConsumeStatisticsList, params)
}

/** 聊天 prompt 预览（不调用模型） */
export function getChatPromptPreview(params?: any) {
  return request.get<any>(apiRoute.chatPromptPreview, params)
}

/** LLM路由后端列表 */
export function getLlmRouterBackendList(params?: any) {
  return request.get<any>(apiRoute.llmRouterBackendList, params)
}

/** 模型预设列表 */
export function getCommonModelPresetList(params?: any) {
  return request.get<any>(apiRoute.commonModelPresetList, params)
}

/** 单个模型预设详情 */
export function getCommonModelPreset(params?: any) {
  return request.get<any>(apiRoute.commonModelPresetGet, params)
}

/** 模型预设新增 */
export function addCommonModelPreset(data: any) {
  return request.post<any>(apiRoute.commonModelPresetAdd, data)
}

/**  模型预设修改 */
export function updateCommonModelPreset(data: any) {
  return request.post<any>(apiRoute.commonModelPresetEdit, data)
}

/** 模型预设删除 */
export function removeCommonModelPreset(data: any) {
  return request.post<any>(apiRoute.commonModelPresetRemove, data)
}

/** 导入酒馆(SillyTavern)预设 */
export function importCommonModelPresetST(data: {
  name: string
  ty: number
  content: string
}) {
  const formData = new FormData()
  formData.append('name', data.name)
  formData.append('ty', String(data.ty))
  formData.append('content', data.content)

  return request.post<any>(apiRoute.commonModelPresetImportST, formData, {
    headers: { 'content-type': 'multipart/form-data' }
  })
}

/** 触发酒馆(SillyTavern)预设模板测试 */
export function triggerCommonModelPreset(data: FormData) {
  return request.post<any>(apiRoute.commonModelPresetTrigger, data, {
    headers: { 'content-type': 'multipart/form-data' },
    silent: true
  })
}

/** 完整试跑酒馆(SillyTavern)预设 */
export function trialCommonModelPreset(data: FormData) {
  return request.post<any>(apiRoute.commonModelPresetTrial, data, {
    headers: { 'content-type': 'multipart/form-data' },
    silent: true
  })
}

/** LoRA 白名单列表 */
export function getLoraList(params?: any) {
  return request.get<any>(apiRoute.loraList, params)
}

/** 人工修改 LoRA 白名单条目 */
export function editLora(data: any) {
  return request.post<any>(apiRoute.loraEdit, data)
}

/** 画风配置列表 */
export function getStyleConfigList(params?: any) {
  return request.get<any>(apiRoute.styleConfigList, params)
}

/** 新增 / 编辑画风配置 */
export function saveStyleConfig(data: any) {
  return request.post<any>(apiRoute.styleConfigSave, data)
}

/** 删除画风配置（软删） */
export function removeStyleConfig(data: { id: number }) {
  return request.post<any>(apiRoute.styleConfigRemove, data)
}

/** 生成画风演示预览图（异步） */
export function previewStyleConfig(data: { id: number }) {
  return request.post<any>(apiRoute.styleConfigPreview, data)
}

/** 获取某张卡的所有图集 */
export function getAlbumList(params?: any) {
  return request.get<any>(apiRoute.albumList, params)
}

/** 新建图集 */
export function addAlbum(data: any) {
  return request.post<any>(apiRoute.albumAdd, data)
}

/** 编辑图集 */
export function editAlbum(data: any) {
  return request.post<any>(apiRoute.albumEdit, data)
}

/** 批量把场景归入图集（album_id=0 表示解除归属） */
export function bindAlbumScene(data: { album_id: number, scene_ids: string }) {
  return request.post<any>(apiRoute.albumSceneBind, data)
}

/** 图集详情（含所有场景和图片） */
export function getAlbumDetail(params?: any) {
  return request.get<any>(apiRoute.albumDetail, params)
}

/** 手动设置图集封面 */
export function setAlbumCover(data: { album_id: number, image_id: number }) {
  return request.post<any>(apiRoute.albumCoverSet, data)
}

/** 软删除图集 */
export function removeAlbum(data: { id: number }) {
  return request.post<any>(apiRoute.albumRemove, data)
}

/** 待审核插图列表 */
export function getScenePublishList(params?: any) {
  return request.get<any>(apiRoute.scenePublishList, params)
}

/** 审核插图（通过 / 拒绝） */
export function reviewScenePublish(data: { image_id: string, action: 'approve' | 'reject' }) {
  return request.post<any>(apiRoute.scenePublishReview, data)
}

/** 模型token列表 */
export function getCommonModelTokenList(params?: any) {
  return request.get<any>(apiRoute.commonModelTokenList, params)
}

/** 模型token新增 */
export function addCommonModelToken(data: any) {
  return request.post<any>(apiRoute.commonModelTokenAdd, data)
}

/**  模型token修改 */
export function updateCommonModelToken(data: any) {
  return request.post<any>(apiRoute.commonModelTokenEdit, data)
}

/** 模型token删除 */
export function removeCommonModelToken(data: any) {
  return request.post<any>(apiRoute.commonModelTokenRemove, data)
}

/** 系统消息列表 */
export function getCommonMessageList(params?: any) {
  return request.get<any>(apiRoute.commonMessageList, params)
}

/** 系统消息新增 */
export function addCommonMessage(data: any) {
  return request.post<any>(apiRoute.commonMessageAdd, data)
}

/**  系统消息修改 */
export function updateCommonMessage(data: any) {
  return request.post<any>(apiRoute.commonMessageEdit, data)
}

/** 系统消息删除 */
export function removeCommonMessage(data: any) {
  return request.post<any>(apiRoute.commonMessageRemove, data)
}

/** 获取营销任务配置 */
export function getMarketingList() {
  return request.get<any>(apiRoute.marketingList)
}

/** 修改营销任务配置 */
export function updateMarketingConfig(data: any) {
  return request.post<any>(apiRoute.marketingEdit, data)
}

/** 敏感词列表 */
export function getCommonSensitiveList(params?: any) {
  return request.get<any>(apiRoute.commonSensitiveList, params)
}

/** 敏感词新增 */
export function addCommonSensitive(data: any) {
  return request.post<any>(apiRoute.commonSensitiveAdd, data)
}

/** 敏感词修改 */
export function updateCommonSensitive(data: any) {
  return request.post<any>(apiRoute.commonSensitiveEdit, data)
}

/** 敏感词删除 */
export function removeCommonSensitive(data: any) {
  return request.post<any>(apiRoute.commonSensitiveRemove, data)
}

/** 反馈日志列表 */
export function getCommonFeedList(params?: any) {
  return request.get<any>(apiRoute.commonFeedList, params)
}

/** 反馈日志处理 */
export function updateCommonFeed(data: any) {
  return request.post<any>(apiRoute.commonFeedEdit, data)
}

/** 反馈日志删除 */
export function removeCommonFeed(data: any) {
  return request.post<any>(apiRoute.commonFeedRemove, data)
}

/** TTS声优列表 */
export function getCommonTtsVoiceList(params?: any) {
  return request.get<any>(apiRoute.commonTtsVoiceList, params)
}

/** TTS声优新增 */
export function addCommonTtsVoice(data: any) {
  return request.post<any>(apiRoute.commonTtsVoiceAdd, data)
}

/** TTS声优修改 */
export function updateCommonTtsVoice(data: any) {
  return request.post<any>(apiRoute.commonTtsVoiceEdit, data)
}

/** TTS声优删除 */
export function removeCommonTtsVoice(data: any) {
  return request.post<any>(apiRoute.commonTtsVoiceRemove, data)
}

/** TTS声优详情 */
export function getCommonTtsVoiceDetail(params: any) {
  return request.get<any>(apiRoute.commonTtsVoiceDetail, params)
}
