/*
* 表单字段记录
* */
import {Apply} from './apply';

export interface FieldRecord<T> {
  id: number;
  apply: Apply;
  value: T;
}
