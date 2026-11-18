import { Teleport, TransitionGroup, withDirectives, directiveUm, nextTick, onMounted, ref } from "@/shared/runtime";
<script setup>
import { ref } from "vue";








const segmentRef = ref(null);

const is = {
    class: "color-value"
};
const DesignSystemPageConst0 = 10;
const refVal = ref(document.documentElement.classList.contains("dark"));
const refVal2 = ref("home");
function zz0() {
    refVal.value = !refVal.value;
    document.documentElement.classList.toggle("dark", refVal.value);
}
const list = [
    {
        name: "主色",
        var: "--color-primary",
        value: "#E74C3C"
    },
    {
        name: "主色-浅",
        var: "--color-primary-light",
        value: "#FF6B6B"
    },
    {
        name: "主色-深",
        var: "--color-primary-dark",
        value: "#C0392B"
    },
    {
        name: "主色-背景",
        var: "--color-primary-bg",
        value: "rgba(231, 76, 60, 0.08)"
    }
];
const list2 = [
    {
        name: "辅助色",
        var: "--color-secondary",
        value: "#06B6D4"
    },
    {
        name: "辅助色-浅",
        var: "--color-secondary-light",
        value: "#22D3EE"
    },
    {
        name: "强调色",
        var: "--color-accent",
        value: "#F59E0B"
    }
];
const list3 = [
    {
        name: "背景色",
        var: "--color-bg",
        value: "#F9FAFB"
    },
    {
        name: "卡片色",
        var: "--color-card",
        value: "#FFFFFF"
    },
    {
        name: "边框色",
        var: "--color-border",
        value: "#E5E7EB"
    },
    {
        name: "主文字",
        var: "--color-text",
        value: "#1F2937"
    },
    {
        name: "次要文字",
        var: "--color-text-secondary",
        value: "#6B7280"
    },
    {
        name: "占位符",
        var: "--color-text-placeholder",
        value: "#9CA3AF"
    }
];
const list4 = [
    {
        name: "成功",
        var: "--color-success",
        value: "#10B981"
    },
    {
        name: "警告",
        var: "--color-warning",
        value: "#F59E0B"
    },
    {
        name: "错误",
        var: "--color-error",
        value: "#EF4444"
    },
    {
        name: "信息",
        var: "--color-info",
        value: "#3B82F6"
    }
];
const refVal3 = ref("");
const refVal4 = ref(false);
const refVal5 = ref("option1");
const refVal6 = ref(true);
const refVal7 = ref(false);
const list5 = [
    {
        value: "",
        label: "请选择社团"
    },
    {
        value: "1",
        label: "技术部"
    },
    {
        value: "2",
        label: "宣传部"
    },
    {
        value: "3",
        label: "文艺部"
    },
    {
        value: "4",
        label: "体育部"
    },
    {
        value: "5",
        label: "外联部"
    }
];
const refVal8 = ref("");
const refVal9 = ref(false);
const val2 = applyDirectives(()=>list5.find((val1)=>val1.value === refVal8.value)?.label || "请选择社团");
function zz1(val1) {
    refVal8.value = val1;
    refVal9.value = false;
}
function zz2() {
    refVal9.value = !refVal9.value;
}
const list6 = [
    {
        key: "home",
        label: "首页"
    },
    {
        key: "activity",
        label: "活动"
    },
    {
        key: "mine",
        label: "我的"
    }
];
const refVal10 = ref(null);
const refVal11 = ref({
    left: "0px",
    width: "0px"
});
function zz3() {
    nextTick(()=>{
        if (!refVal10.value) {
            return;
        }
        const selector = refVal10.value.querySelector(".segment-btn.active");
        if (selector) {
            refVal11.value = {
                left: `${selector.offsetLeft}px`,
                width: `${selector.offsetWidth}px`
            };
        }
    });
}
function zz4(key) {
    refVal2.value = key;
    zz3();
}
onMounted(()=>{
    zz3();
    window.addEventListener("resize", zz3);
});
directiveUm(()=>{
    window.removeEventListener("resize", zz3);
});
const refVal12 = ref(false);
const refVal13 = ref(false);
const refVal14 = ref([]);
let num = 0;
function zz5(val1, zz6 = "info") {
    const val4 = ++num;
    refVal14.value.push({
        id: val4,
        message: val1,
        type: zz6
    });
    setTimeout(()=>{
        refVal14.value = refVal14.value.filter((val5)=>val5.id !== val4);
    }, 3000);
}
const refVal15 = ref(false);
const refVal16 = ref("right");
function zz7(val1) {
    refVal16.value = val1;
    refVal15.value = true;
}
const refVal17 = ref(false);
function zz8() {
    refVal17.value = true;
    setTimeout(()=>{
        refVal17.value = false;
    }, 2000);
}
const refVal18 = ref(65);
const refVal19 = ref("tab1");
const list7 = [
    {
        key: "tab1",
        label: "全部活动"
    },
    {
        key: "tab2",
        label: "进行中"
    },
    {
        key: "tab3",
        label: "已结束"
    }
];
const refVal20 = ref([
    "panel1"
]);
function zz9(val1) {
    const val3 = refVal20.value.indexOf(val1);
    if (val3 > -1) {
        refVal20.value.splice(val3, 1);
    } else {
        refVal20.value.push(val1);
    }
}
const refVal21 = ref(false);
const refVal22 = ref(1);
const refVal23 = ref(false);
const refVal24 = ref(1);
function zz10(val1) {
    if (val1 >= 1 && val1 <= DesignSystemPageConst0) {
        refVal24.value = val1;
    }
}
const refVal25 = ref(50);
const refVal26 = ref(3);
const refVal27 = ref(0);
const refVal28 = ref(false);
const refVal29 = ref([]);
let num2 = 0;
function zz11(title, val3, zz12 = "info") {
    const val5 = ++num2;
    refVal29.value.push({
        id: val5,
        title,
        message: val3,
        type: zz12
    });
    setTimeout(()=>{
        refVal29.value = refVal29.value.filter((val6)=>val6.id !== val5);
    }, 5000);
}
function zz13(val1) {
    refVal29.value = refVal29.value.filter((val3)=>val3.id !== val1);
}
const refVal30 = ref(0);
const list8 = [
    "轮播图 1",
    "轮播图 2",
    "轮播图 3"
];
function zz14() {
    refVal30.value = (refVal30.value + 1) % list8.length;
}
function zz15() {
    refVal30.value = (refVal30.value - 1 + list8.length) % list8.length;
}
const refVal31 = ref(false);
const list9 = [
    {
        id: 1,
        name: "张三",
        department: "技术部",
        status: "在线"
    },
    {
        id: 2,
        name: "李四",
        department: "宣传部",
        status: "忙碌"
    },
    {
        id: 3,
        name: "王五",
        department: "文艺部",
        status: "离线"
    }
];
</script>

