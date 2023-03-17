import {FormInfo} from '../entity/form-info';

export interface DynamicFormInterface<T> {
  // 将数据源转换为 FormInfo类型
  convertToFormInfos(objects: T): FormInfo<any>[];

  // 将FormInfo类型数据源转换为目标数据类型
  convertFromFormInfos(formInfos: FormInfo<any>[]): T[];
}
