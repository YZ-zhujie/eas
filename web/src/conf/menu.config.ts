import {BaseMenu} from '../entity/base-menu';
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
    name: '组织管理',
    url: 'organization',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
  },

  {
    name: '岗位管理',
    url: 'post',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
  },
  {
    name: '学期管理',
    url: 'term',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
  },
  {
    name: '排课管理',
    url: 'schedule',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
  },
  {
    name: '年级管理',
    url: 'grade',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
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
    name: '教室管理',
    url: 'room',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  },
  {
    name: '软硬件管理',
    url: 'software-hardware',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  },
  {
<<<<<<< HEAD
    name: '实验项目',
    url: 'test-item',
    icon: 'fas fa-university',
    roles: [RoleType.manager.value]
=======
    name: '测试',
    url: 'test',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  },
  {
    name: '实验课程',
    url: 'lab-course',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.teacher.value]
>>>>>>> 760cd3817ac246b46f9ab94309e7aa1f6a696c75
  },
  {
<<<<<<< HEAD
    name: '实验项目',
    url: 'test-item',
=======
    name: '实验课程',
    url: 'test-course',
>>>>>>> origin/24
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  },
  {
    name: '实验报告',
    url: 'test-report',
    icon: 'fas fa-user-graduate',
    roles: [RoleType.manager.value]
  }
];