<template>
  <div class="design-system">
    <header class="header">
      <div class="header-content">
        <h1 class="title">XMYZ Club</h1>
        <p class="subtitle">设计规范 v1.0</p>
        <button class="btn btn-secondary btn-touch" @click="zz0">{{ refVal ? "亮色模式" : "暗色模式" }}</button>
      </div>
    </header>
    <main class="main">
      <section class="section">
        <h2 class="section-title">颜色系统</h2>
        <div class="color-group">
          <h3 class="group-title">主色系</h3>
          <div class="color-scroll">
            <div v-for="item in list" :key="item.var" class="color-card">
              <div class="color-preview" :style="{ backgroundColor: `var(${item.var})` }" />
              <div class="color-info">
                <span class="color-name">{{ item.name }}</span>
                <code class="color-value">{{ item.value }}</code>
              </div>
            </div>
          </div>
        </div>
        <div class="color-group">
          <h3 class="group-title">辅助色系</h3>
          <div class="color-scroll">
            <div v-for="item in list2" :key="item.var" class="color-card">
              <div class="color-preview" :style="{ backgroundColor: `var(${item.var})` }" />
              <div class="color-info">
                <span class="color-name">{{ item.name }}</span>
                <code class="color-value">{{ item.value }}</code>
              </div>
            </div>
          </div>
        </div>
        <div class="color-group">
          <h3 class="group-title">中性色</h3>
          <div class="color-scroll">
            <div v-for="item in list3" :key="item.var" class="color-card">
              <div class="color-preview" :style="{ backgroundColor: `var(${item.var})` }" />
              <div class="color-info">
                <span class="color-name">{{ item.name }}</span>
                <code class="color-value">{{ item.value }}</code>
              </div>
            </div>
          </div>
        </div>
        <div class="color-group">
          <h3 class="group-title">状态色</h3>
          <div class="color-scroll">
            <div v-for="item in list4" :key="item.var" class="color-card">
              <div class="color-preview" :style="{ backgroundColor: `var(${item.var})` }" />
              <div class="color-info">
                <span class="color-name">{{ item.name }}</span>
                <code class="color-value">{{ item.value }}</code>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>排版系统</h2><div class="card" data-v-7ad470a9><div class="typography-demo" data-v-7ad470a9><h1 class="demo-h1" data-v-7ad470a9>H1 厦门一中</h1><h2 class="demo-h2" data-v-7ad470a9>H2 学生社区</h2><h3 class="demo-h3" data-v-7ad470a9>H3 社团活动公告</h3><h4 class="demo-h4" data-v-7ad470a9>H4 最新动态</h4><p class="demo-body" data-v-7ad470a9>正文 - 厦门一中学生社区是一个面向全校学生的综合性平台。</p><p class="demo-secondary" data-v-7ad470a9>次要文字 - 本平台由学生会技术部维护</p><p class="demo-small" data-v-7ad470a9>小字 - 更新于 2024年1月</p></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>按钮组件</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>基础按钮</h3><div class="button-stack" data-v-7ad470a9><button class="btn btn-primary btn-block btn-touch" data-v-7ad470a9>主要按钮</button><button class="btn btn-secondary btn-block btn-touch" data-v-7ad470a9>次要按钮</button><button class="btn btn-outline btn-block btn-touch" data-v-7ad470a9>描边按钮</button></div><div class="button-group" data-v-7ad470a9><button class="btn btn-ghost btn-touch" data-v-7ad470a9>幽灵按钮</button><button class="btn btn-link btn-touch" data-v-7ad470a9>链接按钮</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>状态按钮</h3><div class="button-grid" data-v-7ad470a9><button class="btn btn-success btn-touch" data-v-7ad470a9>成功</button><button class="btn btn-warning btn-touch" data-v-7ad470a9>警告</button><button class="btn btn-error btn-touch" data-v-7ad470a9>错误</button><button class="btn btn-info btn-touch" data-v-7ad470a9>信息</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>按钮尺寸</h3><div class="button-stack" data-v-7ad470a9><button class="btn btn-primary btn-sm btn-block" data-v-7ad470a9>小按钮 (sm)</button><button class="btn btn-primary btn-block btn-touch" data-v-7ad470a9>默认按钮</button><button class="btn btn-primary btn-lg btn-block" data-v-7ad470a9>大按钮 (lg)</button></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>特殊按钮</h3><div class="button-group" data-v-7ad470a9><button class="btn btn-primary btn-rounded btn-touch" data-v-7ad470a9>圆角按钮</button><button class="btn btn-primary btn-icon btn-touch" data-v-7ad470a9>+</button><button class="btn btn-secondary btn-icon btn-touch" data-v-7ad470a9><span class="icon-heart" data-v-7ad470a9></span></button></div></div></section>
      <section class="section">
        <h2 class="section-title">表单组件</h2>
        <div class="card">
          <h3 class="card-title">输入框</h3>
          <div class="form-group">
            <label class="form-label">用户名</label>
            <input type="text" class="form-input" placeholder="请输入用户名..." v-model="refVal3" />
          </div>
          <div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>密码</label><input type="password" class="form-input" placeholder="请输入密码..." data-v-7ad470a9></div><div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>错误状态</label><input type="text" class="form-input form-input-error" placeholder="请输入正确的内容" data-v-7ad470a9><span class="form-error" data-v-7ad470a9>请输入有效的邮箱地址</span></div>
        </div>
        <div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>文本域</h3><div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>活动描述</label><textarea class="form-textarea" placeholder="请输入详细描述..." rows="4" data-v-7ad470a9></textarea></div></div>
        <div class="card">
          <h3 class="card-title">选择框</h3>
          <div class="form-group">
            <label class="form-label">选择社团</label>
            <div class="custom-select" @click.stop>
              <button class="custom-select-trigger" :class='{ "is-open": refVal9, "has-value": refVal8 }' @click="zz2">
                <span class="custom-select-value">{{ val2 }}</span>
                <span class="custom-select-arrow" />
              </button>
              <Transition name="dropdown">
                <template v-slot:default>
                  <div v-if="refVal9" class="custom-select-dropdown">
                    <div v-for="item in list5" :key="item.value" class="custom-select-option" :class='{ "is-selected": refVal8 === item.value, "is-placeholder": !item.value }' @click="zz1(item.value)">
                      <span>{{ item.label }}</span>
                      <span v-if="refVal8 === item.value" class="custom-select-check">✓</span>
                    </div>
                  </div>
                </template>
              </Transition>
            </div>
          </div>
          <div class="form-group" data-v-7ad470a9><label class="form-label" data-v-7ad470a9>多选标签</label><div class="select-tags" data-v-7ad470a9><span class="select-tag" data-v-7ad470a9> 技术部 <button class="select-tag-remove" data-v-7ad470a9>×</button></span><span class="select-tag" data-v-7ad470a9> 宣传部 <button class="select-tag-remove" data-v-7ad470a9>×</button></span><input type="text" class="select-tags-input" placeholder="添加更多..." data-v-7ad470a9></div></div>
        </div>
        <div class="card">
          <h3 class="card-title">开关</h3>
          <div class="toggle-group">
            <div class="toggle-item">
              <span class="toggle-label">接收通知</span>
              <button class="toggle" :class='{ "toggle-on": refVal6 }' @click="refVal6 = !refVal6" role="switch" :aria-checked="refVal6">
                <span class="toggle-track">
                  <span class="toggle-text toggle-text-on">开</span>
                  <span class="toggle-text toggle-text-off">关</span>
                </span>
                <span class="toggle-handle" />
              </button>
            </div>
            <div class="toggle-item">
              <span class="toggle-label">暗色模式</span>
              <button class="toggle" :class='{ "toggle-on": refVal }' @click="zz0" role="switch" :aria-checked="refVal">
                <span class="toggle-track">
                  <span class="toggle-text toggle-text-on">开</span>
                  <span class="toggle-text toggle-text-off">关</span>
                </span>
                <span class="toggle-handle" />
              </button>
            </div>
            <div class="toggle-item">
              <span class="toggle-label">自动更新（禁用）</span>
              <button class="toggle toggle-disabled" disabled role="switch" aria-checked="false">
                <span class="toggle-track">
                  <span class="toggle-text toggle-text-on">开</span>
                  <span class="toggle-text toggle-text-off">关</span>
                </span>
                <span class="toggle-handle" />
              </button>
            </div>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">开关变体</h3>
          <div class="toggle-group">
            <div class="toggle-item">
              <span class="toggle-label">小尺寸开关</span>
              <button class="toggle toggle-sm" :class='{ "toggle-on": refVal7 }' @click="refVal7 = !refVal7" role="switch" :aria-checked="refVal7">
                <span class="toggle-handle" />
              </button>
            </div>
            <div class="toggle-item">
              <span class="toggle-label">带状态色的开关</span>
              <button class="toggle toggle-success" :class='{ "toggle-on": refVal6 }' @click="refVal6 = !refVal6" role="switch" :aria-checked="refVal6">
                <span class="toggle-track">
                  <span class="toggle-text toggle-text-on">✓</span>
                  <span class="toggle-text toggle-text-off">✕</span>
                </span>
                <span class="toggle-handle" />
              </button>
            </div>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">复选框</h3>
          <div class="check-group">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" v-model="refVal4" />
              <span class="checkbox-custom" />
              <span class="checkbox-text">同意用户协议</span>
            </label>
            <label class="checkbox-label" data-v-7ad470a9><input type="checkbox" class="form-checkbox" checked data-v-7ad470a9><span class="checkbox-custom" data-v-7ad470a9></span><span class="checkbox-text" data-v-7ad470a9>接收推送消息</span></label><label class="checkbox-label checkbox-disabled" data-v-7ad470a9><input type="checkbox" class="form-checkbox" disabled data-v-7ad470a9><span class="checkbox-custom" data-v-7ad470a9></span><span class="checkbox-text" data-v-7ad470a9>禁用选项</span></label>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">单选框</h3>
          <div class="check-group">
            <label class="radio-label">
              <input type="radio" name="demo" class="form-radio" value="option1" v-model="refVal5" />
              <span class="radio-custom" />
              <span class="radio-text">选项一</span>
            </label>
            <label class="radio-label">
              <input type="radio" name="demo" class="form-radio" value="option2" v-model="refVal5" />
              <span class="radio-custom" />
              <span class="radio-text">选项二</span>
            </label>
            <label class="radio-label">
              <input type="radio" name="demo" class="form-radio" value="option3" v-model="refVal5" />
              <span class="radio-custom" />
              <span class="radio-text">选项三</span>
            </label>
          </div>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>卡片组件</h2><div class="card-stack" data-v-7ad470a9><div class="card card-interactive" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>基础卡片</h3><p class="card-content" data-v-7ad470a9>这是一个基础卡片组件，点击有反馈效果。可以用于展示社团信息、活动详情等内容。</p><div class="card-footer" data-v-7ad470a9><button class="btn btn-primary btn-touch btn-block" data-v-7ad470a9>了解更多</button></div></div><div class="card card-interactive" data-v-7ad470a9><div class="card-badge" data-v-7ad470a9>新</div><h3 class="card-title" data-v-7ad470a9>带徽章卡片</h3><p class="card-content" data-v-7ad470a9>卡片可以包含徽章，用于标记新内容、热门活动等。</p><div class="card-footer" data-v-7ad470a9><button class="btn btn-outline btn-touch btn-block" data-v-7ad470a9>查看详情</button></div></div><div class="card card-interactive card-featured" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>特色卡片</h3><p class="card-content" data-v-7ad470a9>带有主色边框的特色卡片，用于突出重要内容。</p><div class="card-footer card-footer-split" data-v-7ad470a9><button class="btn btn-ghost btn-touch" data-v-7ad470a9>取消</button><button class="btn btn-primary btn-touch" data-v-7ad470a9>立即参与</button></div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>列表项</h2><div class="list-card" data-v-7ad470a9><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>社团活动通知</div><div class="list-item-desc" data-v-7ad470a9>技术部本周六举办编程马拉松</div></div><div class="list-item-arrow" data-v-7ad470a9></div></div><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-avatar" data-v-7ad470a9><span data-v-7ad470a9>李</span></div><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>李同学</div><div class="list-item-desc" data-v-7ad470a9>技术部 · 部长</div></div><div class="list-item-action" data-v-7ad470a9><button class="btn btn-primary btn-sm btn-touch" data-v-7ad470a9>关注</button></div></div><div class="list-item list-item-interactive" data-v-7ad470a9><div class="list-item-icon list-item-icon-primary" data-v-7ad470a9><span data-v-7ad470a9>!</span></div><div class="list-item-content" data-v-7ad470a9><div class="list-item-title" data-v-7ad470a9>系统消息</div><div class="list-item-desc" data-v-7ad470a9>您有3条未读消息</div></div><div class="list-item-badge" data-v-7ad470a9>3</div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>徽章 &amp;amp; 标签</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>徽章</h3><div class="badge-group" data-v-7ad470a9><span class="badge badge-primary" data-v-7ad470a9>主要</span><span class="badge badge-secondary" data-v-7ad470a9>次要</span><span class="badge badge-accent" data-v-7ad470a9>强调</span><span class="badge badge-success" data-v-7ad470a9>成功</span><span class="badge badge-warning" data-v-7ad470a9>警告</span><span class="badge badge-error" data-v-7ad470a9>错误</span><span class="badge badge-info" data-v-7ad470a9>信息</span></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>标签</h3><div class="tag-group" data-v-7ad470a9><span class="tag tag-touch" data-v-7ad470a9>技术部</span><span class="tag tag-touch" data-v-7ad470a9>宣传部</span><span class="tag tag-touch" data-v-7ad470a9>文艺部</span><span class="tag tag-closable tag-touch" data-v-7ad470a9> 可关闭 <button class="tag-close" data-v-7ad470a9>×</button></span></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>状态指示</h3><div class="status-group" data-v-7ad470a9><span class="status status-online" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 在线 </span><span class="status status-busy" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 忙碌 </span><span class="status status-offline" data-v-7ad470a9><span class="status-dot" data-v-7ad470a9></span> 离线 </span></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>提示框</h2><div class="alert-stack" data-v-7ad470a9><div class="alert alert-success" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>✓</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>成功！</strong> 您的操作已完成。 </div></div><div class="alert alert-warning" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>!</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>警告！</strong> 请检查输入内容。 </div></div><div class="alert alert-error" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>×</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>错误！</strong> 操作失败，请重试。 </div></div><div class="alert alert-info" data-v-7ad470a9><div class="alert-icon" data-v-7ad470a9>i</div><div class="alert-content" data-v-7ad470a9><strong data-v-7ad470a9>提示：</strong> 可在个人中心修改设置。 </div></div></div></section>
      <section class="section">
        <h2 class="section-title" data-v-7ad470a9>移动端组件</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>操作栏示例</h3><div class="action-bar-demo" data-v-7ad470a9><div class="action-bar" data-v-7ad470a9><button class="action-bar-btn" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>♡</span><span data-v-7ad470a9>收藏</span></button><button class="action-bar-btn" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>↻</span><span data-v-7ad470a9>分享</span></button><button class="action-bar-btn action-bar-btn-primary" data-v-7ad470a9><span class="action-icon" data-v-7ad470a9>+</span><span data-v-7ad470a9>报名</span></button></div></div></div>
        <div class="card">
          <h3 class="card-title">分段控制器（带滑动动画）</h3>
          <div class="segment-control" ref="segmentRef">
            <div class="segment-slider" :style="refVal11" />
            <button v-for="item in list6" :key="item.key" class="segment-btn" :class="{ active: refVal2 === item.key }" @click="zz4(item.key)">{{ item.label }}</button>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">底部安全区域</h3>
          <p class="card-content">在有底部导航的页面，需要考虑 iPhone 等设备的安全区域。</p>
          <code class="code-block">padding-bottom: env(safe-area-inset-bottom);</code>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>阴影系统</h2><div class="shadow-scroll" data-v-7ad470a9><div class="shadow-demo shadow-sm" data-v-7ad470a9><span data-v-7ad470a9>sm</span></div><div class="shadow-demo shadow-md" data-v-7ad470a9><span data-v-7ad470a9>md</span></div><div class="shadow-demo shadow-lg" data-v-7ad470a9><span data-v-7ad470a9>lg</span></div><div class="shadow-demo shadow-xl" data-v-7ad470a9><span data-v-7ad470a9>xl</span></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>圆角系统</h2><div class="radius-scroll" data-v-7ad470a9><div class="radius-demo" style="border-radius:var(--radius-sm);" data-v-7ad470a9><span data-v-7ad470a9>sm</span></div><div class="radius-demo" style="border-radius:var(--radius-md);" data-v-7ad470a9><span data-v-7ad470a9>md</span></div><div class="radius-demo" style="border-radius:var(--radius-lg);" data-v-7ad470a9><span data-v-7ad470a9>lg</span></div><div class="radius-demo" style="border-radius:var(--radius-xl);" data-v-7ad470a9><span data-v-7ad470a9>xl</span></div><div class="radius-demo radius-demo-circle" style="border-radius:var(--radius-full);" data-v-7ad470a9><span data-v-7ad470a9>full</span></div></div></section>
      <section class="section">
        <h2 class="section-title">模态框 Modal</h2>
        <div class="card">
          <h3 class="card-title">基础模态框</h3>
          <div class="button-group">
            <button class="btn btn-primary btn-touch" @click="refVal12 = true">打开模态框</button>
            <button class="btn btn-secondary btn-touch" @click="refVal13 = true">确认对话框</button>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">消息提示 Toast</h2>
        <div class="card">
          <h3 class="card-title">不同类型的消息</h3>
          <div class="button-grid">
            <button class="btn btn-success btn-touch" @click='zz5("操作成功！", "success")'>成功</button>
            <button class="btn btn-warning btn-touch" @click='zz5("请注意检查", "warning")'>警告</button>
            <button class="btn btn-error btn-touch" @click='zz5("操作失败", "error")'>错误</button>
            <button class="btn btn-info btn-touch" @click='zz5("这是一条提示信息", "info")'>信息</button>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">通知 Notification</h2>
        <div class="card">
          <h3 class="card-title">带标题的通知</h3>
          <div class="button-grid">
            <button class="btn btn-success btn-touch" @click='zz11("成功", "您的操作已完成", "success")'>成功通知</button>
            <button class="btn btn-error btn-touch" @click='zz11("错误", "网络连接失败", "error")'>错误通知</button>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">加载 Loading</h2>
        <div class="card">
          <h3 class="card-title" data-v-7ad470a9>加载状态</h3><div class="loading-demos" data-v-7ad470a9><div class="loading-demo-item" data-v-7ad470a9><div class="loading-spinner" data-v-7ad470a9></div><span data-v-7ad470a9>加载中</span></div><div class="loading-demo-item" data-v-7ad470a9><div class="loading-dots" data-v-7ad470a9><span data-v-7ad470a9></span><span data-v-7ad470a9></span><span data-v-7ad470a9></span></div><span data-v-7ad470a9>加载中</span></div></div>
          <button class="btn btn-primary btn-touch btn-block" @click="zz8">模拟全屏加载</button>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">抽屉 Drawer</h2>
        <div class="card">
          <h3 class="card-title">不同方向的抽屉</h3>
          <div class="button-group">
            <button class="btn btn-outline btn-touch" @click='zz7("left")'>左侧抽屉</button>
            <button class="btn btn-outline btn-touch" @click='zz7("right")'>右侧抽屉</button>
            <button class="btn btn-outline btn-touch" @click='zz7("bottom")'>底部抽屉</button>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">操作菜单 ActionSheet</h2>
        <div class="card">
          <button class="btn btn-primary btn-touch btn-block" @click="refVal28 = true">打开操作菜单</button>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">进度条 Progress</h2>
        <div class="card">
          <h3 class="card-title">线形进度条</h3>
          <div class="progress-demos">
            <div class="progress-item">
              <div class="progress-bar">
                <div class="progress-bar-inner" :style="{ width: `${refVal18}%` }" />
              </div>
              <span class="progress-text">{{ refVal18 }}%</span>
            </div>
            <div class="progress-item" data-v-7ad470a9><div class="progress-bar progress-bar-success" data-v-7ad470a9><div class="progress-bar-inner" style="width:100%;" data-v-7ad470a9></div></div><span class="progress-text" data-v-7ad470a9>完成</span></div><div class="progress-item" data-v-7ad470a9><div class="progress-bar progress-bar-striped" data-v-7ad470a9><div class="progress-bar-inner" style="width:45%;" data-v-7ad470a9></div></div><span class="progress-text" data-v-7ad470a9>45%</span></div>
          </div>
          <div class="progress-controls">
            <button class="btn btn-sm btn-outline" @click="refVal18 = Math.max(0, refVal18 - 10)">-10%</button>
            <button class="btn btn-sm btn-outline" @click="refVal18 = Math.min(100, refVal18 + 10)">+10%</button>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">环形进度条</h3>
          <div class="progress-circle-demos">
            <div class="progress-circle" :style='{ "--progress": refVal18 }'>
              <svg viewBox="0 0 100 100">
                <circle class="progress-circle-bg" cx="50" cy="50" r="45" />
                <circle class="progress-circle-bar" cx="50" cy="50" r="45" />
              </svg>
              <span class="progress-circle-text">{{ refVal18 }}%</span>
            </div>
            <div class="progress-circle progress-circle-success" style="--progress:100;" data-v-7ad470a9><svg viewBox="0 0 100 100" data-v-7ad470a9><circle class="progress-circle-bg" cx="50" cy="50" r="45" data-v-7ad470a9></circle><circle class="progress-circle-bar" cx="50" cy="50" r="45" data-v-7ad470a9></circle></svg><span class="progress-circle-text" data-v-7ad470a9>✓</span></div>
          </div>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>骨架屏 Skeleton</h2><div class="card" data-v-7ad470a9><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-avatar" data-v-7ad470a9></div><div class="skeleton-content" data-v-7ad470a9><div class="skeleton-title" data-v-7ad470a9></div><div class="skeleton-text" data-v-7ad470a9></div><div class="skeleton-text skeleton-text-short" data-v-7ad470a9></div></div></div><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-image" data-v-7ad470a9></div></div><div class="skeleton-demo" data-v-7ad470a9><div class="skeleton-paragraph" data-v-7ad470a9><div class="skeleton-line" data-v-7ad470a9></div><div class="skeleton-line" data-v-7ad470a9></div><div class="skeleton-line skeleton-line-short" data-v-7ad470a9></div></div></div></div></section>
      <section class="section">
        <h2 class="section-title">标签页 Tabs</h2>
        <div class="card">
          <div class="tabs">
            <div class="tabs-nav">
              <button v-for="item in list7" :key="item.key" class="tabs-nav-item" :class="{ active: refVal19 === item.key }" @click="refVal19 = item.key">{{ item.label }}</button>
            </div>
            <div class="tabs-content">
              <div v-if="refVal19 === 'tab1'" class="tabs-pane">
                <p>这里显示全部活动的内容。包括进行中和已结束的所有活动列表。</p>
              </div>
              <div v-if="refVal19 === 'tab2'" class="tabs-pane">
                <p>这里显示正在进行中的活动，可以立即报名参与。</p>
              </div>
              <div v-if="refVal19 === 'tab3'" class="tabs-pane">
                <p>这里显示已经结束的活动，可以查看活动回顾。</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">折叠面板 Collapse</h2>
        <div class="collapse-list">
          <div class="collapse-item" :class='{ expanded: refVal20.includes("panel1") }'>
            <div class="collapse-header" @click='zz9("panel1")'>
              <span>什么是学生社区？</span>
              <span class="collapse-arrow" />
            </div>
            <div class="collapse-content">
              <div class="collapse-body"> 学生社区是厦门一中为全校学生打造的综合性在线平台，提供社团管理、活动报名、信息发布等功能。 </div>
            </div>
          </div>
          <div class="collapse-item" :class='{ expanded: refVal20.includes("panel2") }'>
            <div class="collapse-header" @click='zz9("panel2")'>
              <span>如何加入社团？</span>
              <span class="collapse-arrow" />
            </div>
            <div class="collapse-content">
              <div class="collapse-body"> 在社团列表页面找到感兴趣的社团，点击"申请加入"按钮，填写申请表后等待社团负责人审核即可。 </div>
            </div>
          </div>
          <div class="collapse-item" :class='{ expanded: refVal20.includes("panel3") }'>
            <div class="collapse-header" @click='zz9("panel3")'>
              <span>如何发起活动？</span>
              <span class="collapse-arrow" />
            </div>
            <div class="collapse-content">
              <div class="collapse-body"> 社团管理员可以在社团管理页面创建新活动，填写活动详情后提交审核，通过后即可发布。 </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>空状态 Empty</h2><div class="card" data-v-7ad470a9><div class="empty" data-v-7ad470a9><div class="empty-image" data-v-7ad470a9><svg viewBox="0 0 64 64" fill="none" data-v-7ad470a9><circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="2" opacity="0.2" data-v-7ad470a9></circle><path d="M20 28h24M20 36h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.4" data-v-7ad470a9></path></svg></div><p class="empty-text" data-v-7ad470a9>暂无数据</p><p class="empty-desc" data-v-7ad470a9>当前没有任何内容可显示</p><button class="btn btn-primary btn-sm" data-v-7ad470a9>立即创建</button></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>头像 Avatar</h2><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像尺寸</h3><div class="avatar-group" data-v-7ad470a9><div class="avatar avatar-xs" data-v-7ad470a9>小</div><div class="avatar avatar-sm" data-v-7ad470a9>中</div><div class="avatar" data-v-7ad470a9>默</div><div class="avatar avatar-lg" data-v-7ad470a9>大</div><div class="avatar avatar-xl" data-v-7ad470a9>特</div></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像形状</h3><div class="avatar-group" data-v-7ad470a9><div class="avatar" data-v-7ad470a9>圆</div><div class="avatar avatar-square" data-v-7ad470a9>方</div></div></div><div class="card" data-v-7ad470a9><h3 class="card-title" data-v-7ad470a9>头像组</h3><div class="avatar-stack" data-v-7ad470a9><div class="avatar" data-v-7ad470a9>A</div><div class="avatar" data-v-7ad470a9>B</div><div class="avatar" data-v-7ad470a9>C</div><div class="avatar avatar-more" data-v-7ad470a9>+5</div></div></div></section><section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>工具提示 Tooltip</h2><div class="card" data-v-7ad470a9><div class="tooltip-demos" data-v-7ad470a9><div class="tooltip-wrapper" data-v-7ad470a9><button class="btn btn-outline btn-touch" data-v-7ad470a9>上方提示</button><div class="tooltip tooltip-top" data-v-7ad470a9>这是提示内容</div></div><div class="tooltip-wrapper" data-v-7ad470a9><button class="btn btn-outline btn-touch" data-v-7ad470a9>下方提示</button><div class="tooltip tooltip-bottom" data-v-7ad470a9>这是提示内容</div></div></div></div></section>
      <section class="section">
        <h2 class="section-title">气泡卡片 Popover</h2>
        <div class="card">
          <div class="popover-wrapper">
            <button class="btn btn-primary btn-touch" @click="refVal21 = !refVal21"> 点击弹出 </button>
            <Transition name="popover">
              <template v-slot:default>
                <div v-if="refVal21" class="popover">
                  <div class="popover-title">这是标题</div>
                  <div class="popover-content">这是气泡卡片的内容，可以包含任何元素。</div>
                  <div class="popover-footer">
                    <button class="btn btn-sm btn-ghost" @click="refVal21 = false">取消</button>
                    <button class="btn btn-sm btn-primary" @click="refVal21 = false">确定</button>
                  </div>
                </div>
              </template>
            </Transition>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">表格 Table</h2>
        <div class="card table-card">
          <div class="table-wrapper">
            <table class="table">
              <thead>
                <tr>
                  <th>姓名</th>
                  <th>部门</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in list9" :key="item.id">
                  <td>{{ item.name }}</td>
                  <td>{{ item.department }}</td>
                  <td>
                    <span class="status" :class='{ "status-online": item.status === "在线", "status-busy": item.status === "忙碌", "status-offline": item.status === "离线" }'>
                      <span class="status-dot" />
                      {{ item.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section class="section" data-v-7ad470a9><h2 class="section-title" data-v-7ad470a9>面包屑 Breadcrumb</h2><div class="card" data-v-7ad470a9><nav class="breadcrumb" data-v-7ad470a9><a href="#" class="breadcrumb-item" data-v-7ad470a9>首页</a><span class="breadcrumb-separator" data-v-7ad470a9>/</span><a href="#" class="breadcrumb-item" data-v-7ad470a9>社团列表</a><span class="breadcrumb-separator" data-v-7ad470a9>/</span><span class="breadcrumb-item breadcrumb-current" data-v-7ad470a9>技术部</span></nav></div></section>
      <section class="section">
        <h2 class="section-title">步骤条 Steps</h2>
        <div class="card">
          <div class="steps">
            <div class="step" :class="{ active: refVal22 >= 1, completed: refVal22 > 1 }">
              <div class="step-icon">{{ refVal22 > 1 ? "✓" : "1" }}</div>
              <div class="step-content">
                <div class="step-title">填写信息</div>
              </div>
            </div>
            <div class="step-line" :class="{ active: refVal22 > 1 }" />
            <div class="step" :class="{ active: refVal22 >= 2, completed: refVal22 > 2 }">
              <div class="step-icon">{{ refVal22 > 2 ? "✓" : "2" }}</div>
              <div class="step-content">
                <div class="step-title">审核中</div>
              </div>
            </div>
            <div class="step-line" :class="{ active: refVal22 > 2 }" />
            <div class="step" :class="{ active: refVal22 >= 3 }">
              <div class="step-icon">3</div>
              <div class="step-content">
                <div class="step-title">完成</div>
              </div>
            </div>
          </div>
          <div class="steps-controls">
            <button class="btn btn-outline btn-sm" @click="refVal22 = Math.max(1, refVal22 - 1)" :disabled="refVal22 &lt;= 1">上一步</button>
            <button class="btn btn-primary btn-sm" @click="refVal22 = Math.min(3, refVal22 + 1)" :disabled="refVal22 >= 3">下一步</button>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">下拉菜单 Dropdown</h2>
        <div class="card">
          <div class="dropdown" @click.stop>
            <button class="btn btn-outline btn-touch" @click="refVal23 = !refVal23">
               更多操作 
              <span class="dropdown-arrow" :class="{ open: refVal23 }" />
            </button>
            <Transition name="dropdown">
              <template v-slot:default>
                <div v-if="refVal23" class="dropdown-menu">
                  <button class="dropdown-item" @click="refVal23 = false">编辑</button>
                  <button class="dropdown-item" @click="refVal23 = false">复制</button>
                  <button class="dropdown-item" @click="refVal23 = false">分享</button>
                  <div class="dropdown-divider" />
                  <button class="dropdown-item dropdown-item-danger" @click="refVal23 = false">删除</button>
                </div>
              </template>
            </Transition>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">分页 Pagination</h2>
        <div class="card">
          <div class="pagination">
            <button class="pagination-btn" :disabled="refVal24 &lt;= 1" @click="zz10(refVal24 - 1)">
              <span class="pagination-arrow pagination-arrow-left" />
            </button>
            <button v-for="item in 5" :key="item" class="pagination-btn" :class="{ active: refVal24 === item }" @click="zz10(item)">{{ item }}</button>
            <span class="pagination-ellipsis">...</span>
            <button class="pagination-btn" :class="{ active: refVal24 === DesignSystemPageConst0 }" @click="zz10(DesignSystemPageConst0)">{{ DesignSystemPageConst0 }}</button>
            <button class="pagination-btn" :disabled="refVal24 >= DesignSystemPageConst0" @click="zz10(refVal24 + 1)">
              <span class="pagination-arrow pagination-arrow-right" />
            </button>
          </div>
          <p class="pagination-info">第 {{ refVal24 }} 页，共 {{ DesignSystemPageConst0 }} 页</p>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">滑块 Slider</h2>
        <div class="card">
          <div class="slider-demo">
            <input type="range" class="slider" min="0" max="100" v-model.number="refVal25" />
            <span class="slider-value">{{ refVal25 }}</span>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">评分 Rate</h2>
        <div class="card">
          <div class="rate">
            <button v-for="item in 5" :key="item" class="rate-star" :class="{ active: item &lt;= (refVal27 || refVal26), hover: item &lt;= refVal27 }" @click="refVal26 = item" @mouseenter="refVal27 = item" @mouseleave="refVal27 = 0">★</button>
          </div>
          <p class="rate-text">当前评分: {{ refVal26 }} 分</p>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">轮播 Swiper</h2>
        <div class="card swiper-card">
          <div class="swiper">
            <div class="swiper-track" :style="{ transform: `translateX(-${refVal30 * 100}%)` }">
              <div v-for="(item, index) in list8" :key="index" class="swiper-slide">{{ item }}</div>
            </div>
            <button class="swiper-btn swiper-btn-prev" @click="zz15">‹</button>
            <button class="swiper-btn swiper-btn-next" @click="zz14">›</button>
            <div class="swiper-dots">
              <button v-for="(item, index) in list8" :key="index" class="swiper-dot" :class="{ active: refVal30 === index }" @click="refVal30 = index" />
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <h2 class="section-title">图片预览 ImagePreview</h2>
        <div class="card">
          <div class="image-grid">
            <div class="image-item" @click="refVal31 = true">
              <div class="image-placeholder">点击预览</div>
            </div>
            <div class="image-item">
              <div class="image-placeholder">图片 2</div>
            </div>
            <div class="image-item">
              <div class="image-placeholder">图片 3</div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer class="footer">
      <p>XMYZ Club Design System</p>
      <p class="footer-sub">© 2024 厦门一中学生社区</p>
    </footer>
    <Teleport to="body">
      <div class="toast-container">
        <TransitionGroup name="toast">
          <template v-slot:default>
            <div v-for="item in refVal14" :key="item.id" class="toast" :class="`toast-${item.type}`">
              <span class="toast-icon">{{ item.type === "success" ? "✓" : item.type === "error" ? "✕" : item.type === "warning" ? "!" : "i" }}</span>
              <span class="toast-message">{{ item.message }}</span>
            </div>
          </template>
        </TransitionGroup>
      </div>
    </Teleport>
    <Teleport to="body">
      <div class="notification-container">
        <TransitionGroup name="notification">
          <template v-slot:default>
            <div v-for="item in refVal29" :key="item.id" class="notification" :class="`notification-${item.type}`">
              <div class="notification-icon">{{ item.type === "success" ? "✓" : item.type === "error" ? "✕" : item.type === "warning" ? "!" : "i" }}</div>
              <div class="notification-content">
                <div class="notification-title">{{ item.title }}</div>
                <div class="notification-message">{{ item.message }}</div>
              </div>
              <button class="notification-close" @click="zz13(item.id)">×</button>
            </div>
          </template>
        </TransitionGroup>
      </div>
    </Teleport>
    <Teleport to="body">
      <Transition name="modal">
        <template v-slot:default>
          <div v-if="refVal12" class="modal-overlay" @click.self="refVal12 = false">
            <div class="modal">
              <div class="modal-header">
                <h3 class="modal-title">模态框标题</h3>
                <button class="modal-close" @click="refVal12 = false">×</button>
              </div>
              <div class="modal-body">
                <p>这是一个基础的模态框组件，可以用于显示重要信息、表单或其他内容。</p>
                <p>点击遮罩层或关闭按钮可以关闭模态框。</p>
              </div>
              <div class="modal-footer">
                <button class="btn btn-ghost btn-touch" @click="refVal12 = false">取消</button>
                <button class="btn btn-primary btn-touch" @click="refVal12 = false">确定</button>
              </div>
            </div>
          </div>
        </template>
      </Transition>
    </Teleport>
    <Teleport to="body">
      <Transition name="modal">
        <template v-slot:default>
          <div v-if="refVal13" class="modal-overlay" @click.self="refVal13 = false">
            <div class="modal modal-confirm">
              <div class="modal-confirm-icon modal-confirm-warning">!</div>
              <h3 class="modal-confirm-title">确认操作</h3>
              <p class="modal-confirm-message">您确定要执行此操作吗？此操作无法撤销。</p>
              <div class="modal-confirm-actions">
                <button class="btn btn-ghost btn-touch btn-block" @click="refVal13 = false">取消</button>
                <button class="btn btn-primary btn-touch btn-block" @click='refVal13 = false; zz5("操作已确认", "success")'>确定</button>
              </div>
            </div>
          </div>
        </template>
      </Transition>
    </Teleport>
    <Teleport to="body">
      <Transition name="drawer-overlay">
        <template v-slot:default>
          <div v-if="refVal15" class="drawer-overlay" @click="refVal15 = false" />
        </template>
      </Transition>
      <Transition :name="`drawer-${refVal16}`">
        <template v-slot:default>
          <div v-if="refVal15" class="drawer" :class="`drawer-${refVal16}`">
            <div class="drawer-header">
              <h3 class="drawer-title">{{ refVal16 === "left" ? "左侧" : refVal16 === "right" ? "右侧" : "底部" }}抽屉</h3>
              <button class="drawer-close" @click="refVal15 = false">×</button>
            </div>
            <div class="drawer-body">
              <p>这是抽屉组件的内容区域。</p>
              <p>可以放置导航菜单、表单或其他内容。</p>
              <div class="drawer-menu">
                <div class="drawer-menu-item">个人资料</div>
                <div class="drawer-menu-item">我的社团</div>
                <div class="drawer-menu-item">消息通知</div>
                <div class="drawer-menu-item">设置</div>
              </div>
            </div>
          </div>
        </template>
      </Transition>
    </Teleport>
    <Teleport to="body">
      <Transition name="actionsheet-overlay">
        <template v-slot:default>
          <div v-if="refVal28" class="actionsheet-overlay" @click="refVal28 = false" />
        </template>
      </Transition>
      <Transition name="actionsheet">
        <template v-slot:default>
          <div v-if="refVal28" class="actionsheet">
            <div class="actionsheet-content">
              <button class="actionsheet-item" @click='refVal28 = false; zz5("已保存到相册", "success")'>保存到相册</button>
              <button class="actionsheet-item" @click="refVal28 = false">分享给朋友</button>
              <button class="actionsheet-item" @click="refVal28 = false">复制链接</button>
              <button class="actionsheet-item actionsheet-item-danger" @click="refVal28 = false">举报</button>
            </div>
            <button class="actionsheet-cancel" @click="refVal28 = false">取消</button>
          </div>
        </template>
      </Transition>
    </Teleport>
    <Teleport to="body">
      <Transition name="loading">
        <template v-slot:default>
          <div v-if="refVal17" class="loading-overlay">
            <div class="loading-content">
              <div class="loading-spinner loading-spinner-lg" />
              <p class="loading-text">加载中...</p>
            </div>
          </div>
        </template>
      </Transition>
    </Teleport>
    <Teleport to="body">
      <Transition name="imagepreview">
        <template v-slot:default>
          <div v-if="refVal31" class="imagepreview-overlay" @click="refVal31 = false">
            <div class="imagepreview-content">
              <div class="imagepreview-placeholder">
                <span>图片预览区域</span>
                <span>点击任意位置关闭</span>
              </div>
            </div>
            <button class="imagepreview-close" @click="refVal31 = false">×</button>
          </div>
        </template>
      </Transition>
    </Teleport>
    <button class="fab" aria-label="添加">
      <span>+</span>
    </button>
    <nav class="bottom-nav">
      <button class="bottom-nav-item" :class='{ active: refVal2 === "home" }' @click='refVal2 = "home"'>
        <span class="bottom-nav-icon">⌂</span>
        <span class="bottom-nav-label">首页</span>
      </button>
      <button class="bottom-nav-item" :class='{ active: refVal2 === "activity" }' @click='refVal2 = "activity"'>
        <span class="bottom-nav-icon">★</span>
        <span class="bottom-nav-label">活动</span>
      </button>
      <button class="bottom-nav-item" :class='{ active: refVal2 === "message" }' @click='refVal2 = "message"'>
        <span class="bottom-nav-icon">✉</span>
        <span class="bottom-nav-label">消息</span>
      </button>
      <button class="bottom-nav-item" :class='{ active: refVal2 === "mine" }' @click='refVal2 = "mine"'>
        <span class="bottom-nav-icon">☺</span>
        <span class="bottom-nav-label">我的</span>
      </button>
    </nav>
  </div>
</template>

<style scoped src="@/styles/pages/DesignSystemPage.css"></style>
