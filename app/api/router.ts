export const apiRoute = {
  commonUpload: 'common-upload',
  commonConfig: 'common-config',

  // 用户管理
  memberList: 'member-list',
  memberEdit: 'member-edit',
  memberBatteryEdit: 'member-battery-edit',
  memberSelectList: 'member-select-list',
  memberConversationList: 'member-conversation-list',

  // 用户等级
  memberLvList: 'member-lv-list',
  memberLvEdit: 'member-lv-edit',
  memberLvAdd: 'member-lv-add',

  // 客户收藏
  memberCollectList: 'conduct-collect-list',

  // 用户流水
  memberWalletLogList: 'member-wallet-log',

  // 提现列表
  memberWithdrawList: 'member-withdrawal-list',
  memberWithdrawAudit: 'member-withdrawal-audit',
  memberWithdrawApply: 'member-withdrawal-apply',
  lingdanWithdrawList: 'lingdan-withdraw-list',
  lingdanWithdrawComplete: 'lingdan-withdraw-complete',
  lingdanWithdrawReject: 'lingdan-withdraw-reject',

  // 资金流水
  memberFundLogList: 'member-income-list',

  // 用户兑换
  memberInvitationCodeList: 'member-invitation-code',
  memberInvitationCodeGenerate: 'member-invitation-code-generate',
  memberMarketingInviteList: 'member-marketing-invite-list', // 邀请列表

  // 评论
  conductCommentList: 'conduct-comment-list',
  conductCommentReplyList: 'conduct-comment-reply-list',
  conductCommentRemove: 'conduct-comment-remove',

  /** common */
  // 套餐(能量)
  commonCoinsList: 'common-coins',
  commonCoinsAdd: 'common-coins-add',
  commonCoinsEdit: 'common-coins-edit',
  commonCoinsRemove: 'common-coins-remove',

  // VIP 套餐
  commonVipList: 'common-vip',
  commonVipAdd: 'common-vip-add',
  commonVipEdit: 'common-vip-edit',

  // 标签
  commonTagList: 'common-tag-list',
  commonTagRemove: 'common-tag-remove',
  commonTagAdd: 'common-tag-add',
  commonTagEdit: 'common-tag-edit',

  // 图片
  imageList: 'image-list',
  imageSave: 'image-save',
  imageRemove: 'image-remove',

  // 模型
  commonModelList: 'common-model-list',
  commonModelEdit: 'common-model-edit',
  commonModelAdd: 'common-model-add',
  commonModelTest: 'common-model-test',
  commonModelConsumeStatisticsList: 'common-model-consume-statistics-list',
  chatPromptPreview: 'chat-prompt-preview',
  llmRouterBackendList: 'llm-router-backend-list',

  // 模型预设
  commonModelPresetList: 'common-model-preset-list',
  commonModelPresetGet: 'common-model-preset-get',
  commonModelPresetEdit: 'common-model-preset-edit',
  commonModelPresetAdd: 'common-model-preset-add',
  commonModelPresetRemove: 'common-model-preset-remove',
  commonModelPresetImportST: 'common-model-preset-import-st',
  commonModelPresetTrigger: 'common-model-preset-trigger',
  commonModelPresetTrial: 'common-model-preset-trial',

  // 后台生图（文生图 / 图生图）
  imageGenerate: 'image-generate',

  // 生图配置与人工管理
  loraList: 'lora-list',
  loraEdit: 'lora-edit',
  styleConfigList: 'style-config-list',
  styleConfigSave: 'style-config-save',
  styleConfigRemove: 'style-config-remove',
  styleConfigPreview: 'style-config-preview',
  albumList: 'album-list',
  albumAdd: 'album-add',
  albumEdit: 'album-edit',
  albumSceneBind: 'album-scene-bind',
  albumDetail: 'album-detail',
  albumCoverSet: 'album-cover-set',
  albumRemove: 'album-remove',
  scenePublishList: 'scene-publish-list',
  scenePublishReview: 'scene-publish-review',
  autoGalleryGenerate: 'auto-gallery-generate',
  autoGalleryBackfill: 'auto-gallery-backfill',
  autoGalleryStatus: 'auto-gallery-status',
  autoGalleryMemories: 'auto-gallery-memories',

  // 模型token
  commonModelTokenList: 'common-model-token-list',
  commonModelTokenEdit: 'common-model-token-edit',
  commonModelTokenAdd: 'common-model-token-add',
  commonModelTokenRemove: 'common-model-token-remove',

  // 语言管理
  commonLangList: 'common-language-list',
  commonLangAdd: 'common-language-add',
  commonLangEdit: 'common-language-edit',
  commonLangRemove: 'common-language-remove',

  // TTS 声优
  commonTtsVoiceList: 'common-tts-voice-list',
  commonTtsVoiceAdd: 'common-tts-voice-add',
  commonTtsVoiceEdit: 'common-tts-voice-edit',
  commonTtsVoiceRemove: 'common-tts-voice-remove',
  commonTtsVoiceDetail: 'common-tts-voice-detail',

  // 配置项
  configList: 'system',
  configEdit: 'system-edit',
  alertTest: 'alert-test',
  // 统计
  commonStatistics: 'common-statistics',
  commonStatisticsRefresh: 'common-statistics-refresh',
  commonInviteStatistics: 'common-invite-statistics',
  memberInviteStatisticalList: 'member-invite-statistical-list',
  memberInviteChannelStatisticsList: 'member-invite-channel-statistics-list',
  memberInviteChannelCohortList: 'member-invite-channel-cohort-list',
  memberInviteChannelCohortDetail: 'member-invite-channel-cohort-detail',
  // 运营统计（2026-10-19）
  cardUsageStats: 'card-usage-stats',
  modelUsageStats: 'model-usage-stats',
  chatTurnStats: 'chat-turn-stats',
  retentionStats: 'retention-stats',
  activeDaily: 'active-daily',
  paymentFunnel: 'payment-funnel',
  paymentConversion: 'payment-conversion',
  opsReportPreview: 'ops-report-preview',

  /** common  end */

  /** payment */
  // 支付类型
  paymentList: 'payment-list',
  paymentEdit: 'payment-edit',

  // 支付通道
  paymentTypeList: 'payment-type-list',
  paymentTypeAdd: 'payment-type-add',
  paymentTypeEdit: 'payment-type-edit',
  paymentTypeRemove: 'payment-type-remove',

  // 支付订单
  paymentOrderList: 'payment-order-list',
  paymentOrderEdit: 'payment-order-edit',

  /** payment end */

  /** amusement */
  // 角色卡
  amusementList: 'amusement-list',
  amusementDetail: 'amusement-edit-info',
  amusementSceneList: 'amusement-scene-list',
  amusementSceneSuggest: 'amusement-scene-suggest',
  amusementSceneSave: 'amusement-scene-save',
  amusementSceneRemove: 'amusement-scene-remove',
  amusementSceneImageList: 'amusement-scene-image-list',
  amusementSceneImageRemove: 'amusement-scene-image-remove',
  amusementSceneImageRemoveBatch: 'amusement-scene-image-remove-batch',
  amusementSceneReorder: 'amusement-scene-reorder',
  amusementSceneGenerate: 'amusement-scene-generate',
  amusementSceneGenerateRetry: 'amusement-scene-generate-retry',
  amusementSceneGenerateStatus: 'amusement-scene-generate/status',
  amusementImagePromptGenerate: 'amusement-image-prompt-generate',
  amusementAdd: 'amusement-add',
  amusementEdit: 'amusement-edit',
  amusementRemove: 'amusement-remove',
  amusementHardRemove: 'amusement-hard-remove',
  amusementStateEdit: 'amusement-state-edit',
  amusementSubmit: 'amusement-submit',
  amusementImport: 'amusement-import',
  amusementCoverGenerate: 'amusement-cover-generate',
  amusementGenerateTags: 'amusement-generate-tags',
  amusementVersionDetail: 'amusement-version-detail',
  amusementVersionAdd: 'amusement-version-add',
  amusementVersionEdit: 'amusement-version-edit',
  amusementVersionRemove: 'amusement-version-remove',

  // 角色卡分类
  amusementCategoryList: 'amusement-category-list',
  amusementCategoryAdd: 'amusement-category-add',
  amusementCategoryEdit: 'amusement-category-edit',
  amusementCategoryRemove: 'amusement-category-remove',

  // 游戏参数
  amusementParameterList: 'amusement-parameter-list',
  amusementParameterAdd: 'amusement-parameter-add',
  amusementParameterEdit: 'amusement-parameter-edit',
  amusementParameterRemove: 'amusement-parameter-remove',

  // 助手(角色卡)
  assistantList: 'assistant-list',
  assistantDetail: 'assistant-detail',
  assistantEdit: 'assistant-edit',
  assistantRemove: 'assistant-remove',
  assistantStateEdit: 'assistant-state-edit',

  // 聊天历史
  chatHistory: 'amusement-history',

  // 聊天消息和摘要
  amusementChatMessage: 'amusement-chat-message',
  amusementChatSummary: 'amusement-chat-summary',
  amusementChatHistory: 'amusement-chat-history-list',

  /** amusement end */

  // 营销管理
  marketingList: 'marketing-list',
  marketingEdit: 'marketing-edit',

  // 消息更管理
  commonMessageList: 'common-message-list',
  commonMessageAdd: 'common-message-add',
  commonMessageEdit: 'common-message-edit',
  commonMessageRemove: 'common-message-remove',

  // 敏感词过滤
  commonSensitiveList: 'common-sensitive-list',
  commonSensitiveAdd: 'common-sensitive-add',
  commonSensitiveEdit: 'common-sensitive-edit',
  commonSensitiveRemove: 'common-sensitive-remove',

  // 反馈日志
  commonFeedList: 'common-feed-list',
  commonFeedEdit: 'common-feed-edit',
  commonFeedRemove: 'common-feed-remove',

  // 账号
  adminLogin: 'login',
  adminUserEdit: 'admin-user-edit',
  adminAdd: 'admin-add',
  adminEdit: 'admin-edit',
  adminRemove: 'admin-remove',
  adminU: 'admin-u',
  adminLog: 'admin-log',
  commonReportLog: 'common-report-log',

  // 菜单
  rbacMenuList: 'rbac-menu-list',
  rbacMenuAdd: 'rbac-menu-add',
  rbacMenuEdit: 'rbac-menu-edit',
  rbacMenuRemove: 'rbac-menu-remove',
  rbacGroupAdd: 'rbac-group-add',
  rbacGroupMenu: 'rbac-group-menu',
  rbacAdminGroup: 'rbac-admin-group',

  // 代理管理
  agentUser: 'agent-user',
  agentUserEdit: 'agent-user-edit',
  agentChannelList: 'agent-channel-list',
  agentChannelAttrs: 'agent-channel-attrs',
  agentChannelAttrsDay: 'agent-channel-attrs-day',

  // 代理提现管理
  agentWithdrawalList: 'agent-withdrawal-list',
  agentWithdrawalGet: 'agent-withdrawal-get',
  agentWithdrawalApprove: 'agent-withdrawal-approve',
  agentWithdrawalReject: 'agent-withdrawal-reject'

} as const
export const values = Object.values(apiRoute)

export type apiRoutePermsType = typeof values[number]

export default apiRoute
