/**
 * 系(专业)实体
 * @param collegeID 学院的外键，后面类型改为number
 * @param departmentId 部门的外键, 后面类型改为number
 */
export interface Major {
  id: number;
  name: string;
  collegeId: any;
  departmentId: any;
}
