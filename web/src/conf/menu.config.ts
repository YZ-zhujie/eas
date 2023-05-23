import {BaseMenu} from '../entity/base-menu';
import {USER_ROLE} from '../entity/enum/user-role';

/**
 * 菜单配置
 */
export const menus: Array<BaseMenu> = [
  {
    name: '首页',
    url: 'dashboard',
    icon: 'fas fa-tachometer-alt',
    defaultShow: true,
    roles: [USER_ROLE.manager.value, USER_ROLE.teacher.value, USER_ROLE.student.value]
  },
  {
    name: '个人中心',
    url: 'teacher-personal',
    icon: 'fas fa-user',
    roles: [USER_ROLE.admin.value, USER_ROLE.teacher.value, USER_ROLE.student.value]
  },
  {
    name: '组织管理',
    url: 'organization',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '实验项目',
    url: 'test-item',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '岗位管理',
    url: 'post',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '学期管理',
    url: 'term',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '排课管理',
    url: 'schedule',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '年级管理',
    url: 'grade',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '班级管理',
    url: 'clazz',
    icon: 'fas fa-university',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '教师管理',
    url: 'teacher',
    icon: 'fas fa-users',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '学生管理',
    url: 'student',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '教室管理',
    url: 'room',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '软硬件管理',
    url: 'software-hardware',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '测试',
    url: 'test',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '实验课程',
    url: 'lab-course',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value, USER_ROLE.teacher.value]
  },
  {
    name: '实验报告',
    url: 'lab-paper',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value, USER_ROLE.student.value]
  },
  {
    name: '学院管理',
    url: 'college',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value, USER_ROLE.admin.value]
  },
  {
    name: '用户管理',
    url: 'user',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '标签管理',
    url: 'tag',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '角色权限',
    url: 'authority-role',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '数据项管理',
    url: 'data-item',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '数据集管理',
    url: 'data-set',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
  {
    name: '学期管理',
    url: 'semester',
    icon: 'fas fa-user-graduate',
    roles: [USER_ROLE.admin.value]
  },
];
