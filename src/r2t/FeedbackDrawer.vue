import { Teleport, TransitionGroup, withDirectives, nextTick, ref, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>



import { batchRatingItemsRatingCommunityContributions } from "@/api/rating";
import { createRatingCommunityContributions } from "@/api/rating";






const props = defineProps({
    isOpen: {
        type: Boolean
    },
    contributionType: {},
    targetType: {},
    targetId: {
        default: null
    },
    parentId: {
        default: null
    },
    schoolId: {
        default: null
    },
    parentPath: {
        default: ""
    },
    currentName: {
        default: ""
    },
    currentDescription: {
        default: ""
    }
});
const { contributionType, currentDescription, currentName, isOpen, parentId, parentPath, schoolId, targetId, targetType } = props;

const val4 = defineEmits([
    "close",
    "success"
]);

const useToast1 = useToast();
const useUserStore1 = useUserStore();
const refVal = ref(false);
const val5 = applyDirectives(()=>contributionType === 2 && targetType === 2);
const refVal2 = ref({
    name: "",
    description: "",
    reason: ""
});
const refVal3 = ref(null);
const refVal4 = ref(null);
const refVal5 = ref(null);
const refVal6 = ref([]);
const refVal7 = ref("");
let num = 0;
const refVal8 = ref(false);
const refVal9 = ref(false);
const obj = {
    1: "分类",
    2: "评分项目",
    3: "合集"
};
const obj2 = {
    1: "修改",
    2: "新增"
};
const val6 = applyDirectives(()=>{
    if (refVal.value) {
        return "批量新增评分项目";
    }
    return `${obj2[contributionType]}${obj[targetType]}`;
});
const val7 = applyDirectives(()=>!refVal.value);
const val8 = applyDirectives(()=>!refVal.value);
const val9 = applyDirectives(()=>{
    if (refVal.value) {
        return false;
    }
    if (contributionType === 2) {
        return true;
    }
    return targetType === 2 || targetType === 3;
});
const val10 = applyDirectives(()=>contributionType === 2);
const val11 = applyDirectives(()=>{
    if (val10.value) {
        return "新增说明";
    }
    return "修改理由";
});
function zz1() {
    refVal6.value.push({
        id: ++num,
        name: "",
        description: "",
        imageFile: null,
        imagePreview: null,
        uploadedImageId: null
    });
    nextTick(()=>{
        const selectorAll = document.querySelectorAll(".batch-item-input");
        selectorAll[selectorAll.length - 1]?.focus();
    });
}
function zz2(val1) {
    const val13 = refVal6.value.findIndex((val14)=>val14.id === val1);
    if (val13 > -1) {
        refVal6.value.splice(val13, 1);
    }
}
function zz3() {
    refVal2.value = {
        name: contributionType === 1 ? currentName : "",
        description: contributionType === 1 ? currentDescription : "",
        reason: ""
    };
    refVal3.value = null;
    refVal4.value = null;
    refVal5.value = null;
    refVal.value = false;
    refVal6.value = [
        {
            id: ++num,
            name: "",
            description: "",
            imageFile: null,
            imagePreview: null,
            uploadedImageId: null
        }
    ];
    refVal7.value = "";
}
function zz4(val1, val13) {
    const val14 = val1.target.files?.[0];
    if (!val14) {
        return;
    }
    if (!val14.type.startsWith("image/")) {
        useToast1.error("请选择图片文件");
        return;
    }
    if (val14.size > 20 * 1024 * 1024) {
        useToast1.error("图片大小不能超过 20MB");
        return;
    }
    const val15 = refVal6.value.find((val16)=>val16.id === val13);
    if (!val15) {
        return;
    }
    val15.imageFile = val14;
    const filereader = new FileReader();
    filereader.onload = (val16)=>{
        val15.imagePreview = val16.target?.result;
    };
    filereader.readAsDataURL(val14);
}
function zz5(val1) {
    const val13 = refVal6.value.find((val14)=>val14.id === val1);
    if (val13) {
        val13.imageFile = null;
        val13.imagePreview = null;
        val13.uploadedImageId = null;
    }
}
async function zz6() {
    const val1 = refVal6.value.filter((val13)=>val13.imageFile && val13.name.trim());
    for (const zz7 of val1){
        if (zz7.imageFile) {
            try {
                const val13 = await createRatingCommunityContributions(zz7.imageFile);
                if (val13.data.code === 200) {
                    zz7.uploadedImageId = val13.data.data.id;
                } else {
                    useToast1.error(`图片上传失败: ${zz7.name}`);
                    return false;
                }
            } catch  {
                useToast1.error(`图片上传失败: ${zz7.name}`);
                return false;
            }
        }
    }
    return true;
}
watch(()=>isOpen, (val1)=>{
    if (val1) {
        zz3();
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "";
    }
});
function zz8() {
    val4("close");
}
function onChange(val1) {
    const val13 = val1.target.files?.[0];
    if (!val13) {
        return;
    }
    if (!val13.type.startsWith("image/")) {
        useToast1.error("请选择图片文件");
        return;
    }
    if (val13.size > 20 * 1024 * 1024) {
        useToast1.error("图片大小不能超过 20MB");
        return;
    }
    refVal3.value = val13;
    const filereader = new FileReader();
    filereader.onload = (val14)=>{
        refVal4.value = val14.target?.result;
    };
    filereader.readAsDataURL(val13);
}
function zz10() {
    refVal3.value = null;
    refVal4.value = null;
    refVal5.value = null;
}
async function zz11() {
    if (!refVal3.value) {
        return null;
    }
    refVal9.value = true;
    try {
        const val1 = await createRatingCommunityContributions(refVal3.value);
        if (val1.data.code === 200) {
            return val1.data.data.id;
        }
        return useToast1.error(val1.data.message || "图片上传失败"), null;
    } catch  {
        useToast1.error("图片上传失败");
        return null;
    } finally{
        refVal9.value = false;
    }
}
function zz12() {
    if (refVal2.value.name.trim()) {
        if (refVal2.value.reason.trim()) {
            return true;
        }
        return useToast1.error(val10.value ? "请填写新增说明" : "请填写修改理由"), false;
    }
    return useToast1.error("请输入名称"), false;
}
function zz13() {
    if (refVal6.value.filter((val1)=>val1.name.trim()).length === 0) {
        return useToast1.error("请至少填写一个评分项目名称"), false;
    }
    return true;
}
async function zz14() {
    if (zz12()) {
        refVal8.value = true;
        try {
            let val1 = null;
            if (refVal3.value && (val1 = await zz11(), refVal3.value && !val1)) {
                refVal8.value = false;
                return;
            }
            const list = [];
            if (refVal2.value.name.trim()) {
                list.push({
                    fieldName: "name",
                    newValue: refVal2.value.name.trim()
                });
            }
            if (refVal2.value.description.trim()) {
                list.push({
                    fieldName: "description",
                    newValue: refVal2.value.description.trim()
                });
            }
            if (val1) {
                list.push({
                    fieldName: "image",
                    newValue: String(val1)
                });
            }
            const val13 = await createRatingCommunityContributions({
                contributionType,
                targetType,
                targetId: contributionType === 1 ? targetId : null,
                parentId: contributionType === 2 ? parentId : null,
                schoolId: contributionType === 2 && targetType === 1 ? schoolId : null,
                reason: refVal2.value.reason.trim(),
                details: list
            });
            if (val13.data.code === 200) {
                useToast1.success("提交成功，等待审核");
                val4("success");
                zz8();
            } else {
                useToast1.error(val13.data.message || "提交失败");
            }
        } catch  {
            useToast1.error("提交失败");
        } finally{
            refVal8.value = false;
        }
    }
}
async function zz15() {
    if (zz13()) {
        refVal8.value = true;
        refVal9.value = true;
        try {
            if (!await zz6()) {
                refVal8.value = false;
                refVal9.value = false;
                return;
            }
            refVal9.value = false;
            const items = refVal6.value.filter((val14)=>val14.name.trim()).map((val14)=>({
                    name: val14.name.trim(),
                    description: val14.description.trim() || undefined,
                    imageId: val14.uploadedImageId || undefined
                }));
            const val13 = await batchRatingItemsRatingCommunityContributions({
                categoryId: parentId,
                reason: refVal7.value.trim() || undefined,
                items
            });
            if (val13.data.code === 200) {
                const { successCount, totalCount } = val13.data.data;
                useToast1.success(`成功提交 ${successCount}/${totalCount} 个评分项目，等待审核`);
                val4("success");
                zz8();
            } else {
                useToast1.error(val13.data.message || "提交失败");
            }
        } catch  {
            useToast1.error("提交失败");
        } finally{
            refVal8.value = false;
            refVal9.value = false;
        }
    }
}
async function zz16() {
    if (!useUserStore1.isLoggedIn) {
        useUserStore1.openLoginModal();
        return;
    }
    if (refVal.value) {
        await zz15();
    } else {
        await zz14();
    }
}
const val12 = applyDirectives(()=>refVal6.value.filter((val1)=>val1.name.trim()).length);
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <template v-slot:default>
        <div v-if="isOpen" class="drawer-overlay" @click="zz8">
          <div class="drawer-container" @click.stop>
            <div class="drawer-header">
              <div class="drawer-header-content">
                <div class="drawer-icon">
                  <svg v-if="refVal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                  <svg v-else-if="val10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="16" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </div>
                <div class="drawer-title-group">
                  <h3>{{ val6 }}</h3>
                  <p class="drawer-subtitle">
                    <template v-if="refVal">
                      一次添加多个评分项目
                    </template>
                    <template v-else-if="val10">
                      为社区添加新内容
                    </template>
                    <template v-else>
                      帮助完善社区信息
                    </template>
                  </p>
                </div>
              </div>
              <button class="drawer-close" @click="zz8">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div class="drawer-content">
              <div v-if="val10 &amp;&amp; parentPath" class="parent-path-card">
                <div class="path-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div class="path-text">
                  <span class="path-label">添加位置</span>
                  <span class="path-value">{{ parentPath }}</span>
                </div>
              </div>
              <Transition name="fade-slide">
                <template v-slot:default>
                  <div v-if="val5" class="mode-switch">
                    <button type="button" class="mode-btn" :class="{ active: !refVal }" @click="refVal = false">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="16" />
                        <line x1="8" y1="12" x2="16" y2="12" />
                      </svg>
                      <span>单个新增</span>
                    </button>
                    <button type="button" class="mode-btn" :class="{ active: refVal }" @click="refVal = true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="8" y1="6" x2="21" y2="6" />
                        <line x1="8" y1="12" x2="21" y2="12" />
                        <line x1="8" y1="18" x2="21" y2="18" />
                        <line x1="3" y1="6" x2="3.01" y2="6" />
                        <line x1="3" y1="12" x2="3.01" y2="12" />
                        <line x1="3" y1="18" x2="3.01" y2="18" />
                      </svg>
                      <span>批量新增</span>
                    </button>
                  </div>
                </template>
              </Transition>
              <Transition name="mode-switch" mode="out-in">
                <template v-slot:default>
                  <div v-if="refVal" key="batch" class="batch-form">
                    <div class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="8" y1="6" x2="21" y2="6" />
                            <line x1="8" y1="12" x2="21" y2="12" />
                            <line x1="8" y1="18" x2="21" y2="18" />
                            <line x1="3" y1="6" x2="3.01" y2="6" />
                            <line x1="3" y1="12" x2="3.01" y2="12" />
                            <line x1="3" y1="18" x2="3.01" y2="18" />
                          </svg>
                           评分项目列表 
                        </label>
                        <span class="batch-count">{{ val12 }} 个有效</span>
                      </div>
                      <TransitionGroup name="batch-list" tag="div" class="batch-items">
                        <template v-slot:default>
                          <div v-for="(item, index) in refVal6" :key="item.id" class="batch-item">
                            <div class="batch-item-header">
                              <div class="batch-item-number">{{ index + 1 }}</div>
                              <button type="button" class="batch-item-remove" :disabled="refVal6.length &lt;= 1" @click="zz2(item.id)">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </div>
                            <div class="batch-item-content">
                              <div class="batch-item-fields">
                                <input type="text" class="batch-item-input" placeholder="名称（必填）" maxlength="100" v-model="item.name" />
                                <input type="text" class="batch-item-desc" placeholder="描述（选填）" maxlength="500" v-model="item.description" />
                              </div>
                              <div class="batch-item-image">
                                <div v-if="item.imagePreview" class="batch-image-preview">
                                  <img :src="item.imagePreview" alt="预览" />
                                  <button type="button" class="batch-image-remove" @click="zz5(item.id)">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                      <line x1="18" y1="6" x2="6" y2="18" />
                                      <line x1="6" y1="6" x2="18" y2="18" />
                                    </svg>
                                  </button>
                                </div>
                                <label v-else class="batch-image-upload">
                                  <input type="file" accept="image/*" class="hidden-input" @change="zz4($event, item.id)" />
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <circle cx="8.5" cy="8.5" r="1.5" />
                                    <polyline points="21 15 16 10 5 21" />
                                  </svg>
                                  <span>添加图片</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </template>
                      </TransitionGroup>
                      <button type="button" class="add-batch-item-btn" :disabled="refVal6.length >= 50" @click="zz1">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="8" x2="12" y2="16" />
                          <line x1="8" y1="12" x2="16" y2="12" />
                        </svg>
                        <span>添加更多</span>
                        <span class="add-limit">（最多 50 个）</span>
                      </button>
                    </div>
                    <div class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                          </svg>
                           新增说明 
                        </label>
                        <span class="form-optional">选填</span>
                      </div>
                      <div class="textarea-wrapper">
                        <textarea class="form-textarea form-textarea-sm" placeholder="简单说明为什么要批量添加这些内容~" rows="2" maxlength="500" v-model="refVal7" />
                      </div>
                      <div class="form-tip">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                          <path d="M12 16v-4" />
                          <path d="M12 8h.01" />
                        </svg>
                        <span>提交后将由管理员审核，通过后即可生效</span>
                      </div>
                    </div>
                  </div>
                  <form v-else key="single" class="feedback-form" @submit.prevent="zz16">
                    <div v-if="val7" class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 7V4h16v3" />
                            <path d="M9 20h6" />
                            <path d="M12 4v16" />
                          </svg>
                           名称 
                        </label>
                        <span class="form-required">必填</span>
                      </div>
                      <div class="input-wrapper">
                        <input type="text" class="form-input" :placeholder="`给这个${obj[targetType]}起个名字吧`" maxlength="50" v-model="refVal2.name" />
                      </div>
                      <div v-if="contributionType === 1 &amp;&amp; currentName" class="form-current">
                        <span class="current-label">当前名称</span>
                        <span class="current-value">{{ currentName }}</span>
                      </div>
                    </div>
                    <div v-if="val8" class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="17" y1="10" x2="3" y2="10" />
                            <line x1="21" y1="6" x2="3" y2="6" />
                            <line x1="21" y1="14" x2="3" y2="14" />
                            <line x1="17" y1="18" x2="3" y2="18" />
                          </svg>
                           描述 
                        </label>
                        <span class="form-optional">选填</span>
                      </div>
                      <div class="textarea-wrapper">
                        <textarea class="form-textarea" :placeholder="`简单介绍一下这个${obj[targetType]}~`" rows="3" maxlength="500" v-model="refVal2.description" />
                      </div>
                      <div v-if="contributionType === 1 &amp;&amp; currentDescription" class="form-current">
                        <span class="current-label">当前描述</span>
                        <span class="current-value">{{ currentDescription }}</span>
                      </div>
                    </div>
                    <div v-if="val9" class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                           配图 
                        </label>
                        <span class="form-optional">选填</span>
                      </div>
                      <div v-if="refVal4" class="image-preview-card">
                        <img :src="refVal4" alt="预览" class="image-preview" />
                        <button type="button" class="remove-image-btn" @click="zz10">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                          <span>移除</span>
                        </button>
                      </div>
                      <label v-else class="image-upload-area">
                        <input type="file" accept="image/*" class="hidden-input" @change="onChange" />
                        <div class="upload-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                        </div>
                        <span class="upload-text">点击或拖拽上传图片</span>
                        <span class="upload-hint">JPG / PNG / GIF / WebP，最大 20MB</span>
                      </label>
                    </div>
                    <div class="form-group">
                      <div class="form-label-row">
                        <label class="form-label">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                          </svg>
                          {{ val11 }}
                        </label>
                        <span class="form-required">必填</span>
                      </div>
                      <div class="textarea-wrapper">
                        <textarea class="form-textarea" :placeholder='val10 ? "告诉我们为什么要添加这个内容~" : "简单说明一下修改的原因~"' rows="3" maxlength="500" v-model="refVal2.reason" />
                      </div>
                      <div class="form-tip">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                          <path d="M12 16v-4" />
                          <path d="M12 8h.01" />
                        </svg>
                        <span>提交后将由管理员审核，通过后即可生效</span>
                      </div>
                    </div>
                  </form>
                </template>
              </Transition>
            </div>
            <div class="drawer-footer">
              <button class="btn-secondary" @click="zz8">
                <span>下次再说</span>
              </button>
              <button class="btn-primary" :disabled="refVal8 || refVal9" @click="zz16">
                <svg v-if="!refVal8 &amp;&amp; !refVal9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 2L11 13" />
                  <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
                <span v-if="refVal8 || refVal9" class="loading-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span v-else-if="refVal">提交 {{ val12 }} 个项目</span>
                <span v-else>{{ val10 ? "提交申请" : "提交反馈" }}</span>
              </button>
            </div>
          </div>
        </div>
      </template>
    </Transition>
  </Teleport>
</template>

<style scoped>
/*!
 * Smart-restored (UTF-8 decoded) CSS — annotated
 * Source : assets/FeedbackDrawer-CZH80faH.css
 * Origin : https://xmyzstudent.com/
 * Date   : 2026-07-21
 * Note   : Beautified by esbuild; \uXXXX decoded to UTF-8; section comments added.
 */
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: #0006;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}
.drawer-container {
  width: 100%;
  max-height: 92vh;
  background: var(--color-card);
  border-radius: 24px 24px 0 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 -8px 32px #0000001f;
}
.drawer-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: var(--spacing-lg) var(--spacing-lg) var(--spacing-md);
  background:
    linear-gradient(
      135deg,
      var(--color-primary-bg) 0%,
      transparent 100%);
  flex-shrink: 0;
}
.drawer-header-content {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
}
.drawer-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  flex-shrink: 0;
}
.drawer-icon svg {
  width: 28px;
  height: 28px;
}
.drawer-title-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 2px;
}
.drawer-header h3 {
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  margin: 0;
  color: var(--color-text);
}
.drawer-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin: 0;
}
.drawer-close {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: var(--color-bg);
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-radius: 12px;
  transition: all .2s ease;
  flex-shrink: 0;
}
.drawer-close:hover {
  background: var(--color-border);
  transform: rotate(90deg);
}
.drawer-close svg {
  width: 18px;
  height: 18px;
}
.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md) var(--spacing-lg) var(--spacing-lg);
}
.parent-path-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  background:
    linear-gradient(
      135deg,
      #f0f9ff,
      #e0f2fe);
  border-radius: 14px;
  margin-bottom: var(--spacing-lg);
}
.path-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 10px;
  color: #0ea5e9;
  box-shadow: 0 2px 8px #0ea5e926;
}
.path-icon svg {
  width: 18px;
  height: 18px;
}
.path-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.path-label {
  font-size: var(--text-xs);
  color: #0369a1;
}
.path-value {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: #0c4a6e;
}
.mode-switch {
  display: flex;
  gap: var(--spacing-xs);
  padding: 4px;
  background: var(--color-bg);
  border-radius: 12px;
  margin-bottom: var(--spacing-lg);
}
.mode-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px var(--spacing-sm);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all .2s ease;
}
.mode-btn svg {
  width: 16px;
  height: 16px;
}
.mode-btn:hover:not(.active) {
  color: var(--color-text);
}
.mode-btn.active {
  background: var(--color-card);
  color: var(--color-primary);
  box-shadow: 0 2px 8px #0000000f;
}
.feedback-form,
.batch-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}
.form-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.form-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-text);
}
.form-label svg {
  width: 16px;
  height: 16px;
  color: var(--color-text-secondary);
}
.form-required {
  font-size: 11px;
  font-weight: var(--font-medium);
  color: #fff;
  background:
    linear-gradient(
      135deg,
      #f43f5e,
      #e11d48);
  padding: 2px 8px;
  border-radius: 20px;
}
.form-optional {
  font-size: 11px;
  font-weight: var(--font-medium);
  color: var(--color-text-placeholder);
  background: var(--color-bg);
  padding: 2px 8px;
  border-radius: 20px;
}
.input-wrapper,
.textarea-wrapper {
  position: relative;
}
.form-input {
  width: 100%;
  padding: 14px 16px;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 2px solid transparent;
  border-radius: 14px;
  transition: all .2s ease;
  box-shadow: 0 2px 8px #0000000a;
}
.form-input:hover {
  background: var(--color-card);
  box-shadow: 0 2px 12px #0000000f;
}
.form-input:focus {
  outline: none;
  background: var(--color-card);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-primary-bg);
}
.form-input::placeholder {
  color: var(--color-text-placeholder);
}
.form-textarea {
  width: 100%;
  padding: 14px 16px;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-bg);
  border: 2px solid transparent;
  border-radius: 14px;
  resize: none;
  min-height: 100px;
  transition: all .2s ease;
  font-family: inherit;
  box-shadow: 0 2px 8px #0000000a;
}
.form-textarea:hover {
  background: var(--color-card);
  box-shadow: 0 2px 12px #0000000f;
}
.form-textarea:focus {
  outline: none;
  background: var(--color-card);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-primary-bg);
}
.form-textarea::placeholder {
  color: var(--color-text-placeholder);
}
.form-current {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  background: var(--color-bg);
  border-radius: 8px;
  font-size: var(--text-xs);
}
.current-label {
  color: var(--color-text-placeholder);
}
.current-value {
  color: var(--color-text-secondary);
  font-weight: var(--font-medium);
}
.form-tip {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
  margin-top: var(--spacing-sm);
}
.form-tip svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
.form-textarea-sm {
  min-height: 70px;
}
.batch-count {
  font-size: 11px;
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  padding: 2px 8px;
  border-radius: 20px;
}
.batch-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  position: relative;
}
.batch-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  background: var(--color-bg);
  border-radius: 16px;
  transition: all .25s ease;
}
.batch-item:hover {
  background:
    linear-gradient(
      135deg,
      var(--color-bg) 0%,
      var(--color-card) 100%);
  box-shadow: 0 4px 16px #0000000f;
}
.batch-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.batch-item-number {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border-radius: 10px;
  flex-shrink: 0;
}
.batch-item-content {
  display: flex;
  gap: var(--spacing-sm);
}
.batch-item-fields {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.batch-item-input,
.batch-item-desc {
  width: 100%;
  padding: 12px 14px;
  font-size: var(--text-sm);
  color: var(--color-text);
  background: var(--color-card);
  border: 2px solid transparent;
  border-radius: 12px;
  transition: all .2s ease;
}
.batch-item-input:hover,
.batch-item-desc:hover {
  border-color: var(--color-border);
}
.batch-item-input:focus,
.batch-item-desc:focus {
  outline: none;
  background: var(--color-card);
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-bg);
}
.batch-item-input::placeholder,
.batch-item-desc::placeholder {
  color: var(--color-text-placeholder);
}
.batch-item-desc {
  font-size: var(--text-xs);
  padding: 10px 14px;
}
.batch-item-remove {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--color-text-placeholder);
  cursor: pointer;
  border-radius: 8px;
  transition: all .2s ease;
  flex-shrink: 0;
}
.batch-item-remove:hover:not(:disabled) {
  background: var(--color-error-bg, #fef2f2);
  color: var(--color-error, #ef4444);
}
.batch-item-remove:disabled {
  opacity: .3;
  cursor: not-allowed;
}
.batch-item-remove svg {
  width: 14px;
  height: 14px;
}
.batch-item-image {
  flex-shrink: 0;
  width: 80px;
}
.batch-image-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 80px;
  height: 80px;
  background: var(--color-card);
  border: 2px dashed var(--color-border);
  border-radius: 12px;
  cursor: pointer;
  transition: all .2s ease;
}
.batch-image-upload:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.batch-image-upload svg {
  width: 24px;
  height: 24px;
  color: var(--color-text-placeholder);
  transition: color .2s ease;
}
.batch-image-upload:hover svg {
  color: var(--color-primary);
}
.batch-image-upload span {
  font-size: 10px;
  color: var(--color-text-placeholder);
  transition: color .2s ease;
}
.batch-image-upload:hover span {
  color: var(--color-primary);
}
.batch-image-preview {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
}
.batch-image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.batch-image-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: #0009;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  border: none;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
  transition: all .2s ease;
  opacity: 0;
}
.batch-image-preview:hover .batch-image-remove {
  opacity: 1;
}
.batch-image-remove:hover {
  background: #ef4444e6;
}
.batch-image-remove svg {
  width: 12px;
  height: 12px;
}
.add-batch-item-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-primary);
  background: transparent;
  border: 2px dashed var(--color-border);
  border-radius: 14px;
  cursor: pointer;
  transition: all .25s ease;
  margin-top: var(--spacing-xs);
}
.add-batch-item-btn:hover:not(:disabled) {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}
.add-batch-item-btn:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.add-batch-item-btn svg {
  width: 18px;
  height: 18px;
}
.add-limit {
  font-size: var(--text-xs);
  opacity: .7;
}
.image-upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-xl);
  background:
    linear-gradient(
      135deg,
      var(--color-bg) 0%,
      var(--color-card) 100%);
  border: 2px dashed var(--color-border);
  border-radius: 16px;
  cursor: pointer;
  transition: all .25s ease;
}
.image-upload-area:hover {
  border-color: var(--color-primary);
  background:
    linear-gradient(
      135deg,
      var(--color-primary-bg) 0%,
      var(--color-card) 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px #00000014;
}
.upload-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      135deg,
      var(--color-primary-bg) 0%,
      #ede9fe 100%);
  border-radius: 16px;
  color: var(--color-primary);
}
.upload-icon svg {
  width: 28px;
  height: 28px;
}
.upload-text {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text);
}
.upload-hint {
  font-size: var(--text-xs);
  color: var(--color-text-placeholder);
}
.hidden-input {
  display: none;
}
.image-preview-card {
  position: relative;
  display: inline-block;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px #0000001a;
}
.image-preview {
  max-width: 100%;
  max-height: 200px;
  display: block;
  object-fit: cover;
}
.remove-image-btn {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: #000000b3;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  border: none;
  border-radius: 20px;
  color: #fff;
  font-size: var(--text-xs);
  cursor: pointer;
  transition: all .2s ease;
}
.remove-image-btn:hover {
  background: #ef4444e6;
}
.remove-image-btn svg {
  width: 14px;
  height: 14px;
}
.drawer-footer {
  display: flex;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) var(--spacing-lg);
  padding-bottom: max(var(--spacing-lg), env(safe-area-inset-bottom));
  background: var(--color-card);
  border-top: 1px solid var(--color-border);
  flex-shrink: 0;
}
.btn-secondary {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all .2s ease;
}
.btn-secondary:hover {
  background: var(--color-bg);
  color: var(--color-text);
}
.btn-primary {
  flex: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px var(--spacing-md);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--color-primary);
  background: var(--color-primary-bg);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all .2s ease;
}
.btn-primary svg {
  width: 16px;
  height: 16px;
}
.btn-primary:hover:not(:disabled) {
  background: var(--color-primary);
  color: #fff;
}
.btn-primary:active:not(:disabled) {
  opacity: .9;
}
.btn-primary:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.loading-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}
.loading-dots span {
  width: 5px;
  height: 5px;
  background: var(--color-primary);
  border-radius: 50%;
  animation: loading-bounce-ebfcd2b4 1.4s infinite ease-in-out both;
}
.loading-dots span:nth-child(1) {
  animation-delay: -.32s;
}
.loading-dots span:nth-child(2) {
  animation-delay: -.16s;
}
/* ── 动画关键帧 @keyframes ── */
@keyframes loading-bounce-ebfcd2b4 {
  0%, 80%, to {
    transform: scale(.6);
    opacity: .5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity .3s ease;
}
.drawer-enter-active .drawer-container,
.drawer-leave-active .drawer-container {
  transition: transform .35s cubic-bezier(.32, .72, 0, 1);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer-container,
.drawer-leave-to .drawer-container {
  transform: translateY(100%);
}
.mode-switch-enter-active,
.mode-switch-leave-active {
  transition: all .3s cubic-bezier(.4, 0, .2, 1);
}
.mode-switch-enter-from {
  opacity: 0;
  transform: translate(20px);
}
.mode-switch-leave-to {
  opacity: 0;
  transform: translate(-20px);
}
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all .25s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
.batch-list-enter-active {
  transition: all .35s cubic-bezier(.4, 0, .2, 1);
}
.batch-list-leave-active {
  transition: all .25s cubic-bezier(.4, 0, .2, 1);
  position: absolute;
  width: calc(100% - 2px);
}
.batch-list-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(.95);
}
.batch-list-leave-to {
  opacity: 0;
  transform: translate(30px) scale(.95);
}
.batch-list-move {
  transition: transform .3s cubic-bezier(.4, 0, .2, 1);
}
/* ── 媒体查询 @media ── */
@media (min-width: 1024px) {
  .drawer-container {
    max-width: 480px;
    margin: 0 auto;
    max-height: 85vh;
    border-radius: 28px 28px 0 0;
  }
  .drawer-header {
    padding: var(--spacing-xl) var(--spacing-xl) var(--spacing-md);
  }
  .drawer-icon svg {
    width: 32px;
    height: 32px;
  }
  .drawer-content {
    padding: var(--spacing-md) var(--spacing-xl) var(--spacing-xl);
  }
  .drawer-footer {
    padding: var(--spacing-lg) var(--spacing-xl);
  }
  .form-input,
  .form-textarea {
    padding: 16px 18px;
  }
  .btn-secondary,
  .btn-primary {
    padding: 14px var(--spacing-lg);
  }
}
</style>
