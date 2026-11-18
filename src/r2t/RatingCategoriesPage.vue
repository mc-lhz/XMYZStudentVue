import { withDirectives, inject, nextTick, onMounted, ref, useRouter, useToast, useUserStore, watch } from "@/shared/runtime";
<script setup>
import { PageBreadcrumb } from "@/components/PageBreadcrumb.vue";
import { PageFooter } from "@/components/PageFooter.vue";
import { PageHeader } from "@/components/PageHeader.vue";

import { createCategories } from "@/api/rating";
import { createCategoriesImage } from "@/api/rating";
import { deleteCategories } from "@/api/rating";
import { deleteCategoriesImage } from "@/api/rating";
import { getCategoriesById } from "@/api/rating";
import { getCategoriesById2 } from "@/api/rating";




import { statusLabel_zb47 } from "@/api/ratingConst";
import { updateCategories } from "@/api/rating";
import { updateCategoriesStatus } from "@/api/rating";





const useRouter1 = useRouter();
const val2 = inject();
const useUserStore1 = useUserStore();
const useToast1 = useToast();
const val3 = applyDirectives(()=>{
    const categoryId = val2.params.categoryId;
    if (categoryId) {
        return Number(categoryId);
    }
    return null;
});
const val4 = applyDirectives(()=>{
    const schoolId = val2.query.schoolId;
    if (schoolId) {
        return Number(schoolId);
    }
    return null;
});
const refVal = ref(true);
const refVal2 = ref(null);
const refVal3 = ref([]);
const refVal4 = ref(0);
const refVal5 = ref(1);
const refVal6 = ref(20);
const refVal7 = ref("all");
const list = [
    "all",
    1,
    0
];
const refVal8 = ref("");
const refVal9 = ref(false);
const refVal10 = ref(false);
const refVal11 = ref("create");
const refVal12 = ref(null);
const refVal13 = ref({
    parentId: null,
    schoolId: undefined,
    name: "",
    description: "",
    sortOrder: 0
});
const refVal14 = ref(false);
const refVal15 = ref(null);
const refVal16 = ref(null);
const refVal17 = ref(false);
const refVal18 = ref(null);
const refVal19 = ref(false);
async function zz0() {
    if (!val3.value) {
        refVal2.value = null;
        return;
    }
    try {
        const val1 = await getCategoriesById(val3.value);
        if (val1.data.code === 200) {
            refVal2.value = val1.data.data;
        } else {
            useToast1.error("获取分类信息失败");
            useRouter1.push("/admin/rating");
        }
    } catch  {
        useToast1.error("获取分类信息失败");
        useRouter1.push("/admin/rating");
    }
}
async function zz1() {
    try {
        const obj = {
            page: refVal5.value,
            size: refVal6.value
        };
        if (val3.value) {
            obj.parentId = val3.value;
        } else {
            obj.parentId = 0;
            if (val4.value) {
                obj.schoolId = val4.value;
            }
        }
        if (refVal7.value !== "all") {
            obj.status = refVal7.value;
        }
        const val1 = await getCategoriesById2(obj);
        if (val1.data.code === 200) {
            refVal3.value = val1.data.data.items;
            refVal4.value = val1.data.data.total;
        } else {
            useToast1.error(val1.data.message || "获取分类列表失败");
        }
    } catch  {
        useToast1.error("获取分类列表失败");
    }
}
async function zz2() {
    refVal.value = true;
    try {
        await zz0();
        await zz1();
    } finally{
        refVal.value = false;
    }
}
function zz3() {
    refVal11.value = "create";
    refVal12.value = null;
    refVal13.value = {
        parentId: val3.value,
        schoolId: refVal2.value?.schoolId ?? val4.value ?? undefined,
        name: "",
        description: "",
        sortOrder: 0
    };
    refVal15.value = null;
    refVal16.value = null;
    refVal10.value = true;
}
function zz4(val1, val7) {
    val7.stopPropagation();
    refVal11.value = "edit";
    refVal12.value = val1;
    refVal13.value = {
        parentId: val1.parentId,
        schoolId: val1.schoolId,
        name: val1.name,
        description: val1.description || "",
        sortOrder: val1.sortOrder
    };
    refVal15.value = null;
    refVal16.value = val1.imageUrl;
    refVal10.value = true;
}
function zz5() {
    refVal10.value = false;
    refVal12.value = null;
    refVal13.value = {
        parentId: val3.value,
        schoolId: refVal2.value?.schoolId ?? val4.value ?? undefined,
        name: "",
        description: "",
        sortOrder: 0
    };
    refVal15.value = null;
    refVal16.value = null;
}
function onChange({ target }) {
    if (target.files && target.files[0]) {
        const val8 = target.files[0];
        if (![
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp",
            "image/bmp"
        ].includes(val8.type)) {
            useToast1.error("只支持 JPEG/PNG/GIF/WebP/BMP 格式");
            return;
        }
        if (val8.size > 10 * 1024 * 1024) {
            useToast1.error("图片大小不能超过 10MB");
            return;
        }
        refVal15.value = val8;
        const filereader = new FileReader();
        filereader.onload = (val9)=>{
            refVal16.value = val9.target?.result;
        };
        filereader.readAsDataURL(val8);
    }
}
function zz7() {
    refVal15.value = null;
    refVal16.value = null;
}
async function zz8() {
    if (!refVal13.value.name.trim()) {
        useToast1.error("请填写名称");
        return;
    }
    refVal14.value = true;
    try {
        if (refVal11.value === "create") {
            const val1 = await createCategories(refVal13.value);
            if (val1.data.code === 200) {
                if (refVal15.value) {
                    await createCategoriesImage(val1.data.data.id, refVal15.value);
                }
                useToast1.success("创建成功");
                zz5();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "创建失败");
            }
        } else if (refVal12.value) {
            const obj = {
                name: refVal13.value.name,
                description: refVal13.value.description,
                sortOrder: refVal13.value.sortOrder
            };
            const val1 = await updateCategories(refVal12.value.id, obj);
            if (val1.data.code === 200) {
                if (refVal15.value) {
                    await createCategoriesImage(refVal12.value.id, refVal15.value);
                } else if (!refVal16.value && refVal12.value.imageUrl) {
                    await deleteCategoriesImage(refVal12.value.id);
                }
                useToast1.success("更新成功");
                zz5();
                await zz1();
            } else {
                useToast1.error(val1.data.message || "更新失败");
            }
        }
    } catch  {
        useToast1.error(refVal11.value === "create" ? "创建失败" : "更新失败");
    } finally{
        refVal14.value = false;
    }
}
async function zz9(val1, val7) {
    val7.stopPropagation();
    const status = val1.status === 1 ? 0 : 1;
    try {
        const val9 = await updateCategoriesStatus(val1.id, {
            status
        });
        if (val9.data.code === 200) {
            useToast1.success(status === 1 ? "已启用" : "已禁用");
            await zz1();
        } else {
            useToast1.error(val9.data.message || "操作失败");
        }
    } catch  {
        useToast1.error("操作失败");
    }
}
function zz10(val1, val7) {
    val7.stopPropagation();
    refVal18.value = val1;
    refVal17.value = true;
}
async function zz11() {
    if (refVal18.value) {
        refVal19.value = true;
        try {
            const val1 = await deleteCategories(refVal18.value.id);
            if (val1.data.code === 200) {
                useToast1.success("已删除");
                refVal17.value = false;
                refVal18.value = null;
                await zz1();
            } else {
                useToast1.error(val1.data.message || "删除失败");
            }
        } catch  {
            useToast1.error("删除失败");
        } finally{
            refVal19.value = false;
        }
    }
}
function zz12() {
    refVal17.value = false;
    refVal18.value = null;
}
function zz13(val1) {
    useRouter1.push(`/admin/rating/categories/${val1.id}`);
}
function zz14() {
    if (val3.value) {
        useRouter1.push(`/admin/rating/categories/${val3.value}/items`);
    }
}
function zz15() {
    if (refVal2.value && refVal2.value.parentId) {
        useRouter1.push(`/admin/rating/categories/${refVal2.value.parentId}`);
    } else {
        useRouter1.push("/admin/rating");
    }
}
function zz16(createdAt) {
    return new Date(createdAt).toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
const val5 = applyDirectives(()=>{
    if (refVal2.value) {
        return refVal2.value.name;
    }
    return "分类管理";
});
const val6 = applyDirectives(()=>{
    if (refVal2.value) {
        return `管理子分类 · 层级 ${refVal2.value.depth + 1}`;
    }
    return "管理顶级分类";
});
watch([
    val3,
    val4
], ()=>{
    zz2();
});
onMounted(()=>{
    if (!useUserStore1.isLoggedIn || !useUserStore1.canManageRating) {
        useToast1.error("无权访问此页面");
        useRouter1.push("/");
        return;
    }
    zz2();
});
watch(refVal7, (val1, val7)=>{
    if (val7 === undefined) {
        return;
    }
    const val8 = list.indexOf(val7);
    const val9 = list.indexOf(val1);
    refVal8.value = val9 > val8 ? "left" : "right";
    refVal9.value = true;
    zz1();
    nextTick(()=>{
        setTimeout(()=>{
            refVal9.value = false;
            refVal8.value = "";
        }, 300);
    });
});
</script>

<template>
  <div class="page-container">
    <PageHeader :back-to='refVal2 &amp;&amp; refVal2.parentId ? `/admin/rating/categories/${refVal2.parentId}` : "/admin/rating"' />
    <main class="page-content">
      <div class="content-container">
        <div class="breadcrumb-wrapper">
          <PageBreadcrumb />
        </div>
        <div class="page-header-section">
          <div class="header-main">
            <div class="header-text">
              <nav v-if="refVal2" class="header-breadcrumb">
                <router-link :to="`/admin/rating/categories?schoolId=${refVal2.schoolId}`" class="breadcrumb-item">
                  <template v-slot:default>
                    <svg class="breadcrumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    {{ refVal2.schoolName }}
                  </template>
                </router-link>
                <template v-for="(item, index) in refVal2.breadcrumb">
                  <svg class="breadcrumb-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                  <router-link v-if="index &lt; refVal2.breadcrumb.length - 1" :to="`/admin/rating/categories/${item.id}`" class="breadcrumb-item">
                    <template v-slot:default>{{ item.name }}</template>
                  </router-link>
                  <span v-else class="breadcrumb-current">{{ item.name }}</span>
                </template>
              </nav>
              <h1 class="page-title">{{ val5 }}</h1>
              <p class="page-subtitle">{{ val6 }}</p>
            </div>
            <div class="header-actions">
              <button class="action-button secondary" @click="zz15">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                 返回 
              </button>
              <button v-if="val3" class="action-button secondary" @click="zz14">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                 管理评分项目 
              </button>
              <button class="action-button primary" @click="zz3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                 添加分类 
              </button>
            </div>
          </div>
        </div>
        <div v-if="refVal" class="loading-container">
          <div class="loading-spinner" />
          <p>加载中...</p>
        </div>
        <template v-else>
          <div class="status-tabs">
            <button class="status-tab" :class='{ active: refVal7 === "all" }' @click='refVal7 = "all"'> 全部 </button>
            <button class="status-tab" :class="{ active: refVal7 === 1 }" @click="refVal7 = 1"> 启用 </button>
            <button class="status-tab" :class="{ active: refVal7 === 0 }" @click="refVal7 = 0"> 禁用 </button>
          </div>
          <div class="content-slide-wrapper" :class='{ "slide-left": refVal9 &amp;&amp; refVal8 === "left", "slide-right": refVal9 &amp;&amp; refVal8 === "right" }'>
            <div v-if="refVal3.length === 0" class="empty-container">
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h2>{{ refVal7 === "all" ? "暂无分类" : "暂无相关分类" }}</h2>
              <p>{{ refVal7 === "all" ? "还没有添加任何分类" : "没有找到该状态的分类" }}</p>
              <button v-if="refVal7 === 'all'" class="empty-action-btn" @click="zz3"> 添加第一个分类 </button>
            </div>
            <div v-else class="items-list">
              <div v-for="item in refVal3" :key="item.id" class="item-card" @click="zz13(item)">
                <div class="item-cover">
                  <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.name" class="cover-image" />
                  <div v-else class="cover-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                </div>
                <div class="item-info">
                  <div class="item-header">
                    <h3 class="item-name">{{ item.name }}</h3>
                    <span class="status-badge" :class="statusLabel_zb47(item.status).class">{{ statusLabel_zb47(item.status).label }}</span>
                  </div>
                  <p v-if="item.description" class="item-desc">{{ item.description }}</p>
                  <div class="item-meta">
                    <span class="meta-item">{{ item.childrenCount }} 个子分类</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ item.itemCount }} 个评分项目</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">层级 {{ item.depth }}</span>
                    <span class="meta-divider">·</span>
                    <span class="meta-item">{{ zz16(item.createdAt) }}</span>
                  </div>
                </div>
                <div class="item-actions">
                  <button class="action-btn toggle" :class='{ "is-enabled": item.status === 1 }' @click="zz9(item, $event)">{{ item.status === 1 ? "禁用" : "启用" }}</button>
                  <button class="action-btn edit" @click="zz4(item, $event)"> 编辑 </button>
                  <button class="action-btn delete" @click="zz10(item, $event)"> 删除 </button>
                  <div class="arrow-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="refVal4 > refVal6" class="pagination">
              <button class="page-btn" :disabled="refVal5 === 1" @click="refVal5--; zz1()"> 上一页 </button>
              <span class="page-info">{{ refVal5 }} / {{ Math.ceil(refVal4 / refVal6) }}</span>
              <button class="page-btn" :disabled="refVal5 >= Math.ceil(refVal4 / refVal6)" @click="refVal5++; zz1()"> 下一页 </button>
            </div>
          </div>
        </template>
      </div>
    </main>
    <PageFooter />
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal10" class="modal-overlay" @click.self="zz5">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal10" class="modal-content modal-large" @click.stop>
                <h3 class="modal-title">{{ refVal11 === "create" ? "添加分类" : "编辑分类" }}</h3>
                <div class="form-group">
                  <label class="form-label">名称 *</label>
                  <input type="text" class="form-input" placeholder="例如：一食堂" maxlength="50" v-model="refVal13.name" />
                </div>
                <div class="form-group">
                  <label class="form-label">描述</label>
                  <textarea class="form-textarea" placeholder="简单描述一下这个分类..." rows="3" maxlength="200" v-model="refVal13.description" />
                </div>
                <div class="form-group">
                  <label class="form-label">排序权重</label>
                  <input type="number" class="form-input" placeholder="数字越小排序越靠前" min="0" v-model.number="refVal13.sortOrder" />
                  <p class="form-hint">数字越小排序越靠前，默认为 0</p>
                </div>
                <div class="form-group">
                  <label class="form-label">封面图片</label>
                  <div class="image-upload-area">
                    <div v-if="refVal16" class="image-preview">
                      <img :src="refVal16" alt="预览" />
                      <button class="remove-image-btn" @click="zz7" type="button">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <label v-else class="upload-placeholder">
                      <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/bmp" @change="onChange" class="hidden-input" />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span>点击上传图片</span>
                      <span class="upload-hint">支持 JPEG/PNG/GIF/WebP/BMP，最大 10MB</span>
                    </label>
                  </div>
                </div>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz5" :disabled="refVal14"> 取消 </button>
                  <button class="modal-btn confirm primary" @click="zz8" :disabled="refVal14">{{ refVal14 ? "保存中..." : "保存" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
    <Transition name="modal-fade">
      <template v-slot:default>
        <div v-if="refVal17" class="modal-overlay" @click.self="zz12">
          <Transition name="modal-scale" appear>
            <template v-slot:default>
              <div v-if="refVal17" class="modal-content" @click.stop>
                <h3 class="modal-title">确认删除</h3>
                <p class="modal-desc"> 确定要删除分类"{{ refVal18?.name }}"吗？此操作不可撤销。 </p>
                <p class="modal-warning">注意：如果该分类下有子分类或评分项目，将无法删除。</p>
                <div class="modal-actions">
                  <button class="modal-btn cancel" @click="zz12" :disabled="refVal19"> 取消 </button>
                  <button class="modal-btn confirm danger" @click="zz11" :disabled="refVal19">{{ refVal19 ? "删除中..." : "确认删除" }}</button>
                </div>
              </div>
            </template>
          </Transition>
        </div>
      </template>
    </Transition>
  </div>
</template>

<style scoped src="@/styles/pages/RatingCategoriesPage.css"></style>
