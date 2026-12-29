/**
 * 技能数据文件
 * 小白解释：这里把技能按“分类 + 清单”的数组形式集中管理，
 * About 板块会自动把它们渲染成一组组小标签。
 * 想增删技能：直接在对应分类的 items 里加/删引号内容即可；
 * 想新增一个分类：照着最外层数组的样子再加一段 { title, items }。
 * 说明：分类里如实区分“熟练使用”和“正在学习”，不写虚构的熟练度百分比。
 */

/** 单个技能分类的数据形状 */
export interface SkillCategory {
  /** 分类名称，例如“前端开发” */
  title: string
  /** 该分类下的技能名称数组 */
  items: string[]
}

/** 全站展示的技能分类列表（顺序即显示顺序） */
export const skillCategories: SkillCategory[] = [
  {
    title: '前端基础',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript'],
  },
  {
    title: '框架与生态',
    items: ['React', 'React Hooks', 'Vite', 'Tailwind CSS'],
  },
  {
    title: '开发工具',
    items: ['Git', 'npm / pnpm', 'VS Code', 'Chrome DevTools'],
  },
  {
    title: '正在学习与拓展',
    items: ['微信小程序', 'Node.js', 'RESTful API', 'Web 部署'],
  },
]
