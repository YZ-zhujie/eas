import {BaseMenu} from '../common/base-menu';
import {RoleType} from '../entity/enum/role-type';

/**
 * 菜单配置
 */
export const menus: Array<BaseMenu> = [
  {
    name: '首页',
    url: 'dashboard',
    icon: 'fas fa-tachometer-alt',
    defaultShow: true,
    roles: [RoleType.manager.value, RoleType.teacher.value, RoleType.student.value]
  },
  {
    name: '个人中心',
    url: 'teacher-personal',
    icon: 'fas fa-user',
    roles: [RoleType.manager.value, RoleType.teacher.value, RoleType.student.value]
  },
  {
    name: '班级管理',
    url: 'clazz',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
  },
  {
    name: '教师管理',
    url: 'teacher',
    icon: 'fas fa-users',
    roles: [RoleType.manager.value]
  },
  {
    name: '学生管理',
    url: 'student',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  },
  {
    name: '实验报告',
    url: 'lab-report',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.student.value]
  }
];
