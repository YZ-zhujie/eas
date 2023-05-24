/**
 * 系(专业)实体
 * @param collegeID 学院的外键，后面类型改为学院实体类型
 * @param departmentId 部门的外键, 后面类型改为部门，部门实体
 */
export interface Major {
  id: number;
  name: string;
  collegeId: any;
  departmentId: any;
}
