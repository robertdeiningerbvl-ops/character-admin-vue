import request from '../request'
import apiRoute from '../router'

/** 游戏分类列表 */
export function getAmusementCategoryList(params?: any) {
  return request.get<any>(apiRoute.amusementCategoryList, params)
}

/** 游戏分类新增 */
export function addAmusementCategory(data: any) {
  return request.post<any>(apiRoute.amusementCategoryAdd, data)
}

/** 游戏分类修改 */
export function updateAmusementCategory(data: any) {
  return request.post<any>(apiRoute.amusementCategoryEdit, data)
}

/** 游戏分类删除 */
export function removeAmusementCategory(data: any) {
  return request.post<any>(apiRoute.amusementCategoryRemove, data)
}

/** 获取角色卡列表 */
export function getAmusementList(params?: any) {
  return request.get<any>(apiRoute.amusementList, params)
}

/** 获取角色卡详情 */
export function getAmusementDetail(params?: any) {
  return request.get<any>(apiRoute.amusementDetail, params)
}

/** 获取角色卡画面 / 图集设置 */
export function getAmusementSceneList(params?: any) {
  return request.get<any>(apiRoute.amusementSceneList, params)
}

/** 自动提取场景建议和外貌标签（只返回建议，不写库） */
export function suggestAmusementScene(data: any) {
  return request.post<any>(apiRoute.amusementSceneSuggest, data)
}

/** 保存场景清单（增删改） */
export function saveAmusementScene(data: any) {
  return request.post<any>(apiRoute.amusementSceneSave, data)
}

/** 删除单个场景 */
export function removeAmusementScene(data: any) {
  return request.post<any>(apiRoute.amusementSceneRemove, data)
}

/** 场景图片列表 */
export function getAmusementSceneImageList(params?: any) {
  return request.get<any>(apiRoute.amusementSceneImageList, params)
}

/** 单图软删除 */
export function removeAmusementSceneImage(data: { image_id: number }) {
  return request.post<any>(apiRoute.amusementSceneImageRemove, data)
}

/** 批量删除场景图片 */
export function removeAmusementSceneImageBatch(data: { image_ids: string }) {
  return request.post<any>(apiRoute.amusementSceneImageRemoveBatch, data)
}

/** 只调整场景排序，不软删除 */
export function reorderAmusementScene(data: { card_id: number, scene_ids: string }) {
  return request.post<any>(apiRoute.amusementSceneReorder, data)
}

/** 为存量卡触发建卡出图 */
export function generateAmusementScene(data: any) {
  return request.post<any>(apiRoute.amusementSceneGenerate, data)
}

/** 失败场景一键重试 */
export function retryAmusementScene(data: { card_id: number, scene_id: number }) {
  return request.post<any>(apiRoute.amusementSceneGenerateRetry, data)
}

/** 实时生成出图提示词 */
export function generateImagePrompt(data: any) {
  return request.post<any>(apiRoute.amusementImagePromptGenerate, data)
}

/** 查询建卡出图任务状态 */
export function getAmusementSceneGenerateStatus(params?: any) {
  return request.get<any>(apiRoute.amusementSceneGenerateStatus, params)
}

/** 触发角色图册与回忆自动生成（单卡，异步） */
export function generateAutoGallery(data: { card_id: number }) {
  return request.post<any>(apiRoute.autoGalleryGenerate, data)
}

/** 批量回填角色图册与回忆（异步） */
export function backfillAutoGallery(data?: { limit?: number }) {
  return request.post<any>(apiRoute.autoGalleryBackfill, data || {})
}

/** 查询单卡自动生成进度 */
export function getAutoGalleryStatus(params?: { card_id: number }) {
  return request.get<any>(apiRoute.autoGalleryStatus, params)
}

/** 查询单卡回忆插图列表 */
export function getAutoGalleryMemories(params?: { card_id: number }) {
  return request.get<any>(apiRoute.autoGalleryMemories, params)
}

