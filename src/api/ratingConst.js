/* 由 bundle 还原：rating-DOU6YvDA.js
   导出名来自原产物语义化别名；函数体保留原始逻辑，仅变量按作用域语义化。 */
/*!
 * 通用组件：rating
 * 角色：评分控件组件（星级/评分），被多个页面复用（通过 X as P 导出）。
 * 来源：assets/rating-DOU6YvDA.js    站点：https://xmyzstudent.com/    日期：2026-07-21
 */

function checkCondition(ancestors_2) {
  if ("ancestors" in ancestors_2 && "current" in ancestors_2) {
    const ancestors = ancestors_2.ancestors;
    return ancestors.length > 0 ? ancestors[ancestors.length - 1].name : ancestors_2.current.name;
  }
  return ancestors_2.minorSection.name;
}
function helperFn1(input_2) {
  switch (input_2) {
    case 1:
      return {
        label: "启用",
        class: "status-enabled"
      };
    case 0:
      return {
        label: "禁用",
        class: "status-disabled"
      };
    case 2:
      return {
        label: "待审核",
        class: "status-pending"
      };
    case 3:
      return {
        label: "审核拒绝",
        class: "status-rejected"
      };
    default:
      return {
        label: "未知",
        class: "status-unknown"
      };
  }
}
function checkCondition_2(input_3) {
  return "ancestors" in input_3 && "current" in input_3;
}
function helperFn3(school_2) {
  if (checkCondition_2(school_2)) {
    const list = [school_2.school.name];
    return school_2.ancestors.forEach(item => list.push(item.name)), list.push(school_2.current.name), list.join(" / ");
  }
  return `${school_2.school.name} / ${school_2.majorSection.name} / ${school_2.minorSection.name}`;
}
function buildList(ancestors_3) {
  if (checkCondition_2(ancestors_3)) {
    const mappedList = ancestors_3.ancestors.map(item_2 => item_2.name);
    return mappedList.push(ancestors_3.current.name), {
      school: ancestors_3.school.name,
      parts: mappedList
    };
  }
  return {
    school: ancestors_3.school.name,
    parts: [ancestors_3.majorSection.name, ancestors_3.minorSection.name]
  };
}
function helperFn5(ancestors_4) {
  if (checkCondition_2(ancestors_4)) {
    const list = [];
    return ancestors_4.ancestors.forEach(item_3 => {
      list.push({
        id: item_3.id,
        name: item_3.name,
        path: `/admin/rating/categories/${item_3.id}`,
        isCurrent: !1
      });
    }), list.push({
      id: ancestors_4.current.id,
      name: ancestors_4.current.name,
      path: `/admin/rating/categories/${ancestors_4.current.id}`,
      isCurrent: !0
    }), {
      school: {
        id: ancestors_4.school.id,
        name: ancestors_4.school.name,
        path: `/admin/rating/categories?schoolId=${ancestors_4.school.id}`
      },
      categories: list
    };
  }
  return {
    school: {
      id: ancestors_4.school.id,
      name: ancestors_4.school.name,
      path: `/admin/rating/schools/${ancestors_4.school.id}`
    },
    categories: [{
      id: ancestors_4.majorSection.id,
      name: ancestors_4.majorSection.name,
      path: `/admin/rating/major-sections/${ancestors_4.majorSection.id}`,
      isCurrent: !1
    }, {
      id: ancestors_4.minorSection.id,
      name: ancestors_4.minorSection.name,
      path: `/admin/rating/minor-sections/${ancestors_4.minorSection.id}`,
      isCurrent: !0
    }]
  };
}
function helperFn6(input_7) {
  switch (input_7) {
    case 0:
      return {
        label: "待审核",
        class: "status-pending"
      };
    case 1:
      return {
        label: "已通过",
        class: "status-approved"
      };
    case 2:
      return {
        label: "已拒绝",
        class: "status-rejected"
      };
    default:
      return {
        label: "未知",
        class: "status-unknown"
      };
  }
}
function helperFn7(input_8) {
  switch (input_8) {
    case 1:
      return {
        label: "修改现有",
        class: "type-modify"
      };
    case 2:
      return {
        label: "新增内容",
        class: "type-create"
      };
    default:
      return {
        label: "未知",
        class: "type-unknown"
      };
  }
}
function helperFn8(input_9) {
  switch (input_9) {
    case 1:
      return {
        label: "分类",
        class: "target-category"
      };
    case 2:
      return {
        label: "评分项目",
        class: "target-item"
      };
    case 3:
      return {
        label: "合集",
        class: "target-collection"
      };
    default:
      return {
        label: "未知",
        class: "target-unknown"
      };
  }
}
/* index 运行时导出（已语义化） */
export { helperFn1 as statusLabel_zb47, helperFn5 as statusLabel_zb48, buildList as statusLabel_zb49, helperFn3 as getRatingPathName, helperFn7 as ratingTypeLabel, helperFn8 as ratingTargetLabel, checkCondition as getRatingSectionName, helperFn6 as ratingStatusLabel };
