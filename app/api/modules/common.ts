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

/** LLM路由后端列表 */
export function getLlmRouterBackendList(params?: any) {
  return request.get<any>(apiRoute.llmRouterBackendList, params)
}

/** 模型预设列表 */
export function getCommonModelPresetList(params?: any) {
  return request.get<any>(apiRoute.commonModelPresetList, params)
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
  return request.post<any>(apiRoute.commonModelPresetImportST, data)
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