/** 新增角色卡 */
export function addAmusement(data: any) {
  return request.post<any>(apiRoute.amusementAdd, data)
}

/** 编辑角色卡 */
export function updateAmusement(data: any) {
  return request.post<any>(apiRoute.amusementEdit, data)
}

/** 删除角色卡 */
export function removeAmusement(data: { id: number }) {
  return request.post<any>(apiRoute.amusementRemove, data)
}

/** 物理删除角色卡 */
export function hardRemoveAmusement(data: { id: number }) {
  return request.post<any>(apiRoute.amusementHardRemove, data)
}

/** 修改角色卡状态 */
export function updateAmusementState(data: any) {
  return request.post<any>(apiRoute.amusementStateEdit, data)
}

/** 提交审核 */
export function submitAmusement(data: any) {
  return request.post<any>(apiRoute.amusementSubmit, data)
}

/** 批量导入角色卡 */
export function importAmusement(data: FormData) {
  return request.post<any>(apiRoute.amusementImport, data, {
    headers: {
      'content-type': 'multipart/form-data'
    }
  })
}

/** 根据角色卡内容生成封面图 */
export function generateAmusementCover(data: any) {
  return request.post<any>(apiRoute.amusementCoverGenerate, data)
}

/** 根据角色卡内容生成标签 */
export function generateAmusementTags(data: any) {
  return request.post<any>(apiRoute.amusementGenerateTags, data)
}

/** 获取版本详情 */
export function getAmusementVersionDetail(params: any) {
  return request.get<any>(apiRoute.amusementVersionDetail, params)
}

/** 新增版本 */
export function addAmusementVersion(data: any) {
  return request.post<any>(apiRoute.amusementVersionAdd, data)
}

/** 编辑版本 */
export function updateAmusementVersion(data: any) {
  return request.post<any>(apiRoute.amusementVersionEdit, data)
}

/** 删除版本 */
export function removeAmusementVersion(data: any) {
  return request.post<any>(apiRoute.amusementVersionRemove, data)
}

/** 获取游戏参数列表 */
export function getAmusementParameterList(params?: any) {
  return request.get<any>(apiRoute.amusementParameterList, params)
}

/** 新增游戏参数 */
export function addAmusementParameter(data: any) {
  return request.post<any>(apiRoute.amusementParameterAdd, data)
}

/** 编辑游戏参数 */
export function updateAmusementParameter(data: any) {
  return request.post<any>(apiRoute.amusementParameterEdit, data)
}

/** 删除游戏参数 */
export function removeAmusementParameter(data: { id: number }) {
  return request.post<any>(apiRoute.amusementParameterRemove, data)
}
/** 获取评论列表 */
export function getConductCommentList(params?: any) {
  return request.get<any>(apiRoute.conductCommentList, params)
}

/** 评论下回复 */
export function getConductCommentReplyList(params?: any) {
  return request.get<any>(apiRoute.conductCommentReplyList, params)
}

/** 删除评论 */
export function removeConductComment(data: any) {
  return request.post<any>(apiRoute.conductCommentRemove, data)
}

/** 获取助手列表 */
export function getAssistantList(params?: any) {
  return request.get<any>(apiRoute.assistantList, params)
}

/** 获取助手详情 */
export function getAssistantDetail(params?: any) {
  return request.get<any>(apiRoute.assistantDetail, params)
}

/** 编辑助手 */
export function updateAssistant(data: any) {
  return request.post<any>(apiRoute.assistantEdit, data)
}

/** 删除助手 */
export function removeAssistant(data: { id: number }) {
  return request.post<any>(apiRoute.assistantRemove, data)
}

/** 修改助手状态 */
export function updateAssistantState(data: any) {
  return request.post<any>(apiRoute.assistantStateEdit, data)
}

/** 获取聊天历史 */
export function getChatHistory(params: { biz_id: number, version_id?: number }) {
  return request.get<any>(apiRoute.chatHistory, params)
}
