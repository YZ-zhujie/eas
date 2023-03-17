/*
* 表单字段
* */
import {FieldType} from './field-type';
import {ApplyType} from './apply-type';
import {FieldValidator} from './field-validator';

export interface Field {
  id: number;
  // 字段类型
  fieldType: FieldType;
  // 申请类型
  applyType: ApplyType;
  // 验证器
  fieldValidators: FieldValidator[];

  name: string;
  weight: number;
}
